import type { ReactNode } from "react";
import type { Icon } from "@/components/icons";
import { Check } from "@/components/icons";
import { cx } from "@/lib/cx";
import { Reveal } from "./Reveal";
import layout from "@/styles/layout.module.css";
import styles from "./Cards.module.css";

export function FeatureCard({
  Icon,
  title,
  children,
  kicker,
  delay = 0,
}: {
  Icon?: Icon;
  title: ReactNode;
  children: ReactNode;
  kicker?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={styles.fullHeight}>
      <article className={styles.featureCard}>
        {Icon && (
          <span className={styles.cardIcon}>
            <Icon className={styles.cardIconSvg} aria-hidden />
          </span>
        )}
        {kicker && <p className={styles.cardKicker}>{kicker}</p>}
        <h3 className={cx(styles.cardTitle, kicker && styles.cardTitleAfterKicker)}>{title}</h3>
        <div className={styles.cardBody}>{children}</div>
        <span className={styles.cardBar} />
      </article>
    </Reveal>
  );
}

export function CheckList({ items, dark }: { items: ReactNode[]; dark?: boolean }) {
  return (
    <ul className={styles.checkList}>
      {items.map((it, i) => (
        <li key={i} className={cx(styles.checkItem, dark && styles.checkItemDark)}>
          <span className={styles.checkBadge}>
            <Check className={styles.checkIcon} strokeWidth={3} aria-hidden />
          </span>
          <span className={styles.checkText}>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/** `flush` removes the vertical padding on one side, to chain two sections without a gap. */
export function Section({ children, className, id, flush, tone }: { children: ReactNode; className?: string; id?: string; flush?: "top" | "bottom"; tone?: "white" | "navy" }) {
  return (
    <section id={id} className={cx(styles.section, flush === "top" && styles.flushTop, flush === "bottom" && styles.flushBottom, tone === "white" && styles.toneWhite, tone === "navy" && styles.toneNavy, className)}>
      <div className={layout.container}>{children}</div>
    </section>
  );
}
