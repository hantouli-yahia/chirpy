import { useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { MAX_POST_LENGTH, PostSchema } from "../schemas/post";
import { Field } from "./Field";
import "./NewPostForm.css";

interface NewPostFormProps {
  onCreate: (content: string, onSuccess: () => void) => void;
  isPending?: boolean;
  serverError?: string | null;
}

export function NewPostForm({
  onCreate,
  isPending = false,
  serverError = null,
}: NewPostFormProps) {
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const remaining = MAX_POST_LENGTH - content.length;
  const counterClass =
    remaining < 0
      ? "post-form__counter is-over"
      : remaining < 20
        ? "post-form__counter is-warning"
        : "post-form__counter";

  const displayedError = error ?? serverError;

  function submitPost() {
    if (isPending) return;
    const res = PostSchema.safeParse({ content });
    if (!res.success) {
      setError(res.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }
    setError(null);
    onCreate(res.data.content, () => {
      setContent("");
      setError(null);
    });
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submitPost();
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      submitPost();
    }
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <Field
        label="Votre message"
        htmlFor="new-post-content"
        hint="280 caractères maximum · Ctrl + Entrée pour publier"
        error={displayedError}
      >
        <textarea
          id="new-post-content"
          className="post-form__textarea"
          rows={3}
          placeholder="Quoi de neuf ?"
          value={content}
          aria-invalid={displayedError !== null}
          onChange={(e) => {
            setContent(e.target.value);
            if (error !== null) {
              setError(null);
            }
          }}
          onKeyDown={handleKeyDown}
        />
      </Field>
      <div className="post-form__footer">
        <span className={counterClass} aria-live="polite">
          {remaining}
        </span>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={isPending || content.trim().length === 0}
        >
          {isPending ? "Publication…" : "Poster"}
        </button>
      </div>
    </form>
  );
}
