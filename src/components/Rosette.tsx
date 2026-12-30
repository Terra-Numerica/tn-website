"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useSpring } from "motion/react";
import Link from "next/link";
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
  type Icon,
} from "@/components/icons";
import { domains, skills, type Domain, type DomainId } from "@/content/rosette";
import { site } from "@/content/site";
import { useCatalogAvailable } from "@/lib/activities/useActivities";
import { cx } from "@/lib/cx";
import { RosetteTraces } from "./RosetteTraces";
import effects from "@/styles/effects.module.css";
import styles from "./Rosette.module.css";

const icons: Record<DomainId, Icon> = {
  maths: Sigma,
  algorithms: Workflow,
  architecture: Cpu,
  ai: Brain,
  interdisciplinarity: Orbit,
  robotics: Bot,
  ethics: Scale,
};

// Geometry (viewBox units)
const R = { center: 86, skill0: 90, skill1: 124, dom0: 128, dom1: 198, th0: 202, th1: 252 };
const GAP = 0.6; // degrees between segments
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

export function Rosette() {
  const reduce = useReducedMotion();
  const desktop = useDesktop();
  const [selected, setSelected] = useState<string | null>(null);
  const [hoverDomain, setHoverDomain] = useState<string | null>(null);
  const [hoverTheme, setHoverTheme] = useState<string | null>(null);
  const catalog = useCatalogAvailable();
  const [rotation, setRotation] = useState(0);
  const spring = useSpring(0, { stiffness: 55, damping: 15 });
  // The rotation is written straight to the SVG: going through React state would
  // render the whole rosette at every frame, and each render makes motion
  // measure the page again.
  const ringRef = useRef<SVGGElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const [themeList, setThemeList] = useState<HTMLUListElement | null>(null);
  useMotionValueEvent(spring, "change", (angle) => {
    ringRef.current?.setAttribute("transform", `rotate(${f(angle)})`);
    ringRef.current?.querySelectorAll("[data-upright]").forEach((label) => {
      label.setAttribute("transform", `rotate(${f(-angle)})`);
    });
  });

  const sel = segs.find((s) => s.d.id === selected) ?? null;

  const selectFromWheel = (id: string | null) => {
    select(id);
    if (id && !desktop) setTimeout(() => document.getElementById("rosette-panel")?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
  };

  const select = (id: string | null) => {
    setSelected(id);
    setHoverTheme(null);
    const s = segs.find((x) => x.d.id === id);
    // The chosen domain rotates towards the panel: on the right (desktop) or at the bottom (mobile).
    const target = s ? (desktop ? 90 : 180) - s.mid : 0;
    const delta = ((((target - rotation) % 360) + 540) % 360) - 180;
    setRotation(rotation + delta);
    if (reduce) spring.jump(rotation + delta);
    else spring.set(rotation + delta);
  };

  // Coming back from the activities (`#domain-…`): show that domain again.
  useEffect(() => {
    const id = window.location.hash.replace("#domain-", "");
    if (!segs.some((s) => s.d.id === id)) return;
    const timer = setTimeout(() => {
      select(id);
      layoutRef.current?.scrollIntoView({ block: "start" });
    });
    return () => clearTimeout(timer);
    // On arrival only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const step = (dir: 1 | -1) => {
    const i = segs.findIndex((s) => s.d.id === selected);
    select(segs[(i + dir + segs.length) % segs.length].d.id);
  };

  // What the centre of the rosette shows
  const hovered = segs.find((s) => s.d.id === hoverDomain);
  const themeHovered = sel?.d.themes.find((t) => t.id === hoverTheme);
  const focusDomain = hovered ?? sel;

  return (
    <div ref={layoutRef} className={styles.layout}>
      {/* ───── Rosette ───── */}
      <div className={styles.chartColumn}>
        <div ref={chartRef} className={styles.chart}>
          <div className={styles.chartGlow} aria-hidden />
          <svg viewBox="-260 -260 520 520" className={styles.chartSvg} role="group" aria-label="Rosette thématique Terra Numerica">
            <defs>
              {skills.map((s, i) => {
                const a0 = i * 90 + 4;
                const a1 = (i + 1) * 90 - 4;
                const bottom = i === 1 || i === 2;
                return <path key={s.label} id={`skill-arc-${i}`} d={arcPath((R.skill0 + R.skill1) / 2, a0, a1, bottom)} />;
              })}
            </defs>

            {/* rotating rings: domains + themes */}
            <g ref={ringRef}>
              {segs.map((s) => {
                const isSel = s.d.id === selected;
                const dim = selected && !isSel;
                return (
                  <g key={s.d.id}>
                    {/* themes */}
                    {s.d.themes.map((t, j) => {
                      const a0 = s.a0 + j * unit;
                      const hot = hoverTheme === t.id;
                      return (
                        <motion.path
                          key={t.id}
                          d={sector(R.th0, hot ? R.th1 + 6 : R.th1, a0, a0 + unit)}
                          fill={hot ? s.d.color : s.d.tint}
                          initial={false}
                          animate={{ opacity: isSel ? 1 : 0.14 }}
                          transition={{ duration: 0.4, delay: isSel ? 0.15 + j * 0.05 : 0 }}
                          className={styles.clickable}
                          onClick={() => selectFromWheel(s.d.id)}
                          onMouseEnter={() => (isSel ? setHoverTheme(t.id) : setHoverDomain(s.d.id))}
                          onMouseLeave={() => (setHoverTheme(null), setHoverDomain(null))}
                        >
                          <title>{t.label}</title>
                        </motion.path>
                      );
                    })}
                    {/* domain */}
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
                      className={styles.focusable}
                    >
                      <motion.path
                        fill={s.d.color}
                        initial={false}
                        d={sector(R.dom0, isSel || hoverDomain === s.d.id ? R.dom1 + 4 : R.dom1, s.a0, s.a1)}
                        animate={{ opacity: dim ? 0.35 : 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <DomainLabel seg={s} />
                    </g>
                  </g>
                );
              })}
            </g>

            {/* skills ring (fixed) */}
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

            {/* centre */}
            <circle r={R.center} fill="#fff" />
            <circle r={R.center - 6} fill="none" stroke="url(#tn-core)" strokeWidth="2" strokeDasharray="2 5" />
            <linearGradient id="tn-core" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F9BB12" />
              <stop offset=".5" stopColor="#00A19A" />
              <stop offset="1" stopColor="#24A1EB" />
            </linearGradient>
          </svg>

          {/* Centre text (HTML for readability) */}
          <div className={styles.core}>
            <AnimatePresence mode="wait">
              <motion.div
                key={themeHovered?.id ?? focusDomain?.d.id ?? "motto"}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                {themeHovered ? (
                  <p className={styles.coreThemeLabel}>{themeHovered.label}</p>
                ) : focusDomain ? (
                  <>
                    <p className={styles.coreDomainName} style={{ color: focusDomain.d.color }}>
                      {focusDomain.d.label}
                    </p>
                    <p className={styles.coreCount}>{focusDomain.d.themes.length} thématiques</p>
                  </>
                ) : (
                  <>
                    <p className={styles.coreMotto}>
                      Les sciences du numérique <span className={effects.textGradient}>à portée de main&nbsp;!</span>
                    </p>
                    <p className={styles.coreHashtags}>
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
              className={styles.hint}
            >
              <MousePointerClick className={styles.hintIcon} aria-hidden />
              Cliquez sur un domaine pour découvrir ses ateliers
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* ───── Panel ───── */}
      <div id="rosette-panel" className={styles.panel} aria-live="polite">
        <AnimatePresence mode="wait">
          {!sel ? (
            <motion.div key="intro" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
              <p className={styles.eyebrow}>Notre offre d’ateliers</p>
              <h3 className={cx(styles.panelTitle, styles.introTitle)}>
                7 domaines, {total} thématiques,
                <br />
                <span className={effects.textGradient}>un seul principe : jouer pour comprendre.</span>
              </h3>
              <p className={styles.introText}>
                Des fondements aux applications et aux grands enjeux. Chaque atelier développe 4 compétences clés : communication,
                collaboration, créativité et esprit critique.
              </p>
              <ul className={styles.domainList}>
                {segs.map(({ d }) => {
                  const I = icons[d.id];
                  return (
                    <li key={d.id}>
                      <button
                        type="button"
                        onClick={() => select(d.id)}
                        onMouseEnter={() => setHoverDomain(d.id)}
                        onMouseLeave={() => setHoverDomain(null)}
                        className={cx(styles.domainButton, hoverDomain === d.id && styles.domainButtonActive)}
                        style={{ ["--accent" as string]: d.color }}
                      >
                        <span className={styles.swatch} style={{ background: d.color }}>
                          <I className={styles.swatchIcon} aria-hidden />
                        </span>
                        <span className={styles.domainText}>
                          <span className={styles.domainName}>{d.label}</span>
                          <span className={styles.domainCount}>{d.themes.length} thématiques</span>
                        </span>
                        <ArrowRight className={styles.domainArrow} aria-hidden />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ) : (
            <motion.div key={sel.d.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.35 }}>
              <div className={styles.detailHeader}>
                <button type="button" onClick={() => select(null)} className={styles.backButton}>
                  <ArrowLeft className={styles.smallIcon} aria-hidden /> Vue d’ensemble
                </button>
                <div className={styles.stepper}>
                  <button type="button" aria-label="Domaine précédent" onClick={() => step(-1)} className={styles.stepButton}>
                    <ArrowLeft className={styles.smallIcon} aria-hidden />
                  </button>
                  <button type="button" aria-label="Domaine suivant" onClick={() => step(1)} className={styles.stepButton}>
                    <ArrowRight className={styles.smallIcon} aria-hidden />
                  </button>
                </div>
              </div>

              <div className={styles.detailTitle}>
                {(() => {
                  const I = icons[sel.d.id];
                  return (
                    <span className={styles.domainBadge} style={{ background: sel.d.color }}>
                      <I className={styles.domainBadgeIcon} aria-hidden />
                    </span>
                  );
                })()}
                <div>
                  <h3 className={styles.panelTitle}>{sel.d.label}</h3>
                  <p className={styles.domainPitch}>{sel.d.pitch}</p>
                </div>
              </div>

              <ul ref={setThemeList} data-domain={sel.d.id} className={styles.themes}>
                {sel.d.themes.map((t, i) => (
                  <motion.li
                    key={t.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                    onMouseEnter={() => setHoverTheme(t.id)}
                    onMouseLeave={() => setHoverTheme(null)}
                    className={cx(styles.theme, hoverTheme === t.id && styles.themeActive)}
                    style={{ ["--accent" as string]: sel.d.color }}
                  >
                    <div className={styles.themeRow}>
                      <span className={styles.themeDot} style={{ background: sel.d.color }} aria-hidden />
                      <div className={styles.themeText}>
                        <p className={styles.themeName}>{t.label}</p>
                        <p className={styles.themePitch}>{t.pitch}</p>
                      </div>
                      {catalog ? (
                        <Link href={`/resources/activities/?theme=${t.id}`} className={styles.themeAsk}>
                          Voir les activités
                        </Link>
                      ) : (
                        <a
                          href={`mailto:${site.email}?subject=${encodeURIComponent(`Atelier ${t.label}`)}`}
                          className={styles.themeAsk}
                        >
                          Demander
                        </a>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ul>

              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(`Ateliers ${sel.d.label}`)}`}
                className={styles.workshopLink}
              >
                Organiser un atelier {sel.d.label} <ArrowRight className={styles.smallIcon} aria-hidden />
              </a>
              <p className={styles.note}>Pour une classe, une équipe ou un événement, chez nous ou chez vous.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* The list of the previous domain stays while it fades out: wait for the right one. */}
      {desktop && sel && themeList?.dataset.domain === sel.d.id && (
        <RosetteTraces
          key={sel.d.id}
          container={layoutRef}
          chart={chartRef}
          list={themeList}
          themes={sel.d.themes}
          // The selected domain turns to the right, its middle at 90°.
          angles={sel.d.themes.map((_, j) => 90 + (j + 0.5 - sel.d.themes.length / 2) * unit)}
          radius={(R.th1 + 9) / 520}
          color={sel.d.color}
          active={hoverTheme}
        />
      )}
    </div>
  );
}

/** Label of a domain, counter-rotated to stay horizontal. */
function DomainLabel({ seg }: { seg: Seg }) {
  const [x, y] = pt((R.dom0 + R.dom1) / 2, seg.mid);
  const I = icons[seg.d.id];
  const words = seg.d.short.split(" ");
  return (
    <g transform={`translate(${f(x)} ${f(y)})`} className={styles.passive}>
      <g data-upright>
        {/* A third line moves the whole label up to keep it centred. */}
        <g transform={words.length > 2 ? "translate(0 -6)" : undefined}>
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
      </g>
    </g>
  );
}
