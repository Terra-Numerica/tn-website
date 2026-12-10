"use client";

import { motion } from "motion/react";
import { fragments } from "@/lib/events/client";
import { useFragment } from "@/lib/events/useFragment";
import styles from "./Agenda.module.css";

/**
 * Full agenda: the tn-events fragment is inserted as is (trusted, already escaped
 * markup) and styled through its `tne-*` classes in Agenda.module.css.
 */
export function Agenda() {
  const agenda = useFragment(fragments.agenda);

  return (
    <div className={styles.agenda} aria-busy={agenda.status === "loading"} aria-live="polite">
      {agenda.status === "loading" && <p className={styles.message}>Chargement de l’agenda…</p>}
      {agenda.status === "error" && (
        <p className={styles.message}>
          L’agenda ne peut pas être affiché pour le moment.{" "}
          <a href={agenda.appUrl} target="_blank" rel="noopener" className={styles.messageLink}>
            Consulter les événements et s’inscrire
          </a>
        </p>
      )}
      {agenda.status === "ready" && (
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
            Consulter les événements et s’inscrire
          </a>
        </p>
      </noscript>
    </div>
  );
}
