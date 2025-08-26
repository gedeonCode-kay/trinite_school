import { Router } from "express";
import {
  createPaiement,
  getPaiements,
  getPaiementById,
  deletePaiement
} from "../models/paiement.js";

const router = Router();

router.post("/", async (req, res) => {
  const { id_eleve, id_frais, montant_paye, mode_paiement, id_utilisateur } = req.body;
  res.json(await createPaiement(id_eleve, id_frais, montant_paye, mode_paiement, id_utilisateur));
});

router.get("/", async (req, res) => {
  res.json(await getPaiements());
});

router.get("/:id", async (req, res) => {
  res.json(await getPaiementById(req.params.id));
});

router.delete("/:id", async (req, res) => {
  res.json(await deletePaiement(req.params.id));
});

export default router;
