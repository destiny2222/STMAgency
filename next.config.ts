import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Separate folders, so running a build never breaks a dev server that is still open.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
