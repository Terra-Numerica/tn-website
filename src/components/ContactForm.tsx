"use client";

import { useState } from "react";
import { Send } from "@/components/icons";
import { site } from "@/content/site";

const subjects = ["Visite scolaire", "Samedi en famille", "Événement d’entreprise", "Formation", "Partenariat / mécénat", "Presse", "Autre"];

/** Formulaire sans serveur : prépare un e-mail dans le logiciel de messagerie du visiteur. */
export function ContactForm() {
  const [subject, setSubject] = useState(subjects[0]);
  const field = "mt-2 w-full rounded-2xl bg-tn-paper px-4 py-3.5 text-tn-navy ring-1 ring-tn-navy/10 outline-none transition placeholder:text-tn-muted/70 focus:bg-white focus:ring-2 focus:ring-tn-blue";

  return (
    <form
      className="rounded-[2rem] bg-white p-6 ring-1 ring-tn-navy/10 sm:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const body = `${d.get("message")}\n\n— ${d.get("name")}${d.get("org") ? ` (${d.get("org")})` : ""}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`[${subject}] Demande via le site`)}&body=${encodeURIComponent(body)}`;
      }}
    >
      <fieldset>
        <legend className="text-sm font-semibold text-tn-navy">Votre demande concerne…</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {subjects.map((s) => (
            <button key={s} type="button" aria-pressed={subject === s} onClick={() => setSubject(s)} className={`rounded-full px-4 py-2 text-sm font-medium ring-1 transition ${subject === s ? "bg-tn-navy text-white ring-tn-navy" : "bg-white text-tn-muted ring-tn-navy/15 hover:text-tn-navy"}`}>
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-tn-navy">Nom<input required name="name" autoComplete="name" className={field} placeholder="Camille Martin" /></label>
        <label className="text-sm font-semibold text-tn-navy">Structure (facultatif)<input name="org" autoComplete="organization" className={field} placeholder="École, entreprise…" /></label>
      </div>
      <label className="mt-5 block text-sm font-semibold text-tn-navy">Message<textarea required name="message" rows={5} className={field} placeholder="Dites-nous tout : dates, nombre de personnes, envies…" /></label>
      <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-tn-yellow px-6 py-4 font-semibold text-tn-navy transition hover:bg-[#ffc933] sm:w-auto">
        Préparer mon e-mail <Send className="size-4" aria-hidden />
      </button>
      <p className="mt-3 text-xs text-tn-muted">Votre messagerie s’ouvre avec le message pré-rempli.</p>
    </form>
  );
}
