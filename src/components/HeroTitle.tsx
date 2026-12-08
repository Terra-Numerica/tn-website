"use client";

import { motion, useReducedMotion } from "motion/react";
import { cx } from "@/lib/cx";
import effects from "@/styles/effects.module.css";
import styles from "./HeroTitle.module.css";

const words = ["Le", "numérique,", "ça", "s’apprend"];

export function HeroTitle() {
  const reduce = useReducedMotion();
  return (
    <h1 className={styles.title}>
      <span className={effects.srOnly}>Le numérique, ça s’apprend en jouant.</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <motion.span
            key={i}
            className={styles.word}
            initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.15 + i * 0.09, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}
          </motion.span>
        ))}
        <br />
        <motion.span
          className={cx(styles.highlight, effects.textGradient)}
          initial={reduce ? false : { opacity: 0, y: 40, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.6, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          en jouant.
          <motion.svg
            viewBox="0 0 300 20"
            className={styles.underline}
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
