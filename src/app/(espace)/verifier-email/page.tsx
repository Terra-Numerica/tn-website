import type { Metadata } from "next";
import { Suspense } from "react";
import { confirmEmail } from "@/actions/auth";
import { ActionForm } from "@/components/forms/ActionForm";
import { Panel, SimpleHero } from "@/components/forms/Field";

export const metadata: Metadata = { title: "Confirmer mon adresse" };

async function ConfirmForm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { jeton } = await searchParams;
  const token = typeof jeton === "string" && /^[A-Za-z0-9_-]{43}$/.test(jeton) ? jeton : null;
  if (!token) return <p className="text-tn-muted">Lien invalide.</p>;
  // Confirmation par bouton (requête POST) plutôt qu'à l'ouverture du lien : une page ne modifie
  // jamais de données sur une simple requête GET.
  return (
    <ActionForm action={confirmEmail} submit="Confirmer mon adresse e-mail">
      <input type="hidden" name="token" value={token} />
    </ActionForm>
  );
}

export default function VerifierEmail({ searchParams }: PageProps<"/verifier-email">) {
  return (
    <>
      <SimpleHero eyebrow="Mon compte" title="Confirmer mon adresse e-mail" />
      <div className="container-tn py-14">
        <Panel className="max-w-xl">
          <Suspense fallback={<p className="text-tn-muted">Chargement…</p>}>
            <ConfirmForm searchParams={searchParams} />
          </Suspense>
        </Panel>
      </div>
    </>
  );
}
