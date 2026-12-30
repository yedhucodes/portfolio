import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.npm_lifecycle_event === "build:static" ? "export" : undefined,
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
  devIndicators: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
