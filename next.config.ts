import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Politique de sécurité du contenu. Les scripts « inline » restent autorisés : Next.js en injecte pour
// l'hydratation et des nonces imposeraient de rendre toutes les pages dynamiquement (voir l'audit).
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.youtube-nocookie.com https://embed.francetv.fr https://videos.tvmonaco.com https://www.google.com",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

// Pages contenant des données personnelles : jamais mises en cache, jamais indexées.
const privateHeaders = [
  { key: "Cache-Control", value: "private, no-store, max-age=0" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      ...["/admin/:path*", "/admin", "/compte/:path*", "/compte", "/reserver/:id", "/connexion", "/inscription/:path*", "/mot-de-passe-oublie", "/reinitialiser-mot-de-passe", "/verifier-email"].map(
        (source) => ({ source, headers: privateHeaders }),
      ),
    ];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Anciennes URL du site, avant l’alignement sur l’arborescence de terra-numerica.org.
  async redirects() {
    return [
      { source: "/a-propos", destination: "/le-projet", permanent: true },
      { source: "/rejoindre", destination: "/le-collectif", permanent: true },
      { source: "/soutenir", destination: "/partenaires", permanent: true },
      { source: "/lieux", destination: "/espaces", permanent: true },
      { source: "/grand-public", destination: "/offre-grand-public", permanent: true },
      { source: "/entreprises", destination: "/visite-decouverte-et-team-building", permanent: true },
      { source: "/formations", destination: "/visite-decouverte-et-team-building#formations", permanent: true },
      { source: "/ateliers", destination: "/ressources#ateliers", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
