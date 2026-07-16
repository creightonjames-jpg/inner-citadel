"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCitadel, useHydrated } from "@/lib/store";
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
import { Textarea, Chips } from "@/components/ui/Field";
import { VirtueGlyph } from "@/components/CitadelMark";

type Step = "review" | "virtue" | "forward" | "notes" | "done";
const ORDER: Step[] = ["review", "virtue", "forward", "notes", "done"];

export default function EveningPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const saveEvening = useCitadel((s) => s.saveEvening);
  const morning = useCitadel((s) => s.mornings[todayKey()]);
  const existing = useCitadel((s) => s.evenings[todayKey()]);

  const date = todayKey();
  const [step, setStep] = useState<Step>("review");
  const [didWell, setDidWell] = useState("");
  const [beneathValues, setBeneathValues] = useState("");
  const [resisted, setResisted] = useState("");
  const [virtuePracticed, setVirtuePracticed] = useState<Virtue | null>(null);
  const [lesson, setLesson] = useState("");
  const [tomorrow, setTomorrow] = useState("");
  const [notes, setNotes] = useState("");
  const [mood, setMood] = useState<Mood | null>(null);
  const [gratitude, setGratitude] = useState("");
  const [keptCommitment, setKeptCommitment] = useState<boolean | null>(null);

  const idx = ORDER.indexOf(step);

  function next() {
    setStep(ORDER[idx + 1]);
    window.scrollTo({ top: 0 });
  }
  function back() {
    setStep(ORDER[idx - 1]);
  }

  function finish() {
    saveEvening({
      date,
      didWell: didWell.trim(),
      beneathValues: beneathValues.trim(),
      resisted: resisted.trim(),
      virtuePracticed,
      lesson: lesson.trim(),
      tomorrow: tomorrow.trim(),
      notes: notes.trim(),
      mood,
      gratitude: gratitude.trim(),
      keptCommitment,
      completedAt: new Date().toISOString(),
    });
    setStep("done");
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

  if (existing && step === "review") {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <p className="small-caps text-accent">{formatDate(date)}</p>
        <h1 className="font-serif text-3xl font-semibold mt-1">
          The day has been reviewed.
        </h1>
        <p className="text-mute mt-2">
          Tonight’s review is kept in your journal. Rest is also a practice.
        </p>
        <div className="flex gap-3 mt-6">
          <Button variant="secondary" onClick={() => setStep("virtue")}>
            Revise it
          </Button>
          <Button variant="ghost" onClick={() => router.push("/journal")}>
            See it in the journal
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      {step !== "done" && (
        <nav aria-label="Evening steps" className="flex items-center gap-2 mb-8 no-print">
          <button
            onClick={() => (idx === 0 ? router.push("/today") : back())}
            aria-label={idx === 0 ? "Back to today" : "Previous step"}
            className="p-2 -ml-2 text-mute hover:text-ink rounded-full"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden />
          </button>
          <div className="flex gap-1.5 mx-auto" aria-hidden>
            {ORDER.slice(0, 4).map((s, i) => (
              <span
                key={s}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === idx ? "w-6 bg-accent" : i < idx ? "w-1.5 bg-accent/60" : "w-1.5 bg-line-strong"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-faint tabular-nums w-9 text-right">
            {Math.min(idx + 1, 4)}/4
          </span>
        </nav>
      )}

      {step === "review" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">{formatDate(date)} · evening review</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
              Call the day before a friendly court.
            </h1>
            <p className="text-mute mt-2 leading-relaxed">
              Seneca reviewed each day before sleep — not to punish himself,
              but so tomorrow could inherit the lesson.
            </p>
          </div>
          <Textarea
            label="What did I do well today?"
            rows={3}
            value={didWell}
            onChange={(e) => setDidWell(e.target.value)}
            placeholder="Name it plainly — it counts."
          />
          <Textarea
            label="Where did I act beneath my values?"
            optional
            rows={3}
            value={beneathValues}
            onChange={(e) => setBeneathValues(e.target.value)}
            placeholder="Observation, not sentencing."
          />
          <Textarea
            label="What was outside my control that I resisted anyway?"
            optional
            rows={3}
            value={resisted}
            onChange={(e) => setResisted(e.target.value)}
            placeholder="Traffic, verdicts, other people’s moods…"
          />
          <Button size="lg" onClick={next} className="w-full sm:w-auto">
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "virtue" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">The compass, at dusk</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              Which virtue did you practice today?
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Virtue practiced">
            {VIRTUES.map((v) => (
              <button
                key={v}
                role="radio"
                aria-checked={virtuePracticed === v}
                onClick={() => setVirtuePracticed(v)}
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
          {morning && (
            <Card className="p-5">
              <CardLabel>This morning you committed to</CardLabel>
              <p className="mt-2 leading-relaxed">{morning.commitment || "—"}</p>
              <div className="mt-4">
                <Chips
                  label="Did you keep it?"
                  options={[
                    { id: "yes", label: "Kept it" },
                    { id: "partly", label: "Partly" },
                    { id: "no", label: "Not today" },
                  ]}
                  value={
                    keptCommitment === null ? null : keptCommitment ? "yes" : "no"
                  }
                  onChange={(id) => setKeptCommitment(id !== "no")}
                />
              </div>
            </Card>
          )}
          <Button size="lg" onClick={next} className="w-full sm:w-auto">
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "forward" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">Carry it forward</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              What should tomorrow inherit?
            </h1>
          </div>
          <Textarea
            label="What lesson should I carry forward?"
            rows={3}
            value={lesson}
            onChange={(e) => setLesson(e.target.value)}
          />
          <Textarea
            label="What will I do differently tomorrow?"
            optional
            rows={3}
            value={tomorrow}
            onChange={(e) => setTomorrow(e.target.value)}
          />
          <Button size="lg" onClick={next} className="w-full sm:w-auto">
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "notes" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">Before sleep</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              Gratitude, mood, and anything else.
            </h1>
          </div>
          <Textarea
            label="One thing I am grateful for"
            optional
            rows={2}
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="It happened — and having-happened cannot be taken."
          />
          <Chips
            label="How does tonight feel?"
            options={MOODS.map((m) => ({ id: m.id, label: m.label }))}
            value={mood}
            onChange={(id) => setMood(id === mood ? null : (id as Mood))}
          />
          <Textarea
            label="Journal notes"
            optional
            rows={5}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            hint="Freeform. Markdown-style **bold** and *italic* render in the journal."
          />
          <Button size="lg" onClick={finish} className="w-full sm:w-auto">
            Close the day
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
          <div className="flex gap-3">
            <Button onClick={() => router.push("/today")}>Return to today</Button>
            <Button variant="ghost" onClick={() => router.push("/journal")}>
              Open the journal
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
