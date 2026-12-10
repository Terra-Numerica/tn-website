import path from "node:path";
import type { NextConfig } from "next";

// The site is fully static: `next build` writes plain files to `out/`.
// HTTP security headers live in `public/.htaccess` (copied to `out/`).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      // Editorial data files (content/*.yml), imported as plain data.
      "*.yml": { loaders: [path.join(process.cwd(), "tools/yaml-loader.cjs")], as: "*.js" },
    },
  },
};

export default nextConfig;
