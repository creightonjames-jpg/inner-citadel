import { MARCUS_PASSAGES } from "./passages-marcus";
import { EPICTETUS_PASSAGES, SENECA_PASSAGES } from "./passages-epictetus-seneca";
import { OTHER_PASSAGES } from "./passages-others";
import { NEW_PASSAGES } from "./passages-new";
import { DAILY_REFLECTIONS } from "./reflections";
import { RESET_EXERCISES } from "./resets";
import {
  VIRTUE_CONTENT,
  VIRTUE_CHALLENGES,
  WEEKLY_THEMES,
  JOURNAL_PROMPTS,
} from "./virtues";
import { APHORISMS, aphorismForDate as aphorismForDay, type Aphorism } from "./aphorisms";
import { GUIDES, getGuide, type Guide } from "./guides";
import type { Challenge, DailyReflection, Passage, ResetExercise, Virtue } from "@/lib/types";

export const PASSAGES: Passage[] = [
  ...MARCUS_PASSAGES,
  ...EPICTETUS_PASSAGES,
  ...SENECA_PASSAGES,
  ...OTHER_PASSAGES,
  ...NEW_PASSAGES,
];

const passageById = new Map(PASSAGES.map((p) => [p.id, p]));
const aphorismById = new Map(APHORISMS.map((a) => [a.id, a]));

export function getPassage(id: string): Passage | undefined {
  return passageById.get(id);
}

export function getAphorism(id: string): Aphorism | undefined {
  return aphorismById.get(id);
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

/** The day's aphorism; `salt` lets different surfaces show different ones. */
export function aphorismForDate(date: string, salt = 0): Aphorism {
  return aphorismForDay(dayNumber(date), salt);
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

/** Three practice suggestions for a virtue, rotated by date. */
export function practicesForVirtue(virtue: Virtue, date: string) {
  const pool = VIRTUE_CHALLENGES.filter((c) => c.virtue === virtue);
  const start = dayNumber(date) % pool.length;
  return [0, 1, 2].map((i) => pool[(start + i) % pool.length]);
}

export {
  DAILY_REFLECTIONS,
  RESET_EXERCISES,
  VIRTUE_CONTENT,
  VIRTUE_CHALLENGES,
  WEEKLY_THEMES,
  JOURNAL_PROMPTS,
  APHORISMS,
  GUIDES,
  getGuide,
};
export type { Aphorism, Guide };
