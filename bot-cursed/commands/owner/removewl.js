const { EmbedBuilder } = require('discord.js');
const { isOwner, removeWhitelist, getWhitelist } = require('../../utils/ownerDB');

module.exports = {
  name: 'removewl',
  aliases: ['unwl', 'delwl', 'wlremove'],
  description: 'Retirer un utilisateur de la whitelist',
  usage: '&removewl @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.users.first() || (args[0] && await message.client.users.fetch(args[0]).catch(() => null));
    if (!target) return message.reply('❌ Mentionne un utilisateur ou donne son ID.');
    const wl = getWhitelist();
    if (!wl.includes(target.id)) return message.reply(`⚠️ **${target.tag}** n'est pas dans la whitelist.`);
    removeWhitelist(target.id);
    const embed = new EmbedBuilder()
      .setTitle('🚫 Whitelist Retrait')
      .setColor('#FF4444')
      .setDescription(`**${target.tag}** a été retiré de la whitelist.`)
      .addFields({ name: 'Retiré par', value: `<@${message.author.id}>`, inline: true })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
