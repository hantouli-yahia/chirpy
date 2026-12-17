import type { Post, SortMode } from "../types";
import { PostCard } from "./PostCard";
import "./Feed.css";

interface FeedProps {
  posts: Post[];
  currentUserId: string;
  query: string;
  sortMode: SortMode;
  onToggleLike: (postId: string) => void;
  onToggleFavorite: (postId: string) => void;
  onUpdate: (postId: string, content: string, onSuccess: () => void) => void;
  onDelete: (postId: string) => void;
  isUpdating?: boolean;
}

export function Feed({
  posts,
  currentUserId,
  query,
  sortMode,
  onToggleLike,
  onToggleFavorite,
  onUpdate,
  onDelete,
  isUpdating = false,
}: FeedProps) {
  const trimmedQuery = query.trim();

  if (posts.length === 0) {
    const emptyMessage = trimmedQuery
      ? `Aucun post ne contient « ${trimmedQuery} »`
      : sortMode === "favorites"
        ? "Aucun post en favori pour l'instant"
        : "Aucun post pour l'instant";

    return (
      <section className="feed feed--empty" aria-label="Fil d'actualité">
        <p className="feed__empty-message">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section className="feed" aria-label="Fil d'actualité">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          canModify={post.author.id === currentUserId}
          onToggleLike={() => onToggleLike(post.id)}
          onToggleFavorite={() => onToggleFavorite(post.id)}
          onUpdate={(content, onSuccess) => onUpdate(post.id, content, onSuccess)}
          onDelete={() => onDelete(post.id)}
          isUpdating={isUpdating}
        />
      ))}
    </section>
  );
}
