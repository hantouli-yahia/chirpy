import { Link } from "react-router";
import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserSuggestionProps {
  user: User;
  isFollowing: boolean;
  onToggleFollow: () => void;
}

export function UserSuggestion({
  user,
  isFollowing,
  onToggleFollow,
}: UserSuggestionProps) {
  return (
    <li className="suggestion-item">
      <Avatar user={user} size={40} />
      <div className="suggestion-item__info">
        <Link to={`/profile/${user.username}`} className="suggestion-item__name">
          {user.displayName}
        </Link>
        <span className="suggestion-item__handle">@{user.username}</span>
      </div>
      <button
        type="button"
        className="btn btn--outline"
        aria-pressed={isFollowing}
        onClick={onToggleFollow}
      >
        {isFollowing ? "Suivi" : "Suivre"}
      </button>
    </li>
  );
}
