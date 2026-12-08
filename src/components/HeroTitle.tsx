"use client";

import { motion, useReducedMotion } from "motion/react";

const words = ["Le", "numérique,", "ça", "s’apprend"];

export function HeroTitle() {
  const reduce = useReducedMotion();
  return (
    <h1 className="text-[2.6rem] font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
      <span className="sr-only">Le numérique, ça s’apprend en jouant.</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className="mr-[0.25em] inline-block"
            initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.15 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        ))}
        <br />
        <motion.span
          className="relative inline-block text-gradient"
          initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          en jouant.
          <motion.svg
            viewBox="0 0 300 20"
            className="absolute -bottom-2 left-0 h-3 w-full sm:-bottom-3 sm:h-4"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M2 14 C 60 4, 140 4, 298 10"
              fill="none"
              stroke="#F9BB12"
              strokeWidth="4"
              strokeLinecap="round"
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.3, duration: 0.9, ease: "easeInOut" }}
            />
          </motion.svg>
        </motion.span>
      </span>
    </h1>
  );
}
