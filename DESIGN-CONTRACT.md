# The Inner Citadel — build contract (read fully before writing any screen)

Production Next.js 16 App Router PWA, TypeScript, Tailwind v4, static export
(`output: "export"` — NO server actions, NO API routes, NO dynamic route params
without `generateStaticParams`). Everything runs client-side, local-first.
This version of Next.js may differ from your training data — check
`node_modules/next/dist/docs/` if unsure about an API.

## Tone
Calm, disciplined, intelligent, grounded. NO exaggerated self-help language, no
exclamation marks in UI copy, no gamification that feels childish, no mystical
imagery. Sentence case everywhere (never Title Case in buttons/labels).
Never fabricate quotations — only use passages from `src/lib/content` verbatim.

## Design tokens (Tailwind classes — use ONLY these for color)
- Surfaces: `bg-bg` (page), `bg-raised` (cards), `bg-overlay` (sheets/modals), `bg-inset` (fields/wells)
- Text: `text-ink` (primary), `text-mute` (secondary), `text-faint` (tertiary)
- Lines: `border-line`, `border-line-strong`
- Accent (muted bronze): `text-accent`, `bg-accent`, `bg-accent-soft`, `text-accent-ink` (on accent bg)
- Semantic: `text-good`/`bg-good-soft`, `text-danger`/`bg-danger-soft`, `text-warn`
- Extra: `text-dawn`, `bg-forest`, `text-forest-bright`
- Radii: `rounded-card` (cards), `rounded-field` (inputs), `rounded-full` (buttons/chips)
- Shadows: `shadow-card`, `shadow-lift`
- Fonts: default is sans (Inter). Headings & passages: `font-serif` or the `.passage-serif` class (Cormorant Garamond)
- Utility classes defined in globals.css: `.small-caps`, `.rule-ornament`, `.fade-up` (+`.fade-up-1..5` delays), `.skeleton`, `.prose-citadel`, `.ripple-ring`, `.ring-progress`, `.scroll-chips`, `.grain`, `.no-print`
- Dark theme is default; light theme via `[data-theme="light"]`. NEVER hardcode hex colors; tokens adapt automatically.

## Shared components (import these; do not re-invent)
- `@/components/ui/Button` → `Button` ({variant: primary|secondary|ghost|danger, size: sm|md|lg}), `ButtonLink` (same props, renders next/link)
- `@/components/ui/Card` → `Card`, `CardLabel` (small-caps label), `Divider` ({label?})
- `@/components/ui/Field` → `Input`, `Textarea` (both take label, hint?, error?, optional?), `Chips` ({options: {id,label,description?}[], value, onChange(id), label, multi?})
- `@/components/ui/ProgressRing` → `ProgressRing` ({progress: 0..1, size?, stroke?, label?, children?})
- `@/components/ui/SaveRipple` → `SaveRipple` ({show, message?}) — quiet save confirmation
- `@/components/ui/EmptyState` → `EmptyState` ({title, body, action?})
- `@/components/CitadelMark` → `CitadelMark` ({className}), `VirtueGlyph` ({virtue, className})
- `@/components/PassageBlock` → `PassageBlock` ({passage, size?: "md"|"lg"}) — renders quote + honest attribution
- `@/components/AppShell` → `PageHeader` ({eyebrow?, title, lede?, right?})
- Icons: `lucide-react`. Charts: `recharts` (already installed). Motion: `framer-motion` available but prefer the CSS classes; keep all motion restrained and respect `[data-motion="reduced"]` (CSS handles it).

## Content API — `@/lib/content`
`PASSAGES` (45 Passage), `getPassage(id)`, `DAILY_REFLECTIONS` (45), `reflectionForDate(dateKey)`, `weeklyThemeForDate(dateKey)`, `WEEKLY_THEMES` (12), `RESET_EXERCISES` (20), `resetsForChallenge(challenge)`, `resetForChallenge(challenge, dateKey)`, `JOURNAL_PROMPTS` (40 — reflection questions, shown read-only), `promptForDate(dateKey)`, `VIRTUE_CONTENT` (Record<Virtue, {definition, examples[], misunderstandings[], passageIds[], prompts[]}>), `VIRTUE_CHALLENGES` (16), `practicesForVirtue(virtue, dateKey)` (3 rotating challenges), `APHORISMS` (36 Aphorism: {id, philosopher, text, source, rendering, paraphrase, note, themes}), `getAphorism(id)`, `aphorismForDate(dateKey, salt?)`, `GUIDES` (10 Guide: {slug, title, tagline, themes, essay[], advice[], passageIds[], aphorismIds[]}), `getGuide(slug)`.

## v2 PRODUCT RULE — read-and-tap only
The app never asks the user to type (except the optional Companion and the one-time onboarding name field). NO textareas, NO journaling, NO free-text inputs anywhere else. There is no journal, no insights page, no weekly review page, and no data export — these were removed. Never reference them in UI copy.

## Types — `@/lib/types`
`Virtue`, `VIRTUES`, `VIRTUE_META` (label/latin/greek/short), `Mood`, `MOODS`, `Challenge`, `CHALLENGE_META`, `Philosopher`, `PHILOSOPHER_META`, `Theme`, `THEMES`, `THEME_META`, `Passage`, `DailyReflection`, `ResetExercise`, `WeeklyTheme`, `VirtueChallenge`, `JournalPrompt`, `MorningEntry`, `EveningEntry`, `ResetEntry`, `JournalNote`, `WeeklyReview`, `Settings`, `Profile`, `DEFAULT_SETTINGS`, `DEFAULT_PROFILE`.

## Store — `@/lib/store` (zustand + persist, key "citadel-store")
`useCitadel(selector)` with state: `profile`, `settings`, `mornings` (Record<date,MorningEntry>), `evenings`, `resets` (ResetEntry[]); actions: `setProfile(patch)`, `setSettings(patch)`, `saveMorning(entry)`, `saveEvening(entry)`, `addReset(entry)`, `setWeeklyVirtue(v)`, `eraseAll()`. Entry types are tap-sized: MorningEntry {date, reflectionId, virtue, practice, completedAt}; EveningEntry {date, keptPractice: "yes"|"partly"|"no"|null, virtuePracticed, mood, completedAt}; ResetEntry {id, date, challenge, virtue, completedAt}. There are NO notes/weeklies and NO addNote/updateNote/deleteNote/saveWeekly actions.
Helpers: `useHydrated()` (bool — ALWAYS gate persisted-data UI on this; render `.skeleton` placeholders until true), `currentStreak(state)`, `todayProgress(state)`, `practicedOn(state,date)`, `uid()`.

## Time — `@/lib/time`
`todayKey()`, `addDays(key, n)`, `mondayOf(key)`, `dayPhase()` → dawn|day|dusk|night, `greeting(name)`, `formatDate(key)`, `formatShortDate(key)`, `phaseGradient(phase, theme)`.

Other libs: `@/lib/insights` → `computeInsights({mornings, evenings, resets, notes})` → InsightsData; `@/lib/export` → `exportJSON/exportMarkdown/exportText/exportPDF(bundle)`.

## Page pattern
Pages inside `src/app/(app)/` are wrapped by AppShell (sidebar + mobile bottom nav w/ bottom padding already handled). Every page file starts with `"use client";` (all data is client-side). Standard scaffold:

```tsx
"use client";
import { PageHeader } from "@/components/AppShell";
// ...
export default function XPage() {
  const hydrated = useHydrated();
  // select store slices individually: useCitadel((s) => s.notes)
  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader eyebrow="..." title="..." lede="..." />
      {!hydrated ? <div className="skeleton h-40" /> : <>...</>}
    </main>
  );
}
```
Max content width: `max-w-2xl` for reading flows, `max-w-3xl` or `max-w-4xl` for dashboards/grids. Mobile-first; test all layouts at 375px wide mentally.

## Accessibility (WCAG 2.2 AA — non-negotiable)
Semantic headings in order; every input via the Field components (they wire labels); `aria-current="page"` handled by nav; touch targets ≥44px (`h-11` buttons, `min-h-12`); visible focus (global `:focus-visible` styles exist); charts need text alternatives (render the numbers as visible text or sr-only lists); `role="status"` for async confirmations; NO information conveyed by color alone.

## Privacy stance (copy guidance)
The app is 100% local — say so plainly where relevant: "Your journal never leaves this device." No accounts, no cloud, no analytics. The Companion is an on-device guide, not an AI service and not a therapist; crisis language must point to professional help (988 in the US) gently.

## Verification
Do not run the dev server (the orchestrator handles it). After writing files, run:
`cd "/Users/creighton_macbook_2/Documents/Claude Code/Projects/inner-citadel" && npx tsc --noEmit`
and fix every error in YOUR files. Do not modify files outside your assignment.
