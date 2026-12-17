interface PostActionsProps {
  likes: number;
  liked: boolean;
  favorited: boolean;
  onToggleLike: () => void;
  onToggleFavorite: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export function PostActions({
  likes,
  liked,
  favorited,
  onToggleLike,
  onToggleFavorite,
  onEdit,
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
      <button
        type="button"
        className="post-actions__btn post-actions__btn--favorite"
        aria-pressed={favorited}
        aria-label={favorited ? "Retirer des favoris" : "Ajouter aux favoris"}
        onClick={onToggleFavorite}
      >
        <span aria-hidden="true">{favorited ? "★" : "☆"}</span> Favori
      </button>
      <div className="post-actions__owner">
        {onEdit && (
          <button
            type="button"
            className="post-actions__btn"
            onClick={onEdit}
          >
            Modifier
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            className="post-actions__btn post-actions__btn--delete"
            onClick={onDelete}
          >
            Supprimer
          </button>
        )}
      </div>
    </footer>
  );
}
