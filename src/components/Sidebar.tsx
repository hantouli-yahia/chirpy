import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";
import "./Sidebar.css";

interface SidebarProps {
  users: User[];
  followedIds: string[];
  onToggleFollow: (userId: string) => void;
}

export function Sidebar({ users, followedIds, onToggleFollow }: SidebarProps) {
  const followedCount = followedIds.length;

  return (
    <section className="sidebar-card" aria-labelledby="who-to-follow-title">
      <div className="sidebar-card__header">
        <h2 id="who-to-follow-title" className="sidebar-card__title">
          Qui suivre
        </h2>
        <p className="sidebar-card__count">
          Vous suivez {followedCount} {followedCount <= 1 ? "compte" : "comptes"}
        </p>
      </div>
      <ul className="suggestion-list">
        {users.map((user) => (
          <UserSuggestion
            key={user.id}
            user={user}
            isFollowing={followedIds.includes(user.id)}
            onToggleFollow={() => onToggleFollow(user.id)}
          />
        ))}
      </ul>
    </section>
  );
}
