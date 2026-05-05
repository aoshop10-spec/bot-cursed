const { EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

const LOG_PATH = path.join(__dirname, '../data/logChannels.json');

function loadLogs() {
  if (!fs.existsSync(LOG_PATH)) { fs.writeFileSync(LOG_PATH, JSON.stringify({}, null, 2)); return {}; }
  return JSON.parse(fs.readFileSync(LOG_PATH, 'utf8'));
}

function getLogChannel(guild) {
  const logs = loadLogs();
  const channelId = logs[guild.id];
  if (!channelId) return null;
  return guild.channels.cache.get(channelId) || null;
}

async function sendLog(guild, embed) {
  const channel = getLogChannel(guild);
  if (channel) await channel.send({ embeds: [embed] }).catch(() => {});
}

module.exports = {
  setLogChannel(guildId, channelId) {
    const logs = loadLogs();
    logs[guildId] = channelId;
    fs.writeFileSync(LOG_PATH, JSON.stringify(logs, null, 2));
  },
  async logBan(guild, target, moderator, reason) {
    await sendLog(guild, new EmbedBuilder().setTitle('🔨 Membre Banni').setColor('#FF0000')
      .addFields({ name: 'Membre', value: `${target.tag} (${target.id})`, inline: true }, { name: 'Modérateur', value: `${moderator.tag}`, inline: true }, { name: 'Raison', value: reason }).setTimestamp());
  },
  async logKick(guild, target, moderator, reason) {
    await sendLog(guild, new EmbedBuilder().setTitle('👢 Membre Expulsé').setColor('#FF7800')
      .addFields({ name: 'Membre', value: `${target.tag} (${target.id})`, inline: true }, { name: 'Modérateur', value: `${moderator.tag}`, inline: true }, { name: 'Raison', value: reason }).setTimestamp());
  },
  async logMute(guild, target, moderator, duration, reason) {
    await sendLog(guild, new EmbedBuilder().setTitle('🔇 Membre Muté').setColor('#FF7800')
      .addFields({ name: 'Membre', value: `${target.user.tag} (${target.id})`, inline: true }, { name: 'Modérateur', value: `${moderator.tag}`, inline: true }, { name: 'Durée', value: duration, inline: true }, { name: 'Raison', value: reason }).setTimestamp());
  },
  async logWarn(guild, target, moderator, reason, count) {
    await sendLog(guild, new EmbedBuilder().setTitle('⚠️ Avertissement').setColor('#FFA500')
      .addFields({ name: 'Membre', value: `${target.tag} (${target.id})`, inline: true }, { name: 'Modérateur', value: `${moderator.tag}`, inline: true }, { name: 'Total warns', value: `${count}`, inline: true }, { name: 'Raison', value: reason }).setTimestamp());
  },
};
