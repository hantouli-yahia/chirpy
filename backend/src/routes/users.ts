import { Router } from "express";
import { getUserById, listFollowedIds, toggleUserFollow } from "../data/db.js";
import { optionalAuth, requireAuth } from "../middleware/auth.js";
import { toPublicUser } from "../views.js";

const router = Router();

router.get("/me/follows", optionalAuth, requireAuth, (req, res) => {
  res.json(listFollowedIds(req.auth!.sub));
});

router.post("/:id/follow", optionalAuth, requireAuth, (req, res) => {
  const target = getUserById(req.params.id);
  if (!target) {
    res.status(404).json({ error: "Utilisateur introuvable" });
    return;
  }
  const followerId = req.auth!.sub;
  toggleUserFollow(followerId, target.id);
  res.json(listFollowedIds(followerId));
});

router.get("/:id", (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    res.status(404).json({ error: "Utilisateur introuvable" });
    return;
  }
  res.json(toPublicUser(user));
});

export default router;
