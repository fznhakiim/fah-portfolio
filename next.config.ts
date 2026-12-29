import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Another lockfile higher up the disk would otherwise be picked as the root.
  turbopack: { root: __dirname },
};

export default nextConfig;
