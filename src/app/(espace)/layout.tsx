import type { Metadata } from "next";
import type { ReactNode } from "react";

// Pages de compte et d'administration : jamais indexées par les moteurs de recherche.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function EspaceLayout({ children }: { children: ReactNode }) {
  return children;
}
