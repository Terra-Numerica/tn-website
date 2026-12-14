import type { Metadata } from "next";
import Link from "next/link";
import { Award } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { RowCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { objectives, pageVideos, values } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";
import { typo } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Bienvenue à Terra Numerica",
  description: "Terra Numerica innove et agit pour la culture scientifique et l’éducation au numérique, de manière ludique et participative.",
};


export default function Project() {
  return (
    <>
      <PageHero
        eyebrow="Bienvenue à Terra Numerica"
        title={<>Innover et agir pour <span className={effects.textGradient}>l’éducation au numérique</span></>}
        intro="De manière ludique et participative, pour relever les défis de demain."
      >
        <Button href="/offers">Découvrir nos offres</Button>
        <Button href="/collective" variant="secondary">Rejoindre le collectif</Button>
      </PageHero>

      <Section>
        <div className={styles.split}>
          <div>
            <SectionHeading eyebrow="La fondation" title="Une fondation fédératrice" />
            <Reveal delay={0.1} className={styles.story}>
              <p>
                Terra Numerica est une fondation qui émane du <strong className={styles.strong}>CNRS</strong>, d’<strong className={styles.strong}>Inria</strong> et d’
                <strong className={styles.strong}>Université Côte d’Azur</strong>. Elle regroupe une cinquantaine de{" "}
                <Link className={effects.accentLink} href="/partners">partenaires et financeurs</Link> comme l’Éducation nationale, ainsi qu’une{" "}
                <Link className={effects.accentLink} href="/members">centaine de membres contributeurs</Link>.
                {" "}{typo("La Fondation Terra Numerica, sous l’égide de la Fondation Université Côte d’Azur, a été créée le 29 novembre 2026.")}
              </p>
              <p>
                Nous développons des <Link className={effects.accentLink} href="/resources">ressources ludiques</Link> qui favorisent la manipulation et
                l’interactivité, et une <Link className={effects.accentLink} href="/offers">offre pédagogique</Link> pour tous les publics et
                tous les niveaux : fondements, applications, enjeux, patrimoine informatique et métiers du numérique.
              </p>
              <p>
                Des centaines d’événements chaque année, et plus de{" "}
                <Link className={effects.accentLink} href="/key-figures">{typo("172 000 personnes")}</Link> sensibilisées ou formées.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <YouTubeLite id={pageVideos.project} title="Bienvenue à Terra Numerica" />
          </Reveal>
        </div>
      </Section>

      <Section tone="navy">
        <SectionHeading dark eyebrow="Nos valeurs" title="Ce qui nous anime" />
        <div className={styles.values}>
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08} className={styles.value}>
              <p className={cx(styles.valueTitle, effects.textGradient)}>{v.title}</p>
              <p className={styles.valueText}>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Nos objectifs" title="Quatre engagements" />
        <ol className={styles.objectives}>
          {objectives.map((o, i) => (
            <Reveal as="li" key={o.title} delay={(i % 2) * 0.08}>
              <RowCard hover fill>
                <span className={cx(styles.objectiveNumber, effects.textGradient)}>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className={styles.objectiveTitle}>{o.title}</h3>
                  <p className={styles.objectiveText}>{o.text}</p>
                </div>
              </RowCard>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section id="awards" flush="top">
        <Reveal>
          <div className={styles.awardFrame}>
            <div className={styles.award}>
              <span className={styles.awardIcon}><Award className={styles.awardIconSvg} aria-hidden /></span>
              <div>
                <p className={styles.awardLabel}>Distinction 2026</p>
                <h2 className={styles.awardTitle}>Prix Gilles Dowek de médiation en informatique</h2>
                <p className={styles.valueText}>Décerné par la Société informatique de France, en partenariat avec Inria et le CNRS.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <CtaBand title={<>Faites partie de <span className={effects.textGradient}>l’aventure</span></>}>
        <Button href="/collective">Rejoindre le collectif</Button>
        <Button href="/partners" variant="secondary">Devenir partenaire</Button>
      </CtaBand>
    </>
  );
}
