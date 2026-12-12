import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { Reveal } from "./Reveal";
import styles from "./SectionHeading.module.css";

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={cx(styles.eyebrow, dark && styles.eyebrowDark)}>
      <span className={styles.eyebrowDot} aria-hidden />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark,
  center,
  wide,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  center?: boolean;
  /** Lets a long title stay on one line on large screens. */
  wide?: boolean;
}) {
  return (
    <Reveal className={cx(styles.heading, center && styles.headingCentered, wide && styles.headingWide)}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className={cx(styles.title, dark && styles.titleDark)}>
        {title}
      </h2>
      {intro && <p className={cx(styles.intro, dark && styles.introDark)}>{intro}</p>}
    </Reveal>
  );
}
