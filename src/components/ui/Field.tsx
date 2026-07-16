"use client";

import { forwardRef, useId } from "react";

const fieldBase =
  "w-full bg-inset border border-line rounded-field px-4 py-3 text-ink placeholder:text-faint focus:border-accent focus:outline-none focus-visible:outline-2 focus-visible:outline-focus transition-colors";

interface FieldWrapProps {
  label: string;
  hint?: string;
  error?: string;
  id: string;
  children: React.ReactNode;
  optional?: boolean;
}

export function FieldWrap({ label, hint, error, id, children, optional }: FieldWrapProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
        {optional && <span className="text-faint font-normal"> · optional</span>}
      </label>
      {hint && <p className="text-sm text-mute leading-snug">{hint}</p>}
      {children}
      {error && (
        <p role="alert" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, optional, className = "", ...props },
  ref
) {
  const id = useId();
  return (
    <FieldWrap label={label} hint={hint} error={error} id={id} optional={optional}>
      <input
        ref={ref}
        id={id}
        aria-invalid={Boolean(error)}
        className={`${fieldBase} ${className}`}
        {...props}
      />
    </FieldWrap>
  );
});

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, hint, error, optional, className = "", rows = 3, ...props }, ref) {
    const id = useId();
    return (
      <FieldWrap label={label} hint={hint} error={error} id={id} optional={optional}>
        <textarea
          ref={ref}
          id={id}
          rows={rows}
          aria-invalid={Boolean(error)}
          className={`${fieldBase} resize-y min-h-[5.5rem] leading-relaxed ${className}`}
          {...props}
        />
      </FieldWrap>
    );
  }
);

/** Single- or multi-select chip row. */
export function Chips<T extends string>({
  options,
  value,
  onChange,
  label,
  multi = false,
}: {
  options: { id: T; label: string; description?: string }[];
  value: T[] | T | null;
  onChange: (next: T) => void;
  label: string;
  multi?: boolean;
}) {
  const selected = Array.isArray(value) ? value : value ? [value] : [];
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-ink mb-2">{label}</legend>
      <div className="flex flex-wrap gap-2" role={multi ? "group" : "radiogroup"}>
        {options.map((o) => {
          const active = selected.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              role={multi ? "checkbox" : "radio"}
              aria-checked={active}
              onClick={() => onChange(o.id)}
              title={o.description}
              className={`px-4 h-10 min-h-10 rounded-full text-sm font-medium border transition-all duration-200 active:scale-[0.97] ${
                active
                  ? "bg-accent text-accent-ink border-accent"
                  : "bg-transparent text-mute border-line-strong hover:border-accent hover:text-ink"
              }`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
