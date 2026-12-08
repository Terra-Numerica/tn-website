import type { Metadata } from "next";
import Link from "next/link";
import { signup } from "@/actions/auth";
import { ActionForm } from "@/components/forms/ActionForm";
import { Field, Panel, SimpleHero } from "@/components/forms/Field";

export const metadata: Metadata = { title: "Créer un compte" };

export default function Inscription() {
  return (
    <>
      <SimpleHero eyebrow="Mon compte" title="Créer un compte" intro="Pour réserver une session et retrouver vos réservations." />
      <div className="container-tn py-14">
        <Panel className="max-w-2xl">
          <ActionForm action={signup} submit="Créer mon compte">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Prénom" name="firstName" autoComplete="given-name" maxLength={80} required />
              <Field label="Nom" name="lastName" autoComplete="family-name" maxLength={80} required />
            </div>
            <Field label="Adresse e-mail" name="email" type="email" autoComplete="email" maxLength={254} required />
            <Field
              label="Téléphone (facultatif)"
              name="phone"
              type="tel"
              autoComplete="tel"
              maxLength={20}
              hint="Uniquement pour vous prévenir en cas d’imprévu le jour de la séance."
            />
            <Field
              label="Mot de passe"
              name="password"
              type="password"
              autoComplete="new-password"
              minLength={12}
              maxLength={128}
              required
              hint="12 caractères minimum. Une phrase de passe est idéale."
            />
            <label className="flex items-start gap-3 text-sm text-tn-muted">
              <input type="checkbox" name="privacy" required className="mt-1 size-4 accent-tn-navy" />
              <span>
                J’ai lu la{" "}
                <Link href="/confidentialite" className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
                  politique de confidentialité
                </Link>{" "}
                et j’accepte que mes données soient utilisées pour gérer mes réservations.
              </span>
            </label>
          </ActionForm>
          <p className="mt-6 text-sm text-tn-muted">
            Déjà un compte ?{" "}
            <Link href="/connexion" className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
              Se connecter
            </Link>
          </p>
        </Panel>
      </div>
    </>
  );
}
