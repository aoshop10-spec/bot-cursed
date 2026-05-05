const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'addrole',
  aliases: ['ar'],
  description: 'Ajouter un rôle à un membre',
  usage: '&addrole @user @role',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    const role = message.mentions.roles.first();
    if (!target || !role) return message.reply('❌ Usage: `&addrole @user @role`');
    if (target.roles.cache.has(role.id)) return message.reply(`⚠️ **${target.user.tag}** a déjà ce rôle.`);
    await target.roles.add(role);
    const embed = new EmbedBuilder()
      .setTitle('✅ Rôle Ajouté')
      .setColor(role.hexColor || '#00C851')
      .setDescription(`Le rôle **${role.name}** a été ajouté à **${target.user.tag}**.`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
