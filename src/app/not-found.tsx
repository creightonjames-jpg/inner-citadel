import { CitadelMark } from "@/components/CitadelMark";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="min-h-dvh bg-bg flex flex-col items-center justify-center text-center px-6 py-16">
      <CitadelMark className="w-12 h-12 text-faint mb-6" />
      <h1 className="font-serif text-3xl text-ink text-balance">
        There is nothing at this address.
      </h1>
      <p className="text-mute mt-3 max-w-sm leading-relaxed">
        The path you followed leads outside the walls. The practice is where
        you left it.
      </p>
      <div className="mt-8">
        <ButtonLink href="/today">Return to today</ButtonLink>
      </div>
    </main>
  );
}
