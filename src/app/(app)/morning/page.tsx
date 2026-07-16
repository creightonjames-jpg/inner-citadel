"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCitadel, useHydrated } from "@/lib/store";
import { getPassage, reflectionForDate } from "@/lib/content";
import { todayKey, formatDate } from "@/lib/time";
import { VIRTUES, VIRTUE_META, type Virtue } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card, CardLabel, Divider } from "@/components/ui/Card";
import { Textarea, Input } from "@/components/ui/Field";
import { PassageBlock } from "@/components/PassageBlock";
import { VirtueGlyph } from "@/components/CitadelMark";
import { ProgressRing } from "@/components/ui/ProgressRing";

type Step = "passage" | "reflect" | "control" | "virtue" | "commit" | "done";
const ORDER: Step[] = ["passage", "reflect", "control", "virtue", "commit", "done"];

export default function MorningPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const settings = useCitadel((s) => s.settings);
  const profile = useCitadel((s) => s.profile);
  const saveMorning = useCitadel((s) => s.saveMorning);
  const existing = useCitadel((s) => s.mornings[todayKey()]);

  const date = todayKey();
  const reflection = reflectionForDate(date);
  const passage = useMemo(() => getPassage(reflection.passageId)!, [reflection]);

  const [step, setStep] = useState<Step>("passage");
  const [intention, setIntention] = useState("");
  const [inControl, setInControl] = useState("");
  const [outOfControl, setOutOfControl] = useState("");
  const [virtue, setVirtue] = useState<Virtue | null>(null);
  const [commitment, setCommitment] = useState("");
  const [error, setError] = useState("");

  const idx = ORDER.indexOf(step);
  const deep = settings.depth === "deep";
  const concise = settings.depth === "concise";

  function next() {
    setError("");
    setStep(ORDER[idx + 1]);
    window.scrollTo({ top: 0 });
  }
  function back() {
    setError("");
    setStep(ORDER[idx - 1]);
  }

  function finish() {
    if (!virtue) return;
    saveMorning({
      date,
      reflectionId: reflection.id,
      intention: intention.trim(),
      inControl: inControl.trim(),
      outOfControl: outOfControl.trim(),
      virtue,
      commitment: commitment.trim(),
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

  if (existing && step === "passage") {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <p className="small-caps text-accent">{formatDate(date)}</p>
        <h1 className="font-serif text-3xl font-semibold mt-1">
          This morning is already prepared.
        </h1>
        <Card className="mt-6 p-6 space-y-4">
          <div>
            <CardLabel>Your intention</CardLabel>
            <p className="mt-1">{existing.intention || "—"}</p>
          </div>
          <div>
            <CardLabel>Within your control</CardLabel>
            <p className="mt-1">{existing.inControl || "—"}</p>
          </div>
          <div>
            <CardLabel>Virtue</CardLabel>
            <p className="mt-1">{VIRTUE_META[existing.virtue].label}</p>
          </div>
          <div>
            <CardLabel>Commitment</CardLabel>
            <p className="mt-1">{existing.commitment || "—"}</p>
          </div>
        </Card>
        <div className="flex gap-3 mt-6">
          <Button variant="secondary" onClick={() => setStep("reflect")}>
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
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      {/* progress dots */}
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
            {ORDER.slice(0, 5).map((s, i) => (
              <span
                key={s}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === idx ? "w-6 bg-accent" : i < idx ? "w-1.5 bg-accent/60" : "w-1.5 bg-line-strong"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-faint tabular-nums w-9 text-right">
            {Math.min(idx + 1, 5)}/5
          </span>
        </nav>
      )}

      {step === "passage" && (
        <div className="fade-up space-y-8">
          <div>
            <p className="small-caps text-accent">{formatDate(date)} · morning preparation</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
              Meet the day before it meets you.
            </h1>
          </div>
          <Card className="p-6 sm:p-8 grain overflow-hidden">
            <PassageBlock passage={passage} size="lg" />
          </Card>
          {!concise && (
            <div className="space-y-5">
              <section>
                <CardLabel>Plain language</CardLabel>
                <p className="prose-citadel mt-2 text-mute">{passage.interpretation}</p>
              </section>
              {deep && (
                <section>
                  <CardLabel>Context</CardLabel>
                  <p className="prose-citadel mt-2 text-mute">{passage.historicalContext}</p>
                </section>
              )}
            </div>
          )}
          <Card className="p-5 border-accent/30 bg-accent-soft">
            <CardLabel className="text-accent">Today’s principle</CardLabel>
            <p className="font-serif text-xl mt-2 text-balance">{reflection.principle}</p>
          </Card>
          <Button size="lg" onClick={next} className="w-full sm:w-auto">
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "reflect" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">Reflection</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1 text-balance">
              {reflection.question}
            </h1>
          </div>
          <Textarea
            label="Your intention for today"
            hint="One or two sentences. Who do you intend to be today, whatever happens?"
            rows={4}
            value={intention}
            onChange={(e) => setIntention(e.target.value)}
            placeholder="Today I intend to…"
          />
          <Button size="lg" onClick={next} className="w-full sm:w-auto">
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "control" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">The two columns</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              What is within your control today?
            </h1>
            <p className="text-mute mt-2 leading-relaxed">
              Your own acts — judgments, words, effort, responses. Sort today’s
              weight into the column it belongs to.
            </p>
          </div>
          <Textarea
            label="Within my control"
            rows={3}
            value={inControl}
            onChange={(e) => setInControl(e.target.value)}
            placeholder="My effort on…, how I respond to…, whether I…"
          />
          {!concise && (
            <Textarea
              label="Outside my control — to be met, not managed"
              optional
              rows={3}
              value={outOfControl}
              onChange={(e) => setOutOfControl(e.target.value)}
              placeholder="Others’ opinions, the outcome of…, the past…"
            />
          )}
          <Button size="lg" onClick={next} className="w-full sm:w-auto">
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "virtue" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">The compass</p>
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
                onClick={() => setVirtue(v)}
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
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          <Button
            size="lg"
            onClick={() => (virtue ? next() : setError("Choose the virtue today asks of you."))}
            className="w-full sm:w-auto"
          >
            Continue <ArrowRight className="w-4 h-4" aria-hidden />
          </Button>
        </div>
      )}

      {step === "commit" && (
        <div className="fade-up space-y-6">
          <div>
            <p className="small-caps text-accent">One action</p>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1">
              What action will you take?
            </h1>
            <p className="text-mute mt-2 leading-relaxed">
              One practical commitment — small enough to be certain, concrete
              enough to be verified tonight.
            </p>
          </div>
          <Input
            label="Today I will"
            value={commitment}
            onChange={(e) => setCommitment(e.target.value)}
            placeholder="e.g. Call Dana before noon and listen more than I speak"
          />
          {virtue && (
            <p className="text-sm text-mute">
              In service of <span className="text-accent">{VIRTUE_META[virtue].label.toLowerCase()}</span>
              {profile.weeklyVirtue === virtue ? " — this week’s focus." : "."}
            </p>
          )}
          <Button size="lg" onClick={finish} className="w-full sm:w-auto">
            Complete the preparation
          </Button>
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
          <p className="text-mute mt-3 max-w-sm leading-relaxed">
            {reflection.remember}
          </p>
          <Divider />
          <div className="flex flex-col sm:flex-row gap-3">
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
