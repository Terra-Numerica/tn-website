import type { NextConfig } from "next";

// The site is fully static: `next build` writes plain files to `out/`.
// HTTP security headers live in `public/.htaccess` (copied to `out/`).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "**/globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
