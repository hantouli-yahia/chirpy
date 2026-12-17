import { useState } from "react";
import type { FormEvent } from "react";
import { PostSchema } from "../schemas/post";
import type { Post } from "../types";
import { Field } from "./Field";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  canModify: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
  onUpdate: (content: string, onSuccess: () => void) => void;
  onDelete: () => void;
  isUpdating?: boolean;
}

export function PostCard({
  post,
  canModify,
  onToggleLike,
  onToggleFavorite,
  onUpdate,
  onDelete,
  isUpdating = false,
}: PostCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(post.content);
  const [editError, setEditError] = useState<string | null>(null);

  function startEditing() {
    setDraft(post.content);
    setEditError(null);
    setIsEditing(true);
  }

  function cancelEditing() {
    setDraft(post.content);
    setEditError(null);
    setIsEditing(false);
  }

  function handleSave(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const res = PostSchema.safeParse({ content: draft });
    if (!res.success) {
      setEditError(res.error.issues[0]?.message ?? "Contenu invalide");
      return;
    }
    setEditError(null);
    onUpdate(res.data.content, () => {
      setIsEditing(false);
    });
  }

  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      {isEditing ? (
        <form className="post-edit-form" onSubmit={handleSave} noValidate>
          <Field
            label="Modifier le message"
            htmlFor={`edit-post-${post.id}`}
            error={editError}
            hideLabel
          >
            <textarea
              id={`edit-post-${post.id}`}
              className="post-form__textarea"
              rows={3}
              value={draft}
              aria-invalid={editError !== null}
              onChange={(e) => {
                setDraft(e.target.value);
                if (editError !== null) {
                  setEditError(null);
                }
              }}
            />
          </Field>
          <div className="post-edit-form__actions">
            <button
              type="button"
              className="btn btn--outline"
              onClick={cancelEditing}
              disabled={isUpdating}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isUpdating || draft.trim().length === 0}
            >
              {isUpdating ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </form>
      ) : (
        <PostBody content={post.content} />
      )}
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        favorited={Boolean(post.favoritedByMe)}
        onToggleLike={onToggleLike}
        onToggleFavorite={onToggleFavorite}
        onEdit={canModify && !isEditing ? startEditing : undefined}
        onDelete={canModify ? onDelete : undefined}
      />
    </article>
  );
}
