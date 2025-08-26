import dbPromise from "../db.js";

export async function createEleve(matricule, nom, prenom, date_naissance, sexe, id_classe) {
  const db = await dbPromise;
  const result = await db.run(
    "INSERT INTO eleves (matricule, nom, prenom, date_naissance, sexe, id_classe) VALUES (?,?,?,?,?,?)",
    [matricule, nom, prenom, date_naissance, sexe, id_classe]
  );
  return { id: result.lastID, matricule, nom, prenom, sexe, id_classe };
}

export async function getEleves() {
  const db = await dbPromise;
  return await db.all("SELECT * FROM eleves");
}

export async function getEleveById(id) {
  const db = await dbPromise;
  return await db.get("SELECT * FROM eleves WHERE id_eleve = ?", [id]);
}

export async function deleteEleve(id) {
  const db = await dbPromise;
  await db.run("DELETE FROM eleves WHERE id_eleve = ?", [id]);
  return { success: true };
}
