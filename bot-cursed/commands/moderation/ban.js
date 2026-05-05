const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');
const { addWarn, getWarns, clearWarns } = require('../../utils/warnDB');

// ── BAN ──────────────────────────────────────────────────────
module.exports = {
  name: 'ban',
  aliases: ['bannir'],
  description: 'Bannit un membre du serveur',
  usage: '+ban @user [raison]',
  category: 'moderation',
  permissions: [PermissionFlagsBits.BanMembers],
  guildOnly: true,
  async execute(message, args, client) {
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre à bannir.');
    if (!target.bannable) return message.reply('❌ Je ne peux pas bannir ce membre.');
    const reason = args.slice(1).join(' ') || 'Aucune raison fournie';
    await target.ban({ reason });
    const embed = new EmbedBuilder().setTitle('🔨 Membre Banni').setColor(config.errorColor)
      .setDescription(`**${target.user.tag}** a été banni.\n**Raison:** ${reason}`).setTimestamp();
    message.channel.send({ embeds: [embed] });
    await client.logger.logBan(message.guild, target.user, message.author, reason);
  },
};
