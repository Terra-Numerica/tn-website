"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { Bot, Brain, Lock, Sparkles, Puzzle, Atom } from "@/components/icons";

/** dx/dy : direction (en px) vers laquelle l'étiquette s'éloigne quand on scrolle. */
const chips = [
  { label: "Intelligence artificielle", Icon: Brain, pos: "left-[-6%] top-[14%]", c: "text-tn-yellow", d: 0.9, dx: -140, dy: -90 },
  { label: "Robotique", Icon: Bot, pos: "right-[-4%] top-[6%]", c: "text-tn-blue", d: 1.05, dx: 130, dy: -120 },
  { label: "Cybersécurité", Icon: Lock, pos: "right-[-10%] top-[52%]", c: "text-tn-green", d: 1.2, dx: 170, dy: 10 },
  { label: "Algorithmes", Icon: Puzzle, pos: "left-[-12%] top-[60%]", c: "text-tn-blue", d: 1.35, dx: -170, dy: 30 },
  { label: "Quantique", Icon: Atom, pos: "left-[22%] bottom-[-4%]", c: "text-tn-yellow", d: 1.5, dx: -60, dy: 140 },
  { label: "Magie & maths", Icon: Sparkles, pos: "right-[10%] bottom-[2%]", c: "text-tn-green", d: 1.65, dx: 80, dy: 130 },
];

function Chip({
  chip,
  progress,
  reduce,
}: {
  chip: (typeof chips)[number];
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const { label, Icon, pos, c, d, dx, dy } = chip;
  const x = useTransform(progress, [0, 1], [0, dx]);
  const y = useTransform(progress, [0, 1], [0, dy]);
  const opacity = useTransform(progress, [0, 0.7], [1, 0]);
  return (
    <motion.div className={`absolute ${pos} hidden sm:block`} style={reduce ? undefined : { x, y, opacity }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4 + d, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-2 rounded-full bg-tn-navy-2/80 px-3.5 py-2 text-xs font-medium text-white shadow-xl ring-1 ring-white/10 backdrop-blur-md"
        >
          <Icon className={`size-4 ${c}`} aria-hidden />
          {label}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function HeroGlobe() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // 0 quand le globe est à sa place, 1 quand il a quitté le haut de l'écran.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.35", "end start"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  const globeRotate = useTransform(progress, [0, 1], [0, 140]);
  const globeScale = useTransform(progress, [0, 1], [1, 0.7]);
  const globeY = useTransform(progress, [0, 1], [0, 120]);
  const haloScale = useTransform(progress, [0, 1], [1, 1.5]);
  const haloOpacity = useTransform(progress, [0, 1], [0.4, 0.1]);
  const orbitsRotate = useTransform(progress, [0, 1], [0, -90]);
  const orbitsScale = useTransform(progress, [0, 1], [1, 1.25]);
  const orbitsOpacity = useTransform(progress, [0, 0.9], [1, 0]);

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[520px]">
      {/* halo */}
      <motion.div
        className="absolute inset-[12%] rounded-full bg-tn-gradient opacity-40 blur-3xl"
        style={reduce ? undefined : { scale: haloScale, opacity: haloOpacity }}
        aria-hidden
      />

      {/* orbites : rotation continue + rotation et ouverture pilotées par le scroll */}
      <motion.div
        className="absolute inset-0"
        style={reduce ? undefined : { rotate: orbitsRotate, scale: orbitsScale, opacity: orbitsOpacity }}
        aria-hidden
      >
        <svg viewBox="0 0 400 400" className="h-full w-full">
          <defs>
            <linearGradient id="orbit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F9BB12" />
              <stop offset=".5" stopColor="#00A19A" />
              <stop offset="1" stopColor="#24A1EB" />
            </linearGradient>
          </defs>
          <g className={reduce ? "" : "origin-center animate-spin-slow"} style={{ transformBox: "fill-box" }}>
            <ellipse cx="200" cy="200" rx="190" ry="190" fill="none" stroke="url(#orbit)" strokeOpacity=".25" strokeDasharray="2 8" />
          </g>
          <motion.g
            style={{ originX: "200px", originY: "200px" }}
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 28, ease: "linear", repeat: Infinity }}
          >
            <ellipse cx="200" cy="200" rx="165" ry="165" fill="none" stroke="url(#orbit)" strokeOpacity=".35" />
            <circle cx="365" cy="200" r="6" fill="#F9BB12" />
            <circle cx="35" cy="200" r="4" fill="#24A1EB" />
          </motion.g>
          <motion.g
            style={{ originX: "200px", originY: "200px" }}
            animate={reduce ? undefined : { rotate: -360 }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          >
            <ellipse cx="200" cy="200" rx="140" ry="140" fill="none" stroke="#fff" strokeOpacity=".08" />
            <circle cx="200" cy="60" r="5" fill="#00A19A" />
          </motion.g>
        </svg>
      </motion.div>

      {/* globe officiel : apparition, puis rotation / recul au scroll */}
      <motion.div
        className="absolute inset-[22%]"
        style={reduce ? undefined : { rotate: globeRotate, scale: globeScale, y: globeY }}
      >
        <motion.div
          className="h-full w-full"
          initial={reduce ? false : { scale: 0.6, opacity: 0, rotate: -25 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={reduce ? "" : "animate-float"}>
            <Image
              src="/brand/isotype-dark.svg"
              alt=""
              width={400}
              height={400}
              unoptimized
              priority
              className="h-full w-full drop-shadow-[0_30px_60px_rgba(36,161,235,0.35)]"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* étiquettes thématiques : s'éparpillent au scroll */}
      {chips.map((chip) => (
        <Chip key={chip.label} chip={chip} progress={progress} reduce={reduce} />
      ))}
    </div>
  );
}
