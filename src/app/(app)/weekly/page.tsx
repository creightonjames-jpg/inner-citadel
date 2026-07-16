"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/AppShell";
import { VirtueGlyph } from "@/components/CitadelMark";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card, CardLabel, Divider } from "@/components/ui/Card";
import { Textarea } from "@/components/ui/Field";
import { EmptyState } from "@/components/ui/EmptyState";
import { SaveRipple } from "@/components/ui/SaveRipple";
import {
  getPassage,
  SAMPLE_WEEKLY_REVIEWS,
  weeklyThemeForDate,
} from "@/lib/content";
import { uid, useCitadel, useHydrated } from "@/lib/store";
import { addDays, formatShortDate, mondayOf, todayKey } from "@/lib/time";
import type {
  Challenge,
  EveningEntry,
  MorningEntry,
  ResetEntry,
  Virtue,
  WeeklyReview,
} from "@/lib/types";
import { CHALLENGE_META, VIRTUE_META } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Deterministic review composition from the past seven days          */
/* ------------------------------------------------------------------ */

function composeReview(input: {
  weekOf: string;
  mornings: MorningEntry[];
  evenings: EveningEntry[];
  resets: ResetEntry[];
}): WeeklyReview {
  const { weekOf, mornings, evenings, resets } = input;
  const today = todayKey();
  const theme = weeklyThemeForDate(today);
  const themePassage = getPassage(theme.passageId);

  // Key moments: the two most substantial "did well" entries, verbatim.
  const didWell = evenings
    .map((e) => e.didWell.trim())
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .slice(0, 2);
  const keyMoments =
    didWell.length > 0
      ? didWell.join(" ")
      : "No evening reflections were completed this week, so no moments were recorded in your own words.";

  // Recurring challenges: the most frequent reset trigger.
  const counts = new Map<Challenge, number>();
  for (const r of resets) counts.set(r.challenge, (counts.get(r.challenge) ?? 0) + 1);
  let topChallenge: Challenge | null = null;
  let topCount = 0;
  for (const [c, n] of counts) {
    if (n > topCount) {
      topChallenge = c;
      topCount = n;
    }
  }
  const recurringChallenges = topChallenge
    ? `${CHALLENGE_META[topChallenge].label} was the most frequent reset trigger this week — ${topCount} of ${resets.length} ${
        resets.length === 1 ? "reset" : "resets"
      }.`
    : "No resets were needed this week.";

  // Progress: plain counts.
  const reflections = mornings.length + evenings.length;
  const progress = `${reflections} ${
    reflections === 1 ? "reflection" : "reflections"
  } completed (${mornings.length} morning, ${evenings.length} evening), ${
    resets.length
  } ${resets.length === 1 ? "reset" : "resets"}.`;

  // Virtues practiced across the week.
  const virtueSet = new Set<Virtue>();
  for (const m of mornings) virtueSet.add(m.virtue);
  for (const e of evenings) if (e.virtuePracticed) virtueSet.add(e.virtuePracticed);
  for (const r of resets) virtueSet.add(r.virtue);
  const virtuesPracticed = Array.from(virtueSet);

  // Commitments from evening reviews.
  const tracked = evenings.filter((e) => e.keptCommitment !== null);
  const commitmentsTotal = tracked.length;
  const commitmentsKept = tracked.filter((e) => e.keptCommitment === true).length;

  // Pattern: pick the template the data supports.
  let pattern: string;
  if (topChallenge && topCount >= 2) {
    pattern = `${CHALLENGE_META[topChallenge].label} repeated ${topCount} times this week. When the same trigger returns, it is usually structural — a situation, an hour of the day, a standing meeting — rather than a failure of character. Naming the structure is the first move.`;
  } else if (evenings.length > mornings.length) {
    pattern = `Evening reviews outnumbered mornings this week (${evenings.length} to ${mornings.length}). The day is easier to examine than to aim; a two-minute morning would give the evening something to measure against.`;
  } else {
    pattern =
      "No single difficulty repeated this week. Steadiness without a named adversary is still practice — the drills hold the wall up on quiet weeks too.";
  }

  // Principle to carry forward, drawn from the week's theme.
  const principle = `${theme.title} — ${theme.practice}${
    themePassage ? ` (after ${themePassage.source})` : ""
  }`;

  // The letter: three to four restrained sentences from the real numbers.
  const sentences: string[] = [];
  sentences.push(
    `This week you completed ${reflections} ${
      reflections === 1 ? "reflection" : "reflections"
    }${
      resets.length > 0
        ? ` and worked through ${resets.length} ${
            resets.length === 1 ? "reset" : "resets"
          }`
        : ""
    }.`
  );
  if (commitmentsTotal > 0) {
    sentences.push(
      `Of the ${commitmentsTotal} ${
        commitmentsTotal === 1 ? "commitment" : "commitments"
      } you tracked, you kept ${commitmentsKept}.`
    );
  } else {
    sentences.push(
      "No commitments were tracked this week; one concrete morning commitment is enough to change that."
    );
  }
  if (virtuesPracticed.length > 0) {
    sentences.push(
      `Your practice touched ${virtuesPracticed
        .map((v) => VIRTUE_META[v].label.toLowerCase())
        .join(", ")}; next week's theme asks for ${
        VIRTUE_META[theme.virtue].label.toLowerCase()
      }.`
    );
  }
  sentences.push(
    "Read this as evidence, not a verdict — the review exists to improve next week, never to punish this one."
  );

  return {
    id: uid(),
    weekOf,
    keyMoments,
    recurringChallenges,
    progress,
    virtuesPracticed,
    commitmentsKept,
    commitmentsTotal,
    pattern,
    principle,
    suggestedVirtue: theme.virtue,
    letter: sentences.join(" "),
    editedByUser: false,
    createdAt: new Date().toISOString(),
  };
}

function reviewToMarkdown(r: WeeklyReview): string {
  const week = r.weekOf === "sample" ? "Sample" : formatShortDate(r.weekOf);
  return [
    `# Weekly review — week of ${week}`,
    "",
    `## Key moments`,
    r.keyMoments,
    "",
    `## Recurring challenges`,
    r.recurringChallenges,
    "",
    `## Evidence of progress`,
    r.progress,
    "",
    `## Virtues practiced`,
    r.virtuesPracticed.map((v) => VIRTUE_META[v].label).join(", ") || "None recorded",
    "",
    `## Commitments`,
    r.commitmentsTotal > 0
      ? `${r.commitmentsKept} of ${r.commitmentsTotal} kept`
      : "None tracked",
    "",
    `## A pattern worth examining`,
    r.pattern,
    "",
    `## Principle to carry forward`,
    r.principle,
    "",
    `## The letter`,
    r.letter,
    "",
  ].join("\n");
}

/* ------------------------------------------------------------------ */
/*  Letter-like rendering of a review                                  */
/* ------------------------------------------------------------------ */

function ReviewArticle({
  review,
  sample = false,
}: {
  review: WeeklyReview;
  sample?: boolean;
}) {
  return (
    <Card className="p-6 sm:p-8">
      {sample && (
        <p className="small-caps text-warn border border-line rounded-full px-4 py-1.5 inline-block mb-6">
          Sample review — yours will be written from your own week
        </p>
      )}
      <article className="space-y-6">
        {review.weekOf !== "sample" && (
          <p className="small-caps text-faint">
            Week of {formatShortDate(review.weekOf)}
            {review.editedByUser && " · edited by you"}
          </p>
        )}
        <section>
          <h3 className="font-serif text-xl text-ink mb-2">Key moments</h3>
          <p className="text-mute leading-relaxed">{review.keyMoments}</p>
        </section>
        <section>
          <h3 className="font-serif text-xl text-ink mb-2">
            Recurring challenges
          </h3>
          <p className="text-mute leading-relaxed">
            {review.recurringChallenges}
          </p>
        </section>
        <section>
          <h3 className="font-serif text-xl text-ink mb-2">
            Evidence of progress
          </h3>
          <p className="text-mute leading-relaxed">{review.progress}</p>
        </section>
        <section>
          <h3 className="font-serif text-xl text-ink mb-2">
            Virtues practiced
          </h3>
          {review.virtuesPracticed.length > 0 ? (
            <div className="flex flex-wrap gap-4">
              {review.virtuesPracticed.map((v) => (
                <span key={v} className="inline-flex items-center gap-2 text-ink">
                  <VirtueGlyph virtue={v} className="w-5 h-5 text-accent" />
                  <span className="text-sm">{VIRTUE_META[v].label}</span>
                </span>
              ))}
            </div>
          ) : (
            <p className="text-mute leading-relaxed">None recorded this week.</p>
          )}
        </section>
        <section>
          <h3 className="font-serif text-xl text-ink mb-2">Commitments</h3>
          <p className="text-mute leading-relaxed">
            {review.commitmentsTotal > 0
              ? `${review.commitmentsKept} of ${review.commitmentsTotal} kept.`
              : "None tracked this week."}
          </p>
        </section>
        <section>
          <h3 className="font-serif text-xl text-ink mb-2">
            A pattern worth examining
          </h3>
          <p className="text-mute leading-relaxed">{review.pattern}</p>
        </section>
        <section>
          <h3 className="font-serif text-xl text-ink mb-2">
            Principle to carry forward
          </h3>
          <p className="font-serif italic text-lg text-ink leading-relaxed">
            {review.principle}
          </p>
        </section>
        <Divider />
        <section>
          <div className="prose-citadel">
            <p className="text-ink leading-relaxed first-letter:font-serif first-letter:text-5xl first-letter:leading-[0.85] first-letter:float-left first-letter:mr-2 first-letter:text-accent">
              {review.letter}
            </p>
          </div>
        </section>
      </article>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function WeeklyPage() {
  const hydrated = useHydrated();
  const mornings = useCitadel((s) => s.mornings);
  const evenings = useCitadel((s) => s.evenings);
  const resets = useCitadel((s) => s.resets);
  const weeklies = useCitadel((s) => s.weeklies);
  const saveWeekly = useCitadel((s) => s.saveWeekly);
  const deleteWeekly = useCitadel((s) => s.deleteWeekly);
  const setWeeklyVirtue = useCitadel((s) => s.setWeeklyVirtue);

  const [saved, setSaved] = useState(false);
  const [rippleMessage, setRippleMessage] = useState("Kept.");
  const [editing, setEditing] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [draft, setDraft] = useState<Partial<WeeklyReview>>({});

  const today = todayKey();
  const weekOf = mondayOf(today);
  const theme = weeklyThemeForDate(today);

  const current = weeklies.find((w) => w.weekOf === weekOf) ?? null;
  const history = weeklies
    .filter((w) => w.weekOf !== weekOf)
    .sort((a, b) => (a.weekOf < b.weekOf ? 1 : -1));

  const weekData = useMemo(() => {
    const keys = Array.from({ length: 7 }, (_, i) => addDays(today, -i));
    const keySet = new Set(keys);
    return {
      mornings: keys.map((k) => mornings[k]).filter(Boolean) as MorningEntry[],
      evenings: keys.map((k) => evenings[k]).filter(Boolean) as EveningEntry[],
      resets: resets.filter((r) => keySet.has(r.date)),
    };
  }, [today, mornings, evenings, resets]);

  const hasData =
    weekData.mornings.length > 0 ||
    weekData.evenings.length > 0 ||
    weekData.resets.length > 0;

  function ripple(message: string) {
    setRippleMessage(message);
    setSaved(true);
    setTimeout(() => setSaved(false), 1700);
  }

  function compose() {
    const review = composeReview({ weekOf, ...weekData });
    saveWeekly(review);
    ripple("Review composed.");
  }

  function startEditing() {
    if (!current) return;
    setDraft({
      keyMoments: current.keyMoments,
      recurringChallenges: current.recurringChallenges,
      progress: current.progress,
      pattern: current.pattern,
      principle: current.principle,
      letter: current.letter,
    });
    setEditing(true);
  }

  function saveEdits() {
    if (!current) return;
    saveWeekly({ ...current, ...draft, editedByUser: true });
    setEditing(false);
    ripple("Review updated.");
  }

  function exportMarkdown() {
    if (!current) return;
    const blob = new Blob([reviewToMarkdown(current)], {
      type: "text/markdown",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `weekly-review-${current.weekOf}.md`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function removeReview() {
    if (!current) return;
    deleteWeekly(current.id);
    setConfirmingDelete(false);
    setEditing(false);
    ripple("Review removed.");
  }

  function setFocus() {
    setWeeklyVirtue(theme.virtue);
    ripple("Focus set.");
  }

  const editField = (key: keyof WeeklyReview, label: string) => (
    <Textarea
      label={label}
      rows={3}
      value={(draft[key] as string) ?? ""}
      onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
    />
  );

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="no-print">
        <PageHeader
          eyebrow="Every seven days"
          title="Weekly review"
          lede="A grounded look back — evidence, patterns, and one principle to carry forward."
        />
      </div>

      {!hydrated ? (
        <div className="space-y-4">
          <div className="skeleton h-40" />
          <div className="skeleton h-24" />
        </div>
      ) : (
        <>
          {/* -------------------------------------------------------- */}
          {/* This week                                                 */}
          {/* -------------------------------------------------------- */}
          {current ? (
            <section aria-label="This week's review" className="space-y-4">
              {editing ? (
                <Card className="p-6 space-y-5">
                  <CardLabel>Edit this week&rsquo;s review</CardLabel>
                  {editField("keyMoments", "Key moments")}
                  {editField("recurringChallenges", "Recurring challenges")}
                  {editField("progress", "Evidence of progress")}
                  {editField("pattern", "A pattern worth examining")}
                  {editField("principle", "Principle to carry forward")}
                  {editField("letter", "The letter")}
                  <div className="flex flex-wrap gap-3">
                    <Button onClick={saveEdits}>Save changes</Button>
                    <Button variant="ghost" onClick={() => setEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </Card>
              ) : (
                <>
                  <ReviewArticle review={current} />
                  <div className="no-print flex flex-wrap items-center gap-3">
                    <Button variant="secondary" onClick={startEditing}>
                      Edit
                    </Button>
                    <Button variant="secondary" onClick={exportMarkdown}>
                      Export markdown
                    </Button>
                    <Button variant="secondary" onClick={() => window.print()}>
                      Export PDF
                    </Button>
                    {confirmingDelete ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="text-sm text-mute">Delete this review?</span>
                        <Button variant="danger" size="sm" onClick={removeReview}>
                          Delete
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setConfirmingDelete(false)}
                        >
                          Keep it
                        </Button>
                      </span>
                    ) : (
                      <Button
                        variant="danger"
                        onClick={() => setConfirmingDelete(true)}
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                </>
              )}
            </section>
          ) : hasData ? (
            <Card className="p-6 no-print">
              <CardLabel className="mb-2">Week of {formatShortDate(weekOf)}</CardLabel>
              <p className="text-mute leading-relaxed">
                You have {weekData.mornings.length + weekData.evenings.length}{" "}
                {weekData.mornings.length + weekData.evenings.length === 1
                  ? "reflection"
                  : "reflections"}{" "}
                and {weekData.resets.length}{" "}
                {weekData.resets.length === 1 ? "reset" : "resets"} from the past
                seven days. The review is written from that evidence alone, on
                this device.
              </p>
              <div className="mt-4">
                <Button onClick={compose}>Compose this week&rsquo;s review</Button>
              </div>
            </Card>
          ) : weeklies.length === 0 ? (
            <section aria-label="Sample review" className="space-y-4">
              <ReviewArticle review={SAMPLE_WEEKLY_REVIEWS[0]} sample />
              <div className="no-print">
                <EmptyState
                  title="Nothing to review yet"
                  body="A weekly review is built from your own mornings, evenings, and resets. Begin with one morning reflection and the evidence starts accumulating."
                  action={
                    <ButtonLink href="/morning/" variant="secondary">
                      Begin with the morning
                    </ButtonLink>
                  }
                />
              </div>
            </section>
          ) : (
            <Card className="p-6 no-print">
              <CardLabel className="mb-2">Week of {formatShortDate(weekOf)}</CardLabel>
              <p className="text-mute leading-relaxed">
                No practice recorded in the past seven days. When there is a
                morning, an evening, or a reset to draw on, the review can be
                composed here.
              </p>
              <div className="mt-4">
                <ButtonLink href="/morning/" variant="secondary">
                  Begin with the morning
                </ButtonLink>
              </div>
            </Card>
          )}

          {/* -------------------------------------------------------- */}
          {/* Suggested focus for next week                             */}
          {/* -------------------------------------------------------- */}
          <div className="no-print">
            <Divider />
            <Card className="p-6">
              <CardLabel className="mb-2">Suggested focus for next week</CardLabel>
              <div className="flex items-start gap-3">
                <VirtueGlyph
                  virtue={theme.virtue}
                  className="w-6 h-6 text-accent shrink-0 mt-1"
                />
                <div>
                  <h2 className="font-serif text-xl text-ink">{theme.title}</h2>
                  <p className="text-sm text-mute mt-0.5">
                    {VIRTUE_META[theme.virtue].label}
                  </p>
                </div>
              </div>
              <p className="text-mute leading-relaxed mt-3">{theme.summary}</p>
              <p className="text-ink leading-relaxed mt-2">{theme.practice}</p>
              <div className="mt-4">
                <Button variant="secondary" onClick={setFocus}>
                  Set as weekly focus
                </Button>
              </div>
            </Card>
          </div>

          {/* -------------------------------------------------------- */}
          {/* History                                                   */}
          {/* -------------------------------------------------------- */}
          {history.length > 0 && (
            <section aria-label="Past reviews" className="no-print mt-8">
              <Divider label="Past reviews" />
              <ul className="space-y-3">
                {history.map((w) => (
                  <li key={w.id}>
                    <details className="group border border-line rounded-card">
                      <summary className="cursor-pointer list-none px-4 py-3 min-h-12 flex items-center justify-between gap-3 text-ink hover:bg-accent-soft rounded-card transition-colors">
                        <span className="font-serif">
                          Week of {formatShortDate(w.weekOf)}
                        </span>
                        <span className="text-xs text-faint group-open:hidden">
                          Show
                        </span>
                        <span className="text-xs text-faint hidden group-open:inline">
                          Hide
                        </span>
                      </summary>
                      <div className="p-3 pt-0">
                        <ReviewArticle review={w} />
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}

      <SaveRipple show={saved} message={rippleMessage} />
    </main>
  );
}
