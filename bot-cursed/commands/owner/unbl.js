const { EmbedBuilder } = require('discord.js');
const { isOwner, removeBlacklist, isBlacklisted } = require('../../utils/ownerDB');

module.exports = {
  name: 'unbl',
  aliases: ['unblacklist'],
  description: 'Retirer un utilisateur de la blacklist',
  usage: '&unbl @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.users.first() || (args[0] && await message.client.users.fetch(args[0]).catch(() => null));
    if (!target) return message.reply('❌ Mentionne un utilisateur ou donne son ID.');
    if (!isBlacklisted(target.id)) return message.reply(`⚠️ **${target.tag}** n'est pas blacklisté.`);
    removeBlacklist(target.id);
    const embed = new EmbedBuilder()
      .setTitle('✅ Unblacklist')
      .setColor('#00C851')
      .setDescription(`**${target.tag}** a été retiré de la blacklist.`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
