import Link from "next/link";
import type { ReactNode } from "react";
import type { Icon } from "@/components/icons";
import { ArrowRight, ArrowUpRight, Check } from "@/components/icons";
import { cx } from "@/lib/cx";
import { Reveal } from "./Reveal";
import layout from "@/styles/layout.module.css";
import styles from "./Cards.module.css";

export function FeatureCard({
  id,
  Icon,
  title,
  children,
  kicker,
  delay = 0,
}: {
  /** Anchor, for a direct link to the card. */
  id?: string;
  Icon?: Icon;
  title: ReactNode;
  children: ReactNode;
  kicker?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className={styles.fullHeight}>
      <article id={id} className={cx(styles.featureCard, Icon && styles.featureCardWithIcon)}>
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

/**
 * A FeatureCard that is a link as a whole: same layout and hover, plus an
 * action line. Site paths use next/link; other addresses open in a new tab.
 */
export function LinkCard({
  href,
  Icon,
  kicker,
  title,
  titleAs: Title = "h3",
  children,
  action,
  delay = 0,
}: {
  href: string;
  Icon?: Icon;
  kicker?: string;
  title: ReactNode;
  titleAs?: "h2" | "h3";
  children: ReactNode;
  action: string;
  delay?: number;
}) {
  const external = !href.startsWith("/");
  const ActionIcon = external ? ArrowUpRight : ArrowRight;
  const className = cx(styles.featureCard, styles.linkCard, Icon && styles.featureCardWithIcon);
  const content = (
    <>
      {Icon && (
        <span className={styles.cardIcon}>
          <Icon className={styles.cardIconSvg} aria-hidden />
        </span>
      )}
      {kicker && <p className={styles.cardKicker}>{kicker}</p>}
      <Title className={cx(styles.cardTitle, kicker && styles.cardTitleAfterKicker)}>{title}</Title>
      <div className={cx(styles.cardBody, styles.linkCardBody)}>{children}</div>
      <span className={cx(styles.cardAction, external && styles.cardActionExternal)}>
        {action} <ActionIcon className={styles.cardActionIcon} aria-hidden />
      </span>
      <span className={styles.cardBar} />
    </>
  );
  return (
    <Reveal delay={delay} className={styles.fullHeight}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {content}
        </a>
      ) : (
        <Link href={href} className={className}>
          {content}
        </Link>
      )}
    </Reveal>
  );
}

/**
 * A horizontal card for lists: leading picture or date, text, optional arrow.
 * Same surface and hover as FeatureCard. With `href`, the whole card is a link;
 * `hover` turns the effect on for a card made clickable some other way.
 */
export function RowCard({
  href,
  children,
  compact,
  smallRadius,
  fill,
  highlight,
  hover = Boolean(href),
}: {
  href?: string;
  children: ReactNode;
  /** Smaller radius and padding, for long lists of short items. */
  compact?: boolean;
  /** Smaller radius only, keeping the usual padding. */
  smallRadius?: boolean;
  /** Takes the full height of its grid cell, to line up neighbours. */
  fill?: boolean;
  /** Navy surface, for the one card to notice first. */
  highlight?: boolean;
  hover?: boolean;
}) {
  const className = cx(styles.rowCard, compact && styles.rowCardCompact, smallRadius && styles.rowCardSmallRadius, fill && styles.fullHeight, hover && styles.rowCardHover, highlight && styles.rowCardHighlight);
  const content = (
    <>
      {children}
      <span className={styles.cardBar} />
    </>
  );
  if (!href) return <div className={className}>{content}</div>;
  const newTab = href.startsWith("http") || href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={href} className={className} {...newTab}>
      {content}
    </a>
  );
}

/** The square pictogram of the cards. */
export function CardIcon({ Icon }: { Icon: Icon }) {
  return (
    <span className={cx(styles.cardIcon, styles.rowCardIcon)}>
      <Icon className={styles.cardIconSvg} aria-hidden />
    </span>
  );
}

/** Arrow of a RowCard leading to another site. */
export function RowArrow({ centered }: { centered?: boolean }) {
  return <ArrowUpRight className={cx(styles.rowArrow, centered && styles.rowArrowCentered)} aria-hidden />;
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
