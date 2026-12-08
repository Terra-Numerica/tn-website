import type { Metadata } from "next";
import { Suspense } from "react";
import { resetPassword } from "@/actions/auth";
import { ActionForm } from "@/components/forms/ActionForm";
import { Field, Panel, SimpleHero } from "@/components/forms/Field";

export const metadata: Metadata = { title: "Nouveau mot de passe" };

async function ResetForm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { jeton } = await searchParams;
  const token = typeof jeton === "string" && /^[A-Za-z0-9_-]{43}$/.test(jeton) ? jeton : null;
  if (!token) return <p className="text-tn-muted">Lien invalide. Faites une nouvelle demande depuis « Mot de passe oublié ».</p>;
  // Le jeton n'est vérifié et consommé qu'à l'envoi du formulaire (pas au simple affichage :
  // les antivirus de messagerie qui ouvrent les liens ne le « brûlent » pas).
  return (
    <ActionForm action={resetPassword} submit="Enregistrer le nouveau mot de passe">
      <input type="hidden" name="token" value={token} />
      <Field label="Nouveau mot de passe" name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required hint="12 caractères minimum." />
      <Field label="Confirmez le mot de passe" name="confirm" type="password" autoComplete="new-password" required />
    </ActionForm>
  );
}

export default function Reinitialiser({ searchParams }: PageProps<"/reinitialiser-mot-de-passe">) {
  return (
    <>
      <SimpleHero eyebrow="Mon compte" title="Choisir un nouveau mot de passe" intro="Toutes vos sessions ouvertes seront fermées." />
      <div className="container-tn py-14">
        <Panel className="max-w-xl">
          <Suspense fallback={<p className="text-tn-muted">Chargement…</p>}>
            <ResetForm searchParams={searchParams} />
          </Suspense>
        </Panel>
      </div>
    </>
  );
}
