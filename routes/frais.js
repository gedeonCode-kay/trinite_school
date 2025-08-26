import { Router } from "express";
import {
  createFrais,
  getFrais,
  getFraisById,
  deleteFrais
} from "../models/frais.js";

const router = Router();

router.post("/", async (req, res) => {
  const { designation, montant, periode } = req.body;
  res.json(await createFrais(designation, montant, periode));
});

router.get("/", async (req, res) => {
  res.json(await getFrais());
});

router.get("/:id", async (req, res) => {
  res.json(await getFraisById(req.params.id));
});

router.delete("/:id", async (req, res) => {
  res.json(await deleteFrais(req.params.id));
});

export default router;
