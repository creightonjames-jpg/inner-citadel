"use client";

import { Check, Minus } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Card, CardLabel } from "@/components/ui/Card";

const INCLUDED = [
  "Daily morning and evening practice",
  "The reset tool for difficult moments",
  "Full journal with tags and search",
  "The complete passage library",
  "Insights from your own reflections",
  "Weekly reviews",
  "The Companion, an on-device guide",
  "Exports — PDF, Markdown, text, JSON",
  "Offline use as an installed PWA",
];

const ABSENT = ["Accounts", "Cloud storage", "Analytics", "Ads", "Subscriptions"];

export default function EditionPage() {
  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <PageHeader
        eyebrow="Your edition"
        title="Local edition — complete"
        lede="This is the whole application. There is no upgrade, no tier above this one, and nothing held back."
      />

      <div className="space-y-4">
        <Card className="p-5 sm:p-6">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <CardLabel className="mb-3">Everything included</CardLabel>
              <ul className="space-y-2.5">
                {INCLUDED.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-ink">
                    <Check
                      className="w-4 h-4 text-good mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <CardLabel className="mb-3">Intentionally absent</CardLabel>
              <ul className="space-y-2.5">
                {ABSENT.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-faint">
                    <Minus
                      className="w-4 h-4 text-faint mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>

        <Card className="p-5 sm:p-6 space-y-4">
          <p className="font-serif text-lg text-ink leading-relaxed">
            The philosophers this app draws on taught in public and wrote for
            anyone who would read them. A practice of examining your own
            judgments should not sit behind a paywall, and it should not
            report back to anyone. The practice is free because the practice
            is yours.
          </p>
          <p className="text-sm text-mute leading-relaxed border-t border-line pt-4">
            If this practice serves you, the way to pay for it is to keep it.
          </p>
        </Card>
      </div>
    </main>
  );
}
