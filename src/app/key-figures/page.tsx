import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { YouTubeLite } from "@/components/YouTubeLite";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Cards";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pagePlaylists, stats } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";
import { typo } from "@/lib/typography";

export const metadata: Metadata = {
  title: "Terra Numerica en chiffres",
  description: typo("Depuis 2018, plus de 172 000 personnes sensibilisées ou formées aux sciences du numérique, dans plus de 288 lieux d’action."),
};

export default function KeyFigures() {
  return (
    <>
      <PageHero
        eyebrow="Terra Numerica en chiffres"
        title={<>Depuis 2018, <span className={effects.textGradient}>{typo("172 000 personnes")}</span> sensibilisées ou formées aux sciences du numérique</>}
        intro="Fondements, applications et usages, enjeux, métiers et patrimoine."
      />

      <Section>
        <dl className={styles.stats}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className={styles.stat}>
              <dt className={effects.srOnly}>{s.label}</dt>
              <dd>
                <Counter value={s.value} suffix={s.suffix} className={cx(styles.statValue, effects.textGradient)} />
                <p className={styles.statLabel}>{s.label}</p>
              </dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section tone="white">
        <div className={styles.split}>
          <SectionHeading
            eyebrow="Sur le terrain"
            title="En Région Sud et sur tout le territoire"
            intro="Terra Numerica participe à des événements en Région Sud et sur l’ensemble du territoire, avec plus de 288 lieux d’action différents."
          />
          <Reveal delay={0.1}>
            <YouTubeLite playlist={pagePlaylists.keyFigures} title="L’impact des actions Terra Numerica (liste de lecture)" />
          </Reveal>
        </div>
      </Section>

      <CtaBand title={<>Et si le prochain lieu, <span className={effects.textGradient}>c’était chez vous</span>&nbsp;?</>}>
        <Button href="/offers">Découvrir nos offres</Button>
        <Button href="/venues" variant="secondary">Nos Espaces de Culture Numérique</Button>
      </CtaBand>
    </>
  );
}
