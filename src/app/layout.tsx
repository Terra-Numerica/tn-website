import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Poppins } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";
import styles from "./layout.module.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://terra-numerica.org"),
  title: {
    default: "Terra Numerica — Le numérique, ça s’apprend en jouant",
    template: "%s · Terra Numerica",
  },
  description:
    "Ateliers, visites scolaires, team building et ressources gratuites pour comprendre l’IA, les robots et les algorithmes en s’amusant. Une fondation qui émane du CNRS, d’Inria et d’Université Côte d’Azur.",
  icons: { icon: "/brand/isotype.svg" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Terra Numerica",
  },
};

export const viewport: Viewport = {
  themeColor: "#1A182D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={poppins.variable} data-scroll-behavior="smooth">
      <body className={styles.body}>
        <a href="#content" className={styles.skipLink}>
          Aller au contenu
        </a>
        {/* The menu reads the current URL: on dynamic routes, it is streamed. */}
        <Suspense fallback={<div className={styles.headerFallback} aria-hidden />}>
          <Header />
        </Suspense>
        <main id="content" className={styles.main}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
