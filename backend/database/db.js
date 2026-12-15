const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "events.db"), (err) => {
  if (err) console.error("Database connection error:", err.message);
  else console.log("Connected to SQLite database");
});

db.serialize(() => {
  db.run("PRAGMA foreign_keys = ON");

  db.run(`CREATE TABLE IF NOT EXISTS Users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'student'
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS Events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    date TEXT NOT NULL,
    venue TEXT NOT NULL,
    category TEXT NOT NULL,
    capacity INTEGER DEFAULT 100
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS Registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    event_id INTEGER NOT NULL,
    phone TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, event_id),
    FOREIGN KEY (user_id) REFERENCES Users(id),
    FOREIGN KEY (event_id) REFERENCES Events(id) ON DELETE CASCADE
  )`);

  db.get("SELECT COUNT(*) AS c FROM Events", (err, row) => {
    if (err || row.c > 0) return;
    const sql = "INSERT INTO Events (title, description, date, venue, category, capacity) VALUES (?,?,?,?,?,?)";
    const seed = [
      ["Tech Fest 2026", "Coding contests and robotics.", "2026-12-20", "Main Auditorium", "Technical", 300],
      ["Cultural Night", "Music, dance and food stalls.", "2026-12-22", "Open Air Theatre", "Cultural", 500],
      ["Career Fair", "Meet recruiters from top companies.", "2026-12-28", "Seminar Hall", "Career", 200],
      ["Sports Gala", "Inter-department cricket and football.", "2027-01-05", "Sports Ground", "Sports", 400],
    ];
    seed.forEach((row) => db.run(sql, row));
  });
});

const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });

const get = (sql, params = []) =>
  new Promise((resolve, reject) =>
    db.get(sql, params, (e, row) => (e ? reject(e) : resolve(row)))
  );

const all = (sql, params = []) =>
  new Promise((resolve, reject) =>
    db.all(sql, params, (e, rows) => (e ? reject(e) : resolve(rows)))
  );

module.exports = { db, run, get, all };
