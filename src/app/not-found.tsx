import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { NetworkCanvas } from "@/components/NetworkCanvas";
import { cx } from "@/lib/cx";
import effects from "@/styles/effects.module.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section className={styles.page}>
      <NetworkCanvas className={styles.canvas} />
      <div className={styles.content}>
        <p className={cx(styles.code, effects.textGradient)}>404</p>
        <h1 className={styles.title}>Ce nœud n’est relié à rien…</h1>
        <p className={styles.text}>La page que vous cherchez n’existe pas (ou plus).</p>
        <div className={styles.action}><Button href="/">Retour à l’accueil</Button></div>
      </div>
    </section>
  );
}
