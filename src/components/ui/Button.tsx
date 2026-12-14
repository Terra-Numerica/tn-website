import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "outline";

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  icon = true,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: boolean;
}) {
  const isExternal = external ?? /^(https?:|mailto:)/.test(href);
  const Icon = isExternal && !href.startsWith("mailto:") ? ArrowUpRight : ArrowRight;
  const cls = cx(styles.button, styles[variant], className);
  const inner = (
    <>
      {children}
      {icon && <Icon className={styles.icon} aria-hidden />}
    </>
  );
  if (isExternal)
    return (
      <a href={href} className={cls} {...(href.startsWith("http") || href.endsWith(".pdf") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
