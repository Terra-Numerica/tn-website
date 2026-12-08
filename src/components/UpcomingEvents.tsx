"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays, MapPin } from "@/components/icons";
import { calendar } from "@/content/site";
import { AudienceBadge } from "./ui/AudienceBadge";
import styles from "./UpcomingEvents.module.css";

/** Date de mise à jour du contenu, utilisée pour le rendu serveur. */
const CONTENT_DATE = "2026-11-26";

const all = calendar.flatMap((m) => m.events.map((e) => ({ ...e, theme: m.theme })));
const noop = () => () => {};
const upcoming = (from: string, n: number) => all.filter((e) => e.date >= from).slice(0, n);

export function UpcomingEvents({ count = 4 }: { count?: number }) {
  const today = useSyncExternalStore(
    noop,
    () => new Date().toISOString().slice(0, 10),
    () => CONTENT_DATE,
  );
  const events = upcoming(today, count);

  return (
    <ol className={styles.list}>
      {events.map((e) => {
        const d = new Date(e.date + "T12:00:00");
        return (
          <li key={e.date + e.title} className={styles.item}>
            <div className={styles.date}>
              <span className={styles.day}>{d.getDate()}</span>
              <span className={styles.month}>
                {d.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "")}
              </span>
            </div>
            <div className={styles.info}>
              <AudienceBadge audience={e.audience} />
              <h3 className={styles.title}>{e.title}</h3>
              <p className={styles.meta}>
                <span className={styles.metaItem}>
                  <CalendarDays className={styles.metaIcon} aria-hidden />
                  {e.label}
                </span>
                {e.place && (
                  <span className={styles.metaItem}>
                    <MapPin className={styles.metaIcon} aria-hidden />
                    {e.place}
                  </span>
                )}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
