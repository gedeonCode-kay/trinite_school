import dbPromise from "../db.js";

export async function createFrais(designation, montant, periode = "unique") {
  const db = await dbPromise;
  const result = await db.run(
    "INSERT INTO frais (designation, montant, periode) VALUES (?,?,?)",
    [designation, montant, periode]
  );
  return { id: result.lastID, designation, montant, periode };
}

export async function getFrais() {
  const db = await dbPromise;
  return await db.all("SELECT * FROM frais");
}

export async function getFraisById(id) {
  const db = await dbPromise;
  return await db.get("SELECT * FROM frais WHERE id_frais = ?", [id]);
}

export async function deleteFrais(id) {
  const db = await dbPromise;
  await db.run("DELETE FROM frais WHERE id_frais = ?", [id]);
  return { success: true };
}
