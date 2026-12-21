import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // Static export has no image server, so files in /public/images are served as they are.
  images: { unoptimized: true },
  experimental: { globalNotFound: true },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
