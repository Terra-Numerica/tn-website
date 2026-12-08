import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { logout, startMfaEnrollment, verifyMfa } from "@/actions/auth";
import { ActionForm } from "@/components/forms/ActionForm";
import { Field, Panel, SimpleHero } from "@/components/forms/Field";
import { getCurrentUser } from "@/server/auth";
import { pendingEnrollment } from "@/server/mfa";

export const metadata: Metadata = { title: "Double authentification" };

async function Mfa() {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion?suite=%2Fadmin");
  if (user.role !== "admin") notFound();
  if (user.mfaVerified) redirect("/admin");

  const logoutButton = (
    <form action={logout} className="mt-6">
      <button type="submit" className="text-sm font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
        Se déconnecter
      </button>
    </form>
  );

  // Double authentification déjà configurée : simple saisie du code.
  if (user.totpEnabled) {
    return (
      <div className="container-tn py-14">
        <Panel title="Code de vérification" className="max-w-xl">
          <p className="mb-5 text-sm text-tn-muted">Saisissez le code à 6 chiffres affiché par votre application d’authentification.</p>
          <ActionForm action={verifyMfa} submit="Valider">
            <Field label="Code à 6 chiffres" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]*" maxLength={7} required autoFocus />
          </ActionForm>
          {logoutButton}
        </Panel>
      </div>
    );
  }

  const enrollment = await pendingEnrollment();

  // Étape 1 : code d'enrôlement remis hors ligne. Le secret n'est généré et montré qu'après.
  if (!enrollment) {
    return (
      <div className="container-tn py-14">
        <Panel title="Activer la double authentification" className="max-w-xl">
          <p className="mb-5 text-sm text-tn-muted">
            L’espace administrateur donne accès aux données personnelles des inscrits. Saisissez le code d’enrôlement qui vous a été transmis
            (par téléphone ou en main propre) par la personne qui gère les accès. Il est valable 24 heures et ne sert qu’une fois.
          </p>
          <ActionForm action={startMfaEnrollment} submit="Continuer">
            <Field label="Code d’enrôlement" name="enrollCode" autoComplete="off" placeholder="XXXX-XXXX-XXXX" maxLength={20} required autoFocus />
          </ActionForm>
          {logoutButton}
        </Panel>
      </div>
    );
  }

  // Étape 2 : QR code (visible uniquement par ce navigateur), puis premier code.
  return (
    <div className="container-tn grid gap-6 py-14 lg:grid-cols-2">
      <Panel title="1. Associez une application d’authentification">
        <p className="text-sm text-tn-muted">
          Scannez ce QR code avec une application comme Aegis, Google Authenticator, Microsoft Authenticator ou 1Password. Il ne sera plus affiché une fois la double authentification activée.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={enrollment.qr} alt="QR code de configuration de la double authentification" width={220} height={220} className="mt-5 rounded-xl ring-1 ring-tn-navy/10" />
        <p className="mt-4 text-xs text-tn-muted">Saisie manuelle de la clé :</p>
        <p className="break-all font-mono text-sm text-tn-navy">{enrollment.secret.replace(/(.{4})/g, "$1 ").trim()}</p>
      </Panel>
      <Panel title="2. Saisissez le code affiché">
        <ActionForm action={verifyMfa} submit="Activer et continuer">
          <Field label="Code à 6 chiffres" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]*" maxLength={7} required autoFocus />
        </ActionForm>
        {logoutButton}
      </Panel>
    </div>
  );
}

export default function DoubleAuthentification() {
  return (
    <>
      <SimpleHero eyebrow="Administration" title="Double authentification" />
      <Suspense fallback={<div className="container-tn py-14 text-tn-muted">Chargement…</div>}>
        <Mfa />
      </Suspense>
    </>
  );
}
