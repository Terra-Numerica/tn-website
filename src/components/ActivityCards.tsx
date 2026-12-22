import Link from "next/link";
import { PAGE_SIZE } from "@/lib/activities/client";
import { OPERATIONAL, type ActivitySummary } from "@/lib/activities/types";
import styles from "./Activities.module.css";

/** Result cards; `href` gives the address of the sheet of an activity. */
export function ActivityCards({ activities, href }: { activities: ActivitySummary[]; href: (activity: ActivitySummary) => string }) {
  return (
    <ul className={styles.list}>
      {activities.map((a) => (
        <li key={a.id}>
          <Link className={styles.item} href={href(a)}>
            <span className={styles.badges}>
              <span className={styles.badge}>{a.type.label}</span>
              {a.is_variant && <span className={styles.variantBadge}>{a.variant_of ? `Variante de ${a.variant_of.name}` : "Variante"}</span>}
              {a.status.code !== OPERATIONAL && <span className={styles.badge}>En préparation</span>}
            </span>
            <h2 className={styles.name}>{a.name}</h2>
            <p className={styles.summary}>{a.short_description}</p>
            {a.levels.length > 0 && <p className={styles.levels}>{a.levels.map((l) => l.label).join(" · ")}</p>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Links to the previous and next pages of a list of `total` activities; `href` gives the address of page `n`. */
export function Pager({ page, total, href, pageSize = PAGE_SIZE }: { page: number; total: number; href: (n: number) => string; pageSize?: number }) {
  if (total <= pageSize) return null;
  return (
    <nav className={styles.pager} aria-label="Pages">
      {page > 1 && <Link href={href(page - 1)}>← Précédent</Link>}
      <span>
        Page {page} / {Math.ceil(total / pageSize)}
      </span>
      {page * pageSize < total && <Link href={href(page + 1)}>Suivant →</Link>}
    </nav>
  );
}
