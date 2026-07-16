/** Local-date helpers. All user data is keyed by local YYYY-MM-DD. */

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function addDays(key: string, days: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return todayKey(new Date(y, m - 1, d + days));
}

/** Monday of the week containing the given date key. */
export function mondayOf(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const shift = (date.getDay() + 6) % 7;
  return todayKey(new Date(y, m - 1, d - shift));
}

export type DayPhase = "dawn" | "day" | "dusk" | "night";

export function dayPhase(d = new Date()): DayPhase {
  const h = d.getHours();
  if (h >= 5 && h < 9) return "dawn";
  if (h >= 9 && h < 17) return "day";
  if (h >= 17 && h < 21) return "dusk";
  return "night";
}

export function greeting(name: string, d = new Date()): string {
  const h = d.getHours();
  const base =
    h < 5 ? "The night watch" :
    h < 12 ? "Good morning" :
    h < 17 ? "Good afternoon" :
    h < 21 ? "Good evening" :
    "The day is done";
  return name ? `${base}, ${name}` : base;
}

export function formatDate(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}

export function formatShortDate(key: string): string {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Phase-tinted ambient gradient for the home screen backdrop. */
export function phaseGradient(phase: DayPhase, theme: "dark" | "light"): string {
  const dark = {
    dawn: "radial-gradient(120% 90% at 50% -20%, rgba(224,184,115,0.16), transparent 60%)",
    day: "radial-gradient(120% 90% at 50% -20%, rgba(217,211,196,0.1), transparent 60%)",
    dusk: "radial-gradient(120% 90% at 50% -20%, rgba(168,129,79,0.18), transparent 60%)",
    night: "radial-gradient(120% 90% at 50% -20%, rgba(47,74,60,0.22), transparent 60%)",
  };
  const light = {
    dawn: "radial-gradient(120% 90% at 50% -20%, rgba(224,184,115,0.32), transparent 60%)",
    day: "radial-gradient(120% 90% at 50% -20%, rgba(255,252,240,0.85), transparent 60%)",
    dusk: "radial-gradient(120% 90% at 50% -20%, rgba(168,129,79,0.24), transparent 60%)",
    night: "radial-gradient(120% 90% at 50% -20%, rgba(47,74,60,0.18), transparent 60%)",
  };
  return theme === "dark" ? dark[phase] : light[phase];
}
