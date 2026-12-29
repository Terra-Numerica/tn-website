import type { Metadata } from "next";
import { FlaskConical, Globe2, Microscope } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { labGroups, pageVideos, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Lab Créativité Terra Numerica",
  description: "Le Lab Créativité oriente les développements scientifiques, pédagogiques et techniques menés dans les groupes de travail de Terra Numerica.",
};

export default function Lab() {
  return (
    <>
      <PageHero
        eyebrow="Lab Créativité"
        title={<>Le laboratoire où <span className={effects.textGradient}>naissent nos ateliers</span></>}
        intro="Le Lab Créativité oriente les développements scientifiques, pédagogiques et techniques menés dans les groupes de travail."
      >
        <Button href={`mailto:${site.email}?subject=Groupes%20de%20travail`}>Rejoindre un groupe</Button>
        <Button href="/resources" variant="secondary">Les ressources ludiques</Button>
      </PageHero>

      <Section>
        <h2 className={effects.srOnly}>Nos missions</h2>
        <div className={styles.groups}>
          <FeatureCard Icon={FlaskConical} title="Créer des ressources">
            Susciter et accompagner les projets : réflexion, conception, réalisation, expérimentation.
          </FeatureCard>
          <FeatureCard Icon={Microscope} title="Recherche participative" delay={0.08}>
            Des actions de recherche en sciences de l’éducation appliquées à la médiation scientifique.
          </FeatureCard>
          <FeatureCard Icon={Globe2} title="Partager les connaissances" delay={0.16}>
            Le développement du portail des ressources et le partage de connaissances.
          </FeatureCard>
        </div>
      </Section>

      <Section tone="white" id="working-groups">
        <div className={styles.split}>
          <div>
            <SectionHeading eyebrow={`${labGroups.length} groupes de travail`} title="Les groupes de travail actuels" />
            <Reveal delay={0.1} className={styles.video}>
              <YouTubeLite id={pageVideos.lab} title="Lab Créativité Terra Numerica" />
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <ul className={styles.keywords}>
              {labGroups.map((g) => (
                <li key={g} className={styles.keyword}>
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <CtaBand id="create-workshop" title={<>Un sujet qui vous passionne&nbsp;? <span className={effects.textGradient}>Créons l’atelier.</span></>}>
        <Button href={`mailto:${site.email}?subject=Groupes%20de%20travail`}>Écrire à l’équipe</Button>
      </CtaBand>
    </>
  );
}
