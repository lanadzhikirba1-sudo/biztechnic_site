import type { NextConfig } from "next";

// EXPORT=1 — статическая демо-версия для просмотра (scripts/export-demo.sh), иначе — сервер для Fly.io
const nextConfig: NextConfig = process.env.EXPORT
  ? { output: "export", trailingSlash: true, images: { unoptimized: true } }
  : { output: "standalone" };

export default nextConfig;
