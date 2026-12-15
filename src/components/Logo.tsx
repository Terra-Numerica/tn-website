import Image from "next/image";
import Link from "next/link";
import styles from "./Logo.module.css";

type Props = { variant?: "light" | "dark"; className?: string; href?: string | null };

/** Official logo (vectorised from the brand guidelines). `dark` = for a navy background. */
export function Logo({ variant = "dark", className, href = "/" }: Props) {
  const img = (
    <Image
      src={variant === "dark" ? "/brand/logo-dark.svg" : "/brand/logo.svg"}
      alt="Terra Numerica"
      width={512}
      height={138}
      loading="eager"
      unoptimized
      className={className}
    />
  );
  if (!href) return img;
  return (
    <Link href={href} aria-label="Terra Numerica — accueil" className={styles.link}>
      {img}
    </Link>
  );
}
