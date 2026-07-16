"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useCitadel, useHydrated, uid } from "@/lib/store";
import { resetForChallenge, getPassage } from "@/lib/content";
import { todayKey } from "@/lib/time";
import {
  CHALLENGE_META,
  VIRTUE_META,
  type Challenge,
  type Virtue,
  VIRTUES,
} from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card, CardLabel } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Field";
import { SaveRipple } from "@/components/ui/SaveRipple";
import { VirtueGlyph } from "@/components/CitadelMark";

const CHALLENGES = Object.keys(CHALLENGE_META) as Challenge[];

type Stage = "choose" | "breathe" | "facts" | "control" | "virtue" | "action" | "done";

export default function ResetPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const addReset = useCitadel((s) => s.addReset);
  const soundOn = useCitadel((s) => s.settings.sound);

  const [stage, setStage] = useState<Stage>("choose");
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [facts, setFacts] = useState("");
  const [inControl, setInControl] = useState("");
  const [virtue, setVirtue] = useState<Virtue | null>(null);
  const [action, setAction] = useState("");
  const [saved, setSaved] = useState(false);

  const exercise = challenge ? resetForChallenge(challenge, todayKey()) : null;
  const passage = exercise?.passageId ? getPassage(exercise.passageId) : null;

  function pick(c: Challenge) {
    setChallenge(c);
    setVirtue(resetForChallenge(c, todayKey()).virtue);
    setStage("breathe");
    window.scrollTo({ top: 0 });
  }

  function finish(save: boolean) {
    if (save && challenge && virtue) {
      addReset({
        id: uid(),
        date: todayKey(),
        challenge,
        facts: facts.trim(),
        inControl: inControl.trim(),
        virtue,
        action: action.trim() || exercise?.action || "",
        completedAt: new Date().toISOString(),
      });
      setSaved(true);
    }
    setStage("done");
    window.scrollTo({ top: 0 });
  }

  if (!hydrated) {
    return (
      <main className="w-full max-w-lg mx-auto px-4 py-10 space-y-4">
        <div className="skeleton h-8 w-1/2" />
        <div className="skeleton h-64" />
      </main>
    );
  }

  return (
    <main className="w-full max-w-lg mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SaveRipple show={saved} message="Kept in your journal." />

      {stage !== "choose" && stage !== "done" && (
        <button
          onClick={() => setStage(stage === "breathe" ? "choose" : "breathe")}
          aria-label="Back"
          className="p-2 -ml-2 mb-4 text-mute hover:text-ink rounded-full no-print"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden />
        </button>
      )}

      {stage === "choose" && (
        <div className="fade-up">
          <p className="small-caps text-accent">The moment</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1">
            What are you carrying right now?
          </h1>
          <p className="text-mute mt-2">Choose it. Sixty seconds is enough.</p>
          <div className="grid grid-cols-2 gap-2.5 mt-8">
            {CHALLENGES.map((c) => (
              <button
                key={c}
                onClick={() => pick(c)}
                className="min-h-14 p-4 text-left rounded-card bg-raised border border-line font-medium text-ink hover:border-accent hover:bg-accent-soft active:scale-[0.98] transition-all duration-200"
              >
                {CHALLENGE_META[c].label}
              </button>
            ))}
          </div>
        </div>
      )}

      {stage === "breathe" && challenge && exercise && (
        <BreathStage
          challengeLabel={CHALLENGE_META[challenge].label.toLowerCase()}
          soundOn={soundOn}
          onDone={() => setStage("facts")}
        />
      )}

      {stage === "facts" && exercise && (
        <div className="fade-up space-y-6">
          <StepHeading n={2} title="Name the facts, without judgment" />
          <p className="text-mute leading-relaxed">{exercise.reframe}</p>
          <Textarea
            label="What would a camera have recorded?"
            optional
            rows={3}
            value={facts}
            onChange={(e) => setFacts(e.target.value)}
            placeholder="Just the facts — no verdicts."
          />
          <Button size="lg" className="w-full" onClick={() => setStage("control")}>
            Continue
          </Button>
        </div>
      )}

      {stage === "control" && exercise && (
        <div className="fade-up space-y-6">
          <StepHeading n={3} title="Separate what is yours" />
          <Card className="p-4 bg-accent-soft border-accent/30">
            <p className="text-sm leading-relaxed">{exercise.controlHint}</p>
          </Card>
          <Textarea
            label="Within my control, right now"
            optional
            rows={3}
            value={inControl}
            onChange={(e) => setInControl(e.target.value)}
            placeholder="My next words, my next hour…"
          />
          <Button size="lg" className="w-full" onClick={() => setStage("virtue")}>
            Continue
          </Button>
        </div>
      )}

      {stage === "virtue" && exercise && (
        <div className="fade-up space-y-6">
          <StepHeading n={4} title="Which virtue does this ask of you?" />
          <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Virtue">
            {VIRTUES.map((v) => (
              <button
                key={v}
                role="radio"
                aria-checked={virtue === v}
                onClick={() => setVirtue(v)}
                className={`p-4 min-h-14 rounded-card border text-left transition-all duration-200 active:scale-[0.98] ${
                  virtue === v
                    ? "border-accent bg-accent-soft"
                    : "border-line bg-raised hover:border-line-strong"
                }`}
              >
                <span className={`inline-flex items-center gap-2 font-medium ${virtue === v ? "text-accent" : ""}`}>
                  <VirtueGlyph virtue={v} className="w-5 h-5" />
                  {VIRTUE_META[v].label}
                </span>
              </button>
            ))}
          </div>
          <p className="text-sm text-mute">
            Suggested for this moment: {VIRTUE_META[exercise.virtue].label.toLowerCase()}.
          </p>
          <Button size="lg" className="w-full" onClick={() => setStage("action")}>
            Continue
          </Button>
        </div>
      )}

      {stage === "action" && exercise && (
        <div className="fade-up space-y-6">
          <StepHeading n={5} title="Choose the next honorable action" />
          <Card className="p-4">
            <CardLabel>One option</CardLabel>
            <p className="mt-2 leading-relaxed text-sm">{exercise.action}</p>
          </Card>
          <Textarea
            label="Your next action"
            optional
            rows={2}
            value={action}
            onChange={(e) => setAction(e.target.value)}
            placeholder="Or write your own…"
          />
          <div className="flex flex-col gap-2.5">
            <Button size="lg" className="w-full" onClick={() => finish(true)}>
              Done — keep a record
            </Button>
            <Button variant="ghost" className="w-full" onClick={() => finish(false)}>
              Done — no record needed
            </Button>
          </div>
        </div>
      )}

      {stage === "done" && (
        <div className="fade-up flex flex-col items-center text-center py-10">
          <div className="w-16 h-16 rounded-full border border-accent flex items-center justify-center">
            <VirtueGlyph virtue={virtue ?? "temperance"} className="w-7 h-7 text-accent" />
          </div>
          <h1 className="font-serif text-3xl font-semibold mt-6">Steadied.</h1>
          {passage && (
            <blockquote className="passage-serif text-lg text-mute mt-6 max-w-sm text-balance">
              “{passage.text.length > 160 ? passage.text.slice(0, passage.text.indexOf(" ", 140)) + "…" : passage.text}”
              <footer className="small-caps text-faint mt-3 not-italic">
                {passage.source}
              </footer>
            </blockquote>
          )}
          <div className="flex gap-3 mt-8">
            <Button onClick={() => router.push("/today")}>Return to today</Button>
            <Button
              variant="ghost"
              onClick={() => {
                setStage("choose");
                setChallenge(null);
                setFacts("");
                setInControl("");
                setAction("");
                setSaved(false);
              }}
            >
              Reset again
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}

function StepHeading({ n, title }: { n: number; title: string }) {
  return (
    <div>
      <p className="small-caps text-accent">Step {n} of 5</p>
      <h1 className="font-serif text-2xl sm:text-3xl font-semibold mt-1 text-balance">{title}</h1>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Breathing stage — optional 30/60/90s timer with restrained orb     */
/* ------------------------------------------------------------------ */

function BreathStage({
  challengeLabel,
  soundOn,
  onDone,
}: {
  challengeLabel: string;
  soundOn: boolean;
  onDone: () => void;
}) {
  const [duration, setDuration] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);

  // 4s in / 6s out cycle
  useEffect(() => {
    if (duration === null) return;
    setRemaining(duration);
    const started = Date.now();
    const tick = setInterval(() => {
      const elapsed = (Date.now() - started) / 1000;
      const left = Math.max(0, duration - elapsed);
      setRemaining(Math.ceil(left));
      setPhase(elapsed % 10 < 4 ? "in" : "out");
      if (left <= 0) {
        clearInterval(tick);
        stopSound();
        onDone();
      }
    }, 250);
    return () => clearInterval(tick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration]);

  function startSound() {
    if (!soundOn) return;
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 110;
      osc2.frequency.value = 164.8;
      osc.type = "sine";
      osc2.type = "sine";
      gain.gain.value = 0;
      gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 2);
      osc.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc2.start();
      audioRef.current = { ctx, gain };
    } catch {}
  }
  function stopSound() {
    const a = audioRef.current;
    if (!a) return;
    try {
      a.gain.gain.linearRampToValueAtTime(0, a.ctx.currentTime + 0.8);
      setTimeout(() => a.ctx.close().catch(() => {}), 1000);
    } catch {}
    audioRef.current = null;
  }
  useEffect(() => stopSound, []);

  if (duration === null) {
    return (
      <div className="fade-up space-y-6">
        <StepHeading n={1} title="Pause and breathe" />
        <p className="text-mute leading-relaxed">
          You are carrying {challengeLabel}. Before anything else — one steady
          breath, or a timed minute if you have it.
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {[30, 60, 90].map((s) => (
            <button
              key={s}
              onClick={() => {
                setDuration(s);
                startSound();
              }}
              className="min-h-14 rounded-card bg-raised border border-line font-medium hover:border-accent hover:bg-accent-soft active:scale-[0.98] transition-all"
            >
              {s}s
            </button>
          ))}
        </div>
        <Button variant="ghost" className="w-full" onClick={onDone}>
          Skip the breath — go straight to the reset
        </Button>
      </div>
    );
  }

  return (
    <div className="fade-up flex flex-col items-center text-center py-8">
      <p className="small-caps text-accent mb-10">Breathe</p>
      <div className="relative flex items-center justify-center h-56 w-56" aria-hidden>
        <span className="absolute w-56 h-56 rounded-full border border-line" />
        <span className="absolute w-40 h-40 rounded-full border border-line" />
        <span
          className="w-36 h-36 rounded-full bg-accent-soft border border-accent/50 transition-transform ease-in-out"
          style={{
            transform: phase === "in" ? "scale(1)" : "scale(0.62)",
            transitionDuration: phase === "in" ? "4000ms" : "6000ms",
          }}
        />
      </div>
      <p className="font-serif text-2xl mt-10" role="status" aria-live="polite">
        {phase === "in" ? "Breathe in" : "Let it go"}
      </p>
      <p className="text-faint text-sm mt-2 tabular-nums">{remaining}s</p>
      <Button
        variant="ghost"
        className="mt-8"
        onClick={() => {
          stopSound();
          onDone();
        }}
      >
        Continue
      </Button>
    </div>
  );
}
