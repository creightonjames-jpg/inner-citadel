export function Card({
  className = "",
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`relative bg-raised border border-line rounded-card shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardLabel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={`small-caps text-faint ${className}`}>{children}</p>;
}

export function Divider({ label }: { label?: string }) {
  return (
    <div className="rule-ornament my-6" aria-hidden={!label}>
      {label ? (
        <span className="small-caps text-faint">{label}</span>
      ) : (
        <span className="w-1.5 h-1.5 rotate-45 bg-line-strong inline-block" />
      )}
    </div>
  );
}
