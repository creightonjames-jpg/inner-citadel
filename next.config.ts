import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export: the app is local-first and can be hosted on any
  // static file server, then installed to a phone home screen as a PWA.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
