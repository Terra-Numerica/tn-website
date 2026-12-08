"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { audit } from "@/server/audit";
import { requireUser } from "@/server/auth";
import { db } from "@/server/db";
import { hashPassword, verifyPassword } from "@/server/password";
import { rateLimit } from "@/server/rate-limit";
import { destroyOtherSessions, SESSION_COOKIE } from "@/server/session";
import { firstError, passwordSchema, signupSchema } from "@/server/validation";
import type { FormState } from "./types";

const TOO_MANY = "Trop de tentatives. Réessayez dans quelques minutes.";

async function checkPassword(userId: string, password: FormDataEntryValue | null): Promise<boolean> {
  if (typeof password !== "string" || password.length > 128) return false;
  const [row] = await db()<{ password_hash: string }[]>`select password_hash from users where id = ${userId}`;
  return verifyPassword(row?.password_hash, password);
}

/** Droit de rectification : nom, prénom, téléphone. (L'adresse e-mail n'est pas modifiable ici.) */
export async function updateProfile(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = signupSchema
    .pick({ firstName: true, lastName: true, phone: true })
    .safeParse({ firstName: form.get("firstName"), lastName: form.get("lastName"), phone: form.get("phone") ?? "" });
  if (!parsed.success) return { error: firstError(parsed.error) };
  const { firstName, lastName, phone } = parsed.data;
  await db()`update users set first_name = ${firstName}, last_name = ${lastName}, phone = ${phone}, updated_at = now() where id = ${user.id}`;
  revalidatePath("/compte");
  return { message: "Informations mises à jour." };
}

export async function changePassword(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  if (!(await rateLimit(`pwchange:${user.id}`, 5, 900))) return { error: TOO_MANY };
  const next = passwordSchema.safeParse(form.get("password"));
  if (!next.success) return { error: firstError(next.error) };
  if (form.get("password") !== form.get("confirm")) return { error: "Les deux mots de passe ne correspondent pas." };
  if (!(await checkPassword(user.id, form.get("current")))) return { error: "Mot de passe actuel incorrect." };
  await db()`update users set password_hash = ${await hashPassword(next.data)}, updated_at = now() where id = ${user.id}`;
  // Les autres appareils sont déconnectés ; la session en cours est conservée.
  await destroyOtherSessions(user.id, true);
  // Un lien de réinitialisation demandé avant le changement ne doit plus fonctionner.
  await db()`delete from email_tokens where user_id = ${user.id} and purpose = 'reset_password'`;
  return { message: "Mot de passe modifié. Vos autres sessions ont été fermées." };
}

/** Droit à l'effacement : supprime le compte et, en cascade, réservations, sessions et jetons. */
export async function deleteAccount(_: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  if (!(await rateLimit(`delete:${user.id}`, 5, 900))) return { error: TOO_MANY };
  if (user.role === "admin") {
    return { error: "Un compte administrateur ne peut pas être supprimé depuis le site. Demandez d’abord le retrait de vos droits." };
  }
  const confirm = z.literal("SUPPRIMER").safeParse(String(form.get("confirm") ?? "").trim());
  if (!confirm.success) return { error: "Tapez SUPPRIMER pour confirmer." };
  if (!(await checkPassword(user.id, form.get("password")))) return { error: "Mot de passe incorrect." };
  await db()`delete from users where id = ${user.id}`;
  await audit(null, "user.self_delete", "user", user.id);
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/?compte=supprime");
}
