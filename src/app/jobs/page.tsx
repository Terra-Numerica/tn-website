import type { Metadata } from "next";
import { ArrowUpRight, Briefcase } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobs, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Offres d’emploi",
  description: "Les offres d’emploi de Terra Numerica : contrats à durée déterminée, apprentissage, candidatures spontanées.",
};

export default function Jobs() {
  const spontaneous = `mailto:${site.email}?subject=Candidature%20spontan%C3%A9e`;
  return (
    <>
      <PageHero
        eyebrow="Offres d’emploi"
        title={<>Travailler à <span className={effects.textGradient}>Terra Numerica</span></>}
        intro="Nous vous invitons à envoyer vos candidatures spontanées à contact@terra-numerica.org."
      >
        <Button href={spontaneous}>Candidature spontanée</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Nos offres" title="Postes ouverts et récemment pourvus" />
        <Reveal className={styles.board}>
          <ul className={styles.list}>
            {jobs.map((j) => (
              <li key={j.title} className={styles.row}>
                <div className={styles.main}>
                  <Briefcase className={styles.icon} aria-hidden />
                  <div>
                    <p className={styles.meta}>{j.type}</p>
                    {j.url ? (
                      <a href={j.url} target="_blank" rel="noopener noreferrer" className={styles.titleLink}>
                        {j.title}
                        <ArrowUpRight className={styles.titleLinkIcon} aria-hidden />
                      </a>
                    ) : (
                      <p className={styles.title}>{j.title}</p>
                    )}
                    <p className={styles.text}>{j.detail}</p>
                  </div>
                </div>
                <span
                  className={cx(styles.status, j.status === "Bientôt" && styles.statusSoon)}
                >
                  {j.status}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <CtaBand title={<>Envie de nous rejoindre ? <span className={effects.textGradient}>Écrivez-nous.</span></>}>
        <Button href={spontaneous}>Candidature spontanée</Button>
        <Button href="/collective" variant="secondary">Devenir membre bénévole</Button>
      </CtaBand>
    </>
  );
}
