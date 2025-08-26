import { Router } from "express";
import {
  createAnnee,
  getAnnees,
  getAnneeById,
  updateAnneeStatut,
  deleteAnnee
} from "../models/annee.js";

const router = Router();

router.post("/", async (req, res) => {
  const { annee, statut } = req.body;
  res.json(await createAnnee(annee, statut));
});

router.get("/", async (req, res) => {
  res.json(await getAnnees());
});

router.get("/:id", async (req, res) => {
  res.json(await getAnneeById(req.params.id));
});

router.put("/:id", async (req, res) => {
  const { statut } = req.body;
  res.json(await updateAnneeStatut(req.params.id, statut));
});

router.delete("/:id", async (req, res) => {
  res.json(await deleteAnnee(req.params.id));
});

export default router;
