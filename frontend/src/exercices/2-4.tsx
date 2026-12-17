import { useState } from "react";
import type { Post } from "../types";

interface SearchablePostsProps {
  posts: Post[];
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState("");
  const results = posts.filter((p) =>
    p.content.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <label htmlFor="search-posts-ex" className="sr-only">
        Rechercher
      </label>
      <input
        id="search-posts-ex"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {results.map((p) => (
          <li key={p.id}>{p.content}</li>
        ))}
      </ul>
    </>
  );
}
