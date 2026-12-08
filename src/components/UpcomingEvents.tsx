"use client";

import { useSyncExternalStore } from "react";
import { CalendarDays, MapPin } from "@/components/icons";
import { calendar, type CalendarEvent } from "@/content/site";

/** Date de mise à jour du contenu, utilisée pour le rendu serveur. */
const CONTENT_DATE = "2026-11-26";

const all = calendar.flatMap((m) => m.events.map((e) => ({ ...e, theme: m.theme })));
const noop = () => () => {};
const upcoming = (from: string, n: number) => all.filter((e) => e.date >= from).slice(0, n);

const badge: Record<CalendarEvent["audience"], string> = {
  "Grand public": "bg-tn-yellow/15 text-[#8a6400]",
  Scolaires: "bg-tn-green/12 text-[#00706b]",
  Pros: "bg-tn-blue/12 text-[#0f6aa3]",
  Tous: "bg-tn-navy/8 text-tn-navy",
};

export function UpcomingEvents({ count = 4 }: { count?: number }) {
  const today = useSyncExternalStore(
    noop,
    () => new Date().toISOString().slice(0, 10),
    () => CONTENT_DATE,
  );
  const events = upcoming(today, count);

  return (
    <ol className="grid gap-4 sm:grid-cols-2">
      {events.map((e) => {
        const d = new Date(e.date + "T12:00:00");
        return (
          <li
            key={e.date + e.title}
            className="group flex gap-5 rounded-3xl bg-white p-5 ring-1 ring-tn-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-25px_rgba(26,24,45,0.45)]"
          >
            <div className="grid w-16 shrink-0 place-items-center content-center rounded-2xl bg-tn-navy py-3 text-white">
              <span className="text-2xl font-bold leading-none">{d.getDate()}</span>
              <span className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-tn-yellow">
                {d.toLocaleDateString("fr-FR", { month: "short" }).replace(".", "")}
              </span>
            </div>
            <div className="min-w-0">
              <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge[e.audience]}`}>
                {e.audience}
              </span>
              <h3 className="mt-2 font-semibold leading-snug text-tn-navy">{e.title}</h3>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-tn-muted">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3.5" aria-hidden />
                  {e.label}
                </span>
                {e.place && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" aria-hidden />
                    {e.place}
                  </span>
                )}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
