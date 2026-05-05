const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '../data/warns.json');

function loadDB() {
  if (!fs.existsSync(path.dirname(DB_PATH))) fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  if (!fs.existsSync(DB_PATH)) { fs.writeFileSync(DB_PATH, JSON.stringify({}, null, 2)); return {}; }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function saveDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

function addWarn(guildId, userId, reason, moderatorId) {
  const db = loadDB();
  if (!db[guildId]) db[guildId] = {};
  if (!db[guildId][userId]) db[guildId][userId] = [];
  db[guildId][userId].push({ reason, moderatorId, date: new Date().toISOString() });
  saveDB(db);
  return db[guildId][userId].length;
}

function getWarns(guildId, userId) {
  const db = loadDB();
  return db[guildId]?.[userId] || [];
}

function clearWarns(guildId, userId) {
  const db = loadDB();
  if (db[guildId]) delete db[guildId][userId];
  saveDB(db);
}

module.exports = { addWarn, getWarns, clearWarns };
