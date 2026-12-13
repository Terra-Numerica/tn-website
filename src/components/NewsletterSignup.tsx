"use client";

import { useState } from "react";
import { EmbedLite } from "@/components/YouTubeLite";
import { cx } from "@/lib/cx";
import effects from "@/styles/effects.module.css";
import styles from "./NewsletterSignup.module.css";

/**
 * Brevo signup form, loaded on click, with the privacy note shown along it. The
 * note is the one Brevo provides: update it here if theirs changes.
 */
export function NewsletterSignup({ src }: { src: string }) {
  const [shown, setShown] = useState(false);
  return (
    <div className={cx(styles.signup, shown && styles.withNote)}>
      {shown && (
        <aside className={styles.note} aria-label="Vos données">
          <h3 className={styles.noteTitle}>Vos données</h3>
          <p>
            Nous travaillons avec Brevo pour collecter vos données et vous envoyer nos communications. Dans ce cadre,
            Brevo agit sous notre responsabilité et selon nos instructions. Nous restons responsables de la manière dont
            vos données sont utilisées à cette fin.
          </p>
          <p>
            Brevo peut aussi, de son côté, utiliser certaines de ces données pour contribuer à la sécurité de la
            plateforme (par exemple, pour repérer des tentatives de fraude ou de piratage). Pour en savoir plus sur ce
            point, consultez{" "}
            <a className={effects.accentLink} href="https://www.brevo.com/fr/legal/privacypolicy/" target="_blank" rel="noopener noreferrer">
              la politique de confidentialité de Brevo
            </a>
            .
          </p>
        </aside>
      )}
      <div className={styles.form}>
        <EmbedLite kind="form" src={src} title="Formulaire d’inscription à la liste de diffusion" source="Brevo" onShow={() => setShown(true)} />
      </div>
    </div>
  );
}
