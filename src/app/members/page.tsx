import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageVideos, site } from "@/content/site";
import { cx } from "@/lib/cx";
import { typo } from "@/lib/typography";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Les membres passionnés",
  description: "Une centaine de membres portent Terra Numerica : chercheurs, enseignants, étudiants, ingénieurs, salariés d’entreprises, personnels de collectivité, membres d’associations et retraités.",
};

export default function Members() {
  return (
    <>
      <PageHero
        eyebrow="Le collectif"
        title={<>{typo("Les membres du collectif")} <span className={effects.textGradient}>Terra Numerica</span></>}
        intro="Chercheurs, enseignants, étudiants, ingénieurs… : une centaine de membres salariés ou bénévoles créent et animent nos ateliers."
      >
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Devenir membre</Button>
        <Button href="/collective" variant="secondary">Le collectif</Button>
      </PageHero>

      <Section>
        <SectionHeading
          title="Un collectif aux profils multiples"
          intro="Chercheurs, enseignants, étudiants, ingénieurs, salariés d’entreprises, personnels de collectivité, membres d’associations, retraités : une centaine de personnes, salariées ou bénévoles, créent et animent les ateliers de Terra Numerica."
        />
        <Reveal className={cx(layout.narrow, styles.video)}>
          <YouTubeLite id={pageVideos.members} title="Les membres du collectif Terra Numerica" />
        </Reveal>
      </Section>

      <CtaBand id="join" title={<>Envie de <span className={effects.textGradient}>vous impliquer</span>&nbsp;?</>} text="Écrivez-nous pour rejoindre le collectif.">
        <Button href={`mailto:${site.email}?subject=Rejoindre%20le%20collectif`}>Écrire à l’équipe</Button>
      </CtaBand>
    </>
  );
}
