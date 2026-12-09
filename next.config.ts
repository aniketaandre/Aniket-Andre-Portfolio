import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: produces a fully static `out/` directory (HTML/CSS/JS)
  // served by a static file server. No SSR, no API routes — ideal for a
  // single-page Linktree.
  output: "export",
  images: { unoptimized: true },
  // Tailwind v4 needs this Turbopack loader to scan the source and emit
  // utility classes during `next build`. Without it the CSS keeps our custom
  // component styles but drops every utility class (flex, max-w-xl, …) and
  // the layout breaks.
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
