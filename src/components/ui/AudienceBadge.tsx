import type { CalendarEvent } from "@/content/site";
import { cx } from "@/lib/cx";
import styles from "./AudienceBadge.module.css";

type Audience = CalendarEvent["audience"];

const variants: Record<Audience, string> = {
  "Grand public": styles.public,
  Scolaires: styles.schools,
  Pros: styles.professionals,
  Tous: styles.everyone,
};

/** Small colored label showing which audience an event is for. */
export function AudienceBadge({ audience }: { audience: Audience }) {
  return <span className={cx(styles.badge, variants[audience])}>{audience}</span>;
}
