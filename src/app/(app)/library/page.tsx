"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Field";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { PASSAGES } from "@/lib/content";
import type { Philosopher, Theme } from "@/lib/types";
import { PHILOSOPHER_META, THEME_META, THEMES } from "@/lib/types";

export default function LibraryPage() {
  const [philosopher, setPhilosopher] = useState<Philosopher | "all">("all");
  const [theme, setTheme] = useState<Theme | "all">("all");
  const [query, setQuery] = useState("");

  /** Philosophers actually present in the collection, in meta order. */
  const philosophers = useMemo(() => {
    const present = new Set(PASSAGES.map((p) => p.philosopher));
    return (Object.keys(PHILOSOPHER_META) as Philosopher[]).filter((k) =>
      present.has(k)
    );
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PASSAGES.filter((p) => {
      if (philosopher !== "all" && p.philosopher !== philosopher) return false;
      if (theme !== "all" && !p.themes.includes(theme)) return false;
      if (
        q &&
        !p.text.toLowerCase().includes(q) &&
        !p.source.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
  }, [philosopher, theme, query]);

  const chipBase =
    "shrink-0 px-4 h-10 min-h-10 rounded-full text-sm font-medium border transition-all duration-200 active:scale-[0.97]";
  const chipOn = "bg-accent text-accent-ink border-accent";
  const chipOff =
    "bg-transparent text-mute border-line-strong hover:border-accent hover:text-ink";

  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="The Stoa"
        title="Library"
        lede="Public-domain translations and clearly-labeled paraphrases. Nothing invented."
      />

      {/* Philosopher mini-bios */}
      <section aria-label="Philosophers" className="mb-6">
        <div className="scroll-chips flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {philosophers.map((ph) => {
            const meta = PHILOSOPHER_META[ph];
            const active = philosopher === ph;
            return (
              <button
                key={ph}
                type="button"
                aria-pressed={active}
                onClick={() => setPhilosopher(active ? "all" : ph)}
                className={`shrink-0 w-48 text-left rounded-card border p-3.5 transition-all duration-200 active:scale-[0.98] ${
                  active
                    ? "bg-accent-soft border-accent"
                    : "bg-raised border-line hover:border-accent"
                }`}
              >
                <p className="small-caps text-accent">{meta.name}</p>
                <p className="text-xs text-mute mt-0.5">{meta.dates}</p>
                <p className="text-xs text-faint leading-snug mt-1.5">
                  {meta.role}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters */}
      <section aria-label="Filters" className="space-y-4">
        <fieldset>
          <legend className="block text-sm font-medium text-ink mb-2">
            Philosopher
          </legend>
          <div className="flex flex-wrap gap-2" role="radiogroup">
            <button
              type="button"
              role="radio"
              aria-checked={philosopher === "all"}
              onClick={() => setPhilosopher("all")}
              className={`${chipBase} ${philosopher === "all" ? chipOn : chipOff}`}
            >
              All
            </button>
            {philosophers.map((ph) => (
              <button
                key={ph}
                type="button"
                role="radio"
                aria-checked={philosopher === ph}
                onClick={() => setPhilosopher(ph)}
                className={`${chipBase} ${philosopher === ph ? chipOn : chipOff}`}
              >
                {PHILOSOPHER_META[ph].name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="block text-sm font-medium text-ink mb-2">
            Theme
          </legend>
          <div
            className="scroll-chips flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
            role="radiogroup"
          >
            <button
              type="button"
              role="radio"
              aria-checked={theme === "all"}
              onClick={() => setTheme("all")}
              className={`${chipBase} ${theme === "all" ? chipOn : chipOff}`}
            >
              All
            </button>
            {THEMES.map((t) => (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={theme === t}
                onClick={() => setTheme(t)}
                className={`${chipBase} ${theme === t ? chipOn : chipOff}`}
              >
                {THEME_META[t]}
              </button>
            ))}
          </div>
        </fieldset>

        <Input
          label="Search"
          type="search"
          placeholder="Search passages and sources"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </section>

      {/* Count line */}
      <p className="text-sm text-faint mt-6 mb-4" role="status">
        {filtered.length === PASSAGES.length
          ? `${PASSAGES.length} passages · every attribution verified`
          : `${filtered.length} of ${PASSAGES.length} passages · every attribution verified`}
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          title="Nothing matches"
          body="No passage fits those filters. Loosen one and the shelves refill."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setPhilosopher("all");
                setTheme("all");
                setQuery("");
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((p) => {
            const excerpt =
              p.text.length > 140
                ? `${p.text.slice(0, 140).trimEnd()}…`
                : p.text;
            return (
              <li key={p.id}>
                <Link href={`/library/${p.id}/`} className="block h-full group">
                  <Card className="p-5 h-full transition-shadow duration-300 hover:shadow-lift">
                    <p className="passage-serif text-lg text-ink leading-snug">
                      “{excerpt}”
                    </p>
                    <p className="small-caps text-accent mt-3">
                      {PHILOSOPHER_META[p.philosopher].name}
                    </p>
                    <p className="text-xs text-mute mt-0.5">{p.source}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {p.themes.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-full border border-line text-[0.7rem] text-faint"
                        >
                          {THEME_META[t]}
                        </span>
                      ))}
                    </div>
                  </Card>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
