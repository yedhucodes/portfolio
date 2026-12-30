import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Workers serves the exported files from out/.
  output: process.env.npm_lifecycle_event === "build:server" ? undefined : "export",
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  devIndicators: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
