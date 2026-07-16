"use client";

import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Pencil, Star } from "lucide-react";
import { PageHeader } from "@/components/AppShell";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Input, Textarea, Chips } from "@/components/ui/Field";
import { EmptyState } from "@/components/ui/EmptyState";
import { SaveRipple } from "@/components/ui/SaveRipple";
import { VirtueGlyph } from "@/components/CitadelMark";
import { useCitadel, useHydrated } from "@/lib/store";
import { formatDate } from "@/lib/time";
import {
  VIRTUES,
  VIRTUE_META,
  MOODS,
  type Virtue,
  type Mood,
} from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  Tiny markdown renderer.                                            */
/*  Builds React elements directly — text is never interpreted as      */
/*  HTML (React escapes it), so no dangerouslySetInnerHTML anywhere.   */
/* ------------------------------------------------------------------ */

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (/^\*[^*]+\*$/.test(part)) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

function Markdown({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  const isSpecial = (line: string) =>
    /^##?\s/.test(line) || line.startsWith("- ") || line.startsWith("> ");

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push(<h3 key={key++}>{renderInline(line.slice(3))}</h3>);
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push(<h2 key={key++}>{renderInline(line.slice(2))}</h2>);
      i++;
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      blocks.push(
        <ul key={key++}>
          {items.map((item, j) => (
            <li key={j}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      continue;
    }
    if (line.startsWith("> ")) {
      const quoted: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        quoted.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote key={key++}>
          <p>{renderInline(quoted.join(" "))}</p>
        </blockquote>
      );
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !isSpecial(lines[i])) {
      para.push(lines[i]);
      i++;
    }
    blocks.push(<p key={key++}>{renderInline(para.join(" "))}</p>);
  }

  return <div className="prose-citadel">{blocks}</div>;
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

function EntryInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const hydrated = useHydrated();
  const notes = useCitadel((s) => s.notes);
  const updateNote = useCitadel((s) => s.updateNote);
  const deleteNote = useCitadel((s) => s.deleteNote);

  const note = id ? notes.find((n) => n.id === id) : undefined;

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [virtue, setVirtue] = useState<Virtue | null>(null);
  const [mood, setMood] = useState<Mood | null>(null);
  const [error, setError] = useState<string | undefined>(undefined);
  const [saved, setSaved] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const confirmTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (confirmTimer.current) clearTimeout(confirmTimer.current);
    };
  }, []);

  if (!hydrated) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <div className="skeleton h-8 w-40 rounded-field mb-6" aria-hidden />
        <div className="skeleton h-64 rounded-card" aria-hidden />
      </main>
    );
  }

  if (!note) {
    return (
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
        <EmptyState
          title="Entry not found"
          body="This entry may have been deleted, or the link is out of date."
          action={
            <ButtonLink href="/journal" variant="secondary">
              Back to journal
            </ButtonLink>
          }
        />
      </main>
    );
  }

  const beginEdit = () => {
    setTitle(note.title);
    setBody(note.body);
    setTagsInput(note.tags.join(", "));
    setVirtue(note.virtue);
    setMood(note.mood);
    setError(undefined);
    setEditing(true);
  };

  const saveEdit = () => {
    if (!body.trim()) {
      setError("The entry can't be empty.");
      return;
    }
    updateNote(note.id, {
      title: title.trim(),
      body,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      virtue,
      mood,
    });
    setSaved(true);
    setEditing(false);
    setTimeout(() => setSaved(false), 1200);
  };

  const handleDelete = () => {
    if (!confirmingDelete) {
      setConfirmingDelete(true);
      confirmTimer.current = setTimeout(() => setConfirmingDelete(false), 3000);
      return;
    }
    if (confirmTimer.current) clearTimeout(confirmTimer.current);
    deleteNote(note.id);
    router.push("/journal");
  };

  const moodText = note.mood
    ? MOODS.find((m) => m.id === note.mood)?.label
    : null;

  return (
    <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <ButtonLink href="/journal" variant="ghost" size="sm" className="mb-4 -ml-3">
        <ArrowLeft className="w-4 h-4" aria-hidden />
        Journal
      </ButtonLink>

      {editing ? (
        <>
          <PageHeader eyebrow="Private journal" title="Edit entry" />
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              saveEdit();
            }}
          >
            <Input
              label="Title"
              optional
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={120}
            />
            <Textarea
              label="Entry"
              rows={10}
              hint="Markdown-style formatting — **bold**, *italic*, lists starting with “- ”, and “#” headings — renders in the saved entry."
              error={error}
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
                if (error && e.target.value.trim()) setError(undefined);
              }}
            />
            <Input
              label="Tags"
              optional
              hint="Separate with commas"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
            />
            <Chips<Virtue>
              label="Virtue · optional"
              options={VIRTUES.map((v) => ({
                id: v,
                label: VIRTUE_META[v].label,
                description: VIRTUE_META[v].short,
              }))}
              value={virtue}
              onChange={(v) => setVirtue((cur) => (cur === v ? null : v))}
            />
            <Chips<Mood>
              label="Mood · optional"
              options={MOODS.map((m) => ({ id: m.id, label: m.label }))}
              value={mood}
              onChange={(m) => setMood((cur) => (cur === m ? null : m))}
            />
            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" variant="primary">
                Keep changes
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setEditing(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </>
      ) : (
        <article>
          <header className="mb-6">
            <p className="small-caps text-accent mb-2">{formatDate(note.date)}</p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink text-balance">
              {note.title || "Journal note"}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-sm text-mute">
              {note.virtue && (
                <span className="flex items-center gap-1.5">
                  <VirtueGlyph virtue={note.virtue} className="w-4 h-4" />
                  {VIRTUE_META[note.virtue].label}
                </span>
              )}
              {moodText && <span>{moodText}</span>}
            </div>
            {note.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {note.tags.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] text-mute border border-line rounded-full px-2 py-0.5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </header>

          <Markdown text={note.body} />

          <div className="flex flex-wrap items-center gap-2 mt-10 pt-6 border-t border-line">
            <Button
              variant="ghost"
              onClick={() => updateNote(note.id, { favorite: !note.favorite })}
              aria-pressed={note.favorite}
            >
              <Star
                className={`w-4 h-4 ${
                  note.favorite ? "fill-current text-accent" : ""
                }`}
                aria-hidden
              />
              {note.favorite ? "Favorited" : "Favorite"}
            </Button>
            <Button variant="secondary" onClick={beginEdit}>
              <Pencil className="w-4 h-4" aria-hidden />
              Edit
            </Button>
            <Button variant="danger" onClick={handleDelete} className="ml-auto">
              {confirmingDelete ? "Delete permanently?" : "Delete"}
            </Button>
          </div>
        </article>
      )}

      <SaveRipple show={saved} message="Kept." />
    </main>
  );
}

export default function EntryPage() {
  return (
    <Suspense
      fallback={
        <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-8 md:py-12">
          <div className="skeleton h-8 w-40 rounded-field mb-6" aria-hidden />
          <div className="skeleton h-64 rounded-card" aria-hidden />
        </main>
      }
    >
      <EntryInner />
    </Suspense>
  );
}
