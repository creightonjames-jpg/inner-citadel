/* The Inner Citadel — service worker.
 * Cache-first for static assets, network-first for navigations with an
 * offline fallback. Everything the app needs ships in the static export,
 * so once visited it works fully offline. */

const VERSION = "citadel-v2";
// Serve from any base path (domain root or a GitHub Pages project subpath):
// everything is resolved against the service worker's own location.
const BASE = self.location.pathname.replace(/\/sw\.js$/, "");
const OFFLINE_URL = BASE + "/offline/";
const PRECACHE = [
  "/",
  "/today/",
  "/morning/",
  "/reset/",
  "/evening/",
  "/journal/",
  "/journal/new/",
  "/library/",
  "/virtues/",
  "/insights/",
  "/weekly/",
  "/companion/",
  "/settings/",
  "/settings/privacy/",
  "/settings/notifications/",
  "/offline/",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
].map((p) => BASE + p);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) return;

  if (request.mode === "navigate") {
    // network-first so updates land, cache fallback so offline works
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() =>
          caches
            .match(request)
            .then((hit) => hit || caches.match(OFFLINE_URL))
        )
    );
    return;
  }

  // static assets: cache-first
  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((response) => {
          if (
            response.ok &&
            (url.pathname.startsWith(BASE + "/_next/") ||
              url.pathname.startsWith(BASE + "/icons/"))
          ) {
            const copy = response.clone();
            caches.open(VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
    )
  );
});
