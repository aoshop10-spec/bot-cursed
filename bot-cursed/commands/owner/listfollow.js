const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');
const dogCommand = require('./dog');

// &listfollow — voir qui te suit (qui t'a en laisse)
module.exports = {
  name: 'listfollow',
  aliases: ['follow', 'mesuit'],
  description: 'Voir qui tu suis (tes laisses actives)',
  usage: '&listfollow',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');

    const leashes = dogCommand.leashes;
    const guildLeashes = leashes.get(message.guild.id);
    if (!guildLeashes || guildLeashes.size === 0) return message.reply('ℹ️ Aucune laisse active.');

    const myLeashes = [...guildLeashes.entries()].filter(([, d]) => d.moderatorId === message.author.id);
    if (myLeashes.length === 0) return message.reply('ℹ️ Tu n\'as aucun membre en laisse.');

    const lines = [];
    for (const [userId] of myLeashes) {
      const u = await message.client.users.fetch(userId).catch(() => null);
      lines.push(`🐕 <@${userId}> (\`${u?.tag || userId}\`)`);
    }

    const embed = new EmbedBuilder()
      .setTitle('🐕 Tes Laisses')
      .setColor('#FF7800')
      .setDescription(lines.join('\n'))
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
