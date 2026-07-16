"use client";

import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/AppShell";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { SaveRipple } from "@/components/ui/SaveRipple";
import { PassageBlock } from "@/components/PassageBlock";
import { useCitadel, useHydrated, uid } from "@/lib/store";
import { todayKey } from "@/lib/time";
import { getPassage, resetForChallenge } from "@/lib/content";
import { CHALLENGE_META, VIRTUE_META, VIRTUES } from "@/lib/types";
import type { Challenge, Passage, Virtue } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  The scripted engine                                                */
/* ------------------------------------------------------------------ */

type StageId =
  | "opening"
  | "facts"
  | "interpretation"
  | "control"
  | "virtue"
  | "action"
  | "close";

/** 2–3 alternates per stage; picked by message count so sessions vary. */
const STAGES: Record<Exclude<StageId, "close">, string[]> = {
  opening: [
    "What's on your mind?",
    "Where shall we begin — what are you carrying today?",
    "What's on your mind? Take whatever is loudest.",
  ],
  facts: [
    "Set the judgments aside for a moment — what happened, in plain facts? What would a camera have recorded?",
    "Before we weigh anything: what actually happened, stated plainly? Only what a camera would have recorded.",
    "Start with the bare events. What would a camera have recorded — no verdicts, just facts?",
  ],
  interpretation: [
    "And what have you concluded that the camera did not record?",
    "Now the other half: what have you added to those facts? What have you concluded that the camera did not record?",
    "So much for the record. What have you concluded that the camera did not record?",
  ],
  control: [
    "Of everything in this, what is actually yours — your next act, your words, your judgment? Name what is not yours as well.",
    "Sort it honestly. What in this belongs to you — your next act, your words, your judgment — and what does not?",
    "Divide it in two. Which parts are actually yours to command, and which parts never were?",
  ],
  virtue: [
    "Which virtue does this moment ask of you?",
    "If this moment is a test, which virtue is it testing?",
    "Every difficulty is a request for one virtue in particular. Which one is being asked of you here?",
  ],
  action: [
    "What is the next honorable action — something small enough to do today?",
    "Name one honorable act, small enough that today cannot refuse it.",
    "What is the next honorable action? Keep it small — something today can actually hold.",
  ],
};

const REFLECT_LEADS = [
  "“{frag}” — those are the facts as you set them down.",
  "You wrote: “{frag}”. That is what the camera saw.",
  "“{frag}” — hold that as the record.",
];

const CRISIS_PATTERN =
  /(suicide|kill myself|end my life|self harm|self-harm|hurt myself|don't want to live|no reason to live)/i;

const CHALLENGE_HINTS: [Challenge, RegExp][] = [
  ["anger", /\b(angry|anger|furious|rage|resent)/i],
  ["anxiety", /\b(anxious|anxiety|worr|nervous|dread|panic)/i],
  ["frustration", /\b(frustrat|stuck|blocked)/i],
  ["criticism", /\b(criticiz|criticis|judged|mocked|insult)/i],
  ["disappointment", /\b(disappoint|let down|letdown)/i],
  ["temptation", /\b(tempt|craving|urge|indulg)/i],
  ["conflict", /\b(conflict|argument|argue|fight|falling out)/i],
  ["loss", /\b(grief|griev|loss|died|death|passed away)/i],
  ["motivation", /\b(unmotivated|motivation|procrastinat|can't start|listless)/i],
  ["uncertainty", /\b(uncertain|unsure|unknown|undecided|limbo)/i],
];

function inferChallenge(text: string): Challenge {
  for (const [c, re] of CHALLENGE_HINTS) if (re.test(text)) return c;
  return "uncertainty";
}

function fragmentOf(text: string, max = 56): string {
  const clean = text.trim().replace(/\s+/g, " ");
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 24 ? lastSpace : max)}…`;
}

interface Msg {
  id: string;
  role: "companion" | "user";
  text: string;
}

interface Answers {
  opening: string;
  facts: string;
  interpretation: string;
  control: string;
  action: string;
}

const EMPTY_ANSWERS: Answers = {
  opening: "",
  facts: "",
  interpretation: "",
  control: "",
  action: "",
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function CompanionPage() {
  const hydrated = useHydrated();
  const enabled = useCitadel((s) => s.settings.companionEnabled);
  const setSettings = useCitadel((s) => s.setSettings);
  const addNote = useCitadel((s) => s.addNote);

  const [messages, setMessages] = useState<Msg[]>([]);
  const [stage, setStage] = useState<StageId>("opening");
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [answers, setAnswers] = useState<Answers>(EMPTY_ANSWERS);
  const [virtue, setVirtue] = useState<Virtue | null>(null);
  const [passage, setPassage] = useState<Passage | null>(null);
  const [crisis, setCrisis] = useState(false);
  const [pendingText, setPendingText] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [savedOnce, setSavedOnce] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  /** Typing indicator (~600ms) before each companion message. */
  function pushCompanion(text: string) {
    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: uid(), role: "companion", text }]);
    }, 600);
    timersRef.current.push(t);
  }

  function pushUser(text: string) {
    setMessages((m) => [...m, { id: uid(), role: "user", text }]);
  }

  function pick(list: string[], count: number): string {
    return list[count % list.length];
  }

  useEffect(() => {
    return () => timersRef.current.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!hydrated || !enabled || startedRef.current) return;
    startedRef.current = true;
    pushCompanion(pick(STAGES.opening, 0));
  }, [hydrated, enabled]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing, crisis]);

  /** Advance the script after a user answer at the current stage. */
  function advance(text: string, fromStage: StageId, count: number) {
    switch (fromStage) {
      case "opening": {
        setAnswers((a) => ({ ...a, opening: text }));
        if (!challenge) setChallenge(inferChallenge(text));
        setStage("facts");
        pushCompanion(pick(STAGES.facts, count));
        break;
      }
      case "facts": {
        setAnswers((a) => ({ ...a, facts: text }));
        setStage("interpretation");
        const lead = pick(REFLECT_LEADS, count).replace(
          "{frag}",
          fragmentOf(text)
        );
        pushCompanion(`${lead} ${pick(STAGES.interpretation, count)}`);
        break;
      }
      case "interpretation": {
        setAnswers((a) => ({ ...a, interpretation: text }));
        setStage("control");
        pushCompanion(pick(STAGES.control, count));
        break;
      }
      case "control": {
        setAnswers((a) => ({ ...a, control: text }));
        setStage("virtue");
        pushCompanion(pick(STAGES.virtue, count));
        break;
      }
      case "action": {
        setAnswers((a) => ({ ...a, action: text }));
        closeDialogue(text);
        break;
      }
      default:
        break;
    }
  }

  function closeDialogue(actionText: string) {
    const ch = challenge ?? "uncertainty";
    const exercise = resetForChallenge(ch, todayKey());
    const found = exercise?.passageId ? getPassage(exercise.passageId) : undefined;
    setPassage(found ?? null);
    setStage("close");

    const v = virtue ?? "wisdom";
    const lines = [
      "Here is what you set down.",
      `The facts: ${answers.facts || "—"}`,
      `Yours to carry: ${answers.control || "—"}`,
      `The virtue asked of you: ${VIRTUE_META[v].label} — ${VIRTUE_META[v].short}`,
      `The next honorable act: ${actionText || "—"}`,
      "Hold to the act. Release the rest.",
    ];
    pushCompanion(lines.join("\n\n"));
  }

  function handleUserText(raw: string) {
    const text = raw.trim();
    if (!text || typing || crisis) return;
    setInput("");
    pushUser(text);
    const normalized = text.replace(/[’‘]/g, "'");
    if (CRISIS_PATTERN.test(normalized)) {
      setCrisis(true);
      setPendingText(text);
      return;
    }
    advance(text, stage, messages.length);
  }

  function continueReflecting() {
    setCrisis(false);
    const text = pendingText;
    setPendingText(null);
    if (text) advance(text, stage, messages.length);
  }

  function chooseChallenge(c: Challenge) {
    if (typing || crisis) return;
    setChallenge(c);
    pushUser(CHALLENGE_META[c].label);
    setAnswers((a) => ({ ...a, opening: CHALLENGE_META[c].label }));
    setStage("facts");
    pushCompanion(pick(STAGES.facts, messages.length));
  }

  function chooseVirtue(v: Virtue) {
    if (typing || crisis) return;
    setVirtue(v);
    pushUser(VIRTUE_META[v].label);
    setStage("action");
    pushCompanion(pick(STAGES.action, messages.length));
  }

  function transcriptMarkdown(): string {
    const lines = messages.map((m) =>
      m.role === "companion" ? `**Companion:** ${m.text}` : `**You:** ${m.text}`
    );
    if (passage) {
      lines.push(
        "",
        `> “${passage.text}”`,
        `> — ${passage.source}`
      );
    }
    return lines.join("\n\n");
  }

  function saveToJournal() {
    const now = new Date().toISOString();
    addNote({
      id: uid(),
      date: todayKey(),
      title: "Companion dialogue",
      body: transcriptMarkdown(),
      tags: ["companion"],
      virtue: virtue,
      mood: null,
      favorite: false,
      createdAt: now,
      updatedAt: now,
      kind: "free",
    });
    setSavedOnce(true);
    setSaved(true);
    const t = setTimeout(() => setSaved(false), 1700);
    timersRef.current.push(t);
  }

  function startAgain() {
    setMessages([]);
    setStage("opening");
    setChallenge(null);
    setAnswers(EMPTY_ANSWERS);
    setVirtue(null);
    setPassage(null);
    setCrisis(false);
    setPendingText(null);
    setSavedOnce(false);
    pushCompanion(pick(STAGES.opening, 1));
  }

  /* ---------------------------------------------------------------- */

  if (!hydrated) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="skeleton h-10 w-56 mb-6 rounded-field" />
        <div className="skeleton h-40 rounded-card" />
      </main>
    );
  }

  if (!enabled) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <PageHeader
          eyebrow="On-device guide"
          title="The Companion"
          lede="A Socratic guide that asks before it advises. It runs entirely on this device."
        />
        <EmptyState
          title="The Companion is off"
          body="You have disabled the Companion. It is a scripted guide that runs entirely on this device — nothing you write is sent anywhere."
          action={
            <Button onClick={() => setSettings({ companionEnabled: true })}>
              Turn the Companion on
            </Button>
          }
        />
      </main>
    );
  }

  const showTextInput =
    stage !== "virtue" && stage !== "close" && !crisis;

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="On-device guide"
        title="The Companion"
        lede="A Socratic guide that asks before it advises. It runs entirely on this device."
      />

      {/* Dialogue */}
      <section aria-label="Dialogue" className="space-y-3">
        {messages.map((m) =>
          m.role === "companion" ? (
            <div key={m.id} className="flex justify-start">
              <div className="max-w-[85%] bg-raised border border-line rounded-card shadow-card px-4 py-3">
                <p className="font-serif text-[1.05rem] text-ink leading-relaxed whitespace-pre-wrap">
                  {m.text}
                </p>
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex justify-end">
              <div className="max-w-[85%] bg-accent-soft rounded-card px-4 py-3">
                <p className="text-ink text-sm leading-relaxed whitespace-pre-wrap">
                  {m.text}
                </p>
              </div>
            </div>
          )
        )}

        {typing && (
          <div className="flex justify-start" aria-hidden="true">
            <div className="bg-raised border border-line rounded-card px-4 py-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-mute animate-pulse" />
              <span
                className="w-1.5 h-1.5 rounded-full bg-mute animate-pulse"
                style={{ animationDelay: "150ms" }}
              />
              <span
                className="w-1.5 h-1.5 rounded-full bg-mute animate-pulse"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        )}

        {/* Crisis interruption */}
        {crisis && (
          <div
            role="status"
            className="bg-raised border border-accent rounded-card shadow-card px-5 py-5 space-y-3"
          >
            <p className="font-serif text-lg text-ink leading-relaxed">
              This sounds heavier than philosophy should carry alone.
            </p>
            <p className="text-sm text-mute leading-relaxed">
              Please consider reaching out to someone who can sit with you in
              it. If you are in the U.S., call or text 988 (Suicide &amp;
              Crisis Lifeline). Elsewhere, findahelpline.com lists local
              services.
            </p>
            <p className="text-sm text-faint leading-relaxed">
              The Companion is a reflection tool, not a crisis service or
              therapist.
            </p>
            <Button variant="secondary" size="sm" onClick={continueReflecting}>
              Continue reflecting
            </Button>
          </div>
        )}

        {/* Closing passage + actions */}
        {stage === "close" && !typing && !crisis && (
          <div className="space-y-4 pt-2">
            {passage && (
              <div className="bg-raised border border-line rounded-card shadow-card px-5 py-5">
                <PassageBlock passage={passage} size="md" />
              </div>
            )}
            <p className="text-sm text-mute">Keep this in your journal?</p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={saveToJournal} disabled={savedOnce}>
                {savedOnce ? "Saved to journal" : "Save to journal"}
              </Button>
              <Button variant="secondary" onClick={startAgain}>
                Start again
              </Button>
            </div>
          </div>
        )}

        <div ref={endRef} />
      </section>

      {/* Quick replies + input */}
      {stage === "opening" && !crisis && (
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Common challenges">
          {(Object.keys(CHALLENGE_META) as Challenge[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => chooseChallenge(c)}
              disabled={typing}
              className="px-4 h-10 min-h-10 rounded-full text-sm font-medium border border-line-strong text-mute hover:border-accent hover:text-ink transition-all duration-200 active:scale-[0.97] disabled:opacity-40"
            >
              {CHALLENGE_META[c].label}
            </button>
          ))}
        </div>
      )}

      {stage === "virtue" && !crisis && !typing && (
        <div className="mt-5 grid gap-2 sm:grid-cols-2" role="group" aria-label="The four virtues">
          {VIRTUES.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => chooseVirtue(v)}
              className="text-left px-4 py-3 rounded-card border border-line-strong hover:border-accent transition-colors"
            >
              <span className="block text-sm font-medium text-ink">
                {VIRTUE_META[v].label}
              </span>
              <span className="block text-xs text-mute mt-0.5 leading-snug">
                {VIRTUE_META[v].short}
              </span>
            </button>
          ))}
        </div>
      )}

      {showTextInput && (
        <form
          className="mt-5 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            handleUserText(input);
          }}
        >
          <label htmlFor="companion-input" className="sr-only">
            Your answer
          </label>
          <input
            id="companion-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={typing}
            placeholder="Write in your own words…"
            autoComplete="off"
            className="flex-1 min-h-11 bg-inset border border-line rounded-field px-4 py-2.5 text-ink placeholder:text-faint focus:border-accent focus:outline-none transition-colors"
          />
          <Button type="submit" variant="secondary" disabled={typing || !input.trim()}>
            Send
          </Button>
        </form>
      )}

      <p className="text-faint text-xs leading-relaxed mt-8">
        The Companion is a scripted philosophical guide. It is not a therapist,
        does not diagnose, and never sends your words anywhere.
      </p>

      <SaveRipple show={saved} message="Kept in your journal." />
    </main>
  );
}
