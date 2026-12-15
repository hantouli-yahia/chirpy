import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const clara: User = {
  id: "u-3",
  username: "clara",
  displayName: "Clara Lefèvre",
  avatarUrl: "",
  bio: "Design system & accessibilité.",
};

export const users: User[] = [alice, bob, clara];

export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "image",
    author: clara,
    content: "Maquette du jour terminée : composants propres, CSS séparé et unions discriminées.",
    imageUrl: "/post-react-ts.svg",
    imageAlt: "Illustration Chirpy Module 1 React et TypeScript",
    createdAt: "2026-12-13T16:45:00Z",
    likes: 19,
    comments: 4,
    likedByMe: true,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "Un composant par fichier, une interface de props claire : la base.",
    createdAt: "2026-12-12T11:20:00Z",
    likes: 28,
    comments: 2,
    likedByMe: false,
  },
  {
    id: "p-5",
    kind: "text",
    author: bob,
    content: "TypeScript en mode strict m'a encore sauvé d'un bug avant le runtime.",
    createdAt: "2026-12-11T07:50:00Z",
    likes: 15,
    comments: 1,
    likedByMe: false,
  },
];
