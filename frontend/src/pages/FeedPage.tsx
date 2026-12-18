import { useState } from "react";
import { Feed } from "../components/Feed";
import { FeedToolbar } from "../components/FeedToolbar";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";
import { NewPostForm } from "../components/NewPostForm";
import { Sidebar } from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";
import { useCreatePost } from "../hooks/useCreatePost";
import { useDeletePost } from "../hooks/useDeletePost";
import { useFollows } from "../hooks/useFollows";
import { usePosts } from "../hooks/usePosts";
import { useToggleFavorite } from "../hooks/useToggleFavorite";
import { useToggleFollow } from "../hooks/useToggleFollow";
import { useToggleLike } from "../hooks/useToggleLike";
import { useUpdatePost } from "../hooks/useUpdatePost";
import type { SortMode, User } from "../types";

export function FeedPage() {
  const { user: me } = useAuth();
  const { data: posts = [], isPending, error } = usePosts();
  const { data: followedIds = [] } = useFollows();
  const createPost = useCreatePost();
  const toggleLike = useToggleLike();
  const deletePost = useDeletePost();
  const updatePost = useUpdatePost();
  const toggleFavorite = useToggleFavorite();
  const toggleFollowMutation = useToggleFollow();

  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");

  function toggleFollow(userId: string) {
    toggleFollowMutation.mutate(userId);
  }

  function handleCreate(content: string, onSuccess: () => void) {
    createPost.mutate(content, { onSuccess });
  }

  function handleToggleLike(postId: string) {
    toggleLike.mutate(postId);
  }

  function handleToggleFavorite(postId: string) {
    toggleFavorite.mutate(postId);
  }

  function handleUpdate(postId: string, content: string, onSuccess: () => void) {
    updatePost.mutate({ postId, content }, { onSuccess });
  }

  function handleDelete(postId: string) {
    deletePost.mutate(postId);
  }

  const suggestedUsers: User[] = Array.from(
    new Map(posts.map((post) => [post.author.id, post.author])).values(),
  );

  const normalizedQuery = query.trim().toLowerCase();
  const searchedPosts = normalizedQuery
    ? posts.filter((p) => p.content.toLowerCase().includes(normalizedQuery))
    : posts;

  const filteredPosts =
    sortMode === "favorites"
      ? searchedPosts.filter((p) => Boolean(p.favoritedByMe))
      : searchedPosts;

  const visiblePosts = filteredPosts.toSorted((a, b) =>
    sortMode === "popular"
      ? b.likes - a.likes
      : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  const actionError =
    deletePost.error?.message ??
    updatePost.error?.message ??
    toggleLike.error?.message ??
    toggleFavorite.error?.message ??
    toggleFollowMutation.error?.message ??
    null;

  return (
    <Layout
      header={<Header />}
      sidebar={
        <Sidebar
          users={suggestedUsers}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <NewPostForm
        onCreate={handleCreate}
        isPending={createPost.isPending}
        serverError={createPost.error?.message ?? null}
      />
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />
      {actionError && (
        <p className="field__error" role="alert">
          {actionError}
        </p>
      )}
      {isPending ? (
        <p className="feed-status">Chargement…</p>
      ) : error ? (
        <p className="field__error" role="alert">
          Erreur : {error.message}
        </p>
      ) : (
        <Feed
          posts={visiblePosts}
          currentUserId={me?.id ?? ""}
          query={query}
          sortMode={sortMode}
          onToggleLike={handleToggleLike}
          onToggleFavorite={handleToggleFavorite}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          isUpdating={updatePost.isPending}
        />
      )}
    </Layout>
  );
}
