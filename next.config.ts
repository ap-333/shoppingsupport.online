import type { NextConfig } from "next";

// Static export for GitHub Pages. There is no server runtime, so there are no API routes,
// custom response headers or server-side rendering at request time.
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
};

export default nextConfig;
