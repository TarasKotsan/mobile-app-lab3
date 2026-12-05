import * as SQLite from 'expo-sqlite';

export interface NoteItem {
  id: number;
  title: string;
  done: number; // 0 або 1
}

let db: SQLite.SQLiteDatabase | null = null;

export const getDb = async (): Promise<SQLite.SQLiteDatabase> => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('lab3_notes.db');
  }
  return db;
};

// Ініціалізація таблиці (CREATE TABLE)
export const initDatabase = async (): Promise<void> => {
  const database = await getDb();
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      done INTEGER DEFAULT 0
    );
  `);
};

// CREATE: додавання нового запису
export const createNote = async (title: string): Promise<void> => {
  const database = await getDb();
  await database.runAsync('INSERT INTO notes (title, done) VALUES (?, 0);', [title]);
};

// READ: читання всіх записів
export const getAllNotes = async (): Promise<NoteItem[]> => {
  const database = await getDb();
  return await database.getAllAsync<NoteItem>('SELECT * FROM notes ORDER BY id DESC;');
};

// UPDATE: оновлення тексту або статусу запису
export const updateNote = async (id: number, title: string, done: number): Promise<void> => {
  const database = await getDb();
  await database.runAsync('UPDATE notes SET title = ?, done = ? WHERE id = ?;', [
    title,
    done,
    id,
  ]);
};

// DELETE: видалення запису
export const deleteNote = async (id: number): Promise<void> => {
  const database = await getDb();
  await database.runAsync('DELETE FROM notes WHERE id = ?;', [id]);
};