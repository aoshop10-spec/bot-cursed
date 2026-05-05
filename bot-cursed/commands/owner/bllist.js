const { EmbedBuilder } = require('discord.js');
const { isOwner, getBlacklist } = require('../../utils/ownerDB');

module.exports = {
  name: 'bllist',
  aliases: ['listbl', 'blacklistlist'],
  description: 'Voir la blacklist',
  usage: '&bllist',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const blacklist = getBlacklist();
    const lines = [];
    for (const id of blacklist) {
      const u = await message.client.users.fetch(id).catch(() => null);
      lines.push(u ? `<@${id}> — \`${u.tag}\`` : `\`${id}\``);
    }
    const embed = new EmbedBuilder()
      .setTitle('🚷 Blacklist')
      .setColor('#FF0000')
      .setDescription(lines.length ? lines.join('\n') : '*Aucun utilisateur blacklisté.*')
      .setFooter({ text: `${blacklist.length} utilisateur(s)` })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
