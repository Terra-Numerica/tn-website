"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./FooterPopover.module.css";

type Props = { label: string; children: ReactNode; align?: "start" | "end" };

/**
 * A `<details>` whose panel opens above its label. Works without JavaScript;
 * the effect only adds closing on Escape and on outside click.
 */
export function FooterPopover({ label, children, align = "start" }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = () => el.removeAttribute("open");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        close();
        el.querySelector("summary")?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (el.open && !el.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  return (
    <details ref={ref} className={styles.popover}>
      <summary className={styles.summary}>
        {label}
        <span className={styles.chevron} aria-hidden>▴</span>
      </summary>
      <div className={align === "end" ? `${styles.panel} ${styles.panelEnd}` : styles.panel}>{children}</div>
    </details>
  );
}
