import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] ${
        dark ? "bg-white/8 text-tn-yellow ring-1 ring-white/10" : "bg-tn-navy/5 text-tn-green ring-1 ring-tn-navy/10"
      }`}
    >
      <span className="size-1.5 rounded-full bg-tn-gradient" aria-hidden />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark,
  center,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2
        className={`mt-4 text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl ${
          dark ? "text-white" : "text-tn-navy"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed text-pretty ${dark ? "text-white/70" : "text-tn-muted"}`}>{intro}</p>
      )}
    </Reveal>
  );
}
