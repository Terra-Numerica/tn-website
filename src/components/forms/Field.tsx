import type { InputHTMLAttributes, ReactNode } from "react";

export const inputClass =
  "w-full rounded-2xl bg-white px-4 py-3 text-tn-navy ring-1 ring-tn-navy/15 outline-none transition placeholder:text-tn-muted/60 focus:ring-2 focus:ring-tn-blue";

export function Field({
  label,
  hint,
  name,
  ...props
}: { label: ReactNode; hint?: ReactNode; name: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-semibold text-tn-navy">{label}</span>
      <input name={name} className={inputClass} {...props} />
      {hint && <span className="text-xs text-tn-muted">{hint}</span>}
    </label>
  );
}

/** Carte blanche pour les formulaires et blocs de compte. */
export function Panel({ title, children, className = "" }: { title?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-[1.75rem] bg-white p-6 ring-1 ring-tn-navy/10 sm:p-8 ${className}`}>
      {title && <h2 className="mb-5 text-xl font-bold text-tn-navy">{title}</h2>}
      {children}
    </section>
  );
}

/** En-tête sobre pour les pages de compte et d'administration (pas d'animation, pas de vidéo). */
export function SimpleHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: ReactNode }) {
  return (
    <section className="bg-tn-navy pb-14 pt-32 text-white sm:pt-36">
      <div className="container-tn">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-tn-yellow">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-white/70">{intro}</p>}
      </div>
    </section>
  );
}
