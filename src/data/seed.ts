import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  bio: "Data engineer, café serré.",
};

const clara: User = {
  id: "u-3",
  username: "clara",
  displayName: "Clara Lefèvre",
  bio: "Design system & accessibilité.",
};

export const users: User[] = [alice, bob, clara];

export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    likedByMe: true,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    likedByMe: false,
  },
];
