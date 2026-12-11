import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    // Local editorial images go through Next's optimiser; product images use the
    // Shopify CDN loader (src/lib/shopify-image.ts) and never hit this server.
    formats: ["image/avif", "image/webp"],
    qualities: [70, 80, 90],
  },
  async redirects() {
    return [
      { source: "/collections/pre-owned", destination: "/collections/worn", permanent: true },
      { source: "/pages/sell-your-watch", destination: "/sell-your-watch", permanent: true },
      { source: "/pages/visit-us", destination: "/visit-us", permanent: true },
      { source: "/pages/contact", destination: "/visit-us", permanent: true },
      { source: "/pages/services", destination: "/services", permanent: true },
      { source: "/pages/authentication", destination: "/services#authentication", permanent: true },
      { source: "/collections", destination: "/brands", permanent: false },
    ];
  },
};

export default nextConfig;
