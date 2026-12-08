import type { Metadata } from "next";
import { ArrowUpRight, FlaskConical, Hammer, Scale } from "@/components/icons";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { RosetteSection } from "@/components/RosetteSection";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { pageVideos, resources, site } from "@/content/site";
import effects from "@/styles/effects.module.css";

export const metadata: Metadata = {
  title: "Ressources ludiques",
  description: "Portail des ressources, jeux en ligne, manuel Galéjade, livret du Science Tour, rosace des ateliers : des ressources libres pour découvrir le numérique.",
};

export default function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Ressources ludiques"
        title={<>Tout ce qu’on crée, <span className={effects.textGradient}>on le partage</span></>}
        intro="Créées au sein du Lab Créativité, nos ressources ludiques permettent de découvrir, explorer et expérimenter le numérique : ses fondements, ses applications et usages, ses enjeux, ses métiers et son patrimoine."
      >
        <Button href={site.portalUrl}>Ouvrir le portail</Button>
        <Button href={site.gamesUrl} variant="secondary">Jouer en ligne</Button>
      </PageHero>

      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {resources.map((r, i) => (
            <Reveal key={r.title} delay={(i % 2) * 0.08}>
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-white p-8 ring-1 ring-tn-navy/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(26,24,45,0.4)] sm:p-10">
                <span className="absolute -right-16 -top-16 size-48 rounded-full bg-tn-gradient opacity-10 blur-2xl transition group-hover:opacity-25" aria-hidden />
                <span className="self-start rounded-full bg-tn-paper px-3 py-1 text-xs font-semibold text-tn-green">{r.tag}</span>
                <h2 className="mt-5 text-2xl font-bold text-tn-navy">{r.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-tn-muted">{r.text}</p>
                <span className="mt-6 inline-flex items-center gap-1 font-semibold text-tn-navy">Accéder <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 mx-auto max-w-4xl">
          <YouTubeLite id={pageVideos.resources} title="Les ressources ludiques Terra Numerica" />
        </Reveal>
      </Section>

      <Section tone="white">
        <div className="grid gap-5 lg:grid-cols-3">
          <FeatureCard Icon={Hammer} title="Trophée des Makers du numérique" kicker="Avec Telecom Valley · sponsor Orange">
            Chaque année, des équipes de 3 à 5 personnes fabriquent au SoFAB l’atelier de médiation de demain : IA, quantique, blockchain, santé, robotique, machine de Turing…
          </FeatureCard>
          <FeatureCard Icon={FlaskConical} title="Le Lab Créativité" kicker="Recherche & création" delay={0.08}>
            Là où naissent nos ressources : conception, expérimentation, recherche participative en sciences de l’éducation appliquée à la médiation.{" "}
            <Link className="font-semibold text-tn-navy underline decoration-tn-yellow decoration-2 underline-offset-4" href="/lab">Découvrir le Lab</Link>
          </FeatureCard>
          <FeatureCard Icon={Scale} title="Licence libre" kicker="CC BY-NC-SA 4.0" delay={0.16}>
            Utilisez, adaptez et partagez nos ressources librement, hors usage commercial, en citant Terra Numerica. Les ateliers des partenaires peuvent avoir leur propre licence.
          </FeatureCard>
        </div>
      </Section>

      <RosetteSection />

      <CtaBand title={<>Envie de <span className={effects.textGradient}>créer avec nous</span> ?</>} text="Rejoignez un groupe de travail ou proposez votre propre atelier.">
        <Button href="/lab">Le Lab Créativité</Button>
        <Button href="/collective" variant="secondary">Rejoindre le collectif</Button>
      </CtaBand>
    </>
  );
}
