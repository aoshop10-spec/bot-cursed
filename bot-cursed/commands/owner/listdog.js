const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');
const dogCommand = require('./dog');

module.exports = {
  name: 'listdog',
  aliases: ['laisses', 'doglist'],
  description: 'Voir toutes les laisses actives',
  usage: '&listdog',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');

    const leashes = dogCommand.leashes;
    const guildLeashes = leashes.get(message.guild.id);

    if (!guildLeashes || guildLeashes.size === 0) {
      return message.reply('ℹ️ Aucune laisse active sur ce serveur.');
    }

    const lines = [];
    for (const [userId, data] of guildLeashes.entries()) {
      const u = await message.client.users.fetch(userId).catch(() => null);
      const mod = await message.client.users.fetch(data.moderatorId).catch(() => null);
      lines.push(`🐕 <@${userId}> (\`${u?.tag || userId}\`) — laissé par <@${data.moderatorId}> (\`${mod?.tag || data.moderatorId}\`)`);
    }

    const embed = new EmbedBuilder()
      .setTitle('🐕 Laisses Actives')
      .setColor('#FF7800')
      .setDescription(lines.join('\n'))
      .setFooter({ text: `${guildLeashes.size} laisse(s) active(s)` })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
