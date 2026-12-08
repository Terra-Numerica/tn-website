import type { ReactNode } from "react";
import type { Icon } from "@/components/icons";
import { Check } from "@/components/icons";
import { Reveal } from "./Reveal";

export function FeatureCard({
  Icon,
  title,
  children,
  kicker,
  delay = 0,
}: {
  Icon?: Icon;
  title: ReactNode;
  children: ReactNode;
  kicker?: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <article className="group relative h-full overflow-hidden rounded-[1.75rem] bg-white p-7 ring-1 ring-tn-navy/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(26,24,45,0.4)] sm:p-8">
        {Icon && (
          <span className="grid size-12 place-items-center rounded-2xl bg-tn-navy text-tn-yellow transition duration-500 group-hover:bg-tn-gradient group-hover:text-white">
            <Icon className="size-5" aria-hidden />
          </span>
        )}
        {kicker && <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-tn-green">{kicker}</p>}
        <h3 className={`${kicker ? "mt-2" : "mt-5"} text-xl font-semibold leading-snug text-tn-navy`}>{title}</h3>
        <div className="mt-3 leading-relaxed text-tn-muted">{children}</div>
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-tn-gradient transition duration-500 group-hover:scale-x-100" />
      </article>
    </Reveal>
  );
}

export function CheckList({ items, dark }: { items: ReactNode[]; dark?: boolean }) {
  return (
    <ul className="grid gap-3">
      {items.map((it, i) => (
        <li key={i} className={`flex items-start gap-3 ${dark ? "text-white/85" : "text-tn-navy"}`}>
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tn-gradient">
            <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden />
          </span>
          <span className="leading-relaxed">{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      <div className="container-tn">{children}</div>
    </section>
  );
}
