import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Marquee.module.css";

export function Marquee({
  items,
  reverse,
  className,
  render,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
  render?: (item: string, i: number) => ReactNode;
}) {
  const list = [...items, ...items];
  return (
    <div className={cx(styles.marquee, className)}>
      <ul className={cx(styles.track, reverse && styles.trackReverse)}>
        {list.map((item, i) => (
          <li key={i} aria-hidden={i >= items.length}>
            {render ? render(item, i) : item}
          </li>
        ))}
      </ul>
    </div>
  );
}
