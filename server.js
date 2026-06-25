const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ⭐ SMART STATIC FOLDER AUTO-DETECTION ⭐
// Works whether index.html is inside public/ OR moved to the main root folder!
const publicDir = path.join(__dirname, 'public');
if (fs.existsSync(publicDir) && fs.existsSync(path.join(publicDir, 'index.html'))) {
  app.use(express.static(publicDir));
} else {
  app.use(express.static(__dirname));
}

const dbDir = path.join(__dirname, 'db');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir);
const dbPath = path.join(dbDir, 'church.db');
const db = new sqlite3.Database(dbPath, () => { initDb(); });

function initDb() {
  db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)`);
    db.run(`CREATE TABLE IF NOT EXISTS activities (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, category TEXT, event_date TEXT, event_time TEXT, location TEXT, description TEXT, is_featured INTEGER DEFAULT 1)`);
    db.run(`CREATE TABLE IF NOT EXISTS collections (id INTEGER PRIMARY KEY AUTOINCREMENT, meeting_date TEXT, meeting_type TEXT, attendance INTEGER DEFAULT 0, tithes REAL DEFAULT 0, offerings REAL DEFAULT 0, special_funds REAL DEFAULT 0, total REAL DEFAULT 0, notes TEXT, recorded_by TEXT)`);
    db.run(`CREATE TABLE IF NOT EXISTS members (id INTEGER PRIMARY KEY AUTOINCREMENT, full_name TEXT, email TEXT, phone TEXT, address TEXT, marital_status TEXT, sacraments TEXT, ministries TEXT)`);

    db.get("SELECT COUNT(*) AS count FROM settings", (err, row) => {
      if (row && row.count === 0) {
        const stmt = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
        stmt.run("church_name", "Our Lady of Mercy Catholic Church");
        stmt.run("pastor_name", "Rev. Fr. Oscar");
        stmt.run("tagline", "A Welcoming Parish Community of Faith, Hope, and Divine Mercy in Ghana");
        stmt.run("currency", "GH₵");
        stmt.run("service_times", "Sunday Masses @ 8:00 AM, 10:30 AM & 6:00 PM | Daily Mass @ 12:00 PM");
        stmt.run("contact_email", "parish@ourladyofmercy.org");
        stmt.run("contact_phone", "+233 24 123 4567");
        stmt.run("address", "402 Mercy Cathedral Boulevard, Accra, Ghana");
        stmt.finalize();
      }
    });
  });
}

// Endpoints
app.get('/api/settings', (req, res) => {
  db.all("SELECT key, value FROM settings", [], (err, rows) => {
    const settings = {}; rows.forEach(r => settings[r.key] = r.value);
    settings.currency = "GH₵"; settings.pastor_name = "Rev. Fr. Oscar";
    res.json(settings);
  });
});
app.get('/api/activities', (req, res) => { db.all("SELECT * FROM activities", [], (err, r) => res.json(r||[])); });
app.get('/api/collections', (req, res) => { db.all("SELECT * FROM collections ORDER BY meeting_date DESC", [], (err, r) => res.json(r||[])); });
app.get('/api/members', (req, res) => { db.all("SELECT * FROM members ORDER BY id DESC", [], (err, r) => res.json(r||[])); });

app.listen(PORT, () => { console.log(`Parish Server running on port ${PORT}`); });
