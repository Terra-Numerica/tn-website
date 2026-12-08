"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CalendarDays, Info, MapPin } from "@/components/icons";
import { calendar, type CalendarEvent } from "@/content/site";

const filters = ["Tout", "Grand public", "Scolaires", "Pros"] as const;
type F = (typeof filters)[number];

const badge: Record<CalendarEvent["audience"], string> = {
  "Grand public": "bg-tn-yellow/15 text-[#8a6400]",
  Scolaires: "bg-tn-green/12 text-[#00706b]",
  Pros: "bg-tn-blue/12 text-[#0f6aa3]",
  Tous: "bg-tn-navy/8 text-tn-navy",
};

export function CalendarBoard() {
  const [f, setF] = useState<F>("Tout");
  const months = useMemo(
    () =>
      calendar
        .map((m) => ({ ...m, events: m.events.filter((e) => f === "Tout" || e.audience === f || e.audience === "Tous") }))
        .filter((m) => m.events.length),
    [f],
  );

  return (
    <div>
      <div className="sticky top-20 z-20 -mx-4 bg-tn-paper/85 px-4 py-3 backdrop-blur-lg sm:mx-0 sm:rounded-full sm:px-2">
        <div role="group" aria-label="Filtrer par public" className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
          {filters.map((x) => (
            <button
              key={x}
              type="button"
              aria-pressed={f === x}
              onClick={() => setF(x)}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${f === x ? "text-white" : "text-tn-muted hover:text-tn-navy"}`}
            >
              {f === x && <motion.span layoutId="calendar-pill" className="absolute inset-0 rounded-full bg-tn-navy" transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />}
              <span className="relative">{x}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-14">
        <AnimatePresence mode="popLayout">
          {months.map((m) => (
            <motion.section
              layout
              key={m.month}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 lg:grid-cols-[16rem_1fr]"
            >
              <header className="lg:sticky lg:top-40 lg:self-start">
                <h2 className="text-2xl font-bold text-tn-navy">{m.month}</h2>
                {m.theme && <p className="mt-1 inline-block rounded-full bg-tn-gradient px-3 py-1 text-xs font-semibold text-white">{m.theme}</p>}
              </header>
              <ol className="relative space-y-4 border-l-2 border-dashed border-tn-navy/10 pl-6">
                {m.events.map((e) => (
                  <li key={e.title + e.date} className="relative">
                    <span className="absolute -left-[33px] top-6 size-4 rounded-full border-4 border-tn-paper bg-tn-green" aria-hidden />
                    <article className="rounded-3xl bg-white p-6 ring-1 ring-tn-navy/10 transition hover:shadow-[0_20px_50px_-30px_rgba(26,24,45,0.5)]">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge[e.audience]}`}>{e.audience}</span>
                      <h3 className="mt-2 text-lg font-semibold text-tn-navy">{e.title}</h3>
                      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-tn-muted">
                        <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden />{e.label}</span>
                        {e.place && <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" aria-hidden />{e.place}</span>}
                      </p>
                      {e.note && (
                        <p className="mt-3 flex gap-2 rounded-2xl bg-tn-paper p-3 text-sm text-tn-navy">
                          <Info className="mt-0.5 size-4 shrink-0 text-tn-blue" aria-hidden />
                          {e.note}
                        </p>
                      )}
                    </article>
                  </li>
                ))}
              </ol>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
