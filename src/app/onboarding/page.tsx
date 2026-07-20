"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Chips, Input } from "@/components/ui/Field";
import { CitadelMark, VirtueGlyph } from "@/components/CitadelMark";
import { PassageBlock } from "@/components/PassageBlock";
import { useCitadel } from "@/lib/store";
import { getPassage, reflectionForDate } from "@/lib/content";
import { todayKey } from "@/lib/time";
import type { Challenge, ReflectionDepth, Virtue } from "@/lib/types";
import { CHALLENGE_META, VIRTUES, VIRTUE_META } from "@/lib/types";

const TOTAL_STEPS = 8;

const WHY_OPTIONS = [
  "Calm under pressure",
  "Clearer decisions",
  "Less anger",
  "Dealing with loss",
  "Discipline and focus",
  "A daily practice",
  "Curiosity",
].map((label) => ({ id: label, label }));

const CHALLENGE_OPTIONS = (
  Object.keys(CHALLENGE_META) as Challenge[]
).map((id) => ({ id, label: CHALLENGE_META[id].label }));

const DEPTH_OPTIONS: { id: ReflectionDepth; label: string; description?: string }[] = [
  { id: "concise", label: "Concise", description: "The passage and one question" },
  { id: "balanced", label: "Balanced", description: "Context and interpretation, briefly" },
  { id: "deep", label: "Deep", description: "Full context, history, and application" },
];

const YES_NO = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
] as const;
type YesNo = (typeof YES_NO)[number]["id"];

export default function OnboardingPage() {
  const router = useRouter();
  const setProfile = useCitadel((s) => s.setProfile);
  const setSettings = useCitadel((s) => s.setSettings);
  const setWeeklyVirtue = useCitadel((s) => s.setWeeklyVirtue);

  const [step, setStep] = useState(0);

  // Local step state, persisted to the store as each step completes.
  const [why, setWhy] = useState<string[]>([]);
  const [help, setHelp] = useState<Challenge[]>([]);
  const [virtue, setVirtue] = useState<Virtue | null>(null);
  const [morningTime, setMorningTime] = useState("07:00");
  const [eveningTime, setEveningTime] = useState("21:00");
  const [reminders, setReminders] = useState<YesNo | null>(null);
  const [depth, setDepth] = useState<ReflectionDepth | null>(null);
  const [companion, setCompanion] = useState<YesNo | null>(null);
  const [name, setName] = useState("");

  // Today's reflection, resolved client-side to avoid a stale build-time date.
  const [dateKey, setDateKey] = useState<string | null>(null);
  useEffect(() => setDateKey(todayKey()), []);

  const toggle = <T extends string>(list: T[], id: T): T[] =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  function saveStep(current: number) {
    switch (current) {
      case 1:
        setProfile({ whyStoicism: why });
        break;
      case 2:
        setProfile({ helpWith: help });
        break;
      case 3:
        if (virtue) {
          setProfile({ focusVirtue: virtue });
          setWeeklyVirtue(virtue);
        }
        break;
      case 4:
        setSettings({
          morningTime,
          eveningTime,
          remindersEnabled: reminders === "yes",
        });
        break;
      case 5:
        setSettings({
          ...(depth ? { depth } : {}),
          ...(companion ? { companionEnabled: companion === "yes" } : {}),
        });
        break;
      case 6:
        setSettings({ name: name.trim() });
        break;
    }
  }

  const advance = (save: boolean) => {
    if (save) saveStep(step);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  };

  const begin = () => {
    setProfile({ onboarded: true, startedAt: todayKey() });
    router.push("/morning");
  };

  const reflection = dateKey ? reflectionForDate(dateKey) : null;
  const passage = reflection ? getPassage(reflection.passageId) : undefined;
  const focusVirtue = virtue ?? "wisdom";

  return (
    <div className="min-h-dvh bg-bg text-ink flex flex-col">
      {/* Header: mark + progress */}
      <header className="max-w-xl w-full mx-auto px-4 sm:px-6 pt-6 flex items-center justify-between">
        <CitadelMark className="w-7 h-7 text-accent" />
        <div className="flex items-center gap-1.5" aria-hidden>
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === step
                  ? "w-5 bg-accent"
                  : i < step
                    ? "w-1.5 bg-accent/50"
                    : "w-1.5 bg-line-strong"
              }`}
            />
          ))}
        </div>
        <p className="sr-only" role="status">
          Step {step + 1} of {TOTAL_STEPS}
        </p>
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col">
        <div key={step} className="fade-up flex-1 flex flex-col">
          {/* ---------------- Step 0 · Welcome ---------------- */}
          {step === 0 && (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <CitadelMark className="w-20 h-20 text-accent" />
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-balance mt-8">
                Welcome to the citadel.
              </h1>
              <p className="text-mute leading-relaxed max-w-md mt-5">
                The Stoics believed each of us can build an inner fortress — a place
                of judgment that no event, no person, and no turn of fortune can
                breach. A few quiet questions will shape your practice. Nothing you
                share leaves this device.
              </p>
              <Button size="lg" className="mt-10" onClick={() => advance(false)}>
                Begin
              </Button>
            </div>
          )}

          {/* ---------------- Step 1 · Why Stoicism ---------------- */}
          {step === 1 && (
            <StepFrame
              title="What brings you to Stoicism?"
              lede="Choose as many as ring true. This shapes the passages you meet first."
            >
              <Chips
                label="I am here for"
                multi
                options={WHY_OPTIONS}
                value={why}
                onChange={(id) => setWhy((w) => toggle(w, id))}
              />
            </StepFrame>
          )}

          {/* ---------------- Step 2 · Challenges ---------------- */}
          {step === 2 && (
            <StepFrame
              title="What situations do you most want help handling?"
              lede="The reset exercises will be tuned to what actually presses on you."
            >
              <Chips
                label="Help me with"
                multi
                options={CHALLENGE_OPTIONS}
                value={help}
                onChange={(id) => setHelp((h) => toggle(h, id))}
              />
            </StepFrame>
          )}

          {/* ---------------- Step 3 · Focus virtue ---------------- */}
          {step === 3 && (
            <StepFrame
              title="Which virtue would you like to strengthen?"
              lede="You can change your focus any week. This is only where you begin."
            >
              <fieldset>
                <legend className="sr-only">Focus virtue</legend>
                <div
                  role="radiogroup"
                  aria-label="Focus virtue"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  {VIRTUES.map((v) => {
                    const active = virtue === v;
                    return (
                      <button
                        key={v}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setVirtue(v)}
                        className={`text-left rounded-card border p-5 min-h-11 transition-all duration-200 active:scale-[0.99] ${
                          active
                            ? "border-accent bg-accent-soft"
                            : "border-line bg-raised hover:border-accent"
                        }`}
                      >
                        <VirtueGlyph
                          virtue={v}
                          className={`w-7 h-7 ${active ? "text-accent" : "text-mute"}`}
                        />
                        <p className="font-serif text-xl font-semibold mt-3">
                          {VIRTUE_META[v].label}
                          <span className="text-faint font-normal text-sm">
                            {" "}
                            · {VIRTUE_META[v].greek}
                          </span>
                        </p>
                        <p className="text-sm text-mute leading-relaxed mt-1.5">
                          {VIRTUE_META[v].short}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </StepFrame>
          )}

          {/* ---------------- Step 4 · Times ---------------- */}
          {step === 4 && (
            <StepFrame
              title="When would you like to reflect?"
              lede="The practice works best anchored to real hours in your day."
            >
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Morning"
                    type="time"
                    value={morningTime}
                    onChange={(e) => setMorningTime(e.target.value)}
                  />
                  <Input
                    label="Evening"
                    type="time"
                    value={eveningTime}
                    onChange={(e) => setEveningTime(e.target.value)}
                  />
                </div>
                <div>
                  <Chips
                    label="Reminders"
                    options={[...YES_NO]}
                    value={reminders}
                    onChange={setReminders}
                  />
                  <p className="text-sm text-mute leading-snug mt-2">
                    Reminders are optional and can be adjusted or turned off at any
                    time in preferences.
                  </p>
                </div>
              </div>
            </StepFrame>
          )}

          {/* ---------------- Step 5 · Depth & Companion ---------------- */}
          {step === 5 && (
            <StepFrame
              title="How deep should reflections go?"
              lede="Every passage carries context and interpretation. Choose how much of it you want each day."
            >
              <div className="space-y-8">
                <Chips
                  label="Reflection depth"
                  options={DEPTH_OPTIONS}
                  value={depth}
                  onChange={setDepth}
                />
                <div>
                  <h2 className="font-serif text-2xl font-semibold">
                    Would you like the Companion?
                  </h2>
                  <p className="text-sm text-mute leading-relaxed mt-2 mb-4">
                    The Companion is an on-device Socratic guide that asks follow-up
                    questions when you bring it a difficult moment. It is not an AI
                    service — nothing you say to it is sent anywhere — and it is not
                    a therapist. You can disable it at any time.
                  </p>
                  <Chips
                    label="Enable the Companion"
                    options={[...YES_NO]}
                    value={companion}
                    onChange={setCompanion}
                  />
                </div>
              </div>
            </StepFrame>
          )}

          {/* ---------------- Step 6 · Name ---------------- */}
          {step === 6 && (
            <StepFrame
              title="What should we call you?"
              lede="Used only for the morning greeting."
            >
              <Input
                label="First name"
                optional
                hint="Stays on this device, like everything else."
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="given-name"
                placeholder="Marcus"
              />
            </StepFrame>
          )}

          {/* ---------------- Step 7 · First reflection ---------------- */}
          {step === 7 && (
            <div>
              <p className="small-caps text-accent mb-2">Your practice begins</p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-balance">
                Your first reflection is ready.
              </h1>
              {!reflection || !passage ? (
                <div className="space-y-3 mt-8" aria-hidden>
                  <div className="skeleton h-28" />
                  <div className="skeleton h-16" />
                </div>
              ) : (
                <div className="mt-8 space-y-6">
                  <div className="rounded-card border border-line bg-raised p-6 sm:p-8">
                    <PassageBlock passage={passage} />
                  </div>
                  <div>
                    <p className="small-caps text-faint">Today’s principle</p>
                    <p className="font-serif text-xl font-semibold leading-snug mt-1.5">
                      {reflection.principle}
                    </p>
                  </div>
                  <p className="text-mute leading-relaxed">
                    A fitting place to begin your work on{" "}
                    {VIRTUE_META[focusVirtue].label.toLowerCase()} —{" "}
                    {VIRTUE_META[focusVirtue].short.charAt(0).toLowerCase() +
                      VIRTUE_META[focusVirtue].short.slice(1)}
                  </p>
                  <Button size="lg" onClick={begin}>
                    Begin today’s practice
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ---------------- Controls ---------------- */}
        {step >= 1 && step <= 6 && (
          <div className="pt-10 flex items-center justify-between gap-3">
            <Button variant="ghost" onClick={() => setStep((s) => Math.max(s - 1, 0))}>
              <ArrowLeft className="w-4 h-4" aria-hidden />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => advance(false)}>
                Skip for now
              </Button>
              <Button onClick={() => advance(true)} disabled={step === 3 && !virtue}>
                Continue
              </Button>
            </div>
          </div>
        )}
        {step === 7 && (
          <div className="pt-10">
            <Button variant="ghost" onClick={() => setStep(6)}>
              <ArrowLeft className="w-4 h-4" aria-hidden />
              Back
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Step scaffold                                                      */
/* ------------------------------------------------------------------ */

function StepFrame({
  title,
  lede,
  children,
}: {
  title: string;
  lede: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-balance">
        {title}
      </h1>
      <p className="text-mute leading-relaxed mt-3">{lede}</p>
      <div className="mt-8">{children}</div>
    </div>
  );
}
