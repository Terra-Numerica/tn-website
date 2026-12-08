import { Plus } from "@/components/icons";
import { faqs } from "@/content/site";
import styles from "./Faq.module.css";

export function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className={styles.faq}>
      {items.map((f) => (
        <details key={f.q} className={styles.item}>
          <summary className={styles.question}>
            {f.q}
            <span className={styles.toggle}>
              <Plus className={styles.toggleIcon} aria-hidden />
            </span>
          </summary>
          <p className={styles.answer}>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
