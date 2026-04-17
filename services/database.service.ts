import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase;

export const getDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync("app.db");
  }
  return db;
};

export const initDB = async () => {
  const db = await getDB();
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS session (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      username TEXT NOT NULL,
      token TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    );
  `);
};

export const saveSession = async (
  userId: number,
  username: string,
  token: string,
  expiresAt: number
) => {
  const db = await getDB();
  // Clear old sessions first
  await db.execAsync(`DELETE FROM session;`);
  await db.runAsync(
    `INSERT INTO session (user_id, username, token, expires_at) VALUES (?, ?, ?, ?);`,
    [userId, username, token, expiresAt]
  );
};

export const getSession = async () => {
  const db = await getDB();
  const row = await db.getFirstAsync<{
    user_id: number;
    username: string;
    token: string;
    expires_at: number;
  }>(`SELECT * FROM session LIMIT 1;`);
  return row || null;
};

export const clearSession = async () => {
  const db = await getDB();
  await db.execAsync(`DELETE FROM session;`);
};