"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Mic, MicOff } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Card, CardLabel } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea, Chips } from "@/components/ui/Field";
import { SaveRipple } from "@/components/ui/SaveRipple";
import { useCitadel, uid } from "@/lib/store";
import { todayKey } from "@/lib/time";
import { JOURNAL_PROMPTS } from "@/lib/content";
import { VIRTUES, VIRTUE_META, MOODS, type Virtue, type Mood } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Minimal typing for the Web Speech API                              */
/* ------------------------------------------------------------------ */

interface SpeechAlternativeLike {
  transcript: string;
}
interface SpeechResultLike {
  isFinal: boolean;
  0: SpeechAlternativeLike;
}
interface SpeechResultEventLike {
  resultIndex: number;
  results: { length: number; [index: number]: SpeechResultLike };
}
interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechResultEventLike) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

function NewEntryInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const addNote = useCitadel((s) => s.addNote);

  const promptId = searchParams.get("prompt");
  const prompt = promptId
    ? JOURNAL_PROMPTS.find((p) => p.id === promptId) ?? null
    : null;

  const [title, setTitle] = useState("");
  const [body, setBody] = useState(() =>
    prompt ? `> ${prompt.text}\n\n` : ""
  );
  const [tagsInput, setTagsInput] = useState("");
  const [virtue, setVirtue] = useState<Virtue | null>(null);
  const [mood, setMood] = useState<Mood | null>(null);
  const [error, setError] = useState<string | undefined>(undefined);
  const [saved, setSaved] = useState(false);

  // Voice-to-text
  const [speechAvailable, setSpeechAvailable] = useState(false);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    setSpeechAvailable(Boolean(getSpeechCtor()));
    return () => {
      recognitionRef.current?.stop();
      recognitionRef.current = null;
    };
  }, []);

  const stopListening = () => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  };

  const startListening = () => {
    const Ctor = getSpeechCtor();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event) => {
      let finalText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) finalText += result[0].transcript;
      }
      const addition = finalText.trim();
      if (!addition) return;
      setBody((b) => {
        if (!b) return addition;
        const sep = /\s$/.test(b) ? "" : " ";
        return b + sep + addition;
      });
    };
    rec.onend = () => {
      recognitionRef.current = null;
      setListening(false);
    };
    rec.onerror = () => {
      recognitionRef.current = null;
      setListening(false);
    };
    recognitionRef.current = rec;
    setListening(true);
    rec.start();
  };

  const save = () => {
    if (!body.trim()) {
      setError("Write something first — even a sentence.");
      return;
    }
    const now = new Date().toISOString();
    addNote({
      id: uid(),
      date: todayKey(),
      title: title.trim(),
      body,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      virtue,
      mood,
      favorite: false,
      createdAt: now,
      updatedAt: now,
      kind: "free",
    });
    setSaved(true);
    setTimeout(() => router.push("/journal"), 900);
  };

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <ButtonLink href="/journal" variant="ghost" size="sm" className="mb-4 -ml-3">
        <ArrowLeft className="w-4 h-4" aria-hidden />
        Journal
      </ButtonLink>
      <PageHeader
        eyebrow="Private journal"
        title="New entry"
        lede="A page for anything. It stays on this device."
      />

      {prompt && (
        <Card className="p-5 mb-6">
          <CardLabel>Today&apos;s prompt</CardLabel>
          <p className="font-serif text-lg text-ink mt-1.5 leading-relaxed">
            {prompt.text}
          </p>
        </Card>
      )}

      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <Input
          label="Title"
          optional
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="A name for this entry"
          maxLength={120}
        />

        <div className="space-y-2">
          <Textarea
            label="Entry"
            rows={10}
            hint="Markdown-style formatting — **bold**, *italic*, lists starting with “- ”, and “#” headings — renders in the saved entry."
            error={error}
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              if (error && e.target.value.trim()) setError(undefined);
            }}
            placeholder="What is on your mind?"
          />
          {speechAvailable && (
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={listening ? stopListening : startListening}
                aria-pressed={listening}
              >
                {listening ? (
                  <MicOff className="w-4 h-4" aria-hidden />
                ) : (
                  <Mic className="w-4 h-4" aria-hidden />
                )}
                {listening ? "Stop dictation" : "Dictate"}
              </Button>
              {listening && (
                <span
                  role="status"
                  className="flex items-center gap-2 text-sm text-mute"
                >
                  <span
                    className="w-2 h-2 rounded-full bg-accent animate-pulse"
                    aria-hidden
                  />
                  Listening…
                </span>
              )}
            </div>
          )}
        </div>

        <Input
          label="Tags"
          optional
          hint="Separate with commas — e.g. work, patience"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          placeholder="work, patience"
        />

        <Chips<Virtue>
          label="Virtue · optional"
          options={VIRTUES.map((v) => ({
            id: v,
            label: VIRTUE_META[v].label,
            description: VIRTUE_META[v].short,
          }))}
          value={virtue}
          onChange={(v) => setVirtue((cur) => (cur === v ? null : v))}
        />

        <Chips<Mood>
          label="Mood · optional"
          options={MOODS.map((m) => ({ id: m.id, label: m.label }))}
          value={mood}
          onChange={(m) => setMood((cur) => (cur === m ? null : m))}
        />

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" variant="primary" disabled={saved}>
            Keep this entry
          </Button>
          <ButtonLink href="/journal" variant="ghost">
            Cancel
          </ButtonLink>
        </div>
      </form>

      <SaveRipple show={saved} message="Kept." />
    </main>
  );
}

export default function NewEntryPage() {
  return (
    <Suspense
      fallback={
        <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
          <div className="skeleton h-10 w-48 rounded-field mb-6" aria-hidden />
          <div className="skeleton h-72 rounded-card" aria-hidden />
        </main>
      }
    >
      <NewEntryInner />
    </Suspense>
  );
}
