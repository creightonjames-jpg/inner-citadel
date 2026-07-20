"use client";

import Link from "next/link";
import { PageHeader } from "@/components/AppShell";
import { Card } from "@/components/ui/Card";
import { dayNumber, GUIDES } from "@/lib/content";
import { useHydrated } from "@/lib/store";
import { todayKey } from "@/lib/time";
import { THEME_META } from "@/lib/types";

export default function GuidesPage() {
  const hydrated = useHydrated();
  const featured = GUIDES[dayNumber(todayKey()) % GUIDES.length];

  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="Practical stoicism"
        title="Guides"
        lede="Old advice for present difficulties — what the Stoics would tell you, and what to do about it."
      />

      {/* Featured: today's guide */}
      {!hydrated ? (
        <div className="skeleton h-20 mb-8" />
      ) : (
        <Link
          href={`/guides/${featured.slug}/`}
          className="group block mb-8 rounded-card border border-line bg-raised px-5 py-4 min-h-12 hover:border-accent hover:shadow-lift transition-all duration-300"
        >
          <p className="small-caps text-faint">Where to begin today</p>
          <div className="flex items-baseline justify-between gap-4 mt-1.5">
            <p className="font-serif text-xl text-ink group-hover:text-accent transition-colors">
              {featured.title}
            </p>
            <span className="small-caps text-accent shrink-0" aria-hidden="true">
              Read
            </span>
          </div>
          <p className="text-sm text-mute mt-0.5">{featured.tagline}</p>
        </Link>
      )}

      {/* All guides */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {GUIDES.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}/`} className="block h-full group">
              <Card className="p-5 h-full transition-shadow duration-300 hover:shadow-lift">
                <h2 className="font-serif text-xl text-ink group-hover:text-accent transition-colors">
                  {g.title}
                </h2>
                <p className="text-sm text-mute leading-relaxed mt-1">
                  {g.tagline}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {g.themes.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-full border border-line text-[0.7rem] text-faint"
                    >
                      {THEME_META[t]}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-faint mt-3">
                  {g.passageIds.length} passages · {g.aphorismIds.length}{" "}
                  aphorisms
                </p>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
