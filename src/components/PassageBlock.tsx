import type { Passage } from "@/lib/types";
import { PHILOSOPHER_META } from "@/lib/types";

/** Editorial rendering of a classical passage with honest attribution. */
export function PassageBlock({
  passage,
  size = "md",
}: {
  passage: Passage;
  size?: "md" | "lg";
}) {
  const meta = PHILOSOPHER_META[passage.philosopher];
  return (
    <figure className="space-y-4">
      <blockquote
        className={`passage-serif text-ink leading-snug ${
          size === "lg"
            ? "text-2xl sm:text-3xl md:text-[2rem]"
            : "text-xl sm:text-2xl"
        }`}
      >
        “{passage.text}”
      </blockquote>
      <figcaption className="space-y-0.5">
        <p className="small-caps text-accent">{meta.name}</p>
        <p className="text-sm text-mute">{passage.source}</p>
        <p className="text-xs text-faint">
          {passage.rendering}
          {passage.paraphrase && " · paraphrase, not a direct quotation"}
        </p>
      </figcaption>
    </figure>
  );
}
