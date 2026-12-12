"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, GraduationCap, Users, Briefcase, BookOpen } from "@/components/icons";
import { audiences, type AudienceId } from "@/content/site";
import { Button } from "./ui/Button";
import { cx } from "@/lib/cx";
import styles from "./AudienceTabs.module.css";

const icons: Record<AudienceId, typeof Users> = { schools: GraduationCap, families: Users, companies: Briefcase, teachers: BookOpen };
const accents: Record<AudienceId, string> = {
  schools: styles.accentSchools,
  families: styles.accentFamilies,
  companies: styles.accentCompanies,
  teachers: styles.accentTeachers,
};

export function AudienceTabs() {
  const [active, setActive] = useState(audiences[0].id);
  const a = audiences.find((x) => x.id === active)!;
  const Icon = icons[a.id];

  return (
    <div className={styles.tabs}>
      <div role="tablist" aria-label="Choisissez votre profil" className={styles.tabList}>
        {audiences.map((x) => {
          const I = icons[x.id];
          const selected = x.id === active;
          return (
            <button
              key={x.id}
              role="tab"
              id={`tab-${x.id}`}
              aria-selected={selected}
              aria-controls={`panel-${x.id}`}
              onClick={() => setActive(x.id)}
              className={cx(styles.tab, selected && styles.tabSelected)}
            >
              {selected && (
                <motion.span
                  layoutId="audience-pill"
                  className={styles.tabPill}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                />
              )}
              {selected && (
                <motion.span
                  layoutId="audience-tail"
                  className={styles.tabTail}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  aria-hidden
                />
              )}
              <I className={styles.tabIcon} aria-hidden />
              <span className={styles.tabLabel}>{x.label}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.panelFrame}>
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
            className={styles.panel}
          >
            <div>
              <div className={cx(styles.audienceIcon, accents[a.id])}>
                <Icon className={styles.audienceIconSvg} aria-hidden />
              </div>
              <h3 className={styles.title}>{a.title}</h3>
              <p className={styles.promise}>{a.promise}</p>
              <div className={styles.cta}>
                <Button href={a.cta.href} variant="dark">
                  {a.cta.label}
                </Button>
              </div>
            </div>
            <ul className={styles.points}>
              {a.points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.4 }}
                  className={styles.point}
                >
                  <span className={styles.pointBadge}>
                    <Check className={styles.pointIcon} strokeWidth={3} aria-hidden />
                  </span>
                  <span className={styles.pointText}>{p}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
