import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../game.db');
export const db = new sqlite3.Database(dbPath);

export function initDatabase() {
  db.serialize(() => {
    // Create players table
    db.run(`
      CREATE TABLE IF NOT EXISTS players (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create game_sessions table
    db.run(`
      CREATE TABLE IF NOT EXISTS game_sessions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        player_id INTEGER,
        score INTEGER DEFAULT 0,
        budget_remaining INTEGER,
        satisfaction INTEGER,
        tickets_completed INTEGER DEFAULT 0,
        tickets_failed INTEGER DEFAULT 0,
        game_duration INTEGER,
        win BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (player_id) REFERENCES players(id)
      )
    `);

    // Create leaderboard view
    db.run(`
      CREATE VIEW IF NOT EXISTS leaderboard AS
      SELECT
        p.name,
        g.score,
        g.win,
        g.created_at
      FROM game_sessions g
      JOIN players p ON g.player_id = p.id
      ORDER BY g.score DESC
      LIMIT 10
    `);
  });

  console.log('Database initialized');
}

export function runQuery(sql: string, params: any[] = []): Promise<any> {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

export function getQuery(sql: string, params: any[] = []): Promise<any> {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

export function allQuery(sql: string, params: any[] = []): Promise<any[]> {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}
