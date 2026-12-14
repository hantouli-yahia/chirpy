import type { User } from "../types";
import { Avatar } from "./Avatar";

interface UserSuggestionProps {
  user: User;
}

export function UserSuggestion({ user }: UserSuggestionProps) {
  return (
    <li className="suggestion-item">
      <Avatar user={user} size={40} />
      <div className="suggestion-item__info">
        <strong className="suggestion-item__name">{user.displayName}</strong>
        <span className="suggestion-item__handle">@{user.username}</span>
      </div>
      <button type="button" className="suggestion-item__btn">
        Suivre
      </button>
    </li>
  );
}
