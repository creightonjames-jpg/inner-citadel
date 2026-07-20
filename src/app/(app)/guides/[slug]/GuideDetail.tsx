"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card, CardLabel, Divider } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { getAphorism, getGuide, getPassage, GUIDES } from "@/lib/content";
import { PHILOSOPHER_META, THEME_META } from "@/lib/types";

export function GuideDetail({ slug }: { slug: string }) {
  const guide = getGuide(slug);

  if (!guide) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <EmptyState
          title="Guide not found"
          body="Nothing here carries that name. The full set of guides is one step back."
          action={
            <ButtonLink href="/guides/" variant="secondary">
              Back to the guides
            </ButtonLink>
          }
        />
      </main>
    );
  }

  const index = GUIDES.findIndex((g) => g.slug === guide.slug);
  const prev = index > 0 ? GUIDES[index - 1] : null;
  const next = index < GUIDES.length - 1 ? GUIDES[index + 1] : null;

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="mb-8">
        <ButtonLink href="/guides/" variant="ghost" size="sm">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Guides
        </ButtonLink>
      </div>

      <header className="mb-8">
        <p className="small-caps text-accent mb-2">
          {guide.themes.map((t) => THEME_META[t]).join(" · ")}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ink text-balance">
          {guide.title}
        </h1>
        <p className="text-mute mt-3 leading-relaxed">{guide.tagline}</p>
      </header>

      {/* The essay */}
      <div className="prose-citadel text-ink space-y-5">
        {guide.essay.map((para, i) => (
          <p
            key={i}
            className={
              i === 0 ? "text-lg leading-loose" : "leading-loose"
            }
          >
            {para}
          </p>
        ))}
      </div>

      <Divider />

      <div className="space-y-10">
        {/* What to do */}
        <section aria-labelledby="guide-advice">
          <CardLabel className="mb-3" >
            <span id="guide-advice">What to do</span>
          </CardLabel>
          <ul className="space-y-3">
            {guide.advice.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-card border border-line bg-raised px-4 py-3.5 min-h-12"
              >
                <span
                  className="w-1.5 h-1.5 rotate-45 bg-accent shrink-0 mt-2"
                  aria-hidden="true"
                />
                <span className="text-ink leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* From the sources */}
        <section aria-labelledby="guide-sources">
          <CardLabel className="mb-3">
            <span id="guide-sources">From the sources</span>
          </CardLabel>
          <ul className="divide-y divide-line border border-line rounded-card overflow-hidden">
            {guide.passageIds.map((id) => {
              const p = getPassage(id);
              if (!p) return null;
              const opening =
                p.text.length > 90
                  ? `${p.text.slice(0, 90).trimEnd()}…`
                  : p.text;
              return (
                <li key={id}>
                  <Link
                    href={`/library/${id}/`}
                    className="flex flex-col gap-0.5 px-4 py-3 min-h-12 hover:bg-accent-soft transition-colors"
                  >
                    <span className="passage-serif italic text-ink leading-snug">
                      “{opening}”
                    </span>
                    <span className="text-xs text-mute">
                      {PHILOSOPHER_META[p.philosopher].name} · {p.source}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Kept short */}
        <section aria-labelledby="guide-aphorisms">
          <CardLabel className="mb-3">
            <span id="guide-aphorisms">Kept short</span>
          </CardLabel>
          <ul className="space-y-3">
            {guide.aphorismIds.map((id) => {
              const a = getAphorism(id);
              if (!a) return null;
              return (
                <li key={id}>
                  <Card className="p-4">
                    <p className="passage-serif text-ink leading-snug">
                      “{a.text}”
                    </p>
                    <p className="text-xs text-mute mt-2">
                      {PHILOSOPHER_META[a.philosopher].name} · {a.source}
                    </p>
                    <p className="text-sm text-mute leading-relaxed mt-2">
                      {a.note}
                    </p>
                  </Card>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <Divider />

      {/* Prev / next */}
      <nav aria-label="Between guides" className="flex justify-between gap-4">
        {prev ? (
          <Link
            href={`/guides/${prev.slug}/`}
            className="group flex-1 min-w-0 rounded-card border border-line p-4 hover:border-accent transition-colors"
          >
            <span className="small-caps text-faint flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Previous
            </span>
            <span className="block text-sm text-mute truncate mt-1 group-hover:text-ink transition-colors">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span className="flex-1" aria-hidden="true" />
        )}
        {next ? (
          <Link
            href={`/guides/${next.slug}/`}
            className="group flex-1 min-w-0 rounded-card border border-line p-4 text-right hover:border-accent transition-colors"
          >
            <span className="small-caps text-faint flex items-center justify-end gap-1.5">
              Next
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <span className="block text-sm text-mute truncate mt-1 group-hover:text-ink transition-colors">
              {next.title}
            </span>
          </Link>
        ) : (
          <span className="flex-1" aria-hidden="true" />
        )}
      </nav>
    </main>
  );
}
