import { DatabaseSync } from "node:sqlite";
import type { PostView, PublicUser, User } from "../types.js";

const DB_PATH = process.env.DB_PATH ?? "chirpy.db";

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA foreign_keys = ON;
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    display_name TEXT NOT NULL,
    bio TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS post_likes (
    post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (post_id, user_id)
  );

  CREATE TABLE IF NOT EXISTS post_favorites (
    post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (post_id, user_id)
  );

  CREATE TABLE IF NOT EXISTS user_follows (
    follower_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    followed_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    PRIMARY KEY (follower_id, followed_id)
  );
`);

interface UserRow {
  id: string;
  username: string;
  password_hash: string;
  display_name: string;
  bio: string;
  created_at: string;
}

interface PostJoinRow {
  id: string;
  content: string;
  created_at: string;
  author_id: string;
  author_username: string;
  author_display_name: string;
  author_bio: string;
  author_created_at: string;
  likes_count: number;
  liked_by_me: number;
  favorited_by_me: number;
}

function rowToUser(row: UserRow): User {
  return {
    id: row.id,
    username: row.username,
    passwordHash: row.password_hash,
    displayName: row.display_name,
    bio: row.bio,
    createdAt: row.created_at,
  };
}

function rowToPostView(row: PostJoinRow): PostView {
  const author: PublicUser = {
    id: row.author_id,
    username: row.author_username,
    displayName: row.author_display_name,
    bio: row.author_bio,
    createdAt: row.author_created_at,
  };
  return {
    id: row.id,
    author,
    content: row.content,
    createdAt: row.created_at,
    likes: Number(row.likes_count),
    likedByMe: Boolean(row.liked_by_me),
    favoritedByMe: Boolean(row.favorited_by_me),
  };
}

export function countUsers(): number {
  const row = db.prepare("SELECT COUNT(*) AS count FROM users").get() as { count: number };
  return Number(row.count);
}

export function getUserById(id: string): User | undefined {
  const row = db.prepare("SELECT * FROM users WHERE id = ?").get(id) as UserRow | undefined;
  return row ? rowToUser(row) : undefined;
}

export function getUserByUsername(username: string): User | undefined {
  const row = db
    .prepare("SELECT * FROM users WHERE LOWER(username) = LOWER(?)")
    .get(username) as UserRow | undefined;
  return row ? rowToUser(row) : undefined;
}

export function insertUser(user: User): void {
  db.prepare(
    `INSERT INTO users (id, username, password_hash, display_name, bio, created_at)
     VALUES (?, ?, ?, ?, ?, ?)`,
  ).run(user.id, user.username, user.passwordHash, user.displayName, user.bio, user.createdAt);
}

export function insertPost(post: {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
}): void {
  db.prepare(
    `INSERT INTO posts (id, author_id, content, created_at)
     VALUES (?, ?, ?, ?)`,
  ).run(post.id, post.authorId, post.content, post.createdAt);
}

export function addLike(postId: string, userId: string): void {
  db.prepare("INSERT OR IGNORE INTO post_likes (post_id, user_id) VALUES (?, ?)").run(
    postId,
    userId,
  );
}

const POST_VIEW_SELECT = `
  SELECT
    p.id,
    p.content,
    p.created_at,
    u.id AS author_id,
    u.username AS author_username,
    u.display_name AS author_display_name,
    u.bio AS author_bio,
    u.created_at AS author_created_at,
    (SELECT COUNT(*) FROM post_likes pl WHERE pl.post_id = p.id) AS likes_count,
    EXISTS(SELECT 1 FROM post_likes pl WHERE pl.post_id = p.id AND pl.user_id = ?) AS liked_by_me,
    EXISTS(SELECT 1 FROM post_favorites pf WHERE pf.post_id = p.id AND pf.user_id = ?) AS favorited_by_me
  FROM posts p
  JOIN users u ON u.id = p.author_id
`;

export function listPosts(currentUserId: string | undefined): PostView[] {
  const uid = currentUserId ?? "";
  const rows = db
    .prepare(`${POST_VIEW_SELECT} ORDER BY p.created_at DESC`)
    .all(uid, uid) as unknown as PostJoinRow[];
  return rows.map(rowToPostView);
}

export function getPostViewById(
  id: string,
  currentUserId: string | undefined,
): PostView | undefined {
  const uid = currentUserId ?? "";
  const row = db
    .prepare(`${POST_VIEW_SELECT} WHERE p.id = ?`)
    .get(uid, uid, id) as unknown as PostJoinRow | undefined;
  return row ? rowToPostView(row) : undefined;
}

export function getPostAuthorId(id: string): string | undefined {
  const row = db.prepare("SELECT author_id FROM posts WHERE id = ?").get(id) as
    | { author_id: string }
    | undefined;
  return row?.author_id;
}

export function updatePostContent(id: string, content: string): void {
  db.prepare("UPDATE posts SET content = ? WHERE id = ?").run(content, id);
}

export function deletePostById(id: string): void {
  db.prepare("DELETE FROM posts WHERE id = ?").run(id);
}

export function togglePostLike(postId: string, userId: string): void {
  const exists = db
    .prepare("SELECT 1 FROM post_likes WHERE post_id = ? AND user_id = ?")
    .get(postId, userId);
  if (exists) {
    db.prepare("DELETE FROM post_likes WHERE post_id = ? AND user_id = ?").run(postId, userId);
  } else {
    db.prepare("INSERT INTO post_likes (post_id, user_id) VALUES (?, ?)").run(postId, userId);
  }
}

export function togglePostFavorite(postId: string, userId: string): void {
  const exists = db
    .prepare("SELECT 1 FROM post_favorites WHERE post_id = ? AND user_id = ?")
    .get(postId, userId);
  if (exists) {
    db.prepare("DELETE FROM post_favorites WHERE post_id = ? AND user_id = ?").run(postId, userId);
  } else {
    db.prepare("INSERT INTO post_favorites (post_id, user_id) VALUES (?, ?)").run(postId, userId);
  }
}

export function listFollowedIds(followerId: string): string[] {
  const rows = db
    .prepare("SELECT followed_id FROM user_follows WHERE follower_id = ?")
    .all(followerId) as unknown as Array<{ followed_id: string }>;
  return rows.map((row) => row.followed_id);
}

export function toggleUserFollow(followerId: string, followedId: string): void {
  const exists = db
    .prepare("SELECT 1 FROM user_follows WHERE follower_id = ? AND followed_id = ?")
    .get(followerId, followedId);
  if (exists) {
    db.prepare("DELETE FROM user_follows WHERE follower_id = ? AND followed_id = ?").run(
      followerId,
      followedId,
    );
  } else {
    db.prepare("INSERT INTO user_follows (follower_id, followed_id) VALUES (?, ?)").run(
      followerId,
      followedId,
    );
  }
}
