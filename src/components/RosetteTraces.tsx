"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";
import { cx } from "@/lib/cx";
import styles from "./RosetteTraces.module.css";

const CORNER = 8;
/** Below this room between the wheel and the list, the traces are not drawn. */
const MIN_ROOM = 32;

type Point = { x: number; y: number };

/** Position of an element in one of its ancestors, ignoring CSS transforms (entrance animations). */
function offsetIn(element: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let e: HTMLElement | null = element; e && e !== ancestor; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y };
}

/** Horizontal, vertical at `channel`, horizontal again, with rounded corners. */
function trace(from: Point, to: Point, channel: number) {
  const dy = to.y - from.y;
  if (Math.abs(dy) < 2) return `M${from.x} ${from.y}L${to.x} ${to.y}`;
  const r = Math.min(CORNER, Math.abs(dy) / 2, channel - from.x, to.x - channel);
  const down = Math.sign(dy);
  return [
    `M${from.x} ${from.y}`,
    `H${channel - r}`,
    `Q${channel} ${from.y} ${channel} ${from.y + down * r}`,
    `V${to.y - down * r}`,
    `Q${channel} ${to.y} ${channel + r} ${to.y}`,
    `H${to.x}`,
  ].join("");
}

/**
 * Printed circuit traces from the outer sectors of the wheel to the blocks of
 * the list, for the selected domain. The positions follow the page: the wheel
 * is sticky, so they change with the scroll as well as with the size.
 */
export function RosetteTraces({
  container,
  chart,
  list,
  themes,
  angles,
  radius,
  color,
  active,
}: {
  /** Positioned ancestor of both the wheel and the list, over which to draw. */
  container: RefObject<HTMLDivElement | null>;
  /** Square box of the wheel. */
  chart: RefObject<HTMLDivElement | null>;
  /** One child per theme, in the same order. */
  list: HTMLElement;
  themes: readonly { id: string }[];
  /** Angle of each sector once the wheel has turned, in degrees clockwise from the top. */
  angles: number[];
  /** Where a trace starts, as a fraction of the width of the wheel. */
  radius: number;
  color: string;
  active: string | null;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const key = angles.join();

  useLayoutEffect(() => {
    const root = container.current;
    const wheel = chart.current;
    if (!root || !wheel || !svg.current) return;
    const drawing = svg.current;

    const draw = () => {
      const base = root.getBoundingClientRect();
      const box = wheel.getBoundingClientRect();
      const center = { x: box.left - base.left + box.width / 2, y: box.top - base.top + box.height / 2 };
      const starts = key.split(",").map((angle) => {
        const rad = (Number(angle) * Math.PI) / 180;
        return { x: center.x + radius * box.width * Math.sin(rad), y: center.y - radius * box.width * Math.cos(rad) };
      });
      const ends = [...list.children].map((item) => {
        const { x, y } = offsetIn(item as HTMLElement, root);
        return { x, y: y + (item as HTMLElement).offsetHeight / 2 };
      });
      if (ends.length !== starts.length) return;

      const low = Math.max(...starts.map((p) => p.x)) + 8;
      const high = Math.min(...ends.map((p) => p.x)) - 10;
      drawing.style.visibility = high - low + 18 < MIN_ROOM ? "hidden" : "";

      // Traces never cross if, going up, the topmost turns first, and going
      // down, the lowest one.
      const up = ends.map((_, i) => i).filter((i) => ends[i].y < starts[i].y);
      const down = ends.map((_, i) => i).filter((i) => ends[i].y >= starts[i].y).reverse();
      for (const group of [up, down]) {
        group.forEach((i, rank) => {
          const channel = low + ((high - low) * (rank + 1)) / (group.length + 1);
          const [path, first, last] = drawing.children[i].children;
          path.setAttribute("d", trace(starts[i], ends[i], channel));
          first.setAttribute("cx", String(starts[i].x));
          first.setAttribute("cy", String(starts[i].y));
          last.setAttribute("cx", String(ends[i].x));
          last.setAttribute("cy", String(ends[i].y));
        });
      }
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    draw();
    const observer = new ResizeObserver(schedule);
    for (const element of [root, wheel, list]) observer.observe(element);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
    };
  }, [container, chart, list, key, radius]);

  return (
    <svg ref={svg} className={styles.traces} style={{ color }} aria-hidden>
      {themes.map((t) => (
        <g key={t.id} className={cx(styles.trace, active === t.id && styles.active)}>
          <path pathLength={1} className={styles.line} />
          <circle r={3.5} className={styles.pad} />
          <circle r={3.5} className={styles.pad} />
        </g>
      ))}
    </svg>
  );
}
