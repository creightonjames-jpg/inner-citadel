import { CitadelMark } from "@/components/CitadelMark";

export function EmptyState({
  title,
  body,
  action,
}: {
  title: string;
  body: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center text-center py-16 px-6">
      <CitadelMark className="w-10 h-10 text-faint mb-5" />
      <h2 className="font-serif text-xl text-ink">{title}</h2>
      <p className="text-mute text-sm mt-2 max-w-sm leading-relaxed">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
