import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "dark" | "outline";

const styles: Record<Variant, string> = {
  primary:
    "bg-tn-yellow text-tn-navy hover:bg-[#ffc933] shadow-[0_8px_30px_-8px_rgba(249,187,18,0.6)]",
  secondary:
    "bg-white/10 text-white ring-1 ring-white/20 backdrop-blur hover:bg-white/15",
  ghost: "text-white/80 hover:text-white",
  dark: "bg-tn-navy text-white hover:bg-tn-navy-3",
  outline: "bg-white text-tn-navy ring-1 ring-tn-navy/15 hover:ring-tn-navy/40",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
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
  const cls = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tn-yellow ${styles[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {icon && <Icon className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />}
    </>
  );
  if (isExternal)
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
