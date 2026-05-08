import sqlite3 from 'sqlite3';
import { resolve } from 'node:path';

sqlite3.verbose();

const databasePath = resolve(process.env.DATABASE_PATH || './smart-calculator.sqlite');

export const db = new sqlite3.Database(databasePath, (error) => {
  if (error) {
    console.error('Error connecting to SQLite:', error.message);
    process.exit(1);
  }
});

export function initializeDatabase() {
  const query = `
    CREATE TABLE IF NOT EXISTS calculations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      number_one REAL NOT NULL,
      number_two REAL NOT NULL,
      operation TEXT NOT NULL,
      result REAL NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `;

  db.run(query);
}

export function saveCalculation({ numberOne, numberTwo, operation, result }) {
  return new Promise((resolvePromise, reject) => {
    const query = `
      INSERT INTO calculations (number_one, number_two, operation, result)
      VALUES (?, ?, ?, ?)
    `;

    db.run(query, [numberOne, numberTwo, operation, result], function onInsert(error) {
      if (error) {
        reject(error);
        return;
      }

      resolvePromise({
        id: this.lastID,
        numberOne,
        numberTwo,
        operation,
        result
      });
    });
  });
}

export function getCalculationHistory() {
  return new Promise((resolvePromise, reject) => {
    const query = `
      SELECT
        id,
        number_one AS numberOne,
        number_two AS numberTwo,
        operation,
        result,
        created_at AS createdAt
      FROM calculations
      ORDER BY created_at DESC, id DESC
      LIMIT 50
    `;

    db.all(query, [], (error, rows) => {
      if (error) {
        reject(error);
        return;
      }

      resolvePromise(rows);
    });
  });
}
