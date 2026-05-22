const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

const dbDir = path.join(__dirname, 'data');
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const db = new Database(path.join(dbDir, 'messages.db'));
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT DEFAULT '',
    whatsapp TEXT DEFAULT '',
    message TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now', '-3 hours'))
  )
`);

app.use(cors());
app.use(express.json());

app.post('/api/contact', (req, res) => {
  const { name, email, company, whatsapp, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Nome, email e mensagem sao obrigatorios' });
  }

  const stmt = db.prepare(
    'INSERT INTO messages (name, email, company, whatsapp, message) VALUES (?, ?, ?, ?, ?)'
  );
  const result = stmt.run(name, email, company || '', whatsapp || '', message);

  console.log(`[+] Nova mensagem de ${name} <${email}>`);

  res.json({ success: true, id: result.lastInsertRowid });
});

app.get('/api/messages', (req, res) => {
  const rows = db.prepare('SELECT * FROM messages ORDER BY created_at DESC').all();
  res.json(rows);
});

app.use(express.static(path.join(__dirname, '..')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`AtlasOps API rodando em http://0.0.0.0:${PORT}`);
});
