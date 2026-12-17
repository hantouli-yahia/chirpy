import { Router } from "express";
import { getUserById } from "../data/db.js";
import { toPublicUser } from "../views.js";

const router = Router();

router.get("/:id", (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) {
    res.status(404).json({ error: "Utilisateur introuvable" });
    return;
  }
  res.json(toPublicUser(user));
});

export default router;
