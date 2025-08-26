import { Router } from "express";
import {
  createUtilisateur,
  getUtilisateurs,
  getUtilisateurById,
  deleteUtilisateur
} from "../models/utilisateur.js";

const router = Router();

// ➕ Créer un utilisateur
router.post("/", async (req, res) => {
  try {
    const { nom, email, mot_de_passe, role } = req.body;
    const user = await createUtilisateur(nom, email, mot_de_passe, role);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 📋 Lister les utilisateurs
router.get("/", async (req, res) => {
  res.json(await getUtilisateurs());
});

// 🔍 Obtenir un utilisateur
router.get("/:id", async (req, res) => {
  res.json(await getUtilisateurById(req.params.id));
});

// ❌ Supprimer
router.delete("/:id", async (req, res) => {
  res.json(await deleteUtilisateur(req.params.id));
});

export default router;
