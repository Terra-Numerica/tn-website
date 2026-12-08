"use client";

import { useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Brain,
  Cpu,
  MousePointerClick,
  Orbit,
  Scale,
  Sigma,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { domains, skills, type Domain } from "@/content/rosace";
import { site } from "@/content/site";

const icons: Record<string, LucideIcon> = {
  maths: Sigma,
  algorithmes: Workflow,
  architecture: Cpu,
  ia: Brain,
  interdisciplinarite: Orbit,
  robotique: Bot,
  ethique: Scale,
};

// Géométrie (unités du viewBox)
const R = { center: 86, skill0: 90, skill1: 124, dom0: 128, dom1: 198, th0: 202, th1: 252 };
const GAP = 0.6; // degrés entre segments
const total = domains.reduce((n, d) => n + d.themes.length, 0);
const unit = 360 / total;

type Seg = { d: Domain; a0: number; a1: number; mid: number };
const segs: Seg[] = (() => {
  let a = 0;
  return domains.map((d) => {
    const a0 = a;
    a += d.themes.length * unit;
    return { d, a0, a1: a, mid: (a0 + a) / 2 };
  });
})();

const pt = (r: number, a: number) => {
  const rad = (a * Math.PI) / 180;
  return [r * Math.sin(rad), -r * Math.cos(rad)] as const;
};
const f = (n: number) => n.toFixed(2);

function sector(r0: number, r1: number, a0: number, a1: number, gap = GAP) {
  const s = a0 + gap / 2;
  const e = a1 - gap / 2;
  const large = e - s > 180 ? 1 : 0;
  const [x0, y0] = pt(r1, s);
  const [x1, y1] = pt(r1, e);
  const [x2, y2] = pt(r0, e);
  const [x3, y3] = pt(r0, s);
  return `M${f(x0)} ${f(y0)}A${r1} ${r1} 0 ${large} 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r0} ${r0} 0 ${large} 0 ${f(x3)} ${f(y3)}Z`;
}

function arcPath(r: number, a0: number, a1: number, reverse = false) {
  const [x0, y0] = pt(r, reverse ? a1 : a0);
  const [x1, y1] = pt(r, reverse ? a0 : a1);
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 0 ${reverse ? 0 : 1} ${f(x1)} ${f(y1)}`;
}

const mq = "(min-width: 1024px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(mq);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useDesktop = () => useSyncExternalStore(subscribe, () => window.matchMedia(mq).matches, () => true);

const onKey = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

export function Rosace() {
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const [selected, setSelected] = useState<string | null>(null);
  const [hoverDomain, setHoverDomain] = useState<string | null>(null);
  const [hoverTheme, setHoverTheme] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const [rotation, setRotation] = useState(0);
  const spring = useSpring(0, { stiffness: 55, damping: 15 });
  const [rot, setRot] = useState(0);
  useMotionValueEvent(spring, "change", setRot);

  const sel = segs.find((s) => s.d.id === selected) ?? null;

  const selectFromWheel = (id: string | null) => {
    select(id);
    if (id && !desktop) setTimeout(() => document.getElementById("rosace-panel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
  };

  const select = (id: string | null) => {
    setSelected(id);
    setHoverTheme(null);
    const s = segs.find((x) => x.d.id === id);
    // Le domaine choisi pivote vers le panneau : à droite (desktop) ou en bas (mobile).
    const target = s ? (desktop ? 90 : 180) - s.mid : 0;
    const delta = ((((target - rotation) % 360) + 540) % 360) - 180;
    setRotation(rotation + delta);
    if (reduce) spring.jump(rotation + delta);
    else spring.set(rotation + delta);
  };

  const step = (dir: 1 | -1) => {
    const i = segs.findIndex((s) => s.d.id === selected);
    select(segs[(i + dir + segs.length) % segs.length].d.id);
  };

  // Ce qu'affiche le cœur de la rosace
  const hovered = segs.find((s) => s.d.id === hoverDomain);
  const themeHovered = sel?.d.themes.find((t) => t.id === hoverTheme);
  const focusDomain = hovered ?? sel;

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-start lg:gap-14">
      {/* ───── Rosace ───── */}
      <div className="relative lg:sticky lg:top-24">
        <div className="mb-5 flex items-center justify-center gap-1 rounded-full bg-white p-1 text-sm font-semibold ring-1 ring-tn-navy/10 sm:mx-auto sm:w-max">
          {[
            { v: false, l: "Vue simple" },
            { v: true, l: "Vue complète" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              aria-pressed={full === o.v}
              onClick={() => setFull(o.v)}
              className={`relative flex-1 rounded-full px-5 py-2 transition sm:flex-none ${full === o.v ? "text-white" : "text-tn-muted hover:text-tn-navy"}`}
            >
              {full === o.v && <motion.span layoutId="rosace-mode" className="absolute inset-0 rounded-full bg-tn-navy" />}
              <span className="relative">{o.l}</span>
            </button>
          ))}
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <div className="absolute inset-[18%] rounded-full bg-tn-gradient opacity-25 blur-3xl" aria-hidden />
          <svg viewBox="-260 -260 520 520" className="relative h-full w-full overflow-visible" role="group" aria-label="Rosace thématique Terra Numerica">
            <defs>
              {skills.map((s, i) => {
                const a0 = i * 90 + 4;
                const a1 = (i + 1) * 90 - 4;
                const bottom = i === 1 || i === 2;
                return <path key={s.label} id={`skill-arc-${i}`} d={arcPath((R.skill0 + R.skill1) / 2, a0, a1, bottom)} />;
              })}
            </defs>

            {/* anneaux tournants : domaines + thématiques */}
            <g transform={`rotate(${f(rot)})`}>
              {segs.map((s) => {
                const isSel = s.d.id === selected;
                const dim = selected && !isSel;
                return (
                  <g key={s.d.id}>
                    {/* thématiques */}
                    {s.d.themes.map((t, j) => {
                      const a0 = s.a0 + j * unit;
                      const visible = full || isSel;
                      const hot = hoverTheme === t.id;
                      return (
                        <motion.path
                          key={t.id}
                          d={sector(R.th0, hot ? R.th1 + 6 : R.th1, a0, a0 + unit)}
                          fill={hot ? s.d.color : s.d.tint}
                          initial={false}
                          animate={{ opacity: visible ? (dim ? 0.25 : 1) : 0.14 }}
                          transition={{ duration: 0.4, delay: visible && isSel ? 0.15 + j * 0.05 : 0 }}
                          className="cursor-pointer"
                          onClick={() => selectFromWheel(s.d.id)}
                          onMouseEnter={() => (isSel ? setHoverTheme(t.id) : setHoverDomain(s.d.id))}
                          onMouseLeave={() => (setHoverTheme(null), setHoverDomain(null))}
                        >
                          <title>{t.label}</title>
                        </motion.path>
                      );
                    })}
                    {/* domaine */}
                    <g
                      role="button"
                      tabIndex={0}
                      aria-pressed={isSel}
                      aria-label={`${s.d.label} : ${s.d.themes.length} thématiques`}
                      onClick={() => selectFromWheel(isSel ? null : s.d.id)}
                      onKeyDown={onKey(() => selectFromWheel(isSel ? null : s.d.id))}
                      onMouseEnter={() => setHoverDomain(s.d.id)}
                      onMouseLeave={() => setHoverDomain(null)}
                      onFocus={() => setHoverDomain(s.d.id)}
                      onBlur={() => setHoverDomain(null)}
                      className="cursor-pointer outline-none [&:focus-visible>path]:stroke-tn-yellow [&:focus-visible>path]:stroke-[4]"
                    >
                      <motion.path
                        fill={s.d.color}
                        initial={false}
                        d={sector(R.dom0, isSel || hoverDomain === s.d.id ? R.dom1 + 4 : R.dom1, s.a0, s.a1)}
                        animate={{ opacity: dim ? 0.35 : 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <DomainLabel seg={s} rotation={rot} />
                    </g>
                  </g>
                );
              })}
            </g>

            {/* anneau compétences (fixe) */}
            {skills.map((s, i) => (
              <g key={s.label}>
                <path d={sector(R.skill0, R.skill1, i * 90, (i + 1) * 90, 0.8)} fill={s.color} />
                <text fontSize="12.5" fontWeight={600} fill={s.color === "#F9BB12" ? "#1A182D" : "#fff"} letterSpacing=".5">
                  <textPath href={`#skill-arc-${i}`} startOffset="50%" textAnchor="middle" dominantBaseline="central">
                    {s.label}
                  </textPath>
                </text>
              </g>
            ))}

            {/* cœur */}
            <circle r={R.center} fill="#fff" />
            <circle r={R.center - 6} fill="none" stroke="url(#tn-core)" strokeWidth="2" strokeDasharray="2 5" />
            <linearGradient id="tn-core" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F9BB12" />
              <stop offset=".5" stopColor="#00A19A" />
              <stop offset="1" stopColor="#24A1EB" />
            </linearGradient>
          </svg>

          {/* Texte du cœur (HTML pour la lisibilité) */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 grid w-[29%] -translate-x-1/2 -translate-y-1/2 place-items-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={themeHovered?.id ?? focusDomain?.d.id ?? "motto"}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                {themeHovered ? (
                  <p className="text-[clamp(0.6rem,2.4vw,0.95rem)] font-semibold leading-tight text-tn-navy">{themeHovered.label}</p>
                ) : focusDomain ? (
                  <>
                    <p className="text-[clamp(0.6rem,2.4vw,0.95rem)] font-bold leading-tight" style={{ color: focusDomain.d.color }}>
                      {focusDomain.d.label}
                    </p>
                    <p className="mt-1 text-[clamp(0.5rem,1.8vw,0.75rem)] text-tn-muted">{focusDomain.d.themes.length} thématiques</p>
                  </>
                ) : (
                  <>
                    <p className="text-[clamp(0.55rem,2.2vw,0.9rem)] font-bold leading-tight text-tn-navy">
                      Les sciences du numérique <span className="text-gradient">à portée de main&nbsp;!</span>
                    </p>
                    <p className="mt-1 hidden text-[clamp(0.5rem,1.5vw,0.68rem)] font-medium text-tn-green sm:block">
                      #DémarcheScientifique
                      <br />
                      #Compétences21eSiècle
                    </p>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {!selected && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 flex items-center justify-center gap-2 text-sm text-tn-muted"
            >
              <MousePointerClick className="size-4 text-tn-green" aria-hidden />
              Cliquez sur un domaine pour découvrir ses ateliers
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* ───── Panneau ───── */}
      <div id="rosace-panel" className="min-h-[28rem] scroll-mt-24" aria-live="polite">
        <AnimatePresence mode="wait">
          {!sel ? (
            <motion.div key="intro" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tn-green">Notre offre d’ateliers</p>
              <h3 className="mt-3 text-2xl font-bold leading-tight text-tn-navy sm:text-3xl">
                7 domaines, {total} thématiques,
                <br />
                <span className="text-gradient">un seul principe : jouer pour comprendre.</span>
              </h3>
              <p className="mt-4 leading-relaxed text-tn-muted">
                Des fondements aux applications et aux grands enjeux. Chaque atelier développe 4 compétences clés : communication,
                collaboration, créativité et esprit critique.
              </p>
              <ul className="mt-7 grid gap-2 sm:grid-cols-2">
                {segs.map(({ d }) => {
                  const I = icons[d.id];
                  return (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => select(d.id)}
                        onMouseEnter={() => setHoverDomain(d.id)}
                        onMouseLeave={() => setHoverDomain(null)}
                        className="group flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-tn-navy/10 transition hover:ring-tn-navy/30"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl text-white" style={{ background: d.color }}>
                          <I className="size-4" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-semibold leading-snug text-tn-navy">{d.label}</span>
                          <span className="text-xs text-tn-muted">{d.themes.length} thématiques</span>
                        </span>
                        <ArrowRight className="size-4 text-tn-muted transition group-hover:translate-x-0.5 group-hover:text-tn-navy" aria-hidden />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ) : (
            <motion.div key={sel.d.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
              <div className="flex items-center justify-between gap-3">
                <button type="button" onClick={() => select(null)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-tn-muted hover:text-tn-navy">
                  <ArrowLeft className="size-4" aria-hidden /> Vue d’ensemble
                </button>
                <div className="flex gap-1.5">
                  <button type="button" aria-label="Domaine précédent" onClick={() => step(-1)} className="grid size-9 place-items-center rounded-full bg-white ring-1 ring-tn-navy/10 hover:ring-tn-navy/30">
                    <ArrowLeft className="size-4" aria-hidden />
                  </button>
                  <button type="button" aria-label="Domaine suivant" onClick={() => step(1)} className="grid size-9 place-items-center rounded-full bg-white ring-1 ring-tn-navy/10 hover:ring-tn-navy/30">
                    <ArrowRight className="size-4" aria-hidden />
                  </button>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                {(() => {
                  const I = icons[sel.d.id];
                  return (
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl text-white shadow-lg" style={{ background: sel.d.color }}>
                      <I className="size-7" aria-hidden />
                    </span>
                  );
                })()}
                <div>
                  <h3 className="text-2xl font-bold leading-tight text-tn-navy sm:text-3xl">{sel.d.label}</h3>
                  <p className="mt-1 text-tn-muted">{sel.d.pitch}</p>
                </div>
              </div>

              <ul className="mt-7 grid gap-2.5">
                {sel.d.themes.map((t, i) => (
                  <motion.li
                    key={t.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    onMouseEnter={() => setHoverTheme(t.id)}
                    onMouseLeave={() => setHoverTheme(null)}
                    className="group rounded-2xl bg-white p-4 ring-1 ring-tn-navy/10 transition hover:ring-2"
                    style={{ ["--tw-ring-color" as string]: hoverTheme === t.id ? sel.d.color : undefined }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: sel.d.color }} aria-hidden />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-tn-navy">{t.label}</p>
                        <p className="mt-0.5 text-sm text-tn-muted">{t.pitch}</p>
                      </div>
                      <a
                        href={`mailto:${site.email}?subject=${encodeURIComponent(`Atelier ${t.label}`)}`}
                        className="shrink-0 self-center rounded-full px-3 py-1.5 text-xs font-semibold text-tn-navy ring-1 ring-tn-navy/15 transition hover:bg-tn-yellow hover:ring-tn-yellow"
                      >
                        Demander
                      </a>
                    </div>
                  </motion.li>
                ))}
              </ul>

              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Ateliers ${sel.d.label}`)}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-tn-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-tn-navy-3"
              >
                Organiser un atelier {sel.d.label} <ArrowRight className="size-4" aria-hidden />
              </a>
              <p className="mt-3 text-xs text-tn-muted">Pour une classe, une équipe ou un événement, chez nous ou chez vous.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Étiquette d'un domaine, contre-tournée pour rester horizontale. */
function DomainLabel({ seg, rotation }: { seg: Seg; rotation: number }) {
  const [x, y] = pt((R.dom0 + R.dom1) / 2, seg.mid);
  const I = icons[seg.d.id];
  const words = seg.d.short.split(" ");
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(-rotation)})`} className="pointer-events-none">
        <I x={-10} y={-24} width={20} height={20} color="#fff" strokeWidth={2} />
        <text y={10} textAnchor="middle" fontSize={Math.max(...words.map((w) => w.length)) > 11 ? 9.5 : 12} fontWeight={600} fill="#fff">
          {words.length > 1 && seg.d.short.length > 12 ? (
            words.map((w, i) => (
              <tspan key={i} x={0} dy={i === 0 ? 0 : 13}>
                {w}
              </tspan>
            ))
          ) : (
            seg.d.short
          )}
        </text>
    </g>
  );
}
