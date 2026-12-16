interface PostActionsProps {
  likes: number;
  liked: boolean;
  onToggleLike: () => void;
  onDelete?: () => void;
}

export function PostActions({
  likes,
  liked,
  onToggleLike,
  onDelete,
}: PostActionsProps) {
  return (
    <footer className="post-actions">
      <button
        type="button"
        className="post-actions__btn post-actions__btn--like"
        aria-pressed={liked}
        onClick={onToggleLike}
      >
        <span aria-hidden="true">{liked ? "♥" : "♡"}</span> {likes}
      </button>
      {onDelete && (
        <button
          type="button"
          className="post-actions__btn post-actions__btn--delete"
          onClick={onDelete}
        >
          Supprimer
        </button>
      )}
    </footer>
  );
}
