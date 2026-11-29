import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone", // для деплоя на Fly.io через Docker
};

export default nextConfig;
