import type { ReactNode } from "react";
import { NetworkCanvas } from "./NetworkCanvas";
import { Eyebrow } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import layout from "@/styles/layout.module.css";
import styles from "./PageHero.module.css";
import { cx } from "@/lib/cx";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className={styles.hero}>
      <NetworkCanvas density={0.6} className={styles.canvas} />
      <div className={styles.glowBlue} aria-hidden />
      <div className={styles.glowYellow} aria-hidden />
      <div className={cx(layout.container, styles.content)}>
        <Reveal className={styles.text}>
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className={styles.title}>{title}</h1>
          {intro && <p className={styles.intro}>{intro}</p>}
          {children && <div className={styles.actions}>{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
