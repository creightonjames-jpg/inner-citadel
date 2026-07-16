import type {
  EveningEntry,
  JournalNote,
  MorningEntry,
  Mood,
  ResetEntry,
  Virtue,
  Challenge,
} from "./types";
import { VIRTUE_META, CHALLENGE_META } from "./types";
import { addDays, todayKey } from "./time";

export interface InsightsData {
  totalDays: number;
  virtueCounts: Record<Virtue, number>;
  mostPracticedVirtue: Virtue | null;
  leastPracticedVirtue: Virtue | null;
  moodCounts: Partial<Record<Mood, number>>;
  challengeCounts: Partial<Record<Challenge, number>>;
  topChallenge: Challenge | null;
  commitmentRate: number | null; // 0..1 of evenings where morning commitment kept
  consistency: number; // 0..1 over last 30 days
  last14: { date: string; morning: boolean; evening: boolean; resets: number }[];
  topWords: { word: string; count: number }[];
  narrative: string[];
  hasEnoughData: boolean;
}

const STOP_WORDS = new Set(
  "the a an and or but if then than that this those these i me my we our you your it its is are was were be been being to of in on for with at by from as not no so do did done have has had will would could should can may might about into over under again more most just also very today tomorrow yesterday what when where which who whom why how them they he she his her him one two out up down off all any some own same other because there here am".split(
    " "
  )
);

export function computeInsights(data: {
  mornings: Record<string, MorningEntry>;
  evenings: Record<string, EveningEntry>;
  resets: ResetEntry[];
  notes: JournalNote[];
}): InsightsData {
  const { mornings, evenings, resets, notes } = data;

  const virtueCounts: Record<Virtue, number> = {
    wisdom: 0,
    courage: 0,
    justice: 0,
    temperance: 0,
  };
  Object.values(mornings).forEach((m) => virtueCounts[m.virtue]++);
  Object.values(evenings).forEach((e) => {
    if (e.virtuePracticed) virtueCounts[e.virtuePracticed]++;
  });
  resets.forEach((r) => virtueCounts[r.virtue]++);

  const entries = Object.entries(virtueCounts) as [Virtue, number][];
  const total = entries.reduce((a, [, n]) => a + n, 0);
  const mostPracticedVirtue = total
    ? entries.reduce((a, b) => (b[1] > a[1] ? b : a))[0]
    : null;
  const leastPracticedVirtue = total
    ? entries.reduce((a, b) => (b[1] < a[1] ? b : a))[0]
    : null;

  const moodCounts: Partial<Record<Mood, number>> = {};
  Object.values(evenings).forEach((e) => {
    if (e.mood) moodCounts[e.mood] = (moodCounts[e.mood] ?? 0) + 1;
  });
  notes.forEach((n) => {
    if (n.mood) moodCounts[n.mood] = (moodCounts[n.mood] ?? 0) + 1;
  });

  const challengeCounts: Partial<Record<Challenge, number>> = {};
  resets.forEach((r) => {
    challengeCounts[r.challenge] = (challengeCounts[r.challenge] ?? 0) + 1;
  });
  const topChallenge =
    (Object.entries(challengeCounts).sort((a, b) => b[1] - a[1])[0]?.[0] as
      | Challenge
      | undefined) ?? null;

  const evEntries = Object.values(evenings).filter((e) => e.keptCommitment !== null);
  const commitmentRate = evEntries.length
    ? evEntries.filter((e) => e.keptCommitment).length / evEntries.length
    : null;

  const today = todayKey();
  let practiced = 0;
  const last14: InsightsData["last14"] = [];
  for (let i = 0; i < 30; i++) {
    const d = addDays(today, -i);
    const m = Boolean(mornings[d]);
    const e = Boolean(evenings[d]);
    const rc = resets.filter((r) => r.date === d).length;
    if (m || e || rc) practiced++;
    if (i < 14) last14.unshift({ date: d, morning: m, evening: e, resets: rc });
  }

  // word frequency across free text
  const text = [
    ...Object.values(mornings).flatMap((m) => [m.intention, m.inControl, m.commitment]),
    ...Object.values(evenings).flatMap((e) => [
      e.didWell,
      e.beneathValues,
      e.lesson,
      e.notes,
      e.gratitude,
    ]),
    ...notes.map((n) => `${n.title} ${n.body}`),
  ]
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z'\s]/g, " ");
  const freq = new Map<string, number>();
  for (const w of text.split(/\s+/)) {
    if (w.length < 4 || STOP_WORDS.has(w)) continue;
    freq.set(w, (freq.get(w) ?? 0) + 1);
  }
  const topWords = [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .filter(([, c]) => c >= 2)
    .map(([word, count]) => ({ word, count }));

  const totalDays = new Set([
    ...Object.keys(mornings),
    ...Object.keys(evenings),
    ...resets.map((r) => r.date),
  ]).size;

  const hasEnoughData = totalDays >= 3;

  // "What your reflections are teaching you" — grounded, restrained narrative
  const narrative: string[] = [];
  if (mostPracticedVirtue && total >= 3) {
    narrative.push(
      `${VIRTUE_META[mostPracticedVirtue].label} is the virtue you reach for most — it appears in ${virtueCounts[mostPracticedVirtue]} of your ${total} virtue selections. Whatever your days keep demanding, this is what they demand.`
    );
  }
  if (leastPracticedVirtue && mostPracticedVirtue !== leastPracticedVirtue && total >= 6) {
    narrative.push(
      `${VIRTUE_META[leastPracticedVirtue].label} appears least. That may mean your life rarely calls for it — or that its calls are the ones going unanswered. Worth one honest look.`
    );
  }
  if (topChallenge && (challengeCounts[topChallenge] ?? 0) >= 2) {
    narrative.push(
      `${CHALLENGE_META[topChallenge].label} is your most frequent reason for reaching for a reset (${challengeCounts[topChallenge]} times). Recurring triggers are usually structural — the same meeting, the same hour, the same person — and structure can be changed as well as endured.`
    );
  }
  if (commitmentRate !== null) {
    const pct = Math.round(commitmentRate * 100);
    narrative.push(
      pct >= 70
        ? `You keep ${pct}% of your morning commitments. The practice is holding — the mornings are writing checks the evenings can cash.`
        : `You keep ${pct}% of your morning commitments. The kept ones tend to be concrete; if a commitment can't be verified at 9pm, consider it a wish, and write a smaller, sharper one instead.`
    );
  }
  if (practiced >= 5) {
    narrative.push(
      `You have practiced on ${practiced} of the last 30 days. Consistency, not intensity, is what dyes the cloth — and this is consistency.`
    );
  }
  if (topWords.length >= 3) {
    narrative.push(
      `The words that recur most in your writing: ${topWords
        .slice(0, 4)
        .map((w) => `“${w.word}”`)
        .join(", ")}. Your reflections may be circling a subject before you have named it directly.`
    );
  }

  return {
    totalDays,
    virtueCounts,
    mostPracticedVirtue,
    leastPracticedVirtue,
    moodCounts,
    challengeCounts,
    topChallenge,
    commitmentRate,
    consistency: practiced / 30,
    last14,
    topWords,
    narrative,
    hasEnoughData,
  };
}
