const { EmbedBuilder } = require('discord.js');
const { isOwner, addBlacklist, removeBlacklist, getBlacklist, isBlacklisted } = require('../../utils/ownerDB');

module.exports = {
  name: 'bl',
  aliases: ['blacklist'],
  description: 'Blacklister un utilisateur du bot',
  usage: '&bl @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.users.first() || (args[0] && await message.client.users.fetch(args[0]).catch(() => null));
    if (!target) return message.reply('❌ Mentionne un utilisateur ou donne son ID.');
    if (target.id === '1479551045096182001') return message.reply('❌ Impossible de blacklister le chef.');
    if (isBlacklisted(target.id)) return message.reply(`⚠️ **${target.tag}** est déjà blacklisté.`);
    addBlacklist(target.id);
    const embed = new EmbedBuilder()
      .setTitle('🚷 Blacklist')
      .setColor('#FF0000')
      .setDescription(`**${target.tag}** a été blacklisté. Il ne peut plus utiliser le bot.`)
      .addFields({ name: 'Par', value: `<@${message.author.id}>`, inline: true })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
