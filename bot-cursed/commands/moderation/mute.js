const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');

// +mute @user [durée en minutes] [raison]
module.exports = {
  name: 'mute', aliases: ['silence', 'timeout'], description: 'Mute un membre (timeout)', usage: '+mute @user [minutes] [raison]',
  category: 'moderation', permissions: [PermissionFlagsBits.ModerateMembers], guildOnly: true,
  async execute(message, args, client) {
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    const minutes = parseInt(args[1]) || 10;
    const reason = args.slice(2).join(' ') || 'Aucune raison';
    const duration = minutes * 60 * 1000;
    await target.timeout(duration, reason);
    const embed = new EmbedBuilder().setTitle('🔇 Membre Muté').setColor('#FF7800')
      .setDescription(`**${target.user.tag}** muté pendant **${minutes} minute(s)**.\n**Raison:** ${reason}`).setTimestamp();
    message.channel.send({ embeds: [embed] });
    await client.logger.logMute(message.guild, target, message.author, `${minutes} min`, reason);
  },
};
