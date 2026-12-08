"use server";

import { after } from "next/server";
import { redirect } from "next/navigation";
import { audit } from "@/server/audit";
import { getCurrentUser, safeNext } from "@/server/auth";
import { encrypt, decrypt, sha256 } from "@/server/crypto";
import { db } from "@/server/db";
import { link, sendMailSafe } from "@/server/email";
import { hashPassword, verifyPassword } from "@/server/password";
import { clientIp, rateLimit } from "@/server/rate-limit";
import { createSession, currentSessionHash, destroySession, type Role } from "@/server/session";
import { consumeToken, issueToken } from "@/server/tokens";
import { generateTotpSecret, verifyTotp } from "@/server/totp";
import { emailSchema, firstError, loginSchema, passwordSchema, signupSchema, tokenSchema } from "@/server/validation";
import type { FormState } from "./types";

const TOO_MANY = "Trop de tentatives. Réessayez dans quelques minutes.";

function isUniqueViolation(e: unknown) {
  return typeof e === "object" && e !== null && (e as { code?: string }).code === "23505";
}

/* ───────────── Inscription ───────────── */

export async function signup(_: FormState, form: FormData): Promise<FormState> {
  const ip = await clientIp();
  // 10 par heure et par IP : assez large pour un réseau partagé (école, opérateur mobile), assez bas contre les créations en masse.
  if (!(await rateLimit(`signup:ip:${ip}`, 10, 3600))) return { error: TOO_MANY };

  const parsed = signupSchema.safeParse({
    email: form.get("email"),
    password: form.get("password"),
    firstName: form.get("firstName"),
    lastName: form.get("lastName"),
    phone: form.get("phone") ?? "",
    privacy: form.get("privacy"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { email, password, firstName, lastName, phone } = parsed.data;

  // Le hachage est calculé dans tous les cas, pour que la réponse prenne le même temps
  // que l'adresse soit déjà inscrite ou non (pas de découverte des comptes existants).
  const passwordHash = await hashPassword(password);
  const mayEmail = await rateLimit(`signup:mail:${email}`, 3, 3600);

  let newUserId: string | null = null;
  try {
    const [row] = await db()<{ id: string }[]>`
      insert into users (email, password_hash, first_name, last_name, phone, privacy_accepted_at)
      values (${email}, ${passwordHash}, ${firstName}, ${lastName}, ${phone}, now())
      returning id`;
    newUserId = row.id;
  } catch (e) {
    if (!isUniqueViolation(e)) throw e;
  }

  // Les e-mails partent après la réponse : leur durée d'envoi ne trahit pas l'existence du compte.
  // Aucun texte saisi par le visiteur (nom, prénom) n'y figure : l'adresse n'est pas encore vérifiée,
  // le formulaire ne doit pas pouvoir servir à envoyer un message piégé à un tiers.
  if (mayEmail) {
    after(async () => {
      if (newUserId) {
        const token = await issueToken(newUserId, "verify_email");
        await sendMailSafe({
          to: email,
          subject: "Activez votre compte Terra Numerica",
          text: `Bonjour,\n\nPour activer votre compte et pouvoir réserver une session, confirmez votre adresse e-mail en ouvrant ce lien (valable 48 heures) :\n${link(`/verifier-email?jeton=${token}`)}\n\nVous n'êtes pas à l'origine de cette inscription ? Ne cliquez pas sur le lien : le compte sera supprimé automatiquement sous 7 jours.`,
        });
      } else {
        await sendMailSafe({
          to: email,
          subject: "Votre compte Terra Numerica",
          text: `Bonjour,\n\nQuelqu'un a tenté de créer un compte Terra Numerica avec votre adresse, qui en possède déjà un.\n\nSi c'est vous, connectez-vous : ${link("/connexion")}\nMot de passe oublié ? ${link("/mot-de-passe-oublie")}\n\nSinon, ignorez ce message : votre compte n'a pas été modifié.`,
        });
      }
    });
  }
  redirect("/inscription/merci");
}

/* ───────────── Confirmation de l'adresse e-mail ───────────── */

export async function confirmEmail(_: FormState, form: FormData): Promise<FormState> {
  const ip = await clientIp();
  if (!(await rateLimit(`verify:ip:${ip}`, 20, 3600))) return { error: TOO_MANY };
  const token = tokenSchema.safeParse(form.get("token"));
  if (!token.success) return { error: "Lien invalide ou expiré." };
  const userId = await consumeToken(token.data, "verify_email");
  if (!userId) return { error: "Lien invalide, déjà utilisé ou expiré. Connectez-vous pour en recevoir un nouveau." };
  await db()`update users set email_verified_at = coalesce(email_verified_at, now()), updated_at = now() where id = ${userId}`;
  redirect("/connexion?verifie=1");
}

export async function resendVerification(): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion");
  if (user.emailVerified) return { message: "Votre adresse est déjà vérifiée." };
  if (!(await rateLimit(`verify:resend:${user.id}`, 3, 3600))) return { error: TOO_MANY };
  const token = await issueToken(user.id, "verify_email");
  after(() =>
    sendMailSafe({
      to: user.email,
      subject: "Activez votre compte Terra Numerica",
      text: `Bonjour,\n\nVoici un nouveau lien pour confirmer votre adresse (valable 48 heures) :\n${link(`/verifier-email?jeton=${token}`)}`,
    }),
  );
  return { message: "Un nouveau lien vient de vous être envoyé." };
}

/* ───────────── Connexion / déconnexion ───────────── */

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const ip = await clientIp();
  const parsed = loginSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!(await rateLimit(`login:ip:${ip}`, 30, 900))) return { error: TOO_MANY };
  if (!parsed.success) return { error: "Adresse e-mail ou mot de passe incorrect." };
  const { email, password } = parsed.data;
  // Deux limites : stricte par (compte, IP) contre la force brute ciblée, large par compte contre
  // la force brute distribuée. La seconde reste assez haute pour qu'un tiers ne puisse pas facilement
  // bloquer l'accès d'une personne à son compte.
  if (!(await rateLimit(`login:email-ip:${email}:${ip}`, 10, 900))) return { error: TOO_MANY };
  if (!(await rateLimit(`login:email:${email}`, 100, 3600))) return { error: TOO_MANY };

  const [user] = await db()<{ id: string; password_hash: string; role: Role }[]>`
    select id, password_hash, role from users where email = ${email}`;
  const ok = await verifyPassword(user?.password_hash, password);
  // Même message que l'adresse existe ou non.
  if (!user || !ok) return { error: "Adresse e-mail ou mot de passe incorrect." };

  // Toute session précédente sur ce navigateur est fermée, puis une nouvelle est créée.
  await destroySession();
  await createSession(user.id, user.role);
  await db()`update users set last_login_at = now() where id = ${user.id}`;
  if (user.role === "admin") redirect("/admin/double-authentification");
  redirect(safeNext(form.get("next")));
}

export async function logout(): Promise<void> {
  await destroySession();
  redirect("/");
}

/* ───────────── Mot de passe oublié ───────────── */

const RESET_SENT = "Si un compte existe avec cette adresse, un lien de réinitialisation vient d’être envoyé. Pensez à vérifier vos indésirables.";

export async function requestPasswordReset(_: FormState, form: FormData): Promise<FormState> {
  const ip = await clientIp();
  if (!(await rateLimit(`reset:ip:${ip}`, 10, 3600))) return { error: TOO_MANY };
  const parsed = emailSchema.safeParse(form.get("email"));
  if (!parsed.success) return { error: "Adresse e-mail invalide." };
  const email = parsed.data;
  if (!(await rateLimit(`reset:email:${email}`, 3, 3600))) return { message: RESET_SENT };

  // Tout le travail dépendant de l'existence du compte (jeton, envoi) se fait après la réponse :
  // le temps de réponse est le même pour une adresse inscrite ou non.
  after(async () => {
    const [user] = await db()<{ id: string }[]>`select id from users where email = ${email}`;
    if (!user) return;
    const token = await issueToken(user.id, "reset_password");
    await sendMailSafe({
      to: email,
      subject: "Réinitialisation de votre mot de passe Terra Numerica",
      text: `Bonjour,\n\nPour choisir un nouveau mot de passe, ouvrez ce lien (valable 1 heure, utilisable une seule fois) :\n${link(`/reinitialiser-mot-de-passe?jeton=${token}`)}\n\nSi vous n'avez rien demandé, ignorez ce message : votre mot de passe actuel reste valable.`,
    });
  });
  return { message: RESET_SENT };
}

export async function resetPassword(_: FormState, form: FormData): Promise<FormState> {
  const ip = await clientIp();
  if (!(await rateLimit(`reset-submit:ip:${ip}`, 20, 3600))) return { error: TOO_MANY };
  const token = tokenSchema.safeParse(form.get("token"));
  if (!token.success) return { error: "Lien invalide ou expiré." };
  const password = passwordSchema.safeParse(form.get("password"));
  if (!password.success) return { error: firstError(password.error) };
  if (form.get("password") !== form.get("confirm")) return { error: "Les deux mots de passe ne correspondent pas." };

  const passwordHash = await hashPassword(password.data);
  const userId = await db().begin(async (tx) => {
    const id = await consumeToken(token.data, "reset_password", tx);
    if (!id) return null;
    // Recevoir le lien prouve la maîtrise de l'adresse : elle est donc vérifiée.
    await tx`update users set password_hash = ${passwordHash}, email_verified_at = coalesce(email_verified_at, now()), updated_at = now() where id = ${id}`;
    // Toutes les sessions ouvertes sont fermées (cas d'un compte compromis).
    await tx`delete from sessions where user_id = ${id}`;
    await tx`delete from email_tokens where user_id = ${id} and purpose = 'reset_password'`;
    return id;
  });
  if (!userId) return { error: "Lien invalide, déjà utilisé ou expiré. Faites une nouvelle demande." };
  redirect("/connexion?reinitialise=1");
}

/* ───────────── Double authentification des administrateurs ───────────── */

async function adminWithoutMfa() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion");
  if (user.role !== "admin") redirect("/compte");
  return user;
}

/** Alerte l'administrateur (au plus une fois par heure) quand des codes erronés s'accumulent. */
async function mfaFailure(user: { id: string; email: string }) {
  await audit(user.id, "admin.mfa_failed", "user", user.id);
  if (!(await rateLimit(`mfa-fail-window:${user.id}`, 3, 900)) && (await rateLimit(`mfa-alert:${user.id}`, 1, 3600))) {
    after(() =>
      sendMailSafe({
        to: user.email,
        subject: "Alerte sécurité : tentatives de connexion administrateur",
        text: `Bonjour,\n\nPlusieurs codes de double authentification erronés viennent d'être saisis sur votre compte administrateur Terra Numerica, après un mot de passe correct.\n\nSi ce n'est pas vous, votre mot de passe est probablement compromis : changez-le immédiatement (${link("/mot-de-passe-oublie")}) et prévenez l'équipe.`,
      }),
    );
  }
}

/**
 * Étape 1 de l'enrôlement : le code à usage unique remis hors ligne par le script d'administration.
 * Il génère un secret neuf, lié à la seule session courante, puis disparaît.
 */
export async function startMfaEnrollment(_: FormState, form: FormData): Promise<FormState> {
  const user = await adminWithoutMfa();
  if (user.totpEnabled) redirect("/admin/double-authentification");
  if (!(await rateLimit(`mfa-enroll:${user.id}`, 5, 900))) return { error: TOO_MANY };
  const code = String(form.get("enrollCode") ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (!/^[A-Z0-9]{12}$/.test(code)) return { error: "Code d’enrôlement invalide." };
  const session = await currentSessionHash();
  if (!session) redirect("/connexion");

  const updated = await db()`
    update users set
      totp_secret_enc = ${encrypt(generateTotpSecret(), user.id)},
      totp_pending_session = ${session},
      mfa_enroll_code_hash = null,
      mfa_enroll_expires_at = null
    where id = ${user.id} and totp_enabled_at is null
      and mfa_enroll_code_hash = ${sha256(code)} and mfa_enroll_expires_at > now()
    returning id`;
  if (updated.length === 0) {
    await mfaFailure(user);
    return { error: "Code d’enrôlement invalide ou expiré. Demandez-en un nouveau à la personne qui gère les accès." };
  }
  redirect("/admin/double-authentification");
}

/** Étape 2 (ou connexion habituelle) : vérification du code TOTP à 6 chiffres. */
export async function verifyMfa(_: FormState, form: FormData): Promise<FormState> {
  const user = await adminWithoutMfa();
  if (!(await rateLimit(`mfa:${user.id}`, 5, 900))) return { error: TOO_MANY };

  const code = String(form.get("code") ?? "").replace(/\s/g, "");
  const session = await currentSessionHash();
  const [row] = await db()<{ totp_secret_enc: string | null; totp_last_step: string | null; totp_enabled_at: Date | null; pending_ok: boolean }[]>`
    select totp_secret_enc, totp_last_step, totp_enabled_at, (totp_pending_session = ${session}) as pending_ok
    from users where id = ${user.id}`;
  // Pendant l'enrôlement, seul le navigateur qui a saisi le code d'enrôlement peut terminer.
  if (!row?.totp_secret_enc || (!row.totp_enabled_at && !row.pending_ok)) {
    return { error: "Double authentification non configurée sur ce navigateur. Rechargez la page." };
  }

  const step = verifyTotp(decrypt(row.totp_secret_enc, user.id), code, row.totp_last_step === null ? null : Number(row.totp_last_step));
  if (step === null) {
    await mfaFailure(user);
    return { error: "Code incorrect ou déjà utilisé." };
  }

  // Mise à jour conditionnelle : si deux requêtes utilisent le même code en même temps, une seule passe.
  const updated = await db()`
    update users set totp_last_step = ${step}, totp_enabled_at = coalesce(totp_enabled_at, now()), totp_pending_session = null
    where id = ${user.id} and (totp_last_step is null or totp_last_step < ${step})
    returning id`;
  if (updated.length === 0) return { error: "Code incorrect ou déjà utilisé." };
  if (!row.totp_enabled_at) {
    await audit(user.id, "admin.mfa_enabled", "user", user.id);
    after(() =>
      sendMailSafe({
        to: user.email,
        subject: "Double authentification activée sur votre compte Terra Numerica",
        text: `Bonjour,\n\nLa double authentification vient d'être activée sur votre compte administrateur.\n\nSi ce n'est pas vous, prévenez immédiatement l'équipe : votre accès doit être réinitialisé.`,
      }),
    );
  }

  // Élévation de privilège : on émet un nouveau jeton de session plutôt que de promouvoir l'ancien.
  await destroySession();
  await createSession(user.id, "admin", true);
  redirect("/admin");
}
