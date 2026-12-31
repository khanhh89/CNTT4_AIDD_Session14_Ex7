// Sổ vé: nạp data/tickets.json vào một cơ sở dữ liệu SQLite trong bộ nhớ (node:sqlite có sẵn trong Node 22).
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

function openDb(file = path.join(__dirname, '..', 'data', 'tickets.json')) {
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE tickets (code TEXT PRIMARY KEY, plate TEXT, type TEXT, owner TEXT, phone TEXT, time_in TEXT, time_out TEXT)');
  const insert = db.prepare('INSERT INTO tickets (code, plate, type, owner, phone, time_in, time_out) VALUES (?, ?, ?, ?, ?, ?, ?)');
  for (const t of JSON.parse(fs.readFileSync(file, 'utf8'))) {
    insert.run(t.code, t.plate, t.type, t.owner, t.phone, t.time_in, t.time_out);
  }
  return db;
}

// Mọi vé trong sổ, xếp theo mã vé.
function listTickets(db) {
  return db.prepare('SELECT * FROM tickets ORDER BY code').all();
}

// Một vé theo mã (không có thì undefined).
function findTicketByCode(db, code) {
  return db.prepare('SELECT * FROM tickets WHERE code = ?').get(code);
}

module.exports = { openDb, listTickets, findTicketByCode };
