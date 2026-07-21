import Database from 'better-sqlite3'; import path from 'path'; const db = new Database(path.join(process.cwd(), 'codevault.db')); db.exec("CREATE TABLE IF NOT EXISTS snippets (id TEXT PRIMARY KEY, title TEXT);"); export default db;

// WAL mode

// Order DESC
