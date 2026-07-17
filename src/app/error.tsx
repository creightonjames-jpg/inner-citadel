"use client";

import { CitadelMark } from "@/components/CitadelMark";
import { Button } from "@/components/ui/Button";
import { BASE } from "@/lib/base";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-dvh flex flex-col items-center justify-center text-center px-6 py-16">
      <CitadelMark className="w-12 h-12 text-faint mb-6" />
      <h1 className="font-serif text-3xl font-semibold">
        Something went wrong — not with you.
      </h1>
      <p className="text-mute mt-3 max-w-sm leading-relaxed">
        An unexpected error interrupted the page. Your journal is stored safely
        on this device and is not affected.
      </p>
      {error?.message && (
        <p className="text-xs text-faint mt-3 max-w-sm break-words">{error.message}</p>
      )}
      <div className="flex gap-3 mt-8">
        <Button onClick={reset}>Try again</Button>
        <Button variant="ghost" onClick={() => (window.location.href = `${BASE}/today/`)}>
          Return to today
        </Button>
      </div>
    </main>
  );
}
