import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the existing Vercel build unchanged until the static host is verified.
  ...(process.env.ADVANTAGE_STATIC_EXPORT === "1" ? { output: "export" as const } : {}),
};

export default nextConfig;
