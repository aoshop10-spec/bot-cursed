const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/owners.json');

function loadDB() {
  if (!fs.existsSync(path.dirname(DB_PATH))) fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    const initial = { owners: ['1479551045096182001'], whitelist: [], blacklist: [] };
    fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// ── OWNERS ──
function isOwner(userId) {
  return loadDB().owners.includes(userId);
}

function addOwner(userId) {
  const db = loadDB();
  if (db.owners.includes(userId)) return false;
  db.owners.push(userId);
  saveDB(db);
  return true;
}

function removeOwner(userId) {
  const db = loadDB();
  if (userId === '1479551045096182001') return false; // Protection du chef
  const idx = db.owners.indexOf(userId);
  if (idx === -1) return false;
  db.owners.splice(idx, 1);
  saveDB(db);
  return true;
}

function getOwners() {
  return loadDB().owners;
}

// ── WHITELIST ──
function isWhitelisted(userId) {
  const db = loadDB();
  return db.owners.includes(userId) || db.whitelist.includes(userId);
}

function addWhitelist(userId) {
  const db = loadDB();
  if (db.whitelist.includes(userId)) return false;
  db.whitelist.push(userId);
  saveDB(db);
  return true;
}

function removeWhitelist(userId) {
  const db = loadDB();
  const idx = db.whitelist.indexOf(userId);
  if (idx === -1) return false;
  db.whitelist.splice(idx, 1);
  saveDB(db);
  return true;
}

function getWhitelist() {
  return loadDB().whitelist;
}

// ── BLACKLIST ──
function isBlacklisted(userId) {
  return loadDB().blacklist.includes(userId);
}

function addBlacklist(userId) {
  const db = loadDB();
  if (db.blacklist.includes(userId)) return false;
  db.blacklist.push(userId);
  saveDB(db);
  return true;
}

function removeBlacklist(userId) {
  const db = loadDB();
  const idx = db.blacklist.indexOf(userId);
  if (idx === -1) return false;
  db.blacklist.splice(idx, 1);
  saveDB(db);
  return true;
}

function getBlacklist() {
  return loadDB().blacklist;
}

module.exports = {
  isOwner, addOwner, removeOwner, getOwners,
  isWhitelisted, addWhitelist, removeWhitelist, getWhitelist,
  isBlacklisted, addBlacklist, removeBlacklist, getBlacklist,
};
