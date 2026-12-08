import type { Metadata } from "next";
import { Mail, MapPin, Share2 } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { EmbedLite } from "@/components/YouTubeLite";
import { ContactForm } from "@/components/ContactForm";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pageMaps, site } from "@/content/site";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Contact et mentions légales",
  description: "Une question, une demande de visite, un partenariat ? Écrivez à l’équipe Terra Numerica.",
};

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact et mentions légales" title={<>Une question ? <span className={effects.textGradient}>Une demande ?</span></>} intro="Visite scolaire, événement d’entreprise, partenariat, presse : l’équipe vous répond rapidement." />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="space-y-4">
            {[
              { Icon: Mail, t: "E-mail", d: site.email, href: `mailto:${site.email}` },
              { Icon: MapPin, t: site.address.place, d: `${site.address.street}, ${site.address.city}`, href: site.address.mapsUrl },
            ].map(({ Icon, t, d, href }) => (
              <a key={t} href={href} className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-tn-navy/10 transition hover:ring-tn-navy/30" {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tn-navy text-tn-yellow"><Icon className="size-5" aria-hidden /></span>
                <span><span className="block font-semibold text-tn-navy">{t}</span><span className="text-tn-muted">{d}</span></span>
              </a>
            ))}
            <div className="flex gap-4 rounded-3xl bg-white p-6 ring-1 ring-tn-navy/10">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tn-navy text-tn-yellow"><Share2 className="size-5" aria-hidden /></span>
              <div>
                <p className="font-semibold text-tn-navy">Réseaux sociaux</p>
                <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                  {site.socials.map((s) => (
                    <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-tn-muted hover:text-tn-navy">{s.name}</a></li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
        <Reveal className="mt-12">
          <EmbedLite kind="map" src={pageMaps.sophia} title="Terra Numerica Sophia, 18 rue Frédéric Mistral, Valbonne" source="Google Maps" />
        </Reveal>
      </Section>
      <Section tone="white" id="legal-notice">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-tn-navy">Mentions légales</h2>
          <div className="mt-5 space-y-4 leading-relaxed text-tn-muted">
            <p>Terra Numerica est un consortium porté par le CNRS, Inria et Université Côte d’Azur. Contact : {site.email}.</p>
            <p><strong className="text-tn-navy">Données personnelles.</strong> Ce site ne dépose pas de cookie de suivi. Les vidéos YouTube ne sont chargées qu’après un clic (mode « nocookie »). Les messages envoyés par e-mail ne sont utilisés que pour répondre à votre demande, conformément au RGPD.</p>
            <p><strong className="text-tn-navy">Propriété intellectuelle.</strong> Les ressources Terra Numerica sont diffusées sous licence Creative Commons BY-NC-SA 4.0, sauf mention contraire. Le logo et la charte graphique restent la propriété de Terra Numerica.</p>
            <p>
              Voir aussi, sur le portail Terra Numerica :{" "}
              <a className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4" href="https://portail.terra-numerica.org/legal" target="_blank" rel="noopener noreferrer">conformité RGPD</a>{" "}
              et{" "}
              <a className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4" href="https://portail.terra-numerica.org/cookies" target="_blank" rel="noopener noreferrer">utilisation des cookies</a>.
            </p>
            <p className="text-sm">À compléter : directeur de la publication, hébergeur (Vercel Inc.) et éditeur.</p>
          </div>
        </div>
      </Section>
    </>
  );
}
