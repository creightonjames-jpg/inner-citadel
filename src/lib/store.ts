"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  EveningEntry,
  JournalNote,
  MorningEntry,
  Profile,
  ResetEntry,
  Settings,
  Virtue,
  WeeklyReview,
} from "./types";
import { DEFAULT_PROFILE, DEFAULT_SETTINGS } from "./types";
import { addDays, todayKey } from "./time";

interface CitadelState {
  profile: Profile;
  settings: Settings;
  mornings: Record<string, MorningEntry>;
  evenings: Record<string, EveningEntry>;
  resets: ResetEntry[];
  notes: JournalNote[];
  weeklies: WeeklyReview[];

  setProfile: (patch: Partial<Profile>) => void;
  setSettings: (patch: Partial<Settings>) => void;
  saveMorning: (entry: MorningEntry) => void;
  saveEvening: (entry: EveningEntry) => void;
  addReset: (entry: ResetEntry) => void;
  addNote: (note: JournalNote) => void;
  updateNote: (id: string, patch: Partial<JournalNote>) => void;
  deleteNote: (id: string) => void;
  saveWeekly: (review: WeeklyReview) => void;
  deleteWeekly: (id: string) => void;
  setWeeklyVirtue: (v: Virtue) => void;
  eraseAll: () => void;
}

export const useCitadel = create<CitadelState>()(
  persist(
    (set) => ({
      profile: DEFAULT_PROFILE,
      settings: DEFAULT_SETTINGS,
      mornings: {},
      evenings: {},
      resets: [],
      notes: [],
      weeklies: [],

      setProfile: (patch) =>
        set((s) => ({ profile: { ...s.profile, ...patch } })),
      setSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),
      saveMorning: (entry) =>
        set((s) => ({ mornings: { ...s.mornings, [entry.date]: entry } })),
      saveEvening: (entry) =>
        set((s) => ({ evenings: { ...s.evenings, [entry.date]: entry } })),
      addReset: (entry) => set((s) => ({ resets: [entry, ...s.resets] })),
      addNote: (note) => set((s) => ({ notes: [note, ...s.notes] })),
      updateNote: (id, patch) =>
        set((s) => ({
          notes: s.notes.map((n) =>
            n.id === id
              ? { ...n, ...patch, updatedAt: new Date().toISOString() }
              : n
          ),
        })),
      deleteNote: (id) =>
        set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
      saveWeekly: (review) =>
        set((s) => ({
          weeklies: [review, ...s.weeklies.filter((w) => w.id !== review.id)],
        })),
      deleteWeekly: (id) =>
        set((s) => ({ weeklies: s.weeklies.filter((w) => w.id !== id) })),
      setWeeklyVirtue: (v) =>
        set((s) => ({
          profile: {
            ...s.profile,
            weeklyVirtue: v,
            weeklyVirtueSetAt: todayKey(),
          },
        })),
      eraseAll: () =>
        set({
          profile: DEFAULT_PROFILE,
          settings: DEFAULT_SETTINGS,
          mornings: {},
          evenings: {},
          resets: [],
          notes: [],
          weeklies: [],
        }),
    }),
    { name: "citadel-store" }
  )
);

/**
 * Zustand's persisted state isn't available on the server render.
 * Screens gate on this to avoid hydration mismatches. Implemented as a
 * subscription (not a direct hasHydrated() read) so a render can never see
 * hydrated=true alongside a stale pre-hydration state snapshot.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const unsub = useCitadel.persist.onFinishHydration(() => setHydrated(true));
    if (useCitadel.persist.hasHydrated()) setHydrated(true);
    return unsub;
  }, []);
  return hydrated;
}

/* ------------------------------------------------------------------ */
/*  Derived helpers                                                    */
/* ------------------------------------------------------------------ */

export function practicedOn(
  s: Pick<CitadelState, "mornings" | "evenings" | "resets">,
  date: string
): boolean {
  return Boolean(
    s.mornings[date] || s.evenings[date] || s.resets.some((r) => r.date === date)
  );
}

/** Consecutive practice days ending today or yesterday. */
export function currentStreak(
  s: Pick<CitadelState, "mornings" | "evenings" | "resets">
): number {
  let day = todayKey();
  if (!practicedOn(s, day)) day = addDays(day, -1);
  let streak = 0;
  while (practicedOn(s, day)) {
    streak += 1;
    day = addDays(day, -1);
  }
  return streak;
}

/** 0..1 completion of today's rhythm (morning, evening; reset counts as bonus). */
export function todayProgress(
  s: Pick<CitadelState, "mornings" | "evenings" | "resets">
): number {
  const date = todayKey();
  let done = 0;
  if (s.mornings[date]) done += 1;
  if (s.evenings[date]) done += 1;
  return done / 2;
}

export function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
