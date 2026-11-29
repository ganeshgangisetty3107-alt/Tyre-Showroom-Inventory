const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');
const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, 'tyre_inventory.sqlite'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
CREATE TABLE IF NOT EXISTS users (
 id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, password_hash TEXT NOT NULL,
 full_name TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('admin','employee')), active INTEGER NOT NULL DEFAULT 1,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS tyres (
 id INTEGER PRIMARY KEY AUTOINCREMENT, tyre_number TEXT NOT NULL UNIQUE COLLATE NOCASE,
 brand TEXT NOT NULL, size TEXT NOT NULL, category TEXT NOT NULL DEFAULT '', purchase_price REAL NOT NULL CHECK(purchase_price>=0),
 selling_price REAL NOT NULL CHECK(selling_price>=0), showroom_qty INTEGER NOT NULL DEFAULT 0 CHECK(showroom_qty>=0),
 warehouse_qty INTEGER NOT NULL DEFAULT 0 CHECK(warehouse_qty>=0), min_stock INTEGER NOT NULL DEFAULT 5 CHECK(min_stock>=0),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS transactions (
 id INTEGER PRIMARY KEY AUTOINCREMENT, type TEXT NOT NULL CHECK(type IN ('ADD','SALE','TRANSFER','ADJUSTMENT','CANCEL_SALE')),
 tyre_id INTEGER NOT NULL REFERENCES tyres(id), quantity INTEGER NOT NULL CHECK(quantity>0), from_location TEXT,
 to_location TEXT, unit_price REAL NOT NULL DEFAULT 0, customer_name TEXT, bill_number TEXT, notes TEXT,
 related_transaction_id INTEGER REFERENCES transactions(id), user_id INTEGER REFERENCES users(id),
 occurred_at TEXT NOT NULL DEFAULT (datetime('now','localtime')), status TEXT NOT NULL DEFAULT 'COMPLETED'
);
CREATE TABLE IF NOT EXISTS stock_movements (
 id INTEGER PRIMARY KEY AUTOINCREMENT, transaction_id INTEGER NOT NULL REFERENCES transactions(id),
 tyre_id INTEGER NOT NULL REFERENCES tyres(id), location TEXT NOT NULL CHECK(location IN ('SHOWROOM','WAREHOUSE')),
 quantity_change INTEGER NOT NULL, occurred_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_tx_date ON transactions(occurred_at);
CREATE INDEX IF NOT EXISTS idx_moves_date ON stock_movements(occurred_at);
`);
const count = db.prepare('SELECT COUNT(*) n FROM users').get().n;
if (!count) {
  db.prepare('INSERT INTO users(username,password_hash,full_name,role) VALUES(?,?,?,?)')
    .run('admin', bcrypt.hashSync('Admin@123', 10), 'Administrator', 'admin');
  db.prepare('INSERT INTO users(username,password_hash,full_name,role) VALUES(?,?,?,?)')
    .run('staff', bcrypt.hashSync('Staff@123', 10), 'Showroom Employee', 'employee');
}
module.exports = db;
