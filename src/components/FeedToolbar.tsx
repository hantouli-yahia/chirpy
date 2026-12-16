import type { SortMode } from "../types";
import "./FeedToolbar.css";

interface FeedToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  sortMode: SortMode;
  onSortChange: (mode: SortMode) => void;
}

export function FeedToolbar({
  query,
  onQueryChange,
  sortMode,
  onSortChange,
}: FeedToolbarProps) {
  return (
    <div className="feed-toolbar">
      <div className="feed-toolbar__search">
        <label htmlFor="feed-search" className="sr-only">
          Rechercher dans le fil
        </label>
        <input
          id="feed-search"
          type="search"
          className="feed-toolbar__input"
          placeholder="Rechercher un post…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      <div className="segmented" role="group" aria-label="Trier et filtrer les posts">
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "recent"}
          onClick={() => onSortChange("recent")}
        >
          Récents
        </button>
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "popular"}
          onClick={() => onSortChange("popular")}
        >
          Populaires
        </button>
        <button
          type="button"
          className="segmented__btn"
          aria-pressed={sortMode === "favorites"}
          onClick={() => onSortChange("favorites")}
        >
          Favoris
        </button>
      </div>
    </div>
  );
}
