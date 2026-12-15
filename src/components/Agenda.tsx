"use client";

import { motion } from "motion/react";
import { fragments } from "@/lib/events/client";
import { useFragment } from "@/lib/events/useFragment";
import { cx } from "@/lib/cx";
import styles from "./Agenda.module.css";

const texts = {
  agenda: {
    path: fragments.agenda,
    loading: "Chargement de l’agenda…",
    error: "L’agenda ne peut pas être affiché pour le moment.",
    link: "Consulter les événements et s’inscrire",
  },
  schools: {
    path: fragments.schools,
    loading: "Chargement des créneaux…",
    error: "Les créneaux ne peuvent pas être affichés pour le moment.",
    link: "Consulter les créneaux et s’inscrire",
    // Replaces the fragment's own message, which does not say that private events are left out.
    empty: "Aucun événement scolaire public n’est programmé actuellement.",
  },
};

/**
 * Agenda of the events open to all (default) or reserved for school classes:
 * the tn-events fragment is inserted as is (trusted, already escaped markup)
 * and styled through its `tne-*` classes in Agenda.module.css.
 */
export function Agenda({ variant = "agenda" }: { variant?: keyof typeof texts }) {
  const t = texts[variant];
  const agenda = useFragment(t.path);
  const emptyText = "empty" in t ? t.empty : undefined;
  // The contract marks the "nothing scheduled" case with its own class.
  const isEmpty = agenda.status === "ready" && !!emptyText && agenda.html.includes("tne-schools__empty");

  return (
    <div className={cx(styles.agenda, (isEmpty || agenda.status === "error") && styles.compact)} aria-busy={agenda.status === "loading"} aria-live="polite">
      {agenda.status === "loading" && <p className={styles.message}>{t.loading}</p>}
      {agenda.status === "error" && (
        <p className={styles.message}>
          {t.error}{" "}
          <a href={agenda.appUrl} target="_blank" rel="noopener" className={styles.messageLink}>
            {t.link}
          </a>
        </p>
      )}
      {isEmpty && <p className={styles.message}>{emptyText}</p>}
      {agenda.status === "ready" && !isEmpty && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          dangerouslySetInnerHTML={{ __html: agenda.html }}
        />
      )}
      <noscript>
        <p className={styles.message}>
          <a href={agenda.appUrl} className={styles.messageLink}>
            {t.link}
          </a>
        </p>
      </noscript>
    </div>
  );
}
