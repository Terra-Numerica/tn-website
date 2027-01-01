import type { Metadata } from "next";
import { Briefcase } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { CardIcon, RowArrow, RowCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobs } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

// Applications have their own mailbox, apart from the general one (site.email).
const RECRUITMENT_EMAIL = "recrutement@terra-numerica.org";

export const metadata: Metadata = {
  title: "Offres d’emploi",
  description: "Les offres d’emploi de Terra Numerica : contrats à durée déterminée, apprentissage, candidatures spontanées.",
};

export default function Jobs() {
  const spontaneous = `mailto:${RECRUITMENT_EMAIL}?subject=Candidature%20spontan%C3%A9e`;
  return (
    <>
      <PageHero
        eyebrow="Offres d’emploi"
        title={<>Travailler à <span className={effects.textGradient}>Terra Numerica</span></>}
        intro={`Nous vous invitons à envoyer vos candidatures spontanées à ${RECRUITMENT_EMAIL}.`}
      >
        <Button href={spontaneous}>Candidature spontanée</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Nos offres" title="Postes ouverts et récemment pourvus" />
        <ul className={styles.list}>
          {jobs.map((j, i) => (
            <Reveal as="li" key={j.title} delay={i * 0.06}>
              <RowCard href={j.url} hover smallRadius fill>
                <CardIcon Icon={Briefcase} />
                <div className={styles.row}>
                  <div>
                    <p className={styles.meta}>{j.type}</p>
                    <h3 className={styles.title}>{j.title}</h3>
                    <p className={styles.text}>{j.detail}</p>
                  </div>
                  <span className={cx(styles.status, j.status === "Bientôt" && styles.statusSoon)}>{j.status}</span>
                </div>
                {j.url && <RowArrow centered />}
              </RowCard>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand id="join" title={<>Envie de nous rejoindre&nbsp;?<br /><span className={effects.textGradient}>Écrivez-nous.</span></>}>
        <Button href={spontaneous}>Candidature spontanée</Button>
        <Button href="/collective" variant="secondary">Devenir membre bénévole</Button>
      </CtaBand>
    </>
  );
}
