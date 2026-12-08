"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

const SPRING = { stiffness: 110, damping: 28, mass: 0.4 };

/**
 * Planète qui se lève dans le coin de la section quand on la traverse.
 * À placer dans une section `relative overflow-hidden`.
 */
export function PlanetRise({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, SPRING);

  const y = useTransform(p, [0, 0.5, 1], ["45%", "0%", "-25%"]);
  const rotate = useTransform(p, [0, 1], [-40, 160]);
  const scale = useTransform(p, [0, 0.5, 1], [0.8, 1, 1.08]);
  const opacity = useTransform(p, [0, 0.25, 0.85, 1], [0, 0.16, 0.16, 0]);
  const ringRotate = useTransform(p, [0, 1], [20, -60]);

  if (reduce) return null;

  return (
    <div
      ref={ref}
      className={`pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_95%)] ${className}`}
      aria-hidden
    >
      <motion.div
        className="absolute -right-40 top-[12%] size-[30rem] sm:-right-24 sm:size-[38rem]"
        style={{ y, rotate, scale, opacity }}
      >
        <Image src="/brand/isotype.svg" alt="" fill unoptimized className="object-contain" />
      </motion.div>
      <motion.div
        className="absolute -right-64 top-[calc(12%-6rem)] size-[42rem] rounded-full border border-dashed border-tn-navy/15 sm:-right-48 sm:size-[50rem]"
        style={{ y, rotate: ringRotate, opacity }}
      />
    </div>
  );
}

/**
 * Tracé d'orbite (coordonnées du viewBox 1200 × 600, étiré sur la section).
 * Il longe le haut de la section puis plonge dans la zone vide à droite du titre,
 * pour ne jamais passer sur le texte.
 */
const ORBIT = "M -60 60 C 250 20, 650 20, 880 90 S 1120 200, 1260 170";

/**
 * Orbite qui se dessine au fil du scroll, parcourue par une petite planète.
 * À placer dans une section sombre `relative isolate overflow-hidden`.
 */
export function PlanetOrbit() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  // Le trajet se fait pendant que le haut de la section traverse l'écran (de 90 % à 15 %).
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.15"] });
  const p = useSpring(scrollYProgress, SPRING);

  const point = (t: number) => {
    const path = pathRef.current;
    if (!path) return { x: -60, y: 60 };
    const len = path.getTotalLength();
    return path.getPointAtLength(Math.min(Math.max(t, 0), 1) * len);
  };
  const left = useTransform(p, (t) => `${(point(t).x / 1200) * 100}%`);
  const top = useTransform(p, (t) => `${(point(t).y / 600) * 100}%`);
  const rotate = useTransform(p, [0, 1], [0, 300]);
  const planetOpacity = useTransform(p, [0, 0.08, 1], [0, 1, 1]);

  if (reduce) return null;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 -z-10 hidden lg:block" aria-hidden>
      <svg viewBox="0 0 1200 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="orbit-trail" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#F9BB12" />
            <stop offset=".5" stopColor="#00A19A" />
            <stop offset="1" stopColor="#24A1EB" />
          </linearGradient>
        </defs>
        {/* orbite complète, discrète */}
        <path
          ref={pathRef}
          d={ORBIT}
          fill="none"
          stroke="#fff"
          strokeOpacity=".07"
          strokeDasharray="2 10"
          vectorEffect="non-scaling-stroke"
        />
        {/* trace parcourue */}
        <motion.path
          d={ORBIT}
          fill="none"
          stroke="url(#orbit-trail)"
          strokeOpacity=".55"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: p }}
        />
      </svg>

      <motion.div
        className="absolute size-14 -translate-x-1/2 -translate-y-1/2 sm:size-20"
        style={{ left, top, opacity: planetOpacity }}
      >
        <div className="absolute inset-[-40%] rounded-full bg-tn-gradient opacity-40 blur-2xl" />
        <motion.div className="relative h-full w-full" style={{ rotate }}>
          <Image
            src="/brand/isotype-dark.svg"
            alt=""
            fill
            unoptimized
            className="object-contain drop-shadow-[0_10px_30px_rgba(36,161,235,0.5)]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
