import type { Metadata } from "next";
import { FilePdf } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { NewsletterSignup } from "@/components/NewsletterSignup";
import { RowArrow, RowCard, Section } from "@/components/ui/Cards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { letterArchive } from "@/content/archives";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import effects from "@/styles/effects.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "La lettre Terra Numerica",
  description: "Toutes les lettres d’information de Terra Numerica depuis décembre 2020.",
};

export default function NewsletterArchive() {
  return (
    <>
      <PageHero
        eyebrow="Médias"
        title={<>La lettre <span className={effects.textGradient}>Terra Numerica</span></>}
        intro={`Agenda, nouveaux ateliers, coulisses de la recherche : ${letterArchive.length} lettres depuis décembre 2020.`}
      />

      <Section tone="white" id="signup">
        <SectionHeading
          center
          eyebrow="Inscription"
          title="S’inscrire à la liste de diffusion"
          intro="Vous y recevrez la lettre Terra Numerica."
        />
        <NewsletterSignup src={site.newsletterFormUrl} />
      </Section>

      <Section>
        <div className={styles.letters}>
          {letterArchive.map((l, i) => {
            const latest = i === 0;
            return (
              <RowCard key={l.file} href={l.file} highlight={latest} smallRadius>
                <span className={cx(styles.letterIcon, latest && styles.latestIcon)} role="img" aria-label="Document PDF" title="Document PDF">
                  <FilePdf className={styles.letterIconSvg} />
                </span>
                <span className={styles.letterText}>
                  <span className={cx(styles.letterTitle, latest && styles.latestTitle)}>{l.label}</span>
                  {latest && <span className={styles.letterMeta}>Dernière lettre</span>}
                </span>
                <RowArrow centered />
              </RowCard>
            );
          })}
        </div>
      </Section>
    </>
  );
}
