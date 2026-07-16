"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PassageBlock } from "@/components/PassageBlock";
import { VirtueGlyph } from "@/components/CitadelMark";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardLabel, Divider } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { SaveRipple } from "@/components/ui/SaveRipple";
import { getPassage, PASSAGES } from "@/lib/content";
import { uid, useCitadel } from "@/lib/store";
import { todayKey } from "@/lib/time";
import { PHILOSOPHER_META, THEME_META, VIRTUE_META } from "@/lib/types";

export function PassageDetail({ slug }: { slug: string }) {
  const addNote = useCitadel((s) => s.addNote);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const passage = getPassage(slug);

  if (!passage) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <EmptyState
          title="Passage not found"
          body="Nothing in the library carries that reference. The shelves are one step back."
          action={
            <ButtonLink href="/library/" variant="secondary">
              Back to the library
            </ButtonLink>
          }
        />
      </main>
    );
  }

  const index = PASSAGES.findIndex((p) => p.id === passage.id);
  const prev = index > 0 ? PASSAGES[index - 1] : null;
  const next = index < PASSAGES.length - 1 ? PASSAGES[index + 1] : null;
  const attribution = `${PHILOSOPHER_META[passage.philosopher].name}, ${passage.source}`;

  function saveToJournal() {
    if (!passage) return;
    const now = new Date().toISOString();
    addNote({
      id: uid(),
      date: todayKey(),
      title: passage.source,
      body: `“${passage.text}”\n\n`,
      tags: ["passage"],
      virtue: passage.virtues[0] ?? null,
      mood: null,
      favorite: false,
      createdAt: now,
      updatedAt: now,
      kind: "free",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1700);
  }

  async function share() {
    if (!passage) return;
    const text = `${passage.text} — ${attribution}`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: passage.source, text });
      } catch {
        /* user dismissed the sheet */
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="mb-8">
        <ButtonLink href="/library/" variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Library
        </ButtonLink>
      </div>

      <PassageBlock passage={passage} size="lg" />

      <Divider />

      <div className="space-y-8">
        <section>
          <CardLabel className="mb-3">Plain language</CardLabel>
          <div className="prose-citadel text-ink leading-relaxed">
            <p>{passage.interpretation}</p>
          </div>
        </section>

        <section>
          <CardLabel className="mb-3">Historical context</CardLabel>
          <p className="text-mute leading-relaxed">{passage.historicalContext}</p>
        </section>

        <section>
          <CardLabel className="mb-3">A modern example</CardLabel>
          <p className="text-mute leading-relaxed">{passage.modernExample}</p>
        </section>

        <section>
          <CardLabel className="mb-3">Reflection</CardLabel>
          <p className="font-serif italic text-xl text-ink leading-relaxed">
            {passage.reflectionQuestion}
          </p>
          <div className="mt-3">
            <ButtonLink href="/journal/new/" variant="ghost" size="sm">
              Write about this
            </ButtonLink>
          </div>
        </section>

        {/* Meta */}
        <Card className="p-5 space-y-4">
          <div>
            <CardLabel className="mb-2">Themes</CardLabel>
            <div className="flex flex-wrap gap-2">
              {passage.themes.map((t) => (
                <Link
                  key={t}
                  href="/library/"
                  className="px-3 h-9 min-h-9 inline-flex items-center rounded-full border border-line-strong text-sm text-mute hover:border-accent hover:text-ink transition-colors"
                >
                  {THEME_META[t]}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <CardLabel className="mb-2">Virtues</CardLabel>
            <div className="flex flex-wrap gap-4">
              {passage.virtues.map((v) => (
                <span key={v} className="inline-flex items-center gap-2 text-ink">
                  <VirtueGlyph virtue={v} className="w-5 h-5 text-accent" />
                  <span className="text-sm">{VIRTUE_META[v].label}</span>
                </span>
              ))}
            </div>
          </div>
        </Card>

        {/* Save & share */}
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="secondary" onClick={saveToJournal}>
            Save to journal
          </Button>
          <Button variant="ghost" onClick={share}>
            Share
          </Button>
          {copied && (
            <p role="status" className="text-sm text-good">
              Copied
            </p>
          )}
        </div>
      </div>

      <Divider />

      {/* Prev / next */}
      <nav aria-label="Between passages" className="flex justify-between gap-4">
        {prev ? (
          <Link
            href={`/library/${prev.id}/`}
            className="group flex-1 min-w-0 rounded-card border border-line p-4 hover:border-accent transition-colors"
          >
            <span className="small-caps text-faint flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Previous
            </span>
            <span className="block text-sm text-mute truncate mt-1 group-hover:text-ink transition-colors">
              {prev.source}
            </span>
          </Link>
        ) : (
          <span className="flex-1" aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={`/library/${next.id}/`}
            className="group flex-1 min-w-0 rounded-card border border-line p-4 text-right hover:border-accent transition-colors"
          >
            <span className="small-caps text-faint flex items-center justify-end gap-1.5">
              Next
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="block text-sm text-mute truncate mt-1 group-hover:text-ink transition-colors">
              {next.source}
            </span>
          </Link>
        ) : (
          <span className="flex-1" aria-hidden="true" />
        )}
      </nav>

      <SaveRipple show={saved} message="Saved to your journal." />
    </main>
  );
}
