import Database from "better-sqlite3";
export const db = new Database("db/fastify-sqlite.db");
db.pragma("journal_mode = WAL");
