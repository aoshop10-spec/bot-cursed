const { EmbedBuilder } = require('discord.js');
const { isOwner, removeOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'removeowner',
  aliases: ['unowner', 'delowner', 'ro'],
  description: 'Retirer un owner du bot',
  usage: '&removeowner @user',
  category: 'owner',
  async execute(message, args) {
    if (message.author.id !== '1479551045096182001') return message.reply('❌ Seul le **chef** peut retirer un owner.');
    const target = message.mentions.users.first() || (args[0] && await message.client.users.fetch(args[0]).catch(() => null));
    if (!target) return message.reply('❌ Mentionne un utilisateur ou donne son ID.');
    if (target.id === '1479551045096182001') return message.reply('❌ Tu ne peux pas te retirer toi-même.');
    if (!isOwner(target.id)) return message.reply(`⚠️ **${target.tag}** n'est pas owner.`);
    removeOwner(target.id);
    const embed = new EmbedBuilder()
      .setTitle('🚫 Owner Retiré')
      .setColor('#FF4444')
      .setDescription(`**${target.tag}** n'est plus owner du bot.`)
      .addFields({ name: 'Retiré par', value: `<@${message.author.id}>`, inline: true })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
