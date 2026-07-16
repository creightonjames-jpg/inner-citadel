import { MARCUS_PASSAGES } from "./passages-marcus";
import { EPICTETUS_PASSAGES, SENECA_PASSAGES } from "./passages-epictetus-seneca";
import { OTHER_PASSAGES } from "./passages-others";
import { DAILY_REFLECTIONS } from "./reflections";
import { RESET_EXERCISES } from "./resets";
import {
  VIRTUE_CONTENT,
  VIRTUE_CHALLENGES,
  WEEKLY_THEMES,
  JOURNAL_PROMPTS,
} from "./virtues";
import { SAMPLE_INSIGHTS, SAMPLE_WEEKLY_REVIEWS } from "./samples";
import type { Challenge, DailyReflection, Passage, ResetExercise } from "@/lib/types";

export const PASSAGES: Passage[] = [
  ...MARCUS_PASSAGES,
  ...EPICTETUS_PASSAGES,
  ...SENECA_PASSAGES,
  ...OTHER_PASSAGES,
];

const passageById = new Map(PASSAGES.map((p) => [p.id, p]));

export function getPassage(id: string): Passage | undefined {
  return passageById.get(id);
}

/** Deterministic index for a YYYY-MM-DD date string. */
export function dayNumber(date: string): number {
  const [y, m, d] = date.split("-").map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

/** The day's reflection, deterministic from the local date. */
export function reflectionForDate(date: string): DailyReflection {
  return DAILY_REFLECTIONS[dayNumber(date) % DAILY_REFLECTIONS.length];
}

/** The week's theme, deterministic from the ISO week. */
export function weeklyThemeForDate(date: string) {
  return WEEKLY_THEMES[Math.floor(dayNumber(date) / 7) % WEEKLY_THEMES.length];
}

export function resetsForChallenge(challenge: Challenge): ResetExercise[] {
  return RESET_EXERCISES.filter((r) => r.challenge === challenge);
}

/** Pick one of the challenge's resets, varying by date. */
export function resetForChallenge(challenge: Challenge, date: string): ResetExercise {
  const options = resetsForChallenge(challenge);
  return options[dayNumber(date) % options.length];
}

export function promptForDate(date: string) {
  return JOURNAL_PROMPTS[dayNumber(date) % JOURNAL_PROMPTS.length];
}

export {
  DAILY_REFLECTIONS,
  RESET_EXERCISES,
  VIRTUE_CONTENT,
  VIRTUE_CHALLENGES,
  WEEKLY_THEMES,
  JOURNAL_PROMPTS,
  SAMPLE_INSIGHTS,
  SAMPLE_WEEKLY_REVIEWS,
};
