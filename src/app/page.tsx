"use client";

import { useEffect, useState } from "react";
import {
  BookOpen,
  Lock,
  MoonStar,
  Shield,
  Sunrise,
  Trash2,
  Wind,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardLabel } from "@/components/ui/Card";
import { CitadelMark, VirtueGlyph } from "@/components/CitadelMark";
import { useCitadel, useHydrated } from "@/lib/store";
import {
  aphorismForDate,
  getPassage,
  GUIDES,
  reflectionForDate,
} from "@/lib/content";
import { todayKey } from "@/lib/time";
import { PHILOSOPHER_META, VIRTUES, VIRTUE_META } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Static copy                                                        */
/* ------------------------------------------------------------------ */

const RHYTHM = [
  {
    icon: Sunrise,
    title: "Morning preparation",
    tagline: "Meet the day with intention",
    time: "3 minutes",
    body: "A short reading and two taps — a passage, a principle, and one clear question: what is within my control today?",
  },
  {
    icon: Wind,
    title: "The moment",
    tagline: "A reset for when life presses",
    time: "60 seconds",
    body: "When anger, anxiety, or frustration arrives, pause and ask: what virtue does this moment require?",
  },
  {
    icon: MoonStar,
    title: "Evening review",
    tagline: "End the day with honesty",
    time: "3 taps",
    body: "Look back without flinching and decide: what action will I take tomorrow, having seen today clearly? Three taps record the answer.",
  },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "The morning question — what is actually in my control — has quietly changed how I walk into meetings.",
    who: "A project manager, six weeks in",
  },
  {
    quote:
      "I expected another habit app. What I found was ten honest minutes a day, and no one watching.",
    who: "A father of two, three months in",
  },
  {
    quote:
      "The evening review is the hard part, and the part I would not give up. It is where the practice lives.",
    who: "A physician, one year in",
  },
] as const;

const FAQ = [
  {
    q: "Is it free?",
    a: "Yes. The full practice — morning preparation, resets, evening review, the library, and the guides — is free and runs entirely on your device.",
  },
  {
    q: "Do I need an account?",
    a: "No. There is nothing to sign up for, no email to hand over, and no password to remember. You open the app and begin.",
  },
  {
    q: "Is my data private?",
    a: "Completely. The app stores only your daily taps and preferences, on your device. Nothing is written, and nothing leaves the phone — there is no cloud, no sync service, and no one, including us, who can see it.",
  },
  {
    q: "How much does it ask of me?",
    a: "About three minutes in the morning — a reading and two taps — and three taps at night. There is nothing to write.",
  },
  {
    q: "Is this therapy?",
    a: "No. The Inner Citadel is a philosophical practice, not a mental-health service, and its Companion is a guide for reflection, not a therapist. If you are struggling, please reach out to a professional — in the US, you can call or text 988 any time.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. It is an installable app that keeps working with no connection at all — on a plane, in the mountains, anywhere.",
  },
] as const;

const PREVIEW_TABS = ["Today", "Morning", "Library", "Guides"] as const;
type PreviewTab = (typeof PREVIEW_TABS)[number];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const hydrated = useHydrated();
  const onboarded = useCitadel((s) => s.profile.onboarded);
  const enterHref = hydrated && onboarded ? "/today" : "/onboarding";

  return (
    <div className="min-h-dvh bg-bg text-ink">
      <style>{`
        @keyframes citadel-breathe {
          0%, 100% { transform: scale(1); opacity: 0.55; }
          50% { transform: scale(1.04); opacity: 0.9; }
        }
        .citadel-breathe {
          animation: citadel-breathe 10s ease-in-out infinite;
          transform-origin: center;
        }
        [data-motion="reduced"] .citadel-breathe { animation: none; }
        @media (prefers-reduced-motion: reduce) {
          .citadel-breathe { animation: none; }
        }
      `}</style>

      {/* ---------------- Nav ---------------- */}
      <header className="relative z-10 max-w-5xl mx-auto flex items-center justify-between px-4 sm:px-6 py-5">
        <div className="flex items-center gap-3">
          <CitadelMark className="w-8 h-8 text-accent" />
          <span className="font-serif text-lg font-semibold">The Inner Citadel</span>
        </div>
        <ButtonLink variant="ghost" href={enterHref}>
          Enter
        </ButtonLink>
      </header>

      <main>
        {/* ---------------- Hero ---------------- */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="citadel-breathe pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-line"
          >
            <svg
              viewBox="0 0 800 800"
              fill="none"
              className="w-[52rem] h-[52rem] sm:w-[64rem] sm:h-[64rem]"
            >
              <circle cx="400" cy="400" r="390" stroke="currentColor" strokeWidth="1" opacity="0.35" />
              <circle cx="400" cy="400" r="310" stroke="currentColor" strokeWidth="1" opacity="0.5" />
              <circle cx="400" cy="400" r="230" stroke="currentColor" strokeWidth="1" opacity="0.65" />
              <circle cx="400" cy="400" r="150" stroke="currentColor" strokeWidth="1" opacity="0.8" />
              <circle cx="400" cy="400" r="70" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28 pb-24 sm:pb-32 text-center">
            <p className="small-caps text-accent fade-up">A daily stoic practice</p>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-balance leading-[1.08] mt-5 fade-up fade-up-1">
              Build a mind that circumstance cannot command.
            </h1>
            <p className="text-mute text-lg leading-relaxed max-w-xl mx-auto mt-6 fade-up fade-up-2">
              A private daily practice for clearer judgment, stronger character, and
              more deliberate action.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10 fade-up fade-up-3">
              <ButtonLink size="lg" href={enterHref}>
                Enter the Inner Citadel
              </ButtonLink>
              <ButtonLink variant="ghost" size="lg" href="#rhythm">
                See how it works
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* ---------------- The daily rhythm ---------------- */}
        <section id="rhythm" className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-8">
          <div className="max-w-2xl">
            <p className="small-caps text-accent">The daily rhythm</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-3">
              Three small appointments with yourself
            </h2>
            <p className="text-mute leading-relaxed mt-4">
              The ancients kept their practice in ordinary hours — at dawn, in the
              moment of provocation, and by lamplight. The rhythm asks three questions:
              what is within my control, what virtue does this moment require, and
              what action will I take.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            {RHYTHM.map(({ icon: Icon, title, tagline, time, body }) => (
              <Card key={title} className="p-6">
                <Icon className="w-6 h-6 text-accent" aria-hidden />
                <h3 className="font-serif text-xl font-semibold mt-4">{title}</h3>
                <p className="small-caps text-faint mt-1">
                  {tagline} · {time}
                </p>
                <p className="text-mute text-sm leading-relaxed mt-3">{body}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* ---------------- Product preview ---------------- */}
        <ProductPreview />

        {/* ---------------- Virtue compass ---------------- */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="small-caps text-accent">The virtue compass</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-3">
              Four directions for any decision
            </h2>
            <p className="text-mute leading-relaxed mt-4">
              The Stoics measured a life against four virtues. The compass keeps them
              in reach — one to focus on each week, all four to steer by.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
            {VIRTUES.map((v) => (
              <Card key={v} className="p-6 flex items-start gap-4">
                <VirtueGlyph virtue={v} className="w-7 h-7 text-accent shrink-0 mt-1" />
                <div>
                  <h3 className="font-serif text-xl font-semibold">
                    {VIRTUE_META[v].label}
                    <span className="text-faint font-normal text-base"> · {VIRTUE_META[v].greek}</span>
                  </h3>
                  <p className="text-mute text-sm leading-relaxed mt-2">
                    {VIRTUE_META[v].short}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* ---------------- Library & guides ---------------- */}
        <LibraryAndGuides />

        {/* ---------------- Privacy ---------------- */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <Card className="p-8 sm:p-12">
            <div className="max-w-2xl">
              <Shield className="w-8 h-8 text-accent" aria-hidden />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-5">
                Nothing you do here leaves your device.
              </h2>
              <p className="text-mute leading-relaxed mt-4">
                An examined life requires a room with the door closed. The Inner
                Citadel is built local-only, as a matter of principle.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4 mt-8 text-sm">
              {[
                { icon: Lock, text: "Everything is stored locally — no cloud, no sync, no server" },
                { icon: Shield, text: "No accounts, no analytics, no tracking, no ads" },
                { icon: BookOpen, text: "45 annotated passages · 39 aphorisms · 10 practical guides" },
                { icon: Trash2, text: "Delete it all in one tap; nothing lingers anywhere else" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-mute">
                  <Icon className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden />
                  {text}
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* ---------------- Testimonials ---------------- */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="small-caps text-accent">Voices from the practice</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-3">
              What a quiet practice sounds like
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4 mt-10">
            {TESTIMONIALS.map(({ quote, who }) => (
              <Card key={who} className="p-6 flex flex-col">
                <p className="small-caps text-faint">Fictional example</p>
                <blockquote className="passage-serif text-lg leading-snug text-ink mt-3">
                  “{quote}”
                </blockquote>
                <p className="text-sm text-mute mt-auto pt-4">{who}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <p className="small-caps text-accent">Questions</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-3">
            Asked plainly, answered plainly
          </h2>
          <div className="mt-8 border-t border-line">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none py-4 min-h-11 font-medium text-ink hover:text-accent transition-colors [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden
                    className="text-faint text-xl leading-none transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="text-mute text-sm leading-relaxed pb-5 pr-8">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ---------------- Final CTA ---------------- */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
          <CitadelMark className="w-12 h-12 text-accent mx-auto" />
          <p className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-6">
            The citadel is built on ordinary mornings.
          </p>
          <div className="mt-8">
            <ButtonLink size="lg" href={enterHref}>
              Enter the Inner Citadel
            </ButtonLink>
          </div>
        </section>
      </main>

      {/* ---------------- Footer ---------------- */}
      <footer className="border-t border-line">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CitadelMark className="w-6 h-6 text-accent" />
            <span className="text-sm text-mute">
              Private by design. Nothing you do here leaves your device.
            </span>
          </div>
          <p className="text-xs text-faint text-center sm:text-right">
            Passages from public-domain translations; paraphrases clearly labeled.
          </p>
        </div>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Interactive product preview                                        */
/* ------------------------------------------------------------------ */

function ProductPreview() {
  const [tab, setTab] = useState<PreviewTab>("Today");
  const [dateKey, setDateKey] = useState<string | null>(null);
  useEffect(() => setDateKey(todayKey()), []);

  const reflection = dateKey ? reflectionForDate(dateKey) : null;
  const passage = reflection ? getPassage(reflection.passageId) : undefined;
  const aphorism = dateKey ? aphorismForDate(dateKey, 1) : null;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        <div>
          <p className="small-caps text-accent">Inside the citadel</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-3">
            A practice, not a feed
          </h2>
          <p className="text-mute leading-relaxed mt-4">
            No streaks screaming for attention, no badges, no noise. Real passages
            from Marcus Aurelius, Seneca, and Epictetus, a place to think, and a
            record of who you are becoming. This preview is live — today it shows
            the same reflection the app would give you.
          </p>
          <div
            role="tablist"
            aria-label="Preview screens"
            className="flex flex-wrap gap-2 mt-8"
          >
            {PREVIEW_TABS.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                id={`preview-tab-${t}`}
                aria-controls="preview-panel"
                onClick={() => setTab(t)}
                className={`px-4 h-11 min-h-11 rounded-full text-sm font-medium border transition-all duration-200 active:scale-[0.97] ${
                  tab === t
                    ? "bg-accent text-accent-ink border-accent"
                    : "bg-transparent text-mute border-line-strong hover:border-accent hover:text-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Phone bezel */}
        <div
          id="preview-panel"
          role="tabpanel"
          aria-labelledby={`preview-tab-${tab}`}
          className="mx-auto w-full max-w-[22rem]"
        >
          <div className="rounded-3xl border border-line-strong bg-inset p-2.5 shadow-lift">
            <div className="rounded-[1.35rem] bg-bg border border-line overflow-hidden">
              <div className="flex items-center justify-between px-5 pt-4">
                <CitadelMark className="w-5 h-5 text-accent" />
                <span className="small-caps text-faint">{tab}</span>
              </div>
              <div className="px-5 py-5 min-h-[24rem]">
                {!reflection || !passage || !aphorism ? (
                  <div className="space-y-3" aria-hidden>
                    <div className="skeleton h-6 w-2/3" />
                    <div className="skeleton h-24" />
                    <div className="skeleton h-16" />
                  </div>
                ) : tab === "Today" ? (
                  <div className="space-y-4 fade-up">
                    <p className="small-caps text-accent">Today’s principle</p>
                    <p className="font-serif text-2xl font-semibold leading-snug text-balance">
                      {reflection.principle}
                    </p>
                    <p className="text-sm text-mute leading-relaxed">
                      {reflection.remember}
                    </p>
                    <div className="pt-2 space-y-2">
                      {[
                        { label: "Morning preparation", done: true },
                        { label: "Evening review", done: false },
                      ].map(({ label, done }) => (
                        <div
                          key={label}
                          className="flex items-center justify-between rounded-field border border-line bg-raised px-4 py-3 text-sm"
                        >
                          <span className={done ? "text-ink" : "text-mute"}>{label}</span>
                          <span className={`small-caps ${done ? "text-good" : "text-faint"}`}>
                            {done ? "Done" : "Later"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : tab === "Morning" ? (
                  <div className="space-y-4 fade-up">
                    <blockquote className="passage-serif text-xl leading-snug text-ink">
                      “{passage.text}”
                    </blockquote>
                    <div>
                      <p className="small-caps text-accent">
                        {PHILOSOPHER_META[passage.philosopher].name}
                      </p>
                      <p className="text-xs text-faint">{passage.source}</p>
                    </div>
                    <div className="rounded-field border border-line bg-raised px-4 py-3">
                      <p className="small-caps text-faint">This morning’s question</p>
                      <p className="text-sm text-mute leading-relaxed mt-1.5">
                        {reflection.question}
                      </p>
                    </div>
                  </div>
                ) : tab === "Library" ? (
                  <div className="space-y-4 fade-up">
                    <p className="small-caps text-faint">Today’s aphorism</p>
                    <blockquote className="passage-serif text-xl leading-snug text-ink">
                      “{aphorism.text}”
                    </blockquote>
                    <div>
                      <p className="small-caps text-accent">
                        {PHILOSOPHER_META[aphorism.philosopher].name}
                      </p>
                      <p className="text-xs text-faint">{aphorism.source}</p>
                    </div>
                    <div className="rounded-field border border-line bg-raised px-4 py-3">
                      <p className="small-caps text-faint">In practice</p>
                      <p className="text-sm text-mute leading-relaxed mt-1.5">
                        {aphorism.note}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 fade-up">
                    <p className="small-caps text-faint">Practical guides</p>
                    <p className="font-serif text-xl font-semibold">
                      For the situations that actually arrive
                    </p>
                    <div className="space-y-2">
                      {GUIDES.slice(0, 5).map((g) => (
                        <div
                          key={g.slug}
                          className="rounded-field border border-line bg-raised px-4 py-3"
                        >
                          <p className="text-sm font-medium text-ink">{g.title}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Library & guides                                                   */
/* ------------------------------------------------------------------ */

function LibraryAndGuides() {
  const [dateKey, setDateKey] = useState<string | null>(null);
  useEffect(() => setDateKey(todayKey()), []);

  const aphorism = dateKey ? aphorismForDate(dateKey, 2) : null;
  const guidePreview = GUIDES.slice(0, 6);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="small-caps text-accent">Library and guides</p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-balance mt-3">
          Two thousand years of counsel, a page at a time
        </h2>
        <p className="text-mute leading-relaxed mt-4">
          Forty-five annotated passages, thirty-six aphorisms with a practical
          note apiece, and ten guides for the situations that actually arrive.
          All of it readable in minutes, none of it asking you to write a word.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-4 mt-10">
        <Card className="p-6">
          <CardLabel>Today’s aphorism</CardLabel>
          {!aphorism ? (
            <div className="space-y-3 mt-3" aria-hidden>
              <div className="skeleton h-16" />
              <div className="skeleton h-10" />
            </div>
          ) : (
            <>
              <blockquote className="passage-serif text-xl leading-snug text-ink mt-3">
                “{aphorism.text}”
              </blockquote>
              <p className="small-caps text-accent mt-4">
                {PHILOSOPHER_META[aphorism.philosopher].name}
              </p>
              <p className="text-xs text-faint">{aphorism.source}</p>
              <p className="text-mute text-sm leading-relaxed mt-3">
                {aphorism.note}
              </p>
            </>
          )}
        </Card>
        <Card className="p-6">
          <CardLabel>Practical guides</CardLabel>
          <ul className="mt-3 space-y-2">
            {guidePreview.map((g) => (
              <li key={g.slug} className="text-sm text-ink">
                {g.title}
              </li>
            ))}
          </ul>
          <p className="text-mute text-sm leading-relaxed mt-4 border-t border-line pt-4">
            {guidePreview[0].title} — {guidePreview[0].tagline.toLowerCase()}.
          </p>
        </Card>
      </div>
    </section>
  );
}
