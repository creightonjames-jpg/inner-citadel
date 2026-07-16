"use client";

import { useEffect, useState } from "react";
import { useCitadel } from "@/lib/store";

/**
 * Quiet save confirmation: a single expanding ring and a short line of text.
 * Triggers optional haptic feedback on supported devices.
 */
export function SaveRipple({
  show,
  message = "Kept.",
}: {
  show: boolean;
  message?: string;
}) {
  const haptics = useCitadel((s) => s.settings.haptics);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!show) return;
    setVisible(true);
    if (haptics && typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(12);
      } catch {}
    }
    const t = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(t);
  }, [show, haptics]);

  if (!visible) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
      role="status"
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center">
        <span className="ripple-ring absolute w-24 h-24 rounded-full border border-accent" />
        <span className="ripple-ring absolute w-24 h-24 rounded-full border border-accent [animation-delay:180ms]" />
        <span className="relative bg-overlay border border-line rounded-full px-5 py-2.5 text-sm font-medium text-ink shadow-lift">
          {message}
        </span>
      </div>
    </div>
  );
}
