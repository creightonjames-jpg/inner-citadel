"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/AppShell";
import { VirtueGlyph } from "@/components/CitadelMark";
import { Button } from "@/components/ui/Button";
import { Card, CardLabel, Divider } from "@/components/ui/Card";
import { SaveRipple } from "@/components/ui/SaveRipple";
import { getPassage, VIRTUE_CHALLENGES, VIRTUE_CONTENT } from "@/lib/content";
import { useCitadel, useHydrated } from "@/lib/store";
import type { Virtue } from "@/lib/types";
import { PHILOSOPHER_META, VIRTUE_META, VIRTUES } from "@/lib/types";

/** Quadrant placement for the overlay buttons (compass positions). */
const QUADRANTS: Record<
  Virtue,
  { position: string; hint: string }
> = {
  wisdom: {
    position: "top-[3%] left-1/2 -translate-x-1/2",
    hint: "north",
  },
  courage: {
    position: "right-[1%] top-1/2 -translate-y-1/2",
    hint: "east",
  },
  justice: {
    position: "bottom-[3%] left-1/2 -translate-x-1/2",
    hint: "south",
  },
  temperance: {
    position: "left-[1%] top-1/2 -translate-y-1/2",
    hint: "west",
  },
};

/** Outer-ring arc for each quadrant, centered on its cardinal point. */
const ARCS: Record<Virtue, string> = {
  wisdom: "M 82.5 17.5 A 46 46 0 0 0 17.5 17.5",
  courage: "M 82.5 82.5 A 46 46 0 0 0 82.5 17.5",
  justice: "M 17.5 82.5 A 46 46 0 0 0 82.5 82.5",
  temperance: "M 17.5 17.5 A 46 46 0 0 0 17.5 82.5",
};

export default function VirtuesPage() {
  const hydrated = useHydrated();
  const profile = useCitadel((s) => s.profile);
  const mornings = useCitadel((s) => s.mornings);
  const evenings = useCitadel((s) => s.evenings);
  const resets = useCitadel((s) => s.resets);
  const setWeeklyVirtue = useCitadel((s) => s.setWeeklyVirtue);

  const [picked, setPicked] = useState<Virtue | null>(null);
  const [saved, setSaved] = useState(false);

  const virtue: Virtue = picked ?? profile.weeklyVirtue;
  const meta = VIRTUE_META[virtue];
  const content = VIRTUE_CONTENT[virtue];
  const challenges = VIRTUE_CHALLENGES.filter((c) => c.virtue === virtue);

  const practiceCount = useMemo(() => {
    let n = 0;
    for (const m of Object.values(mornings)) if (m.virtue === virtue) n += 1;
    for (const e of Object.values(evenings))
      if (e.virtuePracticed === virtue) n += 1;
    for (const r of resets) if (r.virtue === virtue) n += 1;
    return n;
  }, [mornings, evenings, resets, virtue]);

  function makeFocus() {
    setWeeklyVirtue(virtue);
    setSaved(true);
    setTimeout(() => setSaved(false), 1700);
  }

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="The four virtues"
        title="Virtue Compass"
        lede="One character, four directions — choose a bearing and practice it in ordinary hours."
      />

      {/* ------------------------------------------------------------ */}
      {/* The compass                                                   */}
      {/* ------------------------------------------------------------ */}
      <div className="relative w-full max-w-md mx-auto aspect-square my-6">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          {/* concentric circles */}
          <circle cx="50" cy="50" r="46" className="stroke-line" fill="none" strokeWidth="0.6" />
          <circle cx="50" cy="50" r="33" className="stroke-line" fill="none" strokeWidth="0.5" opacity="0.7" />
          <circle cx="50" cy="50" r="21" className="stroke-line" fill="none" strokeWidth="0.5" opacity="0.5" />
          {/* cross axes */}
          <path d="M50 4v17M50 79v17M4 50h17M79 50h17" className="stroke-line" strokeWidth="0.6" />
          {/* diagonal ticks */}
          <path
            d="M17.5 17.5l4.5 4.5M82.5 17.5l-4.5 4.5M17.5 82.5l4.5-4.5M82.5 82.5l-4.5-4.5"
            className="stroke-line"
            strokeWidth="0.5"
            opacity="0.6"
          />
          {/* quadrant arcs — selected arc carries the accent */}
          {VIRTUES.map((v) => (
            <path
              key={v}
              d={ARCS[v]}
              fill="none"
              className={v === virtue ? "stroke-accent" : "stroke-line"}
              strokeWidth={v === virtue ? 1.4 : 0.6}
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* quadrant buttons */}
        {VIRTUES.map((v) => {
          const active = v === virtue;
          return (
            <button
              key={v}
              type="button"
              aria-pressed={active}
              aria-label={`${VIRTUE_META[v].label} — ${VIRTUE_META[v].short}`}
              onClick={() => setPicked(v)}
              className={`absolute ${QUADRANTS[v].position} flex flex-col items-center justify-center gap-0.5 w-[27%] min-w-[4.5rem] min-h-12 py-2 rounded-card border transition-all duration-200 active:scale-[0.97] ${
                active
                  ? "bg-accent-soft border-accent text-accent"
                  : "bg-transparent border-transparent text-mute hover:text-ink hover:bg-accent-soft"
              }`}
            >
              <VirtueGlyph virtue={v} className="w-5 h-5" />
              <span className="text-xs font-medium">{VIRTUE_META[v].label}</span>
            </button>
          );
        })}

        {/* still center: the selected virtue's Greek name */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <p className="font-serif text-xl sm:text-2xl text-ink leading-none">
            {meta.greek}
          </p>
          <p className="small-caps text-faint mt-1.5">{meta.label}</p>
        </div>
      </div>

      {/* ------------------------------------------------------------ */}
      {/* Selected virtue panel                                         */}
      {/* ------------------------------------------------------------ */}
      <section aria-labelledby="virtue-heading" className="space-y-8">
        <div>
          <h2 id="virtue-heading" className="font-serif text-2xl text-ink">
            {meta.label}
          </h2>
          <p className="text-sm text-mute mt-1">
            {meta.latin} · {meta.greek}
          </p>
          <p className="text-ink leading-relaxed mt-4">{content.definition}</p>
        </div>

        <div>
          <CardLabel className="mb-3">In practice</CardLabel>
          <ul className="space-y-2.5">
            {content.examples.map((ex) => (
              <li key={ex} className="flex gap-3 text-mute leading-relaxed">
                <span
                  className="w-1.5 h-1.5 rotate-45 bg-accent shrink-0 mt-2"
                  aria-hidden="true"
                />
                <span>{ex}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <CardLabel className="mb-3">Commonly mistaken for</CardLabel>
          <ul className="space-y-2.5">
            {content.misunderstandings.map((m) => (
              <li key={m} className="flex gap-3 text-mute leading-relaxed">
                <span
                  className="w-1.5 h-1.5 rotate-45 bg-line-strong shrink-0 mt-2"
                  aria-hidden="true"
                />
                <span>{m}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <CardLabel className="mb-3">From the library</CardLabel>
          <ul className="divide-y divide-line border border-line rounded-card overflow-hidden">
            {content.passageIds.map((id) => {
              const p = getPassage(id);
              if (!p) return null;
              const opening =
                p.text.length > 72 ? `${p.text.slice(0, 72).trimEnd()}…` : p.text;
              return (
                <li key={id}>
                  <Link
                    href={`/library/${id}/`}
                    className="flex flex-col gap-0.5 px-4 py-3 min-h-12 hover:bg-accent-soft transition-colors"
                  >
                    <span className="passage-serif text-ink leading-snug">
                      “{opening}”
                    </span>
                    <span className="text-xs small-caps text-accent">
                      {PHILOSOPHER_META[p.philosopher].name}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <CardLabel className="mb-3">Questions to carry</CardLabel>
          <ul className="space-y-3">
            {content.prompts.map((prompt) => (
              <li key={prompt} className="flex gap-3">
                <span
                  className="w-1.5 h-1.5 rotate-45 bg-accent shrink-0 mt-2.5"
                  aria-hidden="true"
                />
                <span className="font-serif italic text-ink leading-relaxed">
                  {prompt}
                </span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-faint mt-3">
            Carry one with you — nothing to write.
          </p>
        </div>

        <div>
          <CardLabel className="mb-3">Small challenges</CardLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {challenges.map((c) => (
              <Card key={c.id} className="p-4">
                <h3 className="font-serif text-lg text-ink">{c.title}</h3>
                <p className="text-sm text-mute leading-relaxed mt-1.5">
                  {c.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent practice strip */}
        <div className="border border-line rounded-card px-4 py-3">
          {!hydrated ? (
            <div className="skeleton h-5 w-2/3" />
          ) : (
            <p className="text-sm text-mute">
              <span className="small-caps text-faint mr-2">Recent practice</span>
              {practiceCount === 0
                ? `No entries name ${meta.label.toLowerCase()} yet — the compass is set; the walking remains.`
                : `${meta.label} appears in ${practiceCount} ${
                    practiceCount === 1 ? "entry" : "entries"
                  } across your mornings, evenings, and resets.`}
            </p>
          )}
        </div>

        <Divider />

        {/* Weekly focus */}
        <Card className="p-5">
          <CardLabel className="mb-2">This week&rsquo;s focus</CardLabel>
          {!hydrated ? (
            <div className="skeleton h-16" />
          ) : (
            <>
              <div className="flex items-center gap-3">
                <VirtueGlyph
                  virtue={profile.weeklyVirtue}
                  className="w-6 h-6 text-accent"
                />
                <div>
                  <p className="font-serif text-xl text-ink">
                    {VIRTUE_META[profile.weeklyVirtue].label}
                  </p>
                  <p className="text-sm text-mute">
                    {VIRTUE_META[profile.weeklyVirtue].short}
                  </p>
                </div>
              </div>
              {virtue !== profile.weeklyVirtue && (
                <div className="mt-4">
                  <Button variant="secondary" onClick={makeFocus}>
                    Make {meta.label.toLowerCase()} this week&rsquo;s focus
                  </Button>
                </div>
              )}
            </>
          )}
        </Card>
      </section>

      <SaveRipple show={saved} message="Focus set." />
    </main>
  );
}
