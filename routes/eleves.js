import { Router } from "express";
import {
  createEleve,
  getEleves,
  getEleveById,
  deleteEleve
} from "../models/eleve.js";

const router = Router();

router.post("/", async (req, res) => {
  const { matricule, nom, prenom, date_naissance, sexe, id_classe } = req.body;
  res.json(await createEleve(matricule, nom, prenom, date_naissance, sexe, id_classe));
});

router.get("/", async (req, res) => {
  res.json(await getEleves());
});

router.get("/:id", async (req, res) => {
  res.json(await getEleveById(req.params.id));
});

router.delete("/:id", async (req, res) => {
  res.json(await deleteEleve(req.params.id));
});

export default router;
