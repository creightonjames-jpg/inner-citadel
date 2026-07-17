import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static export: the app is local-first and can be hosted on any
  // static file server, then installed to a phone home screen as a PWA.
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // For hosting under a subpath (e.g. GitHub Pages project sites at
  // https://<user>.github.io/<repo>/), build with:
  //   NEXT_PUBLIC_BASE_PATH=/<repo> npm run build
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
};

export default nextConfig;
