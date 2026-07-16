"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Sun,
  BookOpen,
  Wind,
  Library,
  Compass,
  LineChart,
  ScrollText,
  MessageCircle,
  Settings,
  Shield,
  MoreHorizontal,
  X,
} from "lucide-react";
import { CitadelMark } from "./CitadelMark";

const primary = [
  { href: "/today", label: "Today", icon: Sun },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/reset", label: "Reset", icon: Wind },
  { href: "/library", label: "Library", icon: Library },
];

const secondary = [
  { href: "/insights", label: "Insights", icon: LineChart },
  { href: "/virtues", label: "Virtue Compass", icon: Compass },
  { href: "/weekly", label: "Weekly Review", icon: ScrollText },
  { href: "/companion", label: "The Companion", icon: MessageCircle },
  { href: "/settings", label: "Preferences", icon: Settings },
  { href: "/settings/privacy", label: "Privacy & Data", icon: Shield },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMoreOpen(false), [pathname]);
  useEffect(() => {
    if (moreOpen) sheetRef.current?.querySelector("a")?.focus();
  }, [moreOpen]);

  const isActive = (href: string) =>
    href === "/settings" ? pathname === href : pathname.startsWith(href);

  return (
    <div className="flex min-h-dvh w-full">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 lg:w-64 shrink-0 border-r border-line bg-inset/50 sticky top-0 h-dvh px-4 py-6 no-print">
        <Link
          href="/today"
          className="flex items-center gap-3 px-2 mb-8 text-ink hover:text-accent transition-colors"
        >
          <CitadelMark className="w-8 h-8 text-accent" />
          <span className="font-serif text-lg font-semibold leading-tight">
            The Inner
            <br />
            Citadel
          </span>
        </Link>
        <nav aria-label="Primary" className="space-y-1">
          {primary.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex items-center gap-3 px-3 h-11 rounded-xl text-sm font-medium transition-colors ${
                isActive(href)
                  ? "bg-accent-soft text-accent"
                  : "text-mute hover:text-ink hover:bg-accent-soft/60"
              }`}
            >
              <Icon className="w-[18px] h-[18px]" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
        <div className="rule-ornament my-4">
          <span className="w-1.5 h-1.5 rotate-45 bg-line-strong inline-block" />
        </div>
        <nav aria-label="Secondary" className="space-y-1">
          {secondary.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex items-center gap-3 px-3 h-10 rounded-xl text-sm transition-colors ${
                isActive(href)
                  ? "bg-accent-soft text-accent"
                  : "text-mute hover:text-ink hover:bg-accent-soft/60"
              }`}
            >
              <Icon className="w-[18px] h-[18px]" aria-hidden />
              {label}
            </Link>
          ))}
        </nav>
        <p className="mt-auto px-3 text-xs text-faint leading-relaxed">
          Private by design.
          <br />
          Your journal never leaves this device.
        </p>
      </aside>

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col pb-24 md:pb-0">{children}</div>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Primary"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-overlay/95 backdrop-blur border-t border-line pb-[max(env(safe-area-inset-bottom),0.5rem)] no-print"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto">
          {primary.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`flex flex-col items-center gap-1 pt-2.5 pb-1 text-[11px] font-medium min-h-12 ${
                isActive(href) ? "text-accent" : "text-mute"
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden />
              {label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            aria-haspopup="dialog"
            className="flex flex-col items-center gap-1 pt-2.5 pb-1 text-[11px] font-medium text-mute min-h-12"
          >
            <MoreHorizontal className="w-5 h-5" aria-hidden />
            More
          </button>
        </div>
      </nav>

      {/* Mobile "More" sheet */}
      {moreOpen && (
        <div
          className="md:hidden fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label="More"
        >
          <button
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={() => setMoreOpen(false)}
          />
          <div
            ref={sheetRef}
            className="absolute bottom-0 inset-x-0 bg-overlay border-t border-line rounded-t-3xl p-4 pb-[max(env(safe-area-inset-bottom),1rem)] shadow-lift fade-up"
          >
            <div className="flex items-center justify-between px-2 pb-3">
              <p className="small-caps text-faint">More</p>
              <button
                onClick={() => setMoreOpen(false)}
                aria-label="Close"
                className="p-2 text-mute hover:text-ink"
              >
                <X className="w-5 h-5" aria-hidden />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {secondary.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-raised border border-line text-sm font-medium text-ink active:scale-[0.98] transition-transform"
                >
                  <Icon className="w-[18px] h-[18px] text-accent" aria-hidden />
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Standard page header inside the shell. */
export function PageHeader({
  eyebrow,
  title,
  lede,
  right,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="flex items-end justify-between gap-4 mb-6">
      <div>
        {eyebrow && <p className="small-caps text-accent mb-2">{eyebrow}</p>}
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink text-balance">
          {title}
        </h1>
        {lede && <p className="text-mute mt-2 max-w-xl leading-relaxed">{lede}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </header>
  );
}
