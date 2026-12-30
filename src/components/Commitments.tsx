import { Section } from "./ui/Cards";
import { Reveal } from "./ui/Reveal";
import { sdgs } from "@/content/rosette";
import { values } from "@/content/site";
import { cx } from "@/lib/cx";
import styles from "./Commitments.module.css";

/** Terra Numerica's values and the sustainable development goals it works on. */
export function Commitments() {
  return (
    <Section>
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
            <p className={cx(styles.cardLabel, styles.sdgLabel)}>Le numérique engagé · Objectifs de développement durable de l’Organisation des Nations unies (ONU)</p>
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
    </Section>
  );
}
