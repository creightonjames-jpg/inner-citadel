/**
 * Base path the site is served under ("" at a domain root; "/<repo>" on a
 * GitHub Pages project site). Inlined at build time. Next.js prefixes its own
 * routes and assets automatically via `basePath`; this constant is for the
 * few hand-written absolute URLs (manifest, icons, service worker).
 */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
