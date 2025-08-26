import dbPromise from "../db.js";

export async function createPaiement(id_eleve, id_frais, montant_paye, mode_paiement, id_utilisateur) {
  const db = await dbPromise;
  const result = await db.run(
    "INSERT INTO paiements (id_eleve, id_frais, montant_paye, mode_paiement, id_utilisateur) VALUES (?,?,?,?,?)",
    [id_eleve, id_frais, montant_paye, mode_paiement, id_utilisateur]
  );
  return { id: result.lastID, id_eleve, id_frais, montant_paye, mode_paiement, id_utilisateur };
}

export async function getPaiements() {
  const db = await dbPromise;
  return await db.all(`
    SELECT p.id_paiement, e.nom || ' ' || e.prenom as eleve, f.designation, p.montant_paye, p.date_paiement, p.mode_paiement, u.nom as caissier
    FROM paiements p
    JOIN eleves e ON p.id_eleve = e.id_eleve
    JOIN frais f ON p.id_frais = f.id_frais
    JOIN utilisateurs u ON p.id_utilisateur = u.id_utilisateur
  `);
}

export async function getPaiementById(id) {
  const db = await dbPromise;
  return await db.get("SELECT * FROM paiements WHERE id_paiement = ?", [id]);
}

export async function deletePaiement(id) {
  const db = await dbPromise;
  await db.run("DELETE FROM paiements WHERE id_paiement = ?", [id]);
  return { success: true };
}
