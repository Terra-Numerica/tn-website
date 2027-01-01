"use client";

import { useState } from "react";
import { Send } from "@/components/icons";
import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import styles from "./ContactForm.module.css";

const subjects = ["Visite scolaire", "Stage", "Privatisation pour les particuliers", "Événement d’entreprise", "Formation", "Partenariat / mécénat", "Presse", "Autre"];

/** Serverless form: prepares an e-mail in the visitor's mail client. */
export function ContactForm() {
  const [subject, setSubject] = useState(subjects[0]);

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `${d.get("message")}\n\n— ${d.get("name")}${d.get("org") ? ` (${d.get("org")})` : ""}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[${subject}] Demande via le site`)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <fieldset>
        <legend className={styles.legend}>Votre demande concerne…</legend>
        <div className={styles.subjects}>
          {subjects.map((s) => (
            <button key={s} type="button" aria-pressed={subject === s} onClick={() => setSubject(s)} className={cx(styles.subject, subject === s && styles.subjectSelected)}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <div className={styles.fields}>
        <label className={styles.label}>Nom<input required name="name" autoComplete="name" className={styles.field} placeholder="Camille Martin" /></label>
        <label className={styles.label}>Structure (facultatif)<input name="org" autoComplete="organization" className={styles.field} placeholder="École, entreprise…" /></label>
      </div>
      <label className={cx(styles.label, styles.labelBlock)}>Message<textarea required name="message" rows={5} className={styles.field} placeholder="Dites-nous tout : dates, nombre de personnes, envies…" /></label>
      <button type="submit" className={styles.submit}>
        Préparer mon message <Send className={styles.submitIcon} aria-hidden />
      </button>
      <p className={styles.note}>Votre messagerie s’ouvre avec le message pré-rempli.</p>
    </form>
  );
}
