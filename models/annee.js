import dbPromise from "../db.js";

export async function createAnnee(annee, statut = "en_cours") {
  const db = await dbPromise;
  const result = await db.run(
    "INSERT INTO annees_scolaires (annee, statut) VALUES (?,?)",
    [annee, statut]
  );
  return { id: result.lastID, annee, statut };
}

export async function getAnnees() {
  const db = await dbPromise;
  return await db.all("SELECT * FROM annees_scolaires");
}

export async function getAnneeById(id) {
  const db = await dbPromise;
  return await db.get("SELECT * FROM annees_scolaires WHERE id_annee = ?", [id]);
}

export async function updateAnneeStatut(id, statut) {
  const db = await dbPromise;
  await db.run("UPDATE annees_scolaires SET statut = ? WHERE id_annee = ?", [statut, id]);
  return { success: true };
}

export async function deleteAnnee(id) {
  const db = await dbPromise;
  await db.run("DELETE FROM annees_scolaires WHERE id_annee = ?", [id]);
  return { success: true };
}
