import type { Metadata } from "next";
import { FlaskConical, Hammer, Scale } from "@/components/icons";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Commitments } from "@/components/Commitments";
import { RosetteSection } from "@/components/RosetteSection";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { FeatureCard, LinkCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { onlineGames, pageVideos, resources } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Ressources ludiques",
  description: "Manuel Galéjade, livret du Science Tour Terra Numerica, rosace des ateliers : des ressources libres pour découvrir le numérique.",
};

export default function Resources() {
  return (
    <>
      <PageHero
        eyebrow="Ressources ludiques"
        title={<><span className={effects.textGradient}>Nous partageons</span> tout ce que nous créons.</>}
        intro="Imaginées au sein du Lab Créativité, nos ressources ludiques permettent de découvrir, explorer et expérimenter le numérique : ses fondements, ses applications et usages, ses enjeux, ses métiers et son patrimoine."
      />

      <RosetteSection />

      <Section>
        <div className={styles.cards}>
          {resources.map((r, i) => (
            <LinkCard key={r.title} href={r.href} kicker={r.tag} title={r.title} titleAs="h2" action="Accéder" delay={i * 0.08}>
              {r.text}
            </LinkCard>
          ))}
          <LinkCard href={onlineGames.href} kicker={onlineGames.tag} title={onlineGames.title} titleAs="h2" action="Accéder" delay={resources.length * 0.08}>
            {onlineGames.text}
          </LinkCard>
        </div>
        <Reveal className={styles.video}>
          <YouTubeLite id={pageVideos.resources} title="Les ressources ludiques Terra Numerica" />
        </Reveal>
      </Section>

      <Section tone="white">
        <div className={styles.extras}>
          <FeatureCard Icon={Hammer} title="Trophée des Makers du numérique" kicker="Avec Telecom Valley · sponsor Orange">
            Chaque année, des équipes de 3 à 5 personnes conçoivent au SoFAB l’atelier de médiation de demain : IA, quantique, blockchain, santé, robotique, machine de Turing…{" "}
            <Link className={effects.accentLink} href="/resources/makers-trophy">En savoir plus</Link>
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

      <Commitments />

      <CtaBand id="create-with-us" title={<>Envie de <span className={effects.textGradient}>créer avec nous</span>&nbsp;?</>} text="Rejoignez un groupe de travail ou proposez votre propre atelier.">
        <Button href="/lab">Le Lab Créativité</Button>
        <Button href="/collective" variant="secondary">Rejoindre le collectif</Button>
      </CtaBand>
    </>
  );
}
