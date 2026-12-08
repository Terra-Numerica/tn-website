import type { Metadata } from "next";
import { CalendarRange, Compass, Microscope, Rocket, Shuffle, Sparkles, Trophy } from "@/components/icons";
import { PageHero } from "@/components/PageHero";
import { YouTubeLite } from "@/components/YouTubeLite";
import { CtaBand } from "@/components/CtaBand";
import { Button } from "@/components/ui/Button";
import { CheckList, FeatureCard, Section } from "@/components/ui/Cards";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { flagshipEvents, pagePlaylists, pageVideos, schoolModules, site } from "@/content/site";
import effects from "@/styles/effects.module.css";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Écoles & jeunes",
  description: "Visites, projets à l’année et stages de 3e et 2nde pour découvrir les sciences du numérique, de la primaire au supérieur.",
};

const moduleIcons = [Compass, Microscope, Rocket];

export default function Schools() {
  return (
    <>
      <PageHero
        eyebrow="Écoles & jeunes"
        title={<>La sortie scolaire dont vos élèves <span className={effects.textGradient}>parleront toute l’année</span></>}
        intro="De la primaire au supérieur, mais aussi pour les centres de loisirs et le périscolaire. Chez nous à Sophia Antipolis, ou directement dans votre établissement."
      >
        <Button href={`mailto:${site.email}?subject=Visite%20scolaire`}>Réserver une visite</Button>
        <Button href="#internships" variant="secondary">Stages de 3e et 2nde</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="3 formules" title="Du déclic au vrai projet" intro="Choisissez l’intensité. On adapte les thèmes et le niveau à votre classe." />
        <div className={styles.modules}>
          {schoolModules.map((m, i) => (
            <FeatureCard key={m.name} Icon={moduleIcons[i]} kicker={`Module ${m.name} · ${m.duration}`} title={m.title} delay={i * 0.08}>
              {m.text}
            </FeatureCard>
          ))}
        </div>
        <Reveal delay={0.1}>
          <div className={styles.combo}>
            <Shuffle className={styles.comboIcon} aria-hidden />
            <p className={styles.comboText}>
              <strong className={styles.comboStrong}>Option combinée :</strong> une demi-classe visite le site d’un partenaire le matin
              (par exemple Orange, sur les métiers du numérique) pendant que l’autre est chez nous, puis on inverse l’après-midi.
              Une journée, deux univers.
            </p>
          </div>
        </Reveal>
        <p className={styles.note}>
          Le module Expédition peut s’inscrire dans les dispositifs APERLA (Région Sud) ou Cordées de la réussite.
        </p>
        <Reveal className={styles.video}>
          <YouTubeLite playlist={pagePlaylists.schools} title="Terra Numerica avec les scolaires (liste de lecture)" />
        </Reveal>
      </Section>

      <Section id="internships" tone="white">
        <SectionHeading eyebrow="Stages d’observation" title="Une semaine dans les coulisses de la recherche" />
        <div className={styles.internships}>
          <Reveal>
            <article className={styles.gradeCard}>
              <p className={styles.gradeLabel}>Élèves de 3e</p>
              <h3 className={styles.gradeTitle}>Plongez au cœur des sciences du numérique</h3>
              <p className={styles.gradeText}>
                Trois sessions d’une semaine par an (environ 15 élèves), à Terra Numerica Sophia et au centre Inria d’Université Côte d’Azur.
              </p>
              <ul className={styles.sessions}>
                <li className={styles.session}><span>14–18 décembre 2026</span><span className={styles.sessionClosed}>Complet</span></li>
                <li className={styles.session}><span>15–19 février 2027</span><span className={styles.sessionOpen}>Ouvert</span></li>
              </ul>
              <p className={styles.gradeHours}>Lun., mar., jeu., ven. : 9h–16h · Mer. : 9h–12h</p>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className={cx(styles.gradeCard, styles.gradeCardDark)}>
              <p className={cx(styles.gradeLabel, styles.gradeLabelDark)}>Élèves de 2nde</p>
              <h3 className={cx(styles.gradeTitle, styles.gradeTitleDark)}>Une semaine sur mesure avec des entreprises</h3>
              <p className={cx(styles.gradeText, styles.gradeTextDark)}>
                Avec Airbus, SAP Labs France, Orange, Thales, Norsys, Kyndryl, Inria, le laboratoire I3S, 3IA Côte d’Azur et WHAT 06.
              </p>
              <div className={styles.benefits}>
                <CheckList
                  dark
                  items={[
                    "Rencontrer des pros des métiers du numérique",
                    "Mener un projet en mode ingénieur chez Airbus",
                    "Créativité, collaboration, esprit critique",
                    "Stages aussi avec les unités CNRS et le centre Inria",
                  ]}
                />
              </div>
              <p className={styles.gradeNote}>Offre 2026-2027 et candidatures : bientôt en ligne.</p>
            </article>
          </Reveal>
        </div>
        <Reveal className={styles.video}>
          <YouTubeLite id={pageVideos.internships} title="Les stages scolaires à Terra Numerica" />
        </Reveal>
      </Section>

      <Section>
        <SectionHeading eyebrow="Toute l’année" title="Nos grands rendez-vous scolaires" />
        <ol className={styles.events}>
          {flagshipEvents.map((e, i) => (
            <Reveal as="li" key={e.title} delay={(i % 3) * 0.06}>
              <div className={styles.event}>
                <span className={styles.eventWhen}>
                  <CalendarRange className={styles.smallIcon} aria-hidden /> {e.when}
                </span>
                <h3 className={styles.eventTitle}>{e.title}</h3>
                <p className={styles.eventText}>{e.where} · {e.text}</p>
              </div>
            </Reveal>
          ))}
          <Reveal as="li" delay={0.12}>
            <div className={styles.eventsMore}>
              <Trophy className={styles.mediumIcon} aria-hidden />
              <p className={styles.eventsMoreText}>Et des dizaines d’interventions dans les établissements de la région.</p>
            </div>
          </Reveal>
        </ol>
      </Section>

      <CtaBand title={<>On prépare la visite <span className={effects.textGradient}>ensemble</span> ?</>} text="Dites-nous le niveau, l’effectif et vos envies. On vous propose un parcours sur mesure.">
        <Button href={`mailto:${site.email}?subject=Visite%20scolaire`}>Contacter l’équipe</Button>
        <Button href="/resources" variant="secondary"><Sparkles className={styles.smallIcon} aria-hidden />Ressources pour la classe</Button>
      </CtaBand>
    </>
  );
}
