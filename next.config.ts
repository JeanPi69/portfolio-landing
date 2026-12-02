import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

// The deploy builds each release into its own directory (.next-<timestamp>) so the
// running process keeps serving its build until pm2 reloads. The deploy passes it in
// NEXT_DIST_DIR and also records it in ./current-dist, so a fresh `pm2 start` without
// that env still finds the live build. Locally neither exists and it stays .next.
function liveDistDir() {
  try {
    const dir = readFileSync(join(process.cwd(), "current-dist"), "utf8").trim();
    if (/^\.next-\d+$/.test(dir)) return dir;
  } catch {
    // No pointer file: local development or a server not yet deployed this way.
  }
  return ".next";
}

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || liveDistDir(),
  // Do not advertise the framework in every response.
  poweredByHeader: false,
};

export default nextConfig;
