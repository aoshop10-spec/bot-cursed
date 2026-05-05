const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');
module.exports = {
  name: 'unmute', aliases: ['untimeout'], description: 'Unmute un membre', usage: '+unmute @user',
  category: 'moderation', permissions: [PermissionFlagsBits.ModerateMembers], guildOnly: true,
  async execute(message, args) {
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    await target.timeout(null);
    const embed = new EmbedBuilder().setTitle('🔊 Membre Unmuté').setColor(config.successColor)
      .setDescription(`**${target.user.tag}** n'est plus muté.`).setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
