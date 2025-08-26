import sqlite3 from "sqlite3";
import { open } from "sqlite";

// Ouverture de la base SQLite
const dbPromise = open({
  filename: "./frais_scolaires.db", // fichier SQLite
  driver: sqlite3.Database
});

export default dbPromise;
