import crypto from "node:crypto";
import { Router } from "express";
import { z } from "zod";
import {
  deletePostById,
  getPostAuthorId,
  getPostViewById,
  getUserById,
  insertPost,
  listPosts,
  togglePostFavorite,
  togglePostLike,
  updatePostContent,
} from "../data/db.js";
import { optionalAuth, requireAuth } from "../middleware/auth.js";

const router = Router();

const postContentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Le contenu ne peut pas être vide")
    .max(280, "Maximum 280 caractères"),
});

router.get("/", optionalAuth, (req, res) => {
  res.json(listPosts(req.auth?.sub));
});

router.get("/:id", optionalAuth, (req, res) => {
  const post = getPostViewById(req.params.id, req.auth?.sub);
  if (!post) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  res.json(post);
});

router.post("/", optionalAuth, requireAuth, (req, res) => {
  const parsed = postContentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const authorId = req.auth!.sub;
  const author = getUserById(authorId);
  if (!author) {
    res.status(401).json({ error: "Utilisateur introuvable" });
    return;
  }
  const id = crypto.randomUUID();
  insertPost({
    id,
    authorId,
    content: parsed.data.content,
    createdAt: new Date().toISOString(),
  });
  const created = getPostViewById(id, authorId);
  res.status(201).json(created);
});

router.patch("/:id", optionalAuth, requireAuth, (req, res) => {
  const parsed = postContentSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Payload invalide" });
    return;
  }
  const authorId = getPostAuthorId(req.params.id);
  if (!authorId) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  if (authorId !== req.auth!.sub) {
    res.status(403).json({ error: "Action non autorisée" });
    return;
  }
  updatePostContent(req.params.id, parsed.data.content);
  res.json(getPostViewById(req.params.id, req.auth!.sub));
});

router.delete("/:id", optionalAuth, requireAuth, (req, res) => {
  const authorId = getPostAuthorId(req.params.id);
  if (!authorId) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  if (authorId !== req.auth!.sub) {
    res.status(403).json({ error: "Action non autorisée" });
    return;
  }
  deletePostById(req.params.id);
  res.status(204).end();
});

router.post("/:id/like", optionalAuth, requireAuth, (req, res) => {
  const authorId = getPostAuthorId(req.params.id);
  if (!authorId) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  togglePostLike(req.params.id, req.auth!.sub);
  res.json(getPostViewById(req.params.id, req.auth!.sub));
});

router.post("/:id/favorite", optionalAuth, requireAuth, (req, res) => {
  const authorId = getPostAuthorId(req.params.id);
  if (!authorId) {
    res.status(404).json({ error: "Post introuvable" });
    return;
  }
  togglePostFavorite(req.params.id, req.auth!.sub);
  res.json(getPostViewById(req.params.id, req.auth!.sub));
});

export default router;
