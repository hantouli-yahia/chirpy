import type { Post } from "../types";
import { PostActions } from "./PostActions";
import { PostBody } from "./PostBody";
import { PostHeader } from "./PostHeader";
import "./PostCard.css";

interface PostCardProps {
  post: Post;
  canDelete: boolean;
  onToggleLike: () => void;
  onDelete: () => void;
}

export function PostCard({
  post,
  canDelete,
  onToggleLike,
  onDelete,
}: PostCardProps) {
  return (
    <article className="post-card">
      <PostHeader author={post.author} createdAt={post.createdAt} />
      <PostBody content={post.content} />
      <PostActions
        likes={post.likes}
        liked={post.likedByMe}
        onToggleLike={onToggleLike}
        onDelete={canDelete ? onDelete : undefined}
      />
    </article>
  );
}
