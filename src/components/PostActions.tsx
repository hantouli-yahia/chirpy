interface PostActionsProps {
  likes: number;
  comments: number;
  liked: boolean;
  onToggleLike: () => void;
  onDelete?: () => void;
}

export function PostActions({
  likes,
  comments,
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
      <button type="button" className="post-actions__btn">
        <span aria-hidden="true">💬</span> {comments}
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
