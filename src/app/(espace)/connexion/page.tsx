import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { login } from "@/actions/auth";
import { ActionForm } from "@/components/forms/ActionForm";
import { Field, Panel, SimpleHero } from "@/components/forms/Field";
import { getCurrentUser, safeNext } from "@/server/auth";

export const metadata: Metadata = { title: "Connexion" };

const notices: Record<string, string> = {
  verifie: "Adresse e-mail confirmée. Vous pouvez vous connecter.",
  reinitialise: "Mot de passe modifié. Connectez-vous avec le nouveau.",
};

async function LoginForm({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const next = safeNext(sp.suite);
  if (await getCurrentUser()) redirect(next);
  const notice = Object.keys(notices).find((k) => sp[k] === "1");
  return (
    <>
      {notice && (
        <p role="status" className="mb-5 rounded-2xl bg-[#ecfdf3] px-4 py-3 text-sm font-medium text-[#067647] ring-1 ring-[#abefc6]">
          {notices[notice]}
        </p>
      )}
      <ActionForm action={login} submit="Se connecter">
        <input type="hidden" name="next" value={next} />
        <Field label="Adresse e-mail" name="email" type="email" autoComplete="email" required />
        <Field label="Mot de passe" name="password" type="password" autoComplete="current-password" required />
      </ActionForm>
    </>
  );
}

export default function Connexion({ searchParams }: PageProps<"/connexion">) {
  return (
    <>
      <SimpleHero eyebrow="Mon compte" title="Connexion" intro="Connectez-vous pour réserver une session à Terra Numerica Sophia." />
      <div className="container-tn grid gap-6 py-14 lg:grid-cols-[1.2fr_1fr]">
        <Panel>
          <Suspense fallback={<p className="text-tn-muted">Chargement…</p>}>
            <LoginForm searchParams={searchParams} />
          </Suspense>
          <p className="mt-6 text-sm">
            <Link href="/mot-de-passe-oublie" className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4">
              Mot de passe oublié ?
            </Link>
          </p>
        </Panel>
        <Panel title="Pas encore de compte ?">
          <p className="text-tn-muted">Créez un compte en une minute pour réserver vos sessions et retrouver vos réservations.</p>
          <Link href="/inscription" className="mt-5 inline-block rounded-full bg-tn-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-tn-navy-2">
            Créer un compte
          </Link>
        </Panel>
      </div>
    </>
  );
}
