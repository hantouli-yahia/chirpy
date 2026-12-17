export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  bio: string;
  createdAt?: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  favoritedByMe?: boolean;
}

export type SortMode = "recent" | "popular" | "favorites";
