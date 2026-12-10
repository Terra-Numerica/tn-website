"use client";

import { fragments } from "@/lib/events/client";
import { useFragment } from "@/lib/events/useFragment";
import { cx } from "@/lib/cx";
import styles from "./EventSessions.module.css";

type Props = {
  /** tn-events event slug. */
  slug: string;
  /** Replaces the fragment's own message when no session is scheduled. */
  emptyText?: string;
  /** For a navy background. */
  dark?: boolean;
  className?: string;
};

/**
 * Upcoming sessions of one tn-events event: the fragment is inserted as is
 * (trusted, already escaped markup) and styled through its `tne-*` classes.
 */
export function EventSessions({ slug, emptyText, dark, className }: Props) {
  const state = useFragment(fragments.sessions(slug));
  const rootClass = cx(styles.sessions, dark && styles.dark, className);

  if (state.status === "loading") {
    return <div className={cx(rootClass, styles.placeholder)} aria-busy="true" aria-label="Chargement des sessions" />;
  }

  if (state.status === "error") {
    return (
      <p className={cx(rootClass, styles.message)}>
        Les sessions ne peuvent pas être affichées pour le moment.{" "}
        <a href={state.appUrl} target="_blank" rel="noopener" className={styles.messageLink}>
          Consulter les événements
        </a>
      </p>
    );
  }

  // The contract allows replacing the "no session" message, detected through its class.
  if (emptyText && state.html.includes("tne-sessions__empty")) {
    return <p className={cx(rootClass, styles.message)}>{emptyText}</p>;
  }

  return <div className={rootClass} dangerouslySetInnerHTML={{ __html: state.html }} />;
}
