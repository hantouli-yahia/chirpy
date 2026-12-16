import { useState } from "react";
import { Feed } from "./components/Feed";
import { FeedToolbar } from "./components/FeedToolbar";
import { Header } from "./components/Header";
import { Layout } from "./components/Layout";
import { Sidebar } from "./components/Sidebar";
import { currentUser, users } from "./data/seed";
import { usePosts } from "./hooks/usePosts";
import type { SortMode } from "./types";

function App() {
  const { posts, loading, error } = usePosts();
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("recent");
  const [followedIds, setFollowedIds] = useState<string[]>([]);

  function toggleFollow(userId: string) {
    setFollowedIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  }

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = normalizedQuery
    ? posts.filter((p) => p.content.toLowerCase().includes(normalizedQuery))
    : posts;

  const visiblePosts = filteredPosts.toSorted((a, b) =>
    sortMode === "popular"
      ? b.likes - a.likes
      : new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );

  return (
    <Layout
      header={<Header followedCount={followedIds.length} />}
      sidebar={
        <Sidebar
          users={users}
          followedIds={followedIds}
          onToggleFollow={toggleFollow}
        />
      }
    >
      <FeedToolbar
        query={query}
        onQueryChange={setQuery}
        sortMode={sortMode}
        onSortChange={setSortMode}
      />
      {loading ? (
        <p>Chargement…</p>
      ) : error ? (
        <p role="alert">Erreur : {error.message}</p>
      ) : (
        <Feed
          posts={visiblePosts}
          currentUserId={currentUser.id}
          query={query}
          onToggleLike={() => {}}
          onDelete={() => {}}
        />
      )}
    </Layout>
  );
}

export default App;
