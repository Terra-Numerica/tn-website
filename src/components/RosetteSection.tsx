import { Rosette } from "./Rosette";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { sdgs } from "@/content/rosette";
import { values } from "@/content/site";
import { cx } from "@/lib/cx";
import effects from "@/styles/effects.module.css";
import layout from "@/styles/layout.module.css";
import styles from "./RosetteSection.module.css";

export function RosetteSection({ withCommitments = true, id = "ateliers" }: { withCommitments?: boolean; id?: string }) {
  return (
    <section id={id} className={styles.section}>
      <div className={cx(styles.backdrop, effects.gridLines)} aria-hidden />
      <div className={layout.container}>
        <SectionHeading
          center
          eyebrow="La rosace Terra Numerica"
          title={<>Tout ce que l’on peut <span className={effects.textGradient}>explorer ensemble</span></>}
          intro="Découvrir · Explorer · Expérimenter. Des fondements aux applications et aux grands enjeux : choisissez un domaine, on vous montre les ateliers."
        />
        <Reveal className={styles.rosette}>
          <Rosette />
        </Reveal>

        {withCommitments && (
          <div className={styles.commitments}>
            <Reveal>
              <div className={cx(styles.card, styles.valuesCard)}>
                <p className={cx(styles.cardLabel, styles.valuesLabel)}>Nos valeurs</p>
                <ul className={styles.values}>
                  {values.map((v, i) => (
                    <li
                      key={v.title}
                      className={styles.value}
                      style={{ ["--accent" as string]: ["#F9BB12", "#00A19A", "#24A1EB", "#1A182D"][i] }}
                    >
                      <p className={styles.valueTitle}>{v.title}</p>
                      <p className={styles.valueText}>{v.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <div className={cx(styles.card, styles.sdgCard)}>
                <p className={cx(styles.cardLabel, styles.sdgLabel)}>Le numérique engagé · Objectifs de développement durable</p>
                <ul className={styles.sdgs}>
                  {sdgs.map((s) => (
                    <li key={s.n} className={styles.sdg}>
                      <span className={styles.sdgNumber} style={{ background: s.color }}>
                        {s.n}
                      </span>
                      <span>
                        <span className={styles.sdgTitle}>{s.label}</span>
                        <span className={styles.sdgText}>{s.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
