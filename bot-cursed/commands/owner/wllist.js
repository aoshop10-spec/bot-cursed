const { EmbedBuilder } = require('discord.js');
const { isOwner, getWhitelist } = require('../../utils/ownerDB');

module.exports = {
  name: 'wllist',
  aliases: ['listwl', 'whitelistlist'],
  description: 'Voir la whitelist',
  usage: '&wllist',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const whitelist = getWhitelist();
    const lines = [];
    for (const id of whitelist) {
      const u = await message.client.users.fetch(id).catch(() => null);
      lines.push(u ? `<@${id}> — \`${u.tag}\`` : `\`${id}\``);
    }
    const embed = new EmbedBuilder()
      .setTitle('✅ Whitelist')
      .setColor('#00C851')
      .setDescription(lines.length ? lines.join('\n') : '*Aucun utilisateur whitelisté.*')
      .setFooter({ text: `${whitelist.length} utilisateur(s)` })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
