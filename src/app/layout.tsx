import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Poppins } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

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
    "Ateliers, visites scolaires, team building et ressources gratuites pour comprendre l’IA, les robots et les algorithmes en s’amusant. Porté par le CNRS, Inria et Université Côte d’Azur.",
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
    <html lang="fr" className={`${poppins.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-tn-yellow focus:px-4 focus:py-2 focus:text-tn-navy"
        >
          Aller au contenu
        </a>
        {/* Le menu lit l'URL courante : sur les routes dynamiques, il arrive en streaming. */}
        <Suspense fallback={<div className="fixed inset-x-0 top-0 z-50 h-18" aria-hidden />}>
          <Header />
        </Suspense>
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
