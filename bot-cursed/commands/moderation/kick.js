const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');
module.exports = {
  name: 'kick', aliases: ['expulser'], description: 'Expulse un membre', usage: '+kick @user [raison]',
  category: 'moderation', permissions: [PermissionFlagsBits.KickMembers], guildOnly: true,
  async execute(message, args, client) {
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    if (!target.kickable) return message.reply('❌ Je ne peux pas expulser ce membre.');
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    await target.kick(reason);
    const embed = new EmbedBuilder().setTitle('👢 Membre Expulsé').setColor(config.warningColor)
      .setDescription(`**${target.user.tag}** a été expulsé.\n**Raison:** ${reason}`).setTimestamp();
    message.channel.send({ embeds: [embed] });
    await client.logger.logKick(message.guild, target.user, message.author, reason);
  },
};
