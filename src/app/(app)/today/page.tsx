"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sunrise, Wind, Moon, Check, Flame, ChevronRight } from "lucide-react";
import { useCitadel, useHydrated, currentStreak, todayProgress } from "@/lib/store";
import {
  getPassage,
  reflectionForDate,
  weeklyThemeForDate,
  aphorismForDate,
} from "@/lib/content";
import { todayKey, dayPhase, greeting, formatDate, phaseGradient } from "@/lib/time";
import { VIRTUE_META, PHILOSOPHER_META } from "@/lib/types";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Card, CardLabel } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { VirtueGlyph } from "@/components/CitadelMark";

export default function TodayPage() {
  const router = useRouter();
  const hydrated = useHydrated();
  const profile = useCitadel((s) => s.profile);
  const settings = useCitadel((s) => s.settings);
  const mornings = useCitadel((s) => s.mornings);
  const evenings = useCitadel((s) => s.evenings);
  const resets = useCitadel((s) => s.resets);

  // clock-dependent values: computed after mount to avoid hydration mismatch
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (hydrated && !profile.onboarded) router.replace("/onboarding");
  }, [hydrated, profile.onboarded, router]);

  const date = todayKey();
  const reflection = reflectionForDate(date);
  const passage = getPassage(reflection.passageId)!;
  const theme = weeklyThemeForDate(date);
  const aphorism = aphorismForDate(date, 1);
  const morning = mornings[date];
  const evening = evenings[date];
  const todayResets = resets.filter((r) => r.date === date).length;

  const streak = useMemo(
    () => currentStreak({ mornings, evenings, resets }),
    [mornings, evenings, resets]
  );
  const progress = todayProgress({ mornings, evenings, resets });

  const phase = now ? dayPhase(now) : "day";
  const isDark =
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") !== "light";

  const nextStep = !morning
    ? { href: "/morning", label: "Begin today's reading" }
    : !evening && (phase === "dusk" || phase === "night")
      ? { href: "/evening", label: "Close the day — three taps" }
      : !evening
        ? { href: "/evening", label: "Evening review, when ready" }
        : null;

  const virtueToday = morning?.virtue ?? profile.weeklyVirtue;

  if (!hydrated || !now) {
    return (
      <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-4">
        <div className="skeleton h-10 w-2/3" />
        <div className="skeleton h-40" />
        <div className="skeleton h-24" />
        <div className="skeleton h-24" />
      </main>
    );
  }

  return (
    <main className="relative w-full">
      {/* phase-tinted sky */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-80 pointer-events-none transition-all duration-1000"
        style={{ background: phaseGradient(phase, isDark ? "dark" : "light") }}
      />
      <div className="relative w-full max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        {/* greeting */}
        <header className="fade-up flex items-start justify-between gap-4">
          <div>
            <p className="small-caps text-accent">{formatDate(date)}</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1 text-balance">
              {greeting(settings.name, now)}
            </h1>
          </div>
          <ProgressRing
            progress={progress}
            size={72}
            stroke={4}
            label={`Daily practice ${Math.round(progress * 100)}% complete`}
          >
            <span className="text-xs font-semibold text-mute tabular-nums">
              {morning && evening ? (
                <Check className="w-4 h-4 text-accent" aria-hidden />
              ) : (
                `${Math.round(progress * 100)}%`
              )}
            </span>
          </ProgressRing>
        </header>

        {/* today's principle */}
        <Card className="fade-up fade-up-1 mt-8 p-6 sm:p-8 grain overflow-hidden">
          <CardLabel>Today’s principle</CardLabel>
          <p className="passage-serif text-2xl sm:text-[1.7rem] leading-snug mt-3 text-balance">
            {reflection.principle}
          </p>
          <p className="text-sm text-mute mt-4">
            From {PHILOSOPHER_META[passage.philosopher].name} — {passage.source}
          </p>
          <Link
            href={`/library/${passage.id}/`}
            className="inline-flex items-center gap-1 text-sm text-accent mt-2 hover:underline"
          >
            Read the passage <ChevronRight className="w-4 h-4" aria-hidden />
          </Link>
        </Card>

        {/* next step */}
        {nextStep && (
          <div className="fade-up fade-up-2 mt-6">
            <ButtonLink href={nextStep.href} size="lg" className="w-full sm:w-auto">
              {nextStep.label}
            </ButtonLink>
          </div>
        )}

        {/* rhythm cards */}
        <div className="fade-up fade-up-3 grid sm:grid-cols-3 gap-3 mt-8">
          <RhythmCard
            href="/morning"
            icon={<Sunrise className="w-5 h-5" aria-hidden />}
            title="Morning"
            done={Boolean(morning)}
            detail={
              morning
                ? `Read · ${VIRTUE_META[morning.virtue].label}`
                : "A reading and two taps · 3 min"
            }
          />
          <RhythmCard
            href="/reset"
            icon={<Wind className="w-5 h-5" aria-hidden />}
            title="Reset"
            done={todayResets > 0}
            detail={
              todayResets > 0
                ? `Used ${todayResets}× today`
                : "For the hard moment · 60 sec"
            }
          />
          <RhythmCard
            href="/evening"
            icon={<Moon className="w-5 h-5" aria-hidden />}
            title="Evening"
            done={Boolean(evening)}
            detail={evening ? "Day reviewed" : "Three taps · 1 min"}
          />
        </div>

        {/* virtue + practice */}
        <div className="grid sm:grid-cols-2 gap-3 mt-3">
          <Card className="p-5">
            <CardLabel>Today’s virtue</CardLabel>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-accent">
                <VirtueGlyph virtue={virtueToday} className="w-7 h-7" />
              </span>
              <div>
                <p className="font-serif text-xl font-semibold">
                  {VIRTUE_META[virtueToday].label}
                </p>
                <p className="text-xs text-mute">
                  {morning ? "chosen this morning" : `this week’s focus · ${theme.title}`}
                </p>
              </div>
            </div>
          </Card>
          <Card className="p-5">
            <CardLabel>Today’s practice</CardLabel>
            {morning?.practice ? (
              <>
                <p className="mt-3 text-ink leading-relaxed">
                  {morning.practice.split(" — ")[0]}
                </p>
                {morning.practice.includes(" — ") && (
                  <p className="text-sm text-mute mt-1 leading-relaxed">
                    {morning.practice.split(" — ")[1]}
                  </p>
                )}
              </>
            ) : morning ? (
              <p className="mt-3 text-mute text-sm leading-relaxed">
                Carrying the principle — no drill today.
              </p>
            ) : (
              <p className="mt-3 text-mute text-sm leading-relaxed">
                Pick one small practice in this morning’s reading. Two taps.
              </p>
            )}
          </Card>
        </div>

        {/* from the stoics */}
        <Card className="fade-up fade-up-4 mt-3 p-5 sm:p-6">
          <CardLabel>From the Stoics</CardLabel>
          <blockquote className="mt-3">
            <p className="passage-serif text-lg leading-snug text-balance">
              “{aphorism.text}”
            </p>
            <footer className="text-xs text-faint mt-2">
              {PHILOSOPHER_META[aphorism.philosopher].name} · {aphorism.source}
            </footer>
          </blockquote>
          <p className="text-sm text-mute mt-3 leading-relaxed">{aphorism.note}</p>
          <Link
            href="/library/"
            className="inline-flex items-center gap-1 text-sm text-accent mt-3 hover:underline"
          >
            More from the library <ChevronRight className="w-4 h-4" aria-hidden />
          </Link>
        </Card>

        {/* remember + streak */}
        <div className="fade-up fade-up-5 mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-mute">
            <span className="small-caps text-faint mr-2">Remember</span>
            <span className="font-serif italic text-lg text-ink">
              {reflection.remember}
            </span>
          </p>
          {streak > 0 && (
            <p
              className="flex items-center gap-1.5 text-sm text-mute shrink-0"
              title="Consistency, not perfection."
            >
              <Flame className="w-4 h-4 text-accent" aria-hidden />
              {streak} {streak === 1 ? "day" : "days"} of practice
            </p>
          )}
        </div>
      </div>
    </main>
  );
}

function RhythmCard({
  href,
  icon,
  title,
  detail,
  done,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  detail: string;
  done: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group relative bg-raised border rounded-card p-5 shadow-card transition-all duration-300 hover:shadow-lift hover:-translate-y-0.5 ${
        done ? "border-accent/40" : "border-line"
      }`}
    >
      <div className="flex items-center justify-between">
        <span className={done ? "text-accent" : "text-mute group-hover:text-accent transition-colors"}>
          {icon}
        </span>
        {done && (
          <span className="flex items-center justify-center w-5 h-5 rounded-full bg-accent text-accent-ink">
            <Check className="w-3 h-3" aria-hidden />
            <span className="sr-only">complete</span>
          </span>
        )}
      </div>
      <p className="font-serif text-lg font-semibold mt-3">{title}</p>
      <p className="text-xs text-mute mt-1 leading-relaxed">{detail}</p>
    </Link>
  );
}
