"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCitadel, useHydrated } from "@/lib/store";
import {
  getPassage,
  reflectionForDate,
  practicesForVirtue,
  aphorismForDate,
} from "@/lib/content";
import { todayKey, formatDate } from "@/lib/time";
import { VIRTUES, VIRTUE_META, type Virtue } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card, CardLabel, Divider } from "@/components/ui/Card";
import { PassageBlock } from "@/components/PassageBlock";
import { VirtueGlyph } from "@/components/CitadelMark";
import { ProgressRing } from "@/components/ui/ProgressRing";

type Step = "passage" | "virtue" | "practice" | "done";
const ORDER: Step[] = ["passage", "virtue", "practice", "done"];

export default function MorningPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const settings = useCitadel((s) => s.settings);
  const saveMorning = useCitadel((s) => s.saveMorning);
  const existing = useCitadel((s) => s.mornings[todayKey()]);

  const date = todayKey();
  const reflection = reflectionForDate(date);
  const passage = useMemo(() => getPassage(reflection.passageId)!, [reflection]);
  const aphorism = aphorismForDate(date, 3);

  const [step, setStep] = useState<Step>("passage");
  const [virtue, setVirtue] = useState<Virtue | null>(null);
  const [practice, setPractice] = useState<string | null>(null);

  const idx = ORDER.indexOf(step);
  const concise = settings.depth === "concise";
  const deep = settings.depth === "deep";
  const suggestions = virtue ? practicesForVirtue(virtue, date) : [];

  function next() {
    setStep(ORDER[idx + 1]);
    window.scrollTo({ top: 0 });
  }
  function back() {
    setStep(ORDER[idx - 1]);
  }

  function finish(chosenPractice: string) {
    if (!virtue) return;
    saveMorning({
      date,
      reflectionId: reflection.id,
      virtue,
      practice: chosenPractice,
      completedAt: new Date().toISOString(),
    });
    setPractice(chosenPractice);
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

  if (existing && step === "passage") {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <p className="small-caps text-accent">{formatDate(date)}</p>
        <h1 className="font-serif text-3xl font-semibold mt-1">
          This morning is already prepared.
        </h1>
        <Card className="mt-6 p-6 space-y-4">
          <div>
            <CardLabel>Today’s virtue</CardLabel>
            <p className="mt-1 flex items-center gap-2">
              <VirtueGlyph virtue={existing.virtue} className="w-5 h-5 text-accent" />
              {VIRTUE_META[existing.virtue].label}
            </p>
          </div>
          <div>
            <CardLabel>Today’s practice</CardLabel>
            <p className="mt-1">{existing.practice || "Carry the principle."}</p>
          </div>
          <div>
            <CardLabel>The principle</CardLabel>
            <p className="mt-1 font-serif text-lg">{reflection.principle}</p>
          </div>
        </Card>
        <div className="flex gap-3 mt-6">
          <Button variant="secondary" onClick={() => setStep("virtue")}>
            Choose again
          </Button>
          <Button variant="ghost" onClick={() => router.push("/today")}>
            Back to today
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      {step !== "done" && (
        <nav aria-label="Morning steps" className="flex items-center gap-2 mb-8 no-print">
          <button
            onClick={() => (idx === 0 ? router.push("/today") : back())}
            aria-label={idx === 0 ? "Back to today" : "Previous step"}
            className="p-2 -ml-2 text-mute hover:text-ink rounded-full"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden />
          </button>
          <div className="flex gap-1.5 mx-auto" aria-hidden>
            {ORDER.slice(0, 3).map((s, i) => (
              <span
                key={s}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === idx ? "w-6 bg-accent" : i < idx ? "w-1.5 bg-accent/60" : "w-1.5 bg-line-strong"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-faint tabular-nums w-9 text-right">
            {Math.min(idx + 1, 3)}/3
          </span>
        </nav>
      )}

      {step === "passage" && (
        <div className="fade-up space-y-8">
          <div>
            <p className="small-caps text-accent">{formatDate(date)} · morning reading</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
              Meet the day before it meets you.
            </h1>
          </div>
          <Card className="p-6 sm:p-8 grain overflow-hidden">
            <PassageBlock passage={passage} size="lg" />
          </Card>
          {!concise && (
            <section>
              <CardLabel>Plain language</CardLabel>
              <p className="prose-citadel mt-2 text-mute">{passage.interpretation}</p>
            </section>
          )}
          {deep && (
            <>
              <section>
                <CardLabel>Context</CardLabel>
                <p className="prose-citadel mt-2 text-mute">{passage.historicalContext}</p>
              </section>
              <section>
                <CardLabel>A modern example</CardLabel>
                <p className="prose-citadel mt-2 text-mute">{passage.modernExample}</p>
              </section>
            </>
          )}
          <Card className="p-5 border-accent/30 bg-accent-soft">
            <CardLabel className="text-accent">Today’s principle</CardLabel>
            <p className="font-serif text-xl mt-2 text-balance">{reflection.principle}</p>
          </Card>
          <section>
            <CardLabel>Carry this question</CardLabel>
            <p className="font-serif italic text-lg mt-2 text-mute text-balance">
              {reflection.question}
            </p>
            <p className="text-xs text-faint mt-2">
              Nothing to write — just take it with you.
            </p>
          </section>
          <Button size="lg" onClick={next} className="w-full sm:w-auto">
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "virtue" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">One tap</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              Which virtue does today require?
            </h1>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Virtue">
            {VIRTUES.map((v) => (
              <button
                key={v}
                role="radio"
                aria-checked={virtue === v}
                onClick={() => {
                  setVirtue(v);
                  setTimeout(next, 250);
                }}
                className={`text-left p-5 rounded-card border transition-all duration-200 active:scale-[0.99] ${
                  virtue === v
                    ? "border-accent bg-accent-soft shadow-card"
                    : "border-line bg-raised hover:border-line-strong"
                }`}
              >
                <span className={virtue === v ? "text-accent" : "text-mute"}>
                  <VirtueGlyph virtue={v} className="w-6 h-6" />
                </span>
                <p className="font-serif text-lg font-semibold mt-2">
                  {VIRTUE_META[v].label}
                  <span className="text-faint font-sans text-xs ml-2">{VIRTUE_META[v].greek}</span>
                </p>
                <p className="text-sm text-mute mt-1 leading-snug">{VIRTUE_META[v].short}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === "practice" && virtue && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">One more tap</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              Choose today’s practice.
            </h1>
            <p className="text-mute mt-2 leading-relaxed">
              One small drill in service of{" "}
              <span className="text-accent">{VIRTUE_META[virtue].label.toLowerCase()}</span>.
              Pick what fits the day.
            </p>
          </div>
          <div className="space-y-3" role="radiogroup" aria-label="Practice">
            {suggestions.map((c) => (
              <button
                key={c.id}
                role="radio"
                aria-checked={practice === c.title}
                onClick={() => finish(`${c.title} — ${c.description}`)}
                className="w-full text-left p-5 rounded-card border border-line bg-raised hover:border-accent hover:bg-accent-soft active:scale-[0.99] transition-all duration-200"
              >
                <p className="font-medium">{c.title}</p>
                <p className="text-sm text-mute mt-1 leading-relaxed">{c.description}</p>
              </button>
            ))}
            <button
              onClick={() => finish("")}
              className="w-full text-left p-5 rounded-card border border-line bg-transparent text-mute hover:text-ink hover:border-line-strong active:scale-[0.99] transition-all duration-200"
            >
              <p className="font-medium">Just carry the principle</p>
              <p className="text-sm mt-1 leading-relaxed">
                No drill today — the reading is enough.
              </p>
            </button>
          </div>
        </div>
      )}

      {step === "done" && (
        <div className="fade-up flex flex-col items-center text-center py-10">
          <div className="relative">
            <span className="ripple-ring absolute inset-0 m-auto w-28 h-28 rounded-full border border-accent" />
            <ProgressRing progress={1} size={120} stroke={5} label="Morning complete">
              <VirtueGlyph virtue={virtue ?? "wisdom"} className="w-8 h-8 text-accent" />
            </ProgressRing>
          </div>
          <h1 className="font-serif text-3xl font-semibold mt-8">The day is prepared.</h1>
          <p className="text-mute mt-3 max-w-sm leading-relaxed">{reflection.remember}</p>
          {practice && (
            <p className="text-sm text-mute mt-4 max-w-sm">
              <span className="small-caps text-faint mr-2">Today</span>
              {practice.split(" — ")[0]}
            </p>
          )}
          <Divider />
          <blockquote className="max-w-sm">
            <p className="passage-serif text-lg text-mute text-balance">“{aphorism.text}”</p>
            <footer className="small-caps text-faint mt-3">{aphorism.source}</footer>
          </blockquote>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Button onClick={() => router.push("/today")}>Return to today</Button>
            <Button variant="ghost" onClick={() => router.push(`/library/${passage.id}/`)}>
              Sit with the passage
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}
