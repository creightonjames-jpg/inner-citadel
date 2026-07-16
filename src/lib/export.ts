"use client";

import type { EveningEntry, JournalNote, MorningEntry, ResetEntry, WeeklyReview } from "./types";
import { formatShortDate } from "./time";

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export interface ExportBundle {
  mornings: Record<string, MorningEntry>;
  evenings: Record<string, EveningEntry>;
  resets: ResetEntry[];
  notes: JournalNote[];
  weeklies: WeeklyReview[];
}

export function exportJSON(data: ExportBundle) {
  download(
    `inner-citadel-export-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify({ exportedAt: new Date().toISOString(), ...data }, null, 2),
    "application/json"
  );
}

export function bundleToMarkdown(data: ExportBundle): string {
  const lines: string[] = ["# The Inner Citadel — Journal Export", ""];
  const dates = new Set([
    ...Object.keys(data.mornings),
    ...Object.keys(data.evenings),
    ...data.resets.map((r) => r.date),
    ...data.notes.map((n) => n.date),
  ]);
  for (const date of [...dates].sort().reverse()) {
    lines.push(`## ${formatShortDate(date)}`, "");
    const m = data.mornings[date];
    if (m) {
      lines.push("### Morning preparation", "");
      lines.push(`- **Intention:** ${m.intention || "—"}`);
      lines.push(`- **Within my control:** ${m.inControl || "—"}`);
      if (m.outOfControl) lines.push(`- **Outside my control:** ${m.outOfControl}`);
      lines.push(`- **Virtue:** ${m.virtue}`);
      lines.push(`- **Commitment:** ${m.commitment || "—"}`, "");
    }
    for (const r of data.resets.filter((r) => r.date === date)) {
      lines.push(`### Reset — ${r.challenge}`, "");
      if (r.facts) lines.push(`- **The facts:** ${r.facts}`);
      if (r.inControl) lines.push(`- **In my control:** ${r.inControl}`);
      lines.push(`- **Virtue:** ${r.virtue}`);
      if (r.action) lines.push(`- **Next action:** ${r.action}`);
      lines.push("");
    }
    const e = data.evenings[date];
    if (e) {
      lines.push("### Evening review", "");
      if (e.didWell) lines.push(`- **Did well:** ${e.didWell}`);
      if (e.beneathValues) lines.push(`- **Beneath my values:** ${e.beneathValues}`);
      if (e.resisted) lines.push(`- **Resisted the uncontrollable:** ${e.resisted}`);
      if (e.virtuePracticed) lines.push(`- **Virtue practiced:** ${e.virtuePracticed}`);
      if (e.lesson) lines.push(`- **Lesson:** ${e.lesson}`);
      if (e.tomorrow) lines.push(`- **Tomorrow:** ${e.tomorrow}`);
      if (e.gratitude) lines.push(`- **Gratitude:** ${e.gratitude}`);
      if (e.mood) lines.push(`- **Mood:** ${e.mood}`);
      if (e.keptCommitment !== null)
        lines.push(`- **Kept morning commitment:** ${e.keptCommitment ? "yes" : "no"}`);
      if (e.notes) lines.push("", e.notes);
      lines.push("");
    }
    for (const n of data.notes.filter((n) => n.date === date)) {
      lines.push(`### ${n.title || "Journal note"}`, "");
      if (n.tags.length) lines.push(`*Tags: ${n.tags.join(", ")}*`, "");
      lines.push(n.body, "");
    }
  }
  for (const w of data.weeklies) {
    lines.push(`## Weekly review — week of ${formatShortDate(w.weekOf)}`, "");
    lines.push(`**Key moments.** ${w.keyMoments}`, "");
    lines.push(`**Recurring challenges.** ${w.recurringChallenges}`, "");
    lines.push(`**Progress.** ${w.progress}`, "");
    lines.push(`**A pattern worth examining.** ${w.pattern}`, "");
    lines.push(`**Principle to carry forward.** ${w.principle}`, "");
    lines.push(w.letter, "");
  }
  return lines.join("\n");
}

export function exportMarkdown(data: ExportBundle) {
  download(
    `inner-citadel-journal-${new Date().toISOString().slice(0, 10)}.md`,
    bundleToMarkdown(data),
    "text/markdown"
  );
}

export function exportText(data: ExportBundle) {
  const md = bundleToMarkdown(data)
    .replace(/^#{1,3} /gm, "")
    .replace(/\*\*/g, "")
    .replace(/^\*|\*$/gm, "");
  download(
    `inner-citadel-journal-${new Date().toISOString().slice(0, 10)}.txt`,
    md,
    "text/plain"
  );
}

/** PDF export uses the browser's print-to-PDF via a print-formatted window. */
export function exportPDF(data: ExportBundle) {
  const md = bundleToMarkdown(data);
  const html = md
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/^## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^# (.*)$/gm, "<h1>$1</h1>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.*)$/gm, "<li>$1</li>")
    .replace(/\n\n/g, "<br/><br/>");
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(
    `<html><head><title>The Inner Citadel — Journal</title><style>
      body { font-family: Georgia, serif; max-width: 42rem; margin: 2rem auto; line-height: 1.6; color: #1b1b1b; padding: 0 1.5rem; }
      h1 { font-size: 1.6rem; } h2 { font-size: 1.25rem; margin-top: 2rem; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
      h3 { font-size: 1rem; margin-top: 1.2rem; } li { margin: 2px 0 2px 1rem; }
    </style></head><body>${html}<script>window.onload=()=>window.print()</script></body></html>`
  );
  w.document.close();
}
