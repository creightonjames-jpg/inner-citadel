"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Lock,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Card, CardLabel } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Chips } from "@/components/ui/Field";
import { EmptyState } from "@/components/ui/EmptyState";
import { VirtueGlyph } from "@/components/CitadelMark";
import { useCitadel, useHydrated } from "@/lib/store";
import { todayKey, addDays, mondayOf, formatDate } from "@/lib/time";
import { promptForDate } from "@/lib/content";
import {
  VIRTUES,
  VIRTUE_META,
  MOODS,
  CHALLENGE_META,
  type Virtue,
  type Mood,
  type MorningEntry,
  type EveningEntry,
  type ResetEntry,
  type JournalNote,
} from "@/lib/types";
import {
  exportJSON,
  exportMarkdown,
  exportText,
  exportPDF,
} from "@/lib/export";

/* ------------------------------------------------------------------ */
/*  Unified read model                                                 */
/* ------------------------------------------------------------------ */

type ItemKind = "morning" | "evening" | "reset" | "note";

interface JournalItem {
  id: string;
  date: string;
  kind: ItemKind;
  title: string;
  excerpt: string;
  virtue: Virtue | null;
  mood: Mood | null;
  favorite?: boolean;
  tags: string[];
  /** all searchable text, lowercased */
  searchText: string;
  /** ISO timestamp for ordering within a day */
  sortKey: string;
  raw: MorningEntry | EveningEntry | ResetEntry | JournalNote;
}

const KIND_LABEL: Record<ItemKind, string> = {
  morning: "Morning",
  evening: "Evening",
  reset: "Reset",
  note: "Note",
};

const KIND_TONE: Record<ItemKind, string> = {
  morning: "text-dawn",
  evening: "text-forest-bright",
  reset: "text-accent",
  note: "text-mute",
};

function clip(text: string, n = 140): string {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length > n ? `${t.slice(0, n).trimEnd()}…` : t;
}

function moodLabel(mood: Mood | null): string | null {
  if (!mood) return null;
  return MOODS.find((m) => m.id === mood)?.label ?? null;
}

/* ------------------------------------------------------------------ */
/*  Expanded detail bodies for morning / evening / reset rows          */
/* ------------------------------------------------------------------ */

function DetailField({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div>
      <p className="small-caps text-faint">{label}</p>
      <p className="text-sm text-ink leading-relaxed mt-0.5 whitespace-pre-wrap">
        {value}
      </p>
    </div>
  );
}

function MorningDetail({ entry }: { entry: MorningEntry }) {
  return (
    <div className="space-y-3">
      <DetailField label="Intention" value={entry.intention} />
      <DetailField label="Within my control" value={entry.inControl} />
      <DetailField label="Outside my control" value={entry.outOfControl} />
      <DetailField label="Virtue" value={VIRTUE_META[entry.virtue].label} />
      <DetailField label="Commitment" value={entry.commitment} />
    </div>
  );
}

function EveningDetail({ entry }: { entry: EveningEntry }) {
  return (
    <div className="space-y-3">
      <DetailField label="What went well" value={entry.didWell} />
      <DetailField label="Beneath my values" value={entry.beneathValues} />
      <DetailField label="Resisted the uncontrollable" value={entry.resisted} />
      <DetailField
        label="Virtue practiced"
        value={entry.virtuePracticed ? VIRTUE_META[entry.virtuePracticed].label : ""}
      />
      <DetailField label="Lesson" value={entry.lesson} />
      <DetailField label="Tomorrow" value={entry.tomorrow} />
      <DetailField label="Gratitude" value={entry.gratitude} />
      <DetailField label="Mood" value={moodLabel(entry.mood) ?? ""} />
      {entry.keptCommitment !== null && (
        <DetailField
          label="Kept morning commitment"
          value={entry.keptCommitment ? "Yes" : "No"}
        />
      )}
      <DetailField label="Notes" value={entry.notes} />
    </div>
  );
}

function ResetDetail({ entry }: { entry: ResetEntry }) {
  return (
    <div className="space-y-3">
      <DetailField label="Challenge" value={CHALLENGE_META[entry.challenge].label} />
      <DetailField label="The facts" value={entry.facts} />
      <DetailField label="In my control" value={entry.inControl} />
      <DetailField label="Virtue" value={VIRTUE_META[entry.virtue].label} />
      <DetailField label="Honorable next action" value={entry.action} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Entry rows                                                         */
/* ------------------------------------------------------------------ */

function RowMeta({ item }: { item: JournalItem }) {
  const mood = moodLabel(item.mood);
  return (
    <span className="flex items-center gap-2 min-w-0">
      <span className={`small-caps shrink-0 ${KIND_TONE[item.kind]}`}>
        {KIND_LABEL[item.kind]}
      </span>
      {item.virtue && (
        <span className="shrink-0 text-mute" title={VIRTUE_META[item.virtue].label}>
          <VirtueGlyph virtue={item.virtue} className="w-4 h-4" />
          <span className="sr-only">{VIRTUE_META[item.virtue].label}</span>
        </span>
      )}
      {mood && <span className="text-xs text-faint shrink-0">{mood}</span>}
    </span>
  );
}

function TagChips({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <span className="flex flex-wrap gap-1.5 mt-1.5">
      {tags.map((t) => (
        <span
          key={t}
          className="text-[11px] text-mute border border-line rounded-full px-2 py-0.5"
        >
          {t}
        </span>
      ))}
    </span>
  );
}

function NoteRow({
  item,
  onToggleFavorite,
}: {
  item: JournalItem;
  onToggleFavorite: (id: string, next: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-2 px-4 py-3.5">
      <Link
        href={`/journal/entry?id=${encodeURIComponent(item.id)}`}
        className="flex-1 min-w-0 group"
      >
        <RowMeta item={item} />
        <p className="text-sm font-medium text-ink mt-1 group-hover:text-accent transition-colors">
          {item.title}
        </p>
        {item.excerpt && (
          <p className="text-sm text-mute mt-0.5 leading-relaxed">{item.excerpt}</p>
        )}
        <TagChips tags={item.tags} />
      </Link>
      <button
        type="button"
        onClick={() => onToggleFavorite(item.id, !item.favorite)}
        aria-pressed={Boolean(item.favorite)}
        aria-label={
          item.favorite ? "Remove from favorites" : "Mark as favorite"
        }
        className="shrink-0 p-2.5 min-h-11 min-w-11 flex items-center justify-center rounded-full text-mute hover:text-accent transition-colors"
      >
        <Star
          className={`w-[18px] h-[18px] ${
            item.favorite ? "fill-current text-accent" : ""
          }`}
          aria-hidden
        />
      </button>
    </div>
  );
}

function ExpandableRow({ item }: { item: JournalItem }) {
  return (
    <details className="group">
      <summary className="flex items-start gap-2 px-4 py-3.5 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-field focus-visible:outline-2 focus-visible:outline-focus">
        <span className="flex-1 min-w-0">
          <RowMeta item={item} />
          <span className="block text-sm font-medium text-ink mt-1">
            {item.title}
          </span>
          {item.excerpt && (
            <span className="block text-sm text-mute mt-0.5 leading-relaxed">
              {item.excerpt}
            </span>
          )}
        </span>
        <ChevronDown
          className="w-4 h-4 shrink-0 mt-1 text-faint transition-transform group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="px-4 pb-4 pt-1">
        {item.kind === "morning" && (
          <MorningDetail entry={item.raw as MorningEntry} />
        )}
        {item.kind === "evening" && (
          <EveningDetail entry={item.raw as EveningEntry} />
        )}
        {item.kind === "reset" && <ResetDetail entry={item.raw as ResetEntry} />}
      </div>
    </details>
  );
}

/* ------------------------------------------------------------------ */
/*  Calendar helpers                                                   */
/* ------------------------------------------------------------------ */

function firstOfMonth(key: string): string {
  return `${key.slice(0, 8)}01`;
}

function shiftMonth(first: string, delta: number): string {
  const [y, m] = first.split("-").map(Number);
  const idx = m - 1 + delta;
  const ny = y + Math.floor(idx / 12);
  const nm = ((idx % 12) + 12) % 12 + 1;
  return `${ny}-${String(nm).padStart(2, "0")}-01`;
}

function monthLabel(first: string): string {
  const [y, m] = first.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });
}

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

type ViewMode = "timeline" | "calendar";
type KindFilter = "all" | ItemKind;
type VirtueFilter = "all" | Virtue;
type MoodFilter = "all" | Mood;

export default function JournalPage() {
  const hydrated = useHydrated();
  const mornings = useCitadel((s) => s.mornings);
  const evenings = useCitadel((s) => s.evenings);
  const resets = useCitadel((s) => s.resets);
  const notes = useCitadel((s) => s.notes);
  const weeklies = useCitadel((s) => s.weeklies);
  const updateNote = useCitadel((s) => s.updateNote);

  const [view, setView] = useState<ViewMode>("timeline");
  const [query, setQuery] = useState("");
  const [virtueFilter, setVirtueFilter] = useState<VirtueFilter>("all");
  const [moodFilter, setMoodFilter] = useState<MoodFilter>("all");
  const [kindFilter, setKindFilter] = useState<KindFilter>("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [monthStart, setMonthStart] = useState(() => firstOfMonth(todayKey()));
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const prompt = promptForDate(todayKey());

  const items = useMemo<JournalItem[]>(() => {
    const list: JournalItem[] = [];
    for (const m of Object.values(mornings)) {
      list.push({
        id: `morning-${m.date}`,
        date: m.date,
        kind: "morning",
        title: "Morning preparation",
        excerpt: clip(m.intention || m.commitment),
        virtue: m.virtue,
        mood: null,
        tags: [],
        searchText:
          `morning preparation ${m.intention} ${m.inControl} ${m.outOfControl} ${m.commitment}`.toLowerCase(),
        sortKey: m.completedAt,
        raw: m,
      });
    }
    for (const e of Object.values(evenings)) {
      list.push({
        id: `evening-${e.date}`,
        date: e.date,
        kind: "evening",
        title: "Evening review",
        excerpt: clip(e.didWell || e.lesson || e.gratitude),
        virtue: e.virtuePracticed,
        mood: e.mood,
        tags: [],
        searchText:
          `evening review ${e.didWell} ${e.beneathValues} ${e.resisted} ${e.lesson} ${e.tomorrow} ${e.notes} ${e.gratitude}`.toLowerCase(),
        sortKey: e.completedAt,
        raw: e,
      });
    }
    for (const r of resets) {
      list.push({
        id: r.id,
        date: r.date,
        kind: "reset",
        title: `Reset — ${CHALLENGE_META[r.challenge].label.toLowerCase()}`,
        excerpt: clip(r.facts || r.action),
        virtue: r.virtue,
        mood: null,
        tags: [],
        searchText:
          `reset ${CHALLENGE_META[r.challenge].label} ${r.facts} ${r.inControl} ${r.action}`.toLowerCase(),
        sortKey: r.completedAt,
        raw: r,
      });
    }
    for (const n of notes) {
      list.push({
        id: n.id,
        date: n.date,
        kind: "note",
        title: n.title || "Journal note",
        excerpt: clip(n.body),
        virtue: n.virtue,
        mood: n.mood,
        favorite: n.favorite,
        tags: n.tags,
        searchText: `${n.title} ${n.body} ${n.tags.join(" ")}`.toLowerCase(),
        sortKey: n.createdAt,
        raw: n,
      });
    }
    return list;
  }, [mornings, evenings, resets, notes]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (q && !it.searchText.includes(q) && !it.title.toLowerCase().includes(q))
        return false;
      if (kindFilter !== "all" && it.kind !== kindFilter) return false;
      if (virtueFilter !== "all" && it.virtue !== virtueFilter) return false;
      if (moodFilter !== "all" && it.mood !== moodFilter) return false;
      if (favoritesOnly && !it.favorite) return false;
      return true;
    });
  }, [items, query, kindFilter, virtueFilter, moodFilter, favoritesOnly]);

  const listItems = useMemo(
    () => (selectedDay && view === "calendar"
      ? filtered.filter((it) => it.date === selectedDay)
      : filtered),
    [filtered, selectedDay, view]
  );

  const grouped = useMemo(() => {
    const byDate = new Map<string, JournalItem[]>();
    for (const it of listItems) {
      const arr = byDate.get(it.date) ?? [];
      arr.push(it);
      byDate.set(it.date, arr);
    }
    return [...byDate.entries()]
      .sort(([a], [b]) => (a < b ? 1 : -1))
      .map(([date, arr]) => ({
        date,
        items: arr.sort((a, b) => (a.sortKey < b.sortKey ? -1 : 1)),
      }));
  }, [listItems]);

  /** per-date kinds present, for the calendar dots (from filtered items) */
  const dotsByDate = useMemo(() => {
    const map = new Map<string, { kinds: Set<ItemKind>; count: number }>();
    for (const it of filtered) {
      const cur = map.get(it.date) ?? { kinds: new Set<ItemKind>(), count: 0 };
      cur.kinds.add(it.kind);
      cur.count += 1;
      map.set(it.date, cur);
    }
    return map;
  }, [filtered]);

  const calendarWeeks = useMemo(() => {
    const lastOfMonth = addDays(shiftMonth(monthStart, 1), -1);
    const weeks: string[][] = [];
    let cursor = mondayOf(monthStart);
    while (cursor <= lastOfMonth) {
      const week: string[] = [];
      for (let i = 0; i < 7; i++) week.push(addDays(cursor, i));
      weeks.push(week);
      cursor = addDays(cursor, 7);
    }
    return weeks;
  }, [monthStart]);

  const handleExport = (fn: (b: Parameters<typeof exportJSON>[0]) => void) =>
    fn({ mornings, evenings, resets, notes, weeklies });

  const noEntries = items.length === 0;

  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="Private journal"
        title="Journal"
        lede="Everything here lives on this device and nowhere else."
        right={
          !noEntries ? (
            <ButtonLink href="/journal/new" variant="primary" size="md">
              New entry
            </ButtonLink>
          ) : undefined
        }
      />
      <p className="flex items-center gap-1.5 text-xs text-faint -mt-3 mb-6">
        <Lock className="w-3.5 h-3.5" aria-hidden />
        Local only. No cloud, no account.
      </p>

      {!hydrated ? (
        <div className="space-y-4" aria-hidden>
          <div className="skeleton h-24 rounded-card" />
          <div className="skeleton h-12 rounded-field" />
          <div className="skeleton h-64 rounded-card" />
        </div>
      ) : (
        <>
          {/* Today's prompt */}
          <Card className="p-5 mb-6 fade-up">
            <CardLabel>Today&apos;s prompt</CardLabel>
            <p className="font-serif text-lg text-ink mt-1.5 leading-relaxed">
              {prompt.text}
            </p>
            <Link
              href={`/journal/new?prompt=${encodeURIComponent(prompt.id)}`}
              className="inline-block text-sm text-accent hover:underline mt-2"
            >
              Write about this
            </Link>
          </Card>

          {noEntries ? (
            <EmptyState
              title="Nothing here yet"
              body="Your morning preparations, evening reviews, and resets will collect here automatically as you practice. Free notes live here too."
              action={
                <ButtonLink href="/journal/new" variant="primary">
                  Write your first note
                </ButtonLink>
              }
            />
          ) : (
            <>
              {/* View toggle */}
              <div
                role="radiogroup"
                aria-label="Journal view"
                className="inline-flex items-center bg-inset border border-line rounded-full p-1 mb-5"
              >
                {(["timeline", "calendar"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    role="radio"
                    aria-checked={view === v}
                    onClick={() => setView(v)}
                    className={`px-5 h-9 min-h-9 rounded-full text-sm font-medium transition-colors ${
                      view === v
                        ? "bg-accent text-accent-ink"
                        : "text-mute hover:text-ink"
                    }`}
                  >
                    {v === "timeline" ? "Timeline" : "Calendar"}
                  </button>
                ))}
              </div>

              {/* Search + filters */}
              <div className="space-y-4 mb-6">
                <div className="relative">
                  <Input
                    label="Search"
                    type="search"
                    placeholder="Search your entries"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Search
                    className="w-4 h-4 text-faint absolute right-4 bottom-3.5 pointer-events-none"
                    aria-hidden
                  />
                </div>
                <Chips<KindFilter>
                  label="Kind"
                  options={[
                    { id: "all", label: "All" },
                    { id: "morning", label: "Morning" },
                    { id: "evening", label: "Evening" },
                    { id: "reset", label: "Reset" },
                    { id: "note", label: "Note" },
                  ]}
                  value={kindFilter}
                  onChange={setKindFilter}
                />
                <Chips<VirtueFilter>
                  label="Virtue"
                  options={[
                    { id: "all", label: "All" },
                    ...VIRTUES.map((v) => ({
                      id: v as VirtueFilter,
                      label: VIRTUE_META[v].label,
                    })),
                  ]}
                  value={virtueFilter}
                  onChange={setVirtueFilter}
                />
                <Chips<MoodFilter>
                  label="Mood"
                  options={[
                    { id: "all", label: "All" },
                    ...MOODS.map((m) => ({
                      id: m.id as MoodFilter,
                      label: m.label,
                    })),
                  ]}
                  value={moodFilter}
                  onChange={setMoodFilter}
                />
                <button
                  type="button"
                  onClick={() => setFavoritesOnly((f) => !f)}
                  aria-pressed={favoritesOnly}
                  className={`inline-flex items-center gap-2 px-4 h-10 min-h-10 rounded-full text-sm font-medium border transition-all ${
                    favoritesOnly
                      ? "bg-accent text-accent-ink border-accent"
                      : "bg-transparent text-mute border-line-strong hover:border-accent hover:text-ink"
                  }`}
                >
                  <Star
                    className={`w-4 h-4 ${favoritesOnly ? "fill-current" : ""}`}
                    aria-hidden
                  />
                  Favorites
                </button>
              </div>

              {/* Calendar view */}
              {view === "calendar" && (
                <Card className="p-4 sm:p-5 mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <button
                      type="button"
                      onClick={() => {
                        setMonthStart((m) => shiftMonth(m, -1));
                        setSelectedDay(null);
                      }}
                      aria-label="Previous month"
                      className="p-2.5 min-h-11 min-w-11 flex items-center justify-center rounded-full text-mute hover:text-ink hover:bg-accent-soft transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden />
                    </button>
                    <p className="font-serif text-lg text-ink" aria-live="polite">
                      {monthLabel(monthStart)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMonthStart((m) => shiftMonth(m, 1));
                        setSelectedDay(null);
                      }}
                      aria-label="Next month"
                      className="p-2.5 min-h-11 min-w-11 flex items-center justify-center rounded-full text-mute hover:text-ink hover:bg-accent-soft transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden />
                    </button>
                  </div>
                  <div className="grid grid-cols-7 gap-1 text-center mb-1">
                    {WEEKDAYS.map((d) => (
                      <span key={d} className="text-[11px] small-caps text-faint">
                        {d}
                      </span>
                    ))}
                  </div>
                  {calendarWeeks.map((week, wi) => (
                    <div key={wi} className="grid grid-cols-7 gap-1">
                      {week.map((day) => {
                        const inMonth = day.slice(0, 7) === monthStart.slice(0, 7);
                        const info = dotsByDate.get(day);
                        const count = info?.count ?? 0;
                        const selected = selectedDay === day;
                        const isToday = day === todayKey();
                        return (
                          <button
                            key={day}
                            type="button"
                            onClick={() =>
                              setSelectedDay((s) => (s === day ? null : day))
                            }
                            aria-pressed={selected}
                            aria-label={`${formatDate(day)}, ${count} ${
                              count === 1 ? "entry" : "entries"
                            }`}
                            className={`flex flex-col items-center justify-start gap-1 rounded-field border pt-1.5 pb-1 min-h-12 text-sm transition-colors ${
                              selected
                                ? "border-accent bg-accent-soft text-ink"
                                : "border-transparent hover:border-line-strong"
                            } ${inMonth ? "text-ink" : "text-faint"}`}
                          >
                            <span
                              className={
                                isToday
                                  ? "w-6 h-6 flex items-center justify-center rounded-full bg-accent text-accent-ink text-xs font-medium"
                                  : undefined
                              }
                            >
                              {Number(day.slice(8))}
                            </span>
                            <span className="flex gap-0.5 h-1.5" aria-hidden>
                              {info?.kinds.has("morning") && (
                                <span className="w-1.5 h-1.5 rounded-full bg-dawn" />
                              )}
                              {info?.kinds.has("evening") && (
                                <span className="w-1.5 h-1.5 rounded-full bg-forest" />
                              )}
                              {info?.kinds.has("reset") && (
                                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                              )}
                              {info?.kinds.has("note") && (
                                <span className="w-1.5 h-1.5 rounded-full bg-mute" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-[11px] text-faint">
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-dawn" aria-hidden />
                      Morning
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-forest" aria-hidden />
                      Evening
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden />
                      Reset
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-mute" aria-hidden />
                      Note
                    </span>
                  </div>
                  {selectedDay && (
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-line">
                      <p className="text-sm text-mute">
                        Showing {formatDate(selectedDay)}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedDay(null)}
                      >
                        Show all
                      </Button>
                    </div>
                  )}
                </Card>
              )}

              {/* Entry list */}
              {grouped.length === 0 ? (
                <p className="text-sm text-mute py-10 text-center" role="status">
                  No entries match these filters.
                </p>
              ) : (
                <div className="space-y-6">
                  {grouped.map(({ date, items: dayItems }) => (
                    <section key={date} aria-label={formatDate(date)}>
                      <h2 className="small-caps text-faint mb-2">
                        {formatDate(date)}
                      </h2>
                      <Card className="divide-y divide-line">
                        {dayItems.map((it) =>
                          it.kind === "note" ? (
                            <NoteRow
                              key={it.id}
                              item={it}
                              onToggleFavorite={(id, next) =>
                                updateNote(id, { favorite: next })
                              }
                            />
                          ) : (
                            <ExpandableRow key={it.id} item={it} />
                          )
                        )}
                      </Card>
                    </section>
                  ))}
                </div>
              )}

              {/* Export */}
              <Card className="p-5 mt-10">
                <CardLabel>Export</CardLabel>
                <p className="text-sm text-mute mt-1.5 leading-relaxed">
                  Take a copy of everything, any time. Exports are generated on
                  this device.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Button variant="secondary" size="sm" onClick={() => handleExport(exportPDF)}>
                    PDF
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => handleExport(exportMarkdown)}>
                    Markdown
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => handleExport(exportText)}>
                    Plain text
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => handleExport(exportJSON)}>
                    JSON
                  </Button>
                </div>
              </Card>
            </>
          )}
        </>
      )}
    </main>
  );
}
