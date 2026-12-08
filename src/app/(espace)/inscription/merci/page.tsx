import type { Metadata } from "next";
import Link from "next/link";
import { MailCheck } from "lucide-react";
import { Panel, SimpleHero } from "@/components/forms/Field";

export const metadata: Metadata = { title: "Vérifiez vos e-mails" };

export default function Merci() {
  return (
    <>
      <SimpleHero eyebrow="Mon compte" title="Vérifiez vos e-mails" />
      <div className="container-tn py-14">
        <Panel className="max-w-2xl">
          <MailCheck className="size-8 text-tn-green" aria-hidden />
          {/* Message identique que l'adresse soit nouvelle ou déjà inscrite : on ne révèle pas quels comptes existent. */}
          <p className="mt-4 text-lg text-tn-navy">Si l’adresse indiquée est valide, vous allez recevoir un e-mail pour activer votre compte.</p>
          <p className="mt-3 text-tn-muted">Le lien est valable 48 heures. Pensez à vérifier vos courriers indésirables.</p>
          <Link href="/connexion" className="mt-6 inline-block rounded-full bg-tn-navy px-6 py-3 text-sm font-semibold text-white">
            Aller à la connexion
          </Link>
        </Panel>
      </div>
    </>
  );
}
