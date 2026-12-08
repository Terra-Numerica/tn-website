import type { ReactNode } from "react";
import { NetworkCanvas } from "./NetworkCanvas";
import { Eyebrow } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-tn-navy pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <NetworkCanvas density={0.6} className="opacity-60" />
      <div className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-tn-blue/20 blur-[120px]" aria-hidden />
      <div className="absolute -bottom-48 -left-40 -z-10 size-[30rem] rounded-full bg-tn-yellow/15 blur-[120px]" aria-hidden />
      <div className="container-tn relative">
        <Reveal className="max-w-4xl">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl">{intro}</p>}
          {children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
      </div>
    </section>
  );
}
