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
import styles from "./page.module.css";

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
        <div className={styles.cards}>
          {resources.map((r, i) => (
            <Reveal key={r.title} delay={(i % 2) * 0.08}>
              <a href={r.href} target="_blank" rel="noopener noreferrer" className={styles.card}>
                <span className={styles.cardGlow} aria-hidden />
                <span className={styles.cardTag}>{r.tag}</span>
                <h2 className={styles.cardTitle}>{r.title}</h2>
                <p className={styles.cardText}>{r.text}</p>
                <span className={styles.cardAction}>Accéder <ArrowUpRight className={styles.cardArrow} aria-hidden /></span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.video}>
          <YouTubeLite id={pageVideos.resources} title="Les ressources ludiques Terra Numerica" />
        </Reveal>
      </Section>

      <Section tone="white">
        <div className={styles.extras}>
          <FeatureCard Icon={Hammer} title="Trophée des Makers du numérique" kicker="Avec Telecom Valley · sponsor Orange">
            Chaque année, des équipes de 3 à 5 personnes fabriquent au SoFAB l’atelier de médiation de demain : IA, quantique, blockchain, santé, robotique, machine de Turing…
          </FeatureCard>
          <FeatureCard Icon={FlaskConical} title="Le Lab Créativité" kicker="Recherche & création" delay={0.08}>
            Là où naissent nos ressources : conception, expérimentation, recherche participative en sciences de l’éducation appliquée à la médiation.{" "}
            <Link className={effects.accentLink} href="/lab">Découvrir le Lab</Link>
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
