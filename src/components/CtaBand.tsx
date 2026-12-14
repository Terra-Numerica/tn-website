import type { ReactNode } from "react";
import { NetworkCanvas } from "./NetworkCanvas";
import { Reveal } from "./ui/Reveal";
import layout from "@/styles/layout.module.css";
import styles from "./CtaBand.module.css";
import { cx } from "@/lib/cx";

export function CtaBand({ id, title, text, children }: { id?: string; title: ReactNode; text?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className={cx(layout.container, styles.band)}>
      <Reveal>
        <div className={styles.panel}>
          <NetworkCanvas density={0.5} className={styles.canvas} />
          <div className={styles.glow} aria-hidden />
          <h2 className={styles.title}>{title}</h2>
          {text && <p className={styles.text}>{text}</p>}
          <div className={styles.actions}>{children}</div>
        </div>
      </Reveal>
    </section>
  );
}
