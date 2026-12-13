import type { Metadata } from "next";
import { FileHtml, FilePdf } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { EmbedLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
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
      >
        <Button href={site.newsletterUrl}>S’abonner à la lettre</Button>
      </PageHero>

      <Section tone="white">
        <SectionHeading center eyebrow="Inscription" title="Recevoir la lettre" />
        <div className={styles.signup}>
          <EmbedLite kind="form" src={site.newsletterFormUrl} title="Formulaire d’inscription à la lettre" source="Brevo" />
        </div>
      </Section>

      <Section>
        <div className={styles.letters}>
          {letterArchive.map((l, i) => {
            const latest = i === 0;
            const pdf = l.url.endsWith(".pdf");
            const formatName = pdf ? "Document PDF" : "Page web (HTML)";
            const FormatIcon = pdf ? FilePdf : FileHtml;
            return (
              <RowCard key={l.url} href={l.url} highlight={latest} smallRadius>
                <span className={cx(styles.letterIcon, latest && styles.latestIcon)} role="img" aria-label={formatName} title={formatName}>
                  <FormatIcon className={styles.letterIconSvg} />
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
