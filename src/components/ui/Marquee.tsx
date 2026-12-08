import type { ReactNode } from "react";

export function Marquee({
  items,
  reverse,
  className = "",
  render,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
  render?: (item: string, i: number) => ReactNode;
}) {
  const list = [...items, ...items];
  return (
    <div
      className={`group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}
    >
      <ul
        className={`flex w-max shrink-0 gap-3 py-1 ${reverse ? "animate-marquee-rev" : "animate-marquee"} group-hover:[animation-play-state:paused]`}
      >
        {list.map((item, i) => (
          <li key={i} aria-hidden={i >= items.length}>
            {render ? render(item, i) : item}
          </li>
        ))}
      </ul>
    </div>
  );
}
