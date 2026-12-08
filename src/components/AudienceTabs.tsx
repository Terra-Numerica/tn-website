"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, GraduationCap, Users, Briefcase, BookOpen } from "@/components/icons";
import { audiences } from "@/content/site";
import { Button } from "./ui/Button";

const icons = { ecoles: GraduationCap, familles: Users, entreprises: Briefcase, enseignants: BookOpen } as const;
const accents = {
  ecoles: "from-tn-yellow/30",
  familles: "from-tn-green/30",
  entreprises: "from-tn-blue/30",
  enseignants: "from-tn-yellow/25",
} as const;

export function AudienceTabs() {
  const [active, setActive] = useState(audiences[0].id);
  const a = audiences.find((x) => x.id === active)!;
  const Icon = icons[a.id as keyof typeof icons];

  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Choisissez votre profil" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
        {audiences.map((x) => {
          const I = icons[x.id as keyof typeof icons];
          const selected = x.id === active;
          return (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={selected}
              aria-controls={`panel-${x.id}`}
              onClick={() => setActive(x.id)}
              className={`relative flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                selected ? "text-tn-navy" : "text-tn-muted hover:text-tn-navy"
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="audience-pill"
                  className="absolute inset-0 rounded-full bg-white shadow-[0_8px_30px_-10px_rgba(26,24,45,0.35)] ring-1 ring-tn-navy/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              <I className="relative size-4" aria-hidden />
              <span className="relative">{x.label}</span>
            </button>
          );
        })}
      </div>

      <div className="relative mt-6 overflow-hidden rounded-[2rem] bg-white ring-1 ring-tn-navy/10">
        <AnimatePresence mode="wait">
          <motion.div
            key={a.id}
            role="tabpanel"
            id={`panel-${a.id}`}
            aria-labelledby={`tab-${a.id}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:p-14"
          >
            <div>
              <div className={`inline-grid size-14 place-items-center rounded-2xl bg-gradient-to-br ${accents[a.id as keyof typeof accents]} to-transparent`}>
                <Icon className="size-7 text-tn-navy" aria-hidden />
              </div>
              <h3 className="mt-6 text-2xl font-bold leading-tight text-tn-navy text-balance sm:text-3xl">{a.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-tn-muted sm:text-lg">{a.promise}</p>
              <div className="mt-8">
                <Button href={a.cta.href} variant="dark">
                  {a.cta.label}
                </Button>
              </div>
            </div>
            <ul className="grid content-center gap-3">
              {a.points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.4 }}
                  className="flex items-start gap-3 rounded-2xl bg-tn-paper p-4 ring-1 ring-tn-navy/5"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tn-gradient">
                    <Check className="size-3.5 text-white" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[15px] font-medium text-tn-navy">{p}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
