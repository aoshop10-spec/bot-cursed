const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const config = require('./config');
const logger = require('./utils/logger');

// ── CLIENT ──────────────────────────────────────────────────
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildBans,
  ],
});

client.commands = new Collection();
client.config = config;
client.logger = logger;

// ── CHARGEMENT DES COMMANDES (récursif) ─────────────────────
function loadCommands(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      loadCommands(fullPath);
    } else if (entry.name.endsWith('.js')) {
      try {
        const cmd = require(fullPath);
        if (cmd.name) {
          client.commands.set(cmd.name, cmd);
          console.log(`  ✓ Commande chargée : &${cmd.name}`);
        }
      } catch (e) {
        console.error(`  ✗ Erreur chargement ${entry.name}:`, e.message);
      }
    }
  }
}

console.log('\n📦 Chargement des commandes...');
loadCommands(path.join(__dirname, 'commands'));
console.log(`✅ ${client.commands.size} commandes chargées.\n`);

// ── CHARGEMENT DES EVENTS ────────────────────────────────────
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(f => f.endsWith('.js'));
for (const file of eventFiles) {
  const event = require(path.join(eventsPath, file));
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args, client));
  } else {
    client.on(event.name, (...args) => event.execute(...args, client));
  }
  console.log(`📡 Event chargé : ${event.name}`);
}

// ── READY ────────────────────────────────────────────────────
client.once('ready', () => {
  console.log(`\n🟢 Bot connecté en tant que ${client.user.tag}`);
  console.log(`📊 Serveurs : ${client.guilds.cache.size}`);
  client.user.setActivity('&help | Bot Cursed', { type: 3 }); // WATCHING
});

// ── LOGIN ────────────────────────────────────────────────────
const token = process.env.TOKEN;
if (!token) {
  console.error('❌ TOKEN manquant dans le fichier .env !');
  process.exit(1);
}
client.login(token);
