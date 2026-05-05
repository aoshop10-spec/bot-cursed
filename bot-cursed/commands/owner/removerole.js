const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'removerole',
  aliases: ['rr', 'delrole'],
  description: 'Retirer un rôle à un membre',
  usage: '&removerole @user @role',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    const role = message.mentions.roles.first();
    if (!target || !role) return message.reply('❌ Usage: `&removerole @user @role`');
    if (!target.roles.cache.has(role.id)) return message.reply(`⚠️ **${target.user.tag}** n'a pas ce rôle.`);
    await target.roles.remove(role);
    const embed = new EmbedBuilder()
      .setTitle('🚫 Rôle Retiré')
      .setColor('#FF4444')
      .setDescription(`Le rôle **${role.name}** a été retiré de **${target.user.tag}**.`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
