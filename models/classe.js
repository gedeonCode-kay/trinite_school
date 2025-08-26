import dbPromise from "../db.js";

export async function createClasse(nom_classe, annee_scolaire) {
  const db = await dbPromise;
  const result = await db.run(
    "INSERT INTO classes (nom_classe, annee_scolaire) VALUES (?,?)",
    [nom_classe, annee_scolaire]
  );
  return { id: result.lastID, nom_classe, annee_scolaire };
}

export async function getClasses() {
  const db = await dbPromise;
  return await db.all("SELECT * FROM classes");
}

export async function getClasseById(id) {
  const db = await dbPromise;
  return await db.get("SELECT * FROM classes WHERE id_classe = ?", [id]);
}

export async function deleteClasse(id) {
  const db = await dbPromise;
  await db.run("DELETE FROM classes WHERE id_classe = ?", [id]);
  return { success: true };
}
