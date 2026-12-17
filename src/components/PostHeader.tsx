import { Link } from "react-router";
import type { User } from "../types";
import { formatRelativeTime } from "../utils/date";
import { Avatar } from "./Avatar";

interface PostHeaderProps {
  author: User;
  createdAt: string;
}

export function PostHeader({ author, createdAt }: PostHeaderProps) {
  const relativeDate = formatRelativeTime(createdAt);
  const exactDate = new Date(createdAt).toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <header className="post-header">
      <Avatar user={author} size={44} />
      <div className="post-header__meta">
        <div className="post-header__identity">
          <Link to={`/profile/${author.username}`} className="post-header__name">
            {author.displayName}
          </Link>
          <span className="post-header__handle">@{author.username}</span>
        </div>
        <time className="post-header__date" dateTime={createdAt} title={exactDate}>
          {relativeDate}
        </time>
      </div>
    </header>
  );
}
