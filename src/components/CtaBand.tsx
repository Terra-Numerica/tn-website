import type { ReactNode } from "react";
import { NetworkCanvas } from "./NetworkCanvas";
import { Reveal } from "./ui/Reveal";

export function CtaBand({ title, text, children }: { title: ReactNode; text?: ReactNode; children: ReactNode }) {
  return (
    <section className="container-tn py-20 sm:py-28">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2.25rem] bg-tn-navy px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <NetworkCanvas density={0.5} className="opacity-50" />
          <div className="absolute inset-x-0 -bottom-40 -z-10 mx-auto h-72 w-[80%] rounded-full bg-tn-gradient opacity-30 blur-[100px]" aria-hidden />
          <h2 className="relative mx-auto max-w-3xl text-3xl font-bold leading-tight text-balance sm:text-5xl">{title}</h2>
          {text && <p className="relative mx-auto mt-5 max-w-2xl text-lg text-white/70">{text}</p>}
          <div className="relative mt-9 flex flex-wrap justify-center gap-3">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}
