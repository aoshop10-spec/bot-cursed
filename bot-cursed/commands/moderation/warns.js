const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');
const { getWarns, clearWarns } = require('../../utils/warnDB');
module.exports = {
  name: 'warns', description: 'Voir les avertissements d\'un membre', usage: '+warns @user',
  category: 'moderation', permissions: [PermissionFlagsBits.ModerateMembers], guildOnly: true,
  async execute(message, args) {
    const target = message.mentions.members.first() || message.member;
    const warns = getWarns(message.guild.id, target.id);
    const embed = new EmbedBuilder().setTitle(`⚠️ Avertissements de ${target.user.tag}`).setColor(config.warningColor);
    if (!warns.length) { embed.setDescription('Aucun avertissement.'); }
    else { warns.forEach((w, i) => embed.addFields({ name: `#${i+1} — ${new Date(w.date).toLocaleDateString('fr-FR')}`, value: `**Raison:** ${w.reason}\n**Modérateur:** <@${w.moderatorId}>` })); }
    message.channel.send({ embeds: [embed] });
  },
};
