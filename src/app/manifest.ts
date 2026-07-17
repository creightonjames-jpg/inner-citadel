import type { MetadataRoute } from "next";
import { BASE } from "@/lib/base";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Inner Citadel",
    short_name: "Citadel",
    description:
      "A private daily practice for clearer judgment, stronger character, and more deliberate action.",
    id: `${BASE}/`,
    start_url: `${BASE}/today/`,
    scope: `${BASE}/`,
    display: "standalone",
    orientation: "portrait",
    background_color: "#0e0e11",
    theme_color: "#0e0e11",
    categories: ["lifestyle", "health", "education"],
    icons: [
      {
        src: `${BASE}/icons/icon-192.png`,
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${BASE}/icons/icon-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: `${BASE}/icons/icon-maskable-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Stoic Reset",
        short_name: "Reset",
        description: "What is within my control?",
        url: `${BASE}/reset/`,
        icons: [{ src: `${BASE}/icons/icon-192.png`, sizes: "192x192" }],
      },
      {
        name: "Morning preparation",
        url: `${BASE}/morning/`,
        icons: [{ src: `${BASE}/icons/icon-192.png`, sizes: "192x192" }],
      },
      {
        name: "Evening review",
        url: `${BASE}/evening/`,
        icons: [{ src: `${BASE}/icons/icon-192.png`, sizes: "192x192" }],
      },
    ],
  };
}
