"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CalendarDays, Info, MapPin } from "@/components/icons";
import { calendar } from "@/content/site";
import { cx } from "@/lib/cx";
import { AudienceBadge } from "./ui/AudienceBadge";
import styles from "./CalendarBoard.module.css";

const filters = ["Tout", "Grand public", "Scolaires", "Pros"] as const;
type F = (typeof filters)[number];

export function CalendarBoard() {
  const [f, setF] = useState<F>("Tout");
  const months = useMemo(
    () =>
      calendar
        .map((m) => ({ ...m, events: m.events.filter((e) => f === "Tout" || e.audience === f || e.audience === "Tous") }))
        .filter((m) => m.events.length),
    [f],
  );

  return (
    <div>
      <div className={styles.filterBar}>
        <div role="group" aria-label="Filtrer par public" className={styles.filters}>
          {filters.map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={f === x}
              onClick={() => setF(x)}
              className={cx(styles.filter, f === x && styles.filterSelected)}
            >
              {f === x && <motion.span layoutId="calendar-pill" className={styles.filterPill} transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />}
              <span className={styles.filterLabel}>{x}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.months}>
        <AnimatePresence mode="popLayout">
          {months.map((m) => (
            <motion.section
              layout
              key={m.month}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={styles.month}
            >
              <header className={styles.monthHeader}>
                <h2 className={styles.monthTitle}>{m.month}</h2>
                {m.theme && <p className={styles.monthTheme}>{m.theme}</p>}
              </header>
              <ol className={styles.events}>
                {m.events.map((e) => (
                  <li key={e.title + e.date} className={styles.event}>
                    <span className={styles.eventDot} aria-hidden />
                    <article className={styles.eventCard}>
                      <AudienceBadge audience={e.audience} />
                      <h3 className={styles.eventTitle}>{e.title}</h3>
                      <p className={styles.eventMeta}>
                        <span className={styles.metaItem}><CalendarDays className={styles.metaIcon} aria-hidden />{e.label}</span>
                        {e.place && <span className={styles.metaItem}><MapPin className={styles.metaIcon} aria-hidden />{e.place}</span>}
                      </p>
                      {e.note && (
                        <p className={styles.note}>
                          <Info className={styles.noteIcon} aria-hidden />
                          {e.note}
                        </p>
                      )}
                    </article>
                  </li>
                ))}
              </ol>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
