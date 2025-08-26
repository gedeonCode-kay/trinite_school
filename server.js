import express from "express";
import dbPromise from "./db.js";

// Import des routes
import utilisateursRoutes from "./routes/utilisateurs.js";
import classesRoutes from "./routes/classes.js";
import elevesRoutes from "./routes/eleves.js";
import fraisRoutes from "./routes/frais.js";
import paiementsRoutes from "./routes/paiements.js";
import anneesRoutes from "./routes/annees.js";

const app = express();
app.use(express.json());

// --- Routes ---
app.use("/utilisateurs", utilisateursRoutes);
app.use("/classes", classesRoutes);
app.use("/eleves", elevesRoutes);
app.use("/frais", fraisRoutes);
app.use("/paiements", paiementsRoutes);
app.use("/annees", anneesRoutes);

// --- Initialisation de la base de données ---
const initDB = async () => {
  const db = await dbPromise;

  await db.exec(`
    CREATE TABLE IF NOT EXISTS utilisateurs (
      id_utilisateur INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      mot_de_passe TEXT NOT NULL,
      role TEXT CHECK(role IN ('admin','caissier')) NOT NULL,
      date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS classes (
      id_classe INTEGER PRIMARY KEY AUTOINCREMENT,
      nom_classe TEXT NOT NULL,
      annee_scolaire TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS eleves (
      id_eleve INTEGER PRIMARY KEY AUTOINCREMENT,
      matricule TEXT UNIQUE NOT NULL,
      nom TEXT NOT NULL,
      prenom TEXT,
      date_naissance DATE,
      sexe TEXT CHECK(sexe IN ('M','F')),
      id_classe INTEGER NOT NULL,
      date_inscription DATE DEFAULT CURRENT_DATE,
      FOREIGN KEY (id_classe) REFERENCES classes(id_classe)
    );

    CREATE TABLE IF NOT EXISTS frais (
      id_frais INTEGER PRIMARY KEY AUTOINCREMENT,
      designation TEXT NOT NULL,
      montant DECIMAL(10,2) NOT NULL,
      periode TEXT DEFAULT 'unique'
    );

    CREATE TABLE IF NOT EXISTS paiements (
      id_paiement INTEGER PRIMARY KEY AUTOINCREMENT,
      id_eleve INTEGER NOT NULL,
      id_frais INTEGER NOT NULL,
      montant_paye DECIMAL(10,2) NOT NULL,
      date_paiement DATE DEFAULT CURRENT_DATE,
      mode_paiement TEXT CHECK(mode_paiement IN ('cash','mobile_money','banque')) NOT NULL,
      id_utilisateur INTEGER NOT NULL,
      FOREIGN KEY (id_eleve) REFERENCES eleves(id_eleve),
      FOREIGN KEY (id_frais) REFERENCES frais(id_frais),
      FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id_utilisateur)
    );

    CREATE TABLE IF NOT EXISTS annees_scolaires (
      id_annee INTEGER PRIMARY KEY AUTOINCREMENT,
      annee TEXT UNIQUE NOT NULL,
      statut TEXT CHECK(statut IN ('en_cours','terminee')) DEFAULT 'en_cours'
    );
  `);

  console.log("✅ Base de données initialisée");
};

// Lancer le serveur
initDB();
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
