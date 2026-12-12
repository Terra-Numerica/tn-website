"use client";

import { useMemo } from "react";
import { CalendarDays, MapPin } from "@/components/icons";
import { RowCard } from "@/components/ui/Cards";
import { readUpcoming } from "@/lib/events/agenda";
import { fragments } from "@/lib/events/client";
import { useFragment } from "@/lib/events/useFragment";
import styles from "./UpcomingEvents.module.css";

/** Next events of the tn-events agenda, as compact cards. */
export function UpcomingEvents({ count = 4 }: { count?: number }) {
  const agenda = useFragment(fragments.agenda);
  const events = useMemo(() => (agenda.status === "ready" ? readUpcoming(agenda.html, count) : []), [agenda, count]);

  if (agenda.status === "loading") {
    return (
      <ol className={styles.list} aria-busy="true" aria-label="Chargement des prochains événements">
        {Array.from({ length: count }, (_, i) => (
          <li key={i} className={styles.placeholder} />
        ))}
      </ol>
    );
  }

  if (agenda.status === "error" || events.length === 0) {
    return (
      <p className={styles.message}>
        {agenda.status === "error" ? "Les prochains événements ne peuvent pas être affichés pour le moment." : "Aucun événement n’est programmé actuellement."}{" "}
        <a href={agenda.appUrl} target="_blank" rel="noopener" className={styles.messageLink}>
          Consulter l’agenda des inscriptions
        </a>
      </p>
    );
  }

  return (
    <ol className={styles.list}>
      {events.map((e) => {
        const d = new Date(e.date + "T12:00:00");
        return (
          <li key={e.title + e.date} className={styles.item}>
            <RowCard hover={Boolean(e.registerUrl)} fill>
              <div className={styles.date} aria-hidden>
                <span className={styles.day}>{d.getDate()}</span>
                <span className={styles.month}>{d.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "")}</span>
              </div>
              <div className={styles.info}>
                <h3 className={styles.title}>
                  {e.registerUrl ? (
                    <a href={e.registerUrl} target="_blank" rel="noopener" className={styles.titleLink}>
                      {e.title}
                    </a>
                  ) : (
                    e.title
                  )}
                </h3>
                <p className={styles.meta}>
                  <span className={styles.metaItem}>
                    <CalendarDays className={styles.metaIcon} aria-hidden />
                    {e.when}
                  </span>
                  {e.where && (
                    <span className={styles.metaItem}>
                      <MapPin className={styles.metaIcon} aria-hidden />
                      {e.where}
                    </span>
                  )}
                </p>
                {e.statusLabel && <p className={styles.status}>{e.statusLabel}</p>}
              </div>
            </RowCard>
          </li>
        );
      })}
    </ol>
  );
}
