import { BASE } from "@/lib/base";

/**
 * Runs before first paint: applies saved appearance preferences to <html>
 * so there is no flash, and registers the service worker in production.
 */
export function BootScript() {
  const code = `
(function () {
  try {
    var raw = localStorage.getItem("citadel-store");
    var s = raw ? JSON.parse(raw) : null;
    var p = s && s.state && s.state.settings ? s.state.settings : {};
    var theme = p.theme || "auto";
    var root = document.documentElement;
    if (theme === "auto") {
      var h = new Date().getHours();
      theme = h >= 7 && h < 19 ? "light" : "dark";
    }
    root.setAttribute("data-theme", theme);
    if (p.font === "lexend") root.setAttribute("data-font", "lexend");
    if (p.textSize && p.textSize !== "md") root.setAttribute("data-textsize", p.textSize);
    if (p.reducedMotion) root.setAttribute("data-motion", "reduced");
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  if ("serviceWorker" in navigator && location.hostname !== "localhost") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("${BASE}/sw.js").catch(function () {});
    });
  }
})();
`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
