import type { Metadata } from "next";
import { requestPasswordReset } from "@/actions/auth";
import { ActionForm } from "@/components/forms/ActionForm";
import { Field, Panel, SimpleHero } from "@/components/forms/Field";

export const metadata: Metadata = { title: "Mot de passe oublié" };

export default function MotDePasseOublie() {
  return (
    <>
      <SimpleHero eyebrow="Mon compte" title="Mot de passe oublié" intro="Indiquez votre adresse : nous vous enverrons un lien pour choisir un nouveau mot de passe." />
      <div className="container-tn py-14">
        <Panel className="max-w-xl">
          <ActionForm action={requestPasswordReset} submit="Envoyer le lien">
            <Field label="Adresse e-mail" name="email" type="email" autoComplete="email" required />
          </ActionForm>
        </Panel>
      </div>
    </>
  );
}
