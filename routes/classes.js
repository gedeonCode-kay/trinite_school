import { Router } from "express";
import {
  createClasse,
  getClasses,
  getClasseById,
  deleteClasse
} from "../models/classe.js";

const router = Router();

router.post("/", async (req, res) => {
  const { nom_classe, annee_scolaire } = req.body;
  res.json(await createClasse(nom_classe, annee_scolaire));
});

router.get("/", async (req, res) => {
  res.json(await getClasses());
});

router.get("/:id", async (req, res) => {
  res.json(await getClasseById(req.params.id));
});

router.delete("/:id", async (req, res) => {
  res.json(await deleteClasse(req.params.id));
});

export default router;
