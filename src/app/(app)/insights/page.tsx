"use client";

import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { PageHeader } from "@/components/AppShell";
import { Card, CardLabel } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { useCitadel, useHydrated, currentStreak } from "@/lib/store";
import { computeInsights } from "@/lib/insights";
import { SAMPLE_INSIGHTS } from "@/lib/content";
import { formatShortDate } from "@/lib/time";
import {
  VIRTUES,
  VIRTUE_META,
  MOODS,
  CHALLENGE_META,
  type Virtue,
  type Mood,
  type Challenge,
} from "@/lib/types";

/**
 * Recharts needs concrete colors (SVG fills), so these four are the only
 * hardcoded hexes in the app — chosen to sit inside the token palette.
 */
const VIRTUE_HEX: Record<Virtue, string> = {
  wisdom: "#c29a63",
  courage: "#b0654f",
  justice: "#7fa88f",
  temperance: "#4a6e5a",
};

/** Opacity ramp for the mood proportion bar (accent-toned, not meaningful alone —
 *  the text list below carries the information). */
const MOOD_BAR_CLASSES = [
  "bg-accent",
  "bg-accent/75",
  "bg-accent/55",
  "bg-accent/40",
  "bg-accent/25",
  "bg-accent/15",
];

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-4">
      <p className="small-caps text-faint">{label}</p>
      <p className="font-serif text-2xl text-ink mt-1">{value}</p>
    </Card>
  );
}

function SectionCard({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={`p-5 ${className}`}>
      <CardLabel>{label}</CardLabel>
      <div className="mt-3">{children}</div>
    </Card>
  );
}

export default function InsightsPage() {
  const hydrated = useHydrated();
  const mornings = useCitadel((s) => s.mornings);
  const evenings = useCitadel((s) => s.evenings);
  const resets = useCitadel((s) => s.resets);
  const notes = useCitadel((s) => s.notes);

  const insights = useMemo(
    () => computeInsights({ mornings, evenings, resets, notes }),
    [mornings, evenings, resets, notes]
  );
  const streak = useMemo(
    () => currentStreak({ mornings, evenings, resets }),
    [mornings, evenings, resets]
  );

  const virtueData = VIRTUES.map((v) => ({
    name: VIRTUE_META[v].label,
    count: insights.virtueCounts[v],
    fill: VIRTUE_HEX[v],
  }));

  const moodEntries = MOODS.map((m) => ({
    id: m.id as Mood,
    label: m.label,
    count: insights.moodCounts[m.id] ?? 0,
  })).filter((m) => m.count > 0);
  const moodTotal = moodEntries.reduce((a, m) => a + m.count, 0);

  const challengeEntries = (
    Object.entries(insights.challengeCounts) as [Challenge, number][]
  ).sort((a, b) => b[1] - a[1]);

  const maxWordCount = insights.topWords[0]?.count ?? 1;

  return (
    <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="Patterns"
        title="Insights"
        lede="What your reflections are teaching you — patterns, not scores."
      />

      {!hydrated ? (
        <div className="space-y-4" aria-hidden>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="skeleton h-24 rounded-card" />
            <div className="skeleton h-24 rounded-card" />
            <div className="skeleton h-24 rounded-card" />
            <div className="skeleton h-24 rounded-card" />
          </div>
          <div className="skeleton h-56 rounded-card" />
          <div className="skeleton h-40 rounded-card" />
        </div>
      ) : !insights.hasEnoughData ? (
        <>
          <Card className="p-6 mb-6 text-center">
            <h2 className="font-serif text-xl text-ink">
              Your patterns are still forming
            </h2>
            <p className="text-sm text-mute mt-2 max-w-md mx-auto leading-relaxed">
              Insights unlock after about three days of practice. Until then,
              here is the kind of thing this page will notice — drawn from
              sample data, not yours.
            </p>
            <div className="mt-5">
              <ButtonLink href="/today" variant="secondary">
                Begin today&apos;s practice
              </ButtonLink>
            </div>
          </Card>
          <p
            className="small-caps text-warn border border-line rounded-full inline-block px-4 py-1.5 mb-4"
            role="note"
          >
            Sample data — shown until you have a few days of practice
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {SAMPLE_INSIGHTS.map((s) => (
              <Card key={s.id} className="p-5">
                <h3 className="font-serif text-lg text-ink">{s.title}</h3>
                <p className="text-sm text-mute mt-1.5 leading-relaxed">
                  {s.body}
                </p>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-4">
          {/* Stat row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatCard label="Days practiced" value={String(insights.totalDays)} />
            <StatCard
              label="Consistency, last 30 days"
              value={`${Math.round(insights.consistency * 100)}%`}
            />
            <StatCard
              label="Commitment rate"
              value={
                insights.commitmentRate === null
                  ? "—"
                  : `${Math.round(insights.commitmentRate * 100)}%`
              }
            />
            <StatCard
              label="Current streak"
              value={`${streak} ${streak === 1 ? "day" : "days"}`}
            />
          </div>

          {/* Virtues practiced */}
          <SectionCard label="Virtues practiced">
            <div aria-hidden className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={virtueData}
                  layout="vertical"
                  margin={{ top: 4, right: 16, bottom: 4, left: 4 }}
                >
                  <XAxis type="number" hide />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={92}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#8f887a", fontSize: 13 }}
                  />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                    {virtueData.map((d) => (
                      <Cell key={d.name} fill={d.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 mt-2 text-sm text-mute">
              {virtueData.map((d) => (
                <li key={d.name}>
                  {d.name} — {d.count}
                </li>
              ))}
            </ul>
          </SectionCard>

          {/* Practice rhythm */}
          <SectionCard label="Practice rhythm — last 14 days">
            <div className="flex gap-1 sm:gap-1.5">
              {insights.last14.map((d) => {
                const parts: string[] = [];
                if (d.morning) parts.push("morning");
                if (d.evening) parts.push("evening");
                if (d.resets)
                  parts.push(`${d.resets} ${d.resets === 1 ? "reset" : "resets"}`);
                const label = `${formatShortDate(d.date)}: ${
                  parts.length ? parts.join(", ") : "no practice"
                }`;
                return (
                  <div
                    key={d.date}
                    role="img"
                    aria-label={label}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-[10px] text-faint" aria-hidden>
                      {Number(d.date.slice(8))}
                    </span>
                    <span
                      aria-hidden
                      className={`w-full h-2 rounded-sm ${
                        d.morning ? "bg-dawn" : "bg-line"
                      }`}
                    />
                    <span
                      aria-hidden
                      className={`w-full h-2 rounded-sm ${
                        d.evening ? "bg-forest-bright" : "bg-line"
                      }`}
                    />
                    <span className="flex gap-0.5 h-1.5" aria-hidden>
                      {Array.from({ length: Math.min(d.resets, 3) }).map((_, i) => (
                        <span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-accent"
                        />
                      ))}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[11px] text-faint">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-dawn" aria-hidden />
                Morning
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-sm bg-forest-bright" aria-hidden />
                Evening
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden />
                Reset
              </span>
            </div>
          </SectionCard>

          {/* Mood balance */}
          <SectionCard label="Mood balance">
            {moodTotal === 0 ? (
              <p className="text-sm text-mute">
                No moods recorded yet. Evening reviews and notes can carry one.
              </p>
            ) : (
              <>
                <div
                  aria-hidden
                  className="flex h-3 rounded-full overflow-hidden bg-inset"
                >
                  {moodEntries.map((m, i) => (
                    <div
                      key={m.id}
                      className={MOOD_BAR_CLASSES[i % MOOD_BAR_CLASSES.length]}
                      style={{ width: `${(m.count / moodTotal) * 100}%` }}
                    />
                  ))}
                </div>
                <ul className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-sm text-mute">
                  {moodEntries.map((m) => (
                    <li key={m.id}>
                      {m.label} — {m.count} of {moodTotal}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </SectionCard>

          {/* Common challenges */}
          <SectionCard label="Common challenges">
            {challengeEntries.length === 0 ? (
              <p className="text-sm text-mute">
                No resets logged yet. When a hard moment sends you to a reset,
                it will be counted here.
              </p>
            ) : (
              <ul className="flex flex-wrap gap-2">
                {challengeEntries.map(([challenge, count]) => {
                  const top = challenge === insights.topChallenge;
                  return (
                    <li
                      key={challenge}
                      className={`inline-flex items-center gap-2 px-4 h-9 rounded-full text-sm border ${
                        top
                          ? "bg-accent-soft text-accent border-accent/40 font-medium"
                          : "text-mute border-line-strong"
                      }`}
                    >
                      {CHALLENGE_META[challenge].label}
                      <span className={top ? "text-accent" : "text-faint"}>
                        {count}
                      </span>
                      {top && <span className="sr-only">(most frequent)</span>}
                    </li>
                  );
                })}
              </ul>
            )}
          </SectionCard>

          {/* Recurring words */}
          <SectionCard label="Recurring words">
            {insights.topWords.length === 0 ? (
              <p className="text-sm text-mute">
                Not enough writing yet for words to recur.
              </p>
            ) : (
              <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                {insights.topWords.map((w, i) => (
                  <li
                    key={w.word}
                    className={i === 0 ? "text-ink" : "text-mute"}
                    style={{
                      fontSize: `${0.85 + Math.min(w.count / maxWordCount, 1) * 0.4}rem`,
                    }}
                  >
                    {w.word}
                    <span className="sr-only"> — used {w.count} times</span>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>

          {/* Narrative */}
          <SectionCard label="What your reflections are teaching you">
            {insights.narrative.length === 0 ? (
              <p className="text-sm text-mute leading-relaxed">
                Keep practicing — a few more entries and patterns will start to
                surface here.
              </p>
            ) : (
              <div className="space-y-4">
                {insights.narrative.map((para, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? "font-serif text-lg text-ink leading-relaxed"
                        : "text-sm text-mute leading-relaxed"
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            )}
            <p className="small-caps text-faint mt-5">
              Patterns are for noticing, not for grading.
            </p>
          </SectionCard>

          {/* Weekly teaser */}
          <Card className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <CardLabel>Weekly review</CardLabel>
              <p className="text-sm text-mute mt-1.5 leading-relaxed max-w-md">
                Your weekly review distills this into a letter.
              </p>
            </div>
            <ButtonLink href="/weekly" variant="secondary">
              Open weekly review
            </ButtonLink>
          </Card>
        </div>
      )}
    </main>
  );
}
