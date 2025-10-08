import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Silence Turbopack root inference warning in monorepo-like setups
  experimental: {
    turbo: {
      root: __dirname,
    },
  },
};

export default nextConfig;
