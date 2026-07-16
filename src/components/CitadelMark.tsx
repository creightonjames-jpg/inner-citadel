/**
 * The Inner Citadel mark: concentric walls around a still center,
 * with a single gate. Drawn in currentColor.
 */
export function CitadelMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <circle cx="24" cy="24" r="14.5" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
      <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      {/* the gate */}
      <path d="M24 45 v-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Small glyphs for the four virtues — simple carved-line symbols. */
export function VirtueGlyph({
  virtue,
  className = "w-5 h-5",
}: {
  virtue: "wisdom" | "courage" | "justice" | "temperance";
  className?: string;
}) {
  const strokes = { stroke: "currentColor", strokeWidth: 1.6, fill: "none" } as const;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {virtue === "wisdom" && (
        // an open eye / lamp
        <>
          <path d="M3 12c2.5-4.2 6-6.3 9-6.3s6.5 2.1 9 6.3c-2.5 4.2-6 6.3-9 6.3S5.5 16.2 3 12Z" {...strokes} strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.6" {...strokes} />
        </>
      )}
      {virtue === "courage" && (
        // a mountain / upward path
        <>
          <path d="M3 19 10 6l4 7 3-4 4 10" {...strokes} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M3 19h18" {...strokes} strokeLinecap="round" opacity="0.5" />
        </>
      )}
      {virtue === "justice" && (
        // balanced scales
        <>
          <path d="M12 4v15M6 19h12" {...strokes} strokeLinecap="round" />
          <path d="M12 6 5 8m7-2 7 2" {...strokes} strokeLinecap="round" />
          <path d="M2.5 13a2.5 2.5 0 0 0 5 0L5 8l-2.5 5Z" {...strokes} strokeLinejoin="round" />
          <path d="M16.5 13a2.5 2.5 0 0 0 5 0L19 8l-2.5 5Z" {...strokes} strokeLinejoin="round" />
        </>
      )}
      {virtue === "temperance" && (
        // a vessel filled to measure
        <>
          <path d="M7 4h10l-1.5 15a2 2 0 0 1-2 1.8h-3a2 2 0 0 1-2-1.8L7 4Z" {...strokes} strokeLinejoin="round" />
          <path d="M8 11h8" {...strokes} strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
