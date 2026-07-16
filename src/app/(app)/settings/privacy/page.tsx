"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Shield } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Card, CardLabel } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Chips, Input } from "@/components/ui/Field";
import { SaveRipple } from "@/components/ui/SaveRipple";
import { useCitadel, useHydrated } from "@/lib/store";
import {
  exportJSON,
  exportMarkdown,
  exportPDF,
  exportText,
} from "@/lib/export";

const PROMISES: { title: string; detail: string }[] = [
  {
    title: "Stored only on this device",
    detail: "Everything lives in this browser's local storage. There is no server to send it to.",
  },
  {
    title: "No account",
    detail: "Nothing to sign up for, nothing to be locked out of, no email address collected.",
  },
  {
    title: "No analytics",
    detail: "No trackers, no usage beacons, no third-party scripts watching how you reflect.",
  },
  {
    title: "No ads",
    detail: "Nothing here is trying to sell you anything or hold your attention hostage.",
  },
  {
    title: "No data sold",
    detail: "Your words are never transmitted, so there is nothing to sell — by design, not by policy.",
  },
];

type ClearKey = "resets" | "notes" | "weeklies" | "reflections";

const CLEAR_ACTIONS: { key: ClearKey; label: string; confirm: string }[] = [
  { key: "resets", label: "Clear resets", confirm: "Tap again to clear all resets" },
  { key: "notes", label: "Clear journal notes", confirm: "Tap again to clear all notes" },
  { key: "weeklies", label: "Clear weekly reviews", confirm: "Tap again to clear all weekly reviews" },
  {
    key: "reflections",
    label: "Clear morning & evening reflections",
    confirm: "Tap again to clear all reflections",
  },
];

export default function PrivacyPage() {
  const hydrated = useHydrated();
  const router = useRouter();
  const mornings = useCitadel((s) => s.mornings);
  const evenings = useCitadel((s) => s.evenings);
  const resets = useCitadel((s) => s.resets);
  const notes = useCitadel((s) => s.notes);
  const weeklies = useCitadel((s) => s.weeklies);
  const companionEnabled = useCitadel((s) => s.settings.companionEnabled);
  const setSettings = useCitadel((s) => s.setSettings);
  const eraseAll = useCitadel((s) => s.eraseAll);

  const [sizeKB, setSizeKB] = useState<number | null>(null);
  const [armed, setArmed] = useState<ClearKey | null>(null);
  const [ripple, setRipple] = useState(false);
  const [eraseOpen, setEraseOpen] = useState(false);
  const [eraseText, setEraseText] = useState("");
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const raw = localStorage.getItem("citadel-store");
    setSizeKB(raw ? Math.max(0.1, Math.round((raw.length / 1024) * 10) / 10) : 0);
  }, [hydrated, mornings, evenings, resets, notes, weeklies]);

  function showRipple() {
    setRipple(true);
    const t = setTimeout(() => setRipple(false), 1700);
    timersRef.current.push(t);
  }

  function handleClear(key: ClearKey) {
    if (armed !== key) {
      setArmed(key);
      const t = setTimeout(() => setArmed((a) => (a === key ? null : a)), 4000);
      timersRef.current.push(t);
      return;
    }
    setArmed(null);
    if (key === "resets") useCitadel.setState({ resets: [] });
    if (key === "notes") useCitadel.setState({ notes: [] });
    if (key === "weeklies") useCitadel.setState({ weeklies: [] });
    if (key === "reflections") useCitadel.setState({ mornings: {}, evenings: {} });
    showRipple();
  }

  function handleErase() {
    if (eraseText !== "ERASE") return;
    eraseAll();
    localStorage.removeItem("citadel-store");
    router.push("/");
  }

  if (!hydrated) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="skeleton h-10 w-56 mb-6 rounded-field" />
        <div className="space-y-4">
          <div className="skeleton h-48 rounded-card" />
          <div className="skeleton h-32 rounded-card" />
        </div>
      </main>
    );
  }

  const bundle = { mornings, evenings, resets, notes, weeklies };
  const counts = [
    { label: "Morning reflections", n: Object.keys(mornings).length },
    { label: "Evening reflections", n: Object.keys(evenings).length },
    { label: "Resets", n: resets.length },
    { label: "Journal notes", n: notes.length },
    { label: "Weekly reviews", n: weeklies.length },
  ];

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="Settings"
        title="Privacy &amp; data"
        lede="What is stored, where it lives, and the controls to export or remove it."
      />

      <div className="space-y-4">
        {/* Hero */}
        <Card className="p-5 sm:p-6 space-y-4">
          <Shield className="w-7 h-7 text-accent" aria-hidden="true" />
          <h2 className="font-serif text-2xl text-ink">Your citadel is private.</h2>
          <ul className="space-y-3">
            {PROMISES.map((p) => (
              <li key={p.title} className="flex gap-3">
                <Check className="w-4 h-4 text-good mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-ink">{p.title}</p>
                  <p className="text-sm text-mute leading-snug">{p.detail}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="text-sm text-mute leading-relaxed border-t border-line pt-4">
            What is stored, plainly: your morning and evening reflections,
            journal entries, resets, weekly reviews, and your preferences.
            Nothing else.
          </p>
        </Card>

        {/* Storage */}
        <Card className="p-5 sm:p-6 space-y-3">
          <CardLabel>Storage</CardLabel>
          <p className="text-sm text-mute">
            Local storage entry <code className="text-ink">citadel-store</code>
            {" · "}
            approximately {sizeKB ?? "—"} KB.
          </p>
          <ul className="text-sm text-mute space-y-1">
            {counts.map((c) => (
              <li key={c.label} className="flex justify-between gap-4">
                <span>{c.label}</span>
                <span className="text-ink tabular-nums">{c.n}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Export */}
        <Card className="p-5 sm:p-6 space-y-4">
          <CardLabel>Export</CardLabel>
          <p className="text-sm text-mute leading-relaxed">
            Your journal is yours. Take a copy any time, in any of these
            formats — the file is generated on this device.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => exportPDF(bundle)}>
              Export PDF
            </Button>
            <Button variant="secondary" onClick={() => exportMarkdown(bundle)}>
              Export Markdown
            </Button>
            <Button variant="secondary" onClick={() => exportText(bundle)}>
              Export text
            </Button>
            <Button variant="secondary" onClick={() => exportJSON(bundle)}>
              Export JSON
            </Button>
          </div>
        </Card>

        {/* AI & data controls */}
        <Card className="p-5 sm:p-6 space-y-4">
          <CardLabel>AI &amp; data controls</CardLabel>
          <p className="text-sm text-mute leading-relaxed">
            There is no AI service in this app. The Companion is a scripted,
            on-device guide — your words are read by the script running in
            this browser and by no one else. There is nothing to opt out of,
            but you can turn the Companion off entirely.
          </p>
          <Chips
            label="The Companion"
            options={[
              { id: "on", label: "Enabled" },
              { id: "off", label: "Disabled" },
            ]}
            value={companionEnabled ? "on" : "off"}
            onChange={(v) => setSettings({ companionEnabled: v === "on" })}
          />
        </Card>

        {/* Delete */}
        <Card className="p-5 sm:p-6 space-y-4">
          <CardLabel>Delete</CardLabel>
          <p className="text-sm text-mute leading-relaxed">
            Removal is immediate and permanent — there is no server copy to
            restore from. Each button asks twice.
          </p>
          <div className="flex flex-wrap gap-3">
            {CLEAR_ACTIONS.map((a) => (
              <Button
                key={a.key}
                variant="ghost"
                className="text-danger hover:bg-danger-soft hover:text-danger"
                onClick={() => handleClear(a.key)}
              >
                {armed === a.key ? a.confirm : a.label}
              </Button>
            ))}
          </div>
          <div className="border-t border-line pt-4 space-y-3">
            {!eraseOpen ? (
              <Button variant="danger" onClick={() => setEraseOpen(true)}>
                Erase everything
              </Button>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-mute leading-relaxed">
                  This removes every reflection, note, reset, review, and
                  preference from this device. It cannot be undone. Type
                  ERASE to confirm.
                </p>
                <Input
                  label="Type ERASE to confirm"
                  value={eraseText}
                  onChange={(e) => setEraseText(e.target.value)}
                  autoComplete="off"
                />
                <div className="flex flex-wrap gap-3">
                  <Button
                    variant="danger"
                    disabled={eraseText !== "ERASE"}
                    onClick={handleErase}
                  >
                    Erase everything, permanently
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setEraseOpen(false);
                      setEraseText("");
                    }}
                  >
                    Keep my data
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Cloud sync */}
        <Card className="p-5 sm:p-6 space-y-2">
          <CardLabel>Cloud sync</CardLabel>
          <p className="text-sm text-mute leading-relaxed">
            There is no sync in the local edition — intentionally. If sync
            ever arrives, it will be end-to-end encrypted and strictly opt-in.
            Until then, exports above are the way to move your journal.
          </p>
        </Card>
      </div>

      <SaveRipple show={ripple} message="Cleared." />
    </main>
  );
}
