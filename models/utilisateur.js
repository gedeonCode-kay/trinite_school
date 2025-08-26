import dbPromise from "../db.js";
import bcrypt from "bcryptjs";

export async function createUtilisateur(nom, email, mot_de_passe, role) {
  const db = await dbPromise;
  const hash = await bcrypt.hash(mot_de_passe, 10);
  const result = await db.run(
    "INSERT INTO utilisateurs (nom, email, mot_de_passe, role) VALUES (?,?,?,?)",
    [nom, email, hash, role]
  );
  return { id: result.lastID, nom, email, role };
}

export async function getUtilisateurs() {
  const db = await dbPromise;
  return await db.all("SELECT id_utilisateur, nom, email, role, date_creation FROM utilisateurs");
}

export async function getUtilisateurById(id) {
  const db = await dbPromise;
  return await db.get("SELECT * FROM utilisateurs WHERE id_utilisateur = ?", [id]);
}

export async function deleteUtilisateur(id) {
  const db = await dbPromise;
  await db.run("DELETE FROM utilisateurs WHERE id_utilisateur = ?", [id]);
  return { success: true };
}
