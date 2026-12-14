import type { User } from "../types";
import { UserSuggestion } from "./UserSuggestion";
import "./Sidebar.css";

interface SidebarProps {
  users: User[];
}

export function Sidebar({ users }: SidebarProps) {
  return (
    <section className="sidebar-card" aria-labelledby="who-to-follow-title">
      <h2 id="who-to-follow-title" className="sidebar-card__title">
        Qui suivre
      </h2>
      <ul className="suggestion-list">
        {users.map((user) => (
          <UserSuggestion key={user.id} user={user} />
        ))}
      </ul>
    </section>
  );
}
