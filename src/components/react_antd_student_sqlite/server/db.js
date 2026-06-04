import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'students.sqlite');

sqlite3.verbose();
export const db = new sqlite3.Database(dbPath);

export function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function callback(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

export function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

export function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

export async function initDatabase() {
  await run(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      department TEXT NOT NULL,
      course TEXT NOT NULL,
      email TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const countRow = await get('SELECT COUNT(*) AS count FROM students');
  if (countRow.count === 0) {
    const samples = [
      ['S001', '王小明', '智慧商務系', 'React 入門', 's001@example.com'],
      ['S002', '陳美華', '資訊管理系', 'Ant Design 元件應用', 's002@example.com'],
      ['S003', '林志強', '電子商務系', '前端專案實作', 's003@example.com']
    ];

    for (const item of samples) {
      await run(
        'INSERT INTO students (student_id, name, department, course, email) VALUES (?, ?, ?, ?, ?)',
        item
      );
    }
  }
}
