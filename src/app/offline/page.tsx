import { CitadelMark } from "@/components/CitadelMark";
import { ButtonLink } from "@/components/ui/Button";

export default function OfflinePage() {
  return (
    <main className="min-h-dvh bg-bg flex flex-col items-center justify-center text-center px-6 py-16">
      <CitadelMark className="w-12 h-12 text-faint mb-6" />
      <h1 className="font-serif text-3xl text-ink text-balance">
        You are offline — the citadel stands.
      </h1>
      <p className="text-mute mt-3 max-w-sm leading-relaxed">
        Today&apos;s practice still works from the copy stored on this device —
        the readings, the reset, and your record of practice are all here.
        Nothing is waiting on a connection.
      </p>
      <div className="mt-8">
        <ButtonLink href="/today">Go to today</ButtonLink>
      </div>
    </main>
  );
}
