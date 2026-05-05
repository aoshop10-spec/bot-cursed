const { EmbedBuilder } = require('discord.js');
const config = require('../../config');
module.exports = {
  name: 'userinfo', aliases: ['ui', 'whois'], description: 'Infos sur un membre', usage: '+userinfo [@user]', category: 'info',
  async execute(message, args) {
    const member = message.mentions.members.first() || message.member;
    const user = member.user;
    const roles = member.roles.cache.filter(r => r.id !== message.guild.id).map(r => `${r}`).join(', ') || 'Aucun';
    const embed = new EmbedBuilder()
      .setTitle(`👤 ${user.tag}`)
      .setColor(member.displayHexColor || config.embedColor)
      .setThumbnail(user.displayAvatarURL({ size: 256 }))
      .addFields(
        { name: 'ID', value: user.id, inline: true },
        { name: 'Pseudo Serveur', value: member.displayName, inline: true },
        { name: 'Bot ?', value: user.bot ? 'Oui' : 'Non', inline: true },
        { name: 'Compte créé', value: `<t:${Math.floor(user.createdTimestamp / 1000)}:F>`, inline: true },
        { name: 'A rejoint le', value: `<t:${Math.floor(member.joinedTimestamp / 1000)}:F>`, inline: true },
        { name: `Rôles (${member.roles.cache.size - 1})`, value: roles.substring(0, 1024) },
      )
      .setFooter({ text: `Demandé par ${message.author.tag}` })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
