import type { Metadata } from "next";
import { FileText } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { letterArchive } from "@/content/archives";
import { site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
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
      >
        <Button href={site.newsletterUrl}>S’abonner à la lettre</Button>
      </PageHero>

      <Section>
        <ul className={styles.letters}>
          {letterArchive.map((l, i) => {
            const latest = i === 0;
            return (
              <Reveal as="li" key={l.url} delay={(i % 4) * 0.04}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cx(styles.letter, latest && styles.letterLatest)}
                >
                  <FileText className={styles.letterIcon} aria-hidden />
                  {latest && <p className={styles.latestLabel}>Dernière lettre</p>}
                  <p className={styles.letterTitle}>{l.label}</p>
                  <span className={styles.letterAction}>
                    {l.url.endsWith(".pdf") ? "Lire le PDF →" : "Lire la lettre →"}
                  </span>
                </a>
              </Reveal>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
