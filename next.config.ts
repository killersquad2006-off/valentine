import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // No `output: 'export'` — Vercel handles the build natively.
  // If you ever need a pure static export (e.g. for GitHub Pages), uncomment:
  // output: 'export',
  images: {
    unoptimized: true, // Using raw <img> tags, not next/image
  },
  trailingSlash: true,
};

export default nextConfig;
