"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useCitadel, useHydrated } from "@/lib/store";
import { aphorismForDate } from "@/lib/content";
import { todayKey, formatDate } from "@/lib/time";
import {
  MOODS,
  VIRTUES,
  VIRTUE_META,
  type Mood,
  type Virtue,
} from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card, CardLabel, Divider } from "@/components/ui/Card";
import { VirtueGlyph } from "@/components/CitadelMark";

type Step = "kept" | "virtue" | "mood" | "done";

export default function EveningPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const saveEvening = useCitadel((s) => s.saveEvening);
  const morning = useCitadel((s) => s.mornings[todayKey()]);
  const existing = useCitadel((s) => s.evenings[todayKey()]);

  const date = todayKey();
  const closing = aphorismForDate(date, 7);

  // if no morning practice was chosen, the "kept" step is skipped
  const hasPractice = Boolean(morning?.practice);
  const ORDER: Step[] = hasPractice
    ? ["kept", "virtue", "mood", "done"]
    : ["virtue", "mood", "done"];

  // step state starts null and resolves to ORDER[0] at render time —
  // ORDER depends on persisted data that isn't available on first render
  const [stepState, setStepState] = useState<Step | null>(null);
  const step = stepState ?? ORDER[0];
  const setStep = (s: Step) => setStepState(s);
  const [kept, setKept] = useState<"yes" | "partly" | "no" | null>(null);
  const [virtuePracticed, setVirtuePracticed] = useState<Virtue | null>(null);
  const [mood, setMood] = useState<Mood | null>(null);

  const idx = ORDER.indexOf(step);
  const steps = ORDER.length - 1;

  function advance(from: Step, patch?: Partial<{ kept: typeof kept; virtue: Virtue; mood: Mood | null }>) {
    const i = ORDER.indexOf(from);
    const nextStep = ORDER[i + 1];
    if (nextStep === "done") {
      saveEvening({
        date,
        keptPractice: patch?.kept ?? kept,
        virtuePracticed: patch?.virtue ?? virtuePracticed,
        mood: patch?.mood !== undefined ? patch.mood : mood,
        completedAt: new Date().toISOString(),
      });
    }
    setStep(nextStep);
    window.scrollTo({ top: 0 });
  }

  if (!hydrated) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-4">
        <div className="skeleton h-8 w-1/2" />
        <div className="skeleton h-64" />
      </main>
    );
  }

  if (existing && step === ORDER[0]) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <p className="small-caps text-accent">{formatDate(date)}</p>
        <h1 className="font-serif text-3xl font-semibold mt-1">
          The day has been reviewed.
        </h1>
        <p className="text-mute mt-2">Rest is also a practice.</p>
        <div className="flex gap-3 mt-6">
          <Button variant="secondary" onClick={() => setStep("virtue")}>
            Revise it
          </Button>
          <Button variant="ghost" onClick={() => router.push("/today")}>
            Back to today
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-lg mx-auto px-4 sm:px-6 py-8 md:py-12">
      {step !== "done" && (
        <nav aria-label="Evening steps" className="flex items-center gap-2 mb-8 no-print">
          <button
            onClick={() =>
              idx === 0 ? router.push("/today") : setStep(ORDER[idx - 1])
            }
            aria-label={idx === 0 ? "Back to today" : "Previous step"}
            className="p-2 -ml-2 text-mute hover:text-ink rounded-full"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden />
          </button>
          <div className="flex gap-1.5 mx-auto" aria-hidden>
            {ORDER.slice(0, steps).map((s, i) => (
              <span
                key={s}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === idx ? "w-6 bg-accent" : i < idx ? "w-1.5 bg-accent/60" : "w-1.5 bg-line-strong"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-faint tabular-nums w-9 text-right">
            {idx + 1}/{steps}
          </span>
        </nav>
      )}

      {step === "kept" && morning && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">{formatDate(date)} · evening review</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              This morning you chose a practice.
            </h1>
          </div>
          <Card className="p-5">
            <CardLabel>Today’s practice</CardLabel>
            <p className="mt-2 leading-relaxed">{morning.practice.split(" — ")[0]}</p>
            <p className="text-sm text-mute mt-1 leading-relaxed">
              {morning.practice.split(" — ")[1] ?? ""}
            </p>
          </Card>
          <div className="grid gap-2.5" role="radiogroup" aria-label="Did you keep it?">
            {(
              [
                { id: "yes", label: "Kept it", sub: "Name it plainly — it counts." },
                { id: "partly", label: "Partly", sub: "A rep is a rep." },
                { id: "no", label: "Not today", sub: "Observation, not sentencing. Tomorrow inherits the lesson." },
              ] as const
            ).map((o) => (
              <button
                key={o.id}
                role="radio"
                aria-checked={kept === o.id}
                onClick={() => {
                  setKept(o.id);
                  setTimeout(() => advance("kept", { kept: o.id }), 250);
                }}
                className={`min-h-14 p-4 text-left rounded-card border transition-all duration-200 active:scale-[0.98] ${
                  kept === o.id
                    ? "border-accent bg-accent-soft"
                    : "border-line bg-raised hover:border-line-strong"
                }`}
              >
                <p className="font-medium">{o.label}</p>
                <p className="text-sm text-mute mt-0.5">{o.sub}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "virtue" && (
        <div className="fade-up space-y-6">
          <div>
            {!hasPractice && (
              <p className="small-caps text-accent">{formatDate(date)} · evening review</p>
            )}
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              Which virtue did today ask of you?
            </h1>
            <p className="text-mute mt-2">
              Seneca reviewed each day before sleep — not to punish himself, but
              so tomorrow could inherit the lesson.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Virtue practiced">
            {VIRTUES.map((v) => (
              <button
                key={v}
                role="radio"
                aria-checked={virtuePracticed === v}
                onClick={() => {
                  setVirtuePracticed(v);
                  setTimeout(() => advance("virtue", { virtue: v }), 250);
                }}
                className={`p-4 min-h-14 rounded-card border text-left transition-all duration-200 active:scale-[0.98] ${
                  virtuePracticed === v
                    ? "border-accent bg-accent-soft"
                    : "border-line bg-raised hover:border-line-strong"
                }`}
              >
                <span className={`inline-flex items-center gap-2 font-medium ${virtuePracticed === v ? "text-accent" : ""}`}>
                  <VirtueGlyph virtue={v} className="w-5 h-5" />
                  {VIRTUE_META[v].label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "mood" && (
        <div className="fade-up space-y-6">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              How does tonight feel?
            </h1>
            <p className="text-mute mt-2">Optional — one honest tap.</p>
          </div>
          <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Mood">
            {MOODS.map((m) => (
              <button
                key={m.id}
                role="radio"
                aria-checked={mood === m.id}
                onClick={() => {
                  setMood(m.id);
                  setTimeout(() => advance("mood", { mood: m.id }), 250);
                }}
                className={`min-h-14 p-4 rounded-card border text-left font-medium transition-all duration-200 active:scale-[0.98] ${
                  mood === m.id
                    ? "border-accent bg-accent-soft"
                    : "border-line bg-raised hover:border-line-strong"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <Button variant="ghost" className="w-full" onClick={() => advance("mood", { mood: null })}>
            Skip — close the day
          </Button>
        </div>
      )}

      {step === "done" && (
        <div className="fade-up flex flex-col items-center text-center py-10">
          <div className="relative flex items-center justify-center">
            <span className="ripple-ring absolute w-28 h-28 rounded-full border border-accent" />
            <div className="w-24 h-24 rounded-full bg-forest/40 border border-line flex items-center justify-center">
              <VirtueGlyph
                virtue={virtuePracticed ?? "wisdom"}
                className="w-8 h-8 text-accent"
              />
            </div>
          </div>
          <h1 className="font-serif text-3xl font-semibold mt-8">The day is closed.</h1>
          <p className="text-mute mt-3 max-w-md leading-relaxed">
            Reflection is for improvement, not punishment. Whatever today held,
            you ended it by examining it — and that was the practice.
          </p>
          <Divider />
          <blockquote className="max-w-sm">
            <p className="passage-serif text-lg text-mute text-balance">“{closing.text}”</p>
            <footer className="small-caps text-faint mt-3">{closing.source}</footer>
          </blockquote>
          <div className="flex gap-3 mt-8">
            <Button onClick={() => router.push("/today")}>Return to today</Button>
            <Button variant="ghost" onClick={() => router.push("/library")}>
              Read a little more
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
