const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');
const { clearWarns } = require('../../utils/warnDB');
module.exports = {
  name: 'clearwarns', aliases: ['cw'], description: 'Efface les warns d\'un membre', usage: '+clearwarns @user',
  category: 'moderation', permissions: [PermissionFlagsBits.ModerateMembers], guildOnly: true,
  async execute(message, args) {
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    clearWarns(message.guild.id, target.id);
    message.reply({ embeds: [new EmbedBuilder().setColor(config.successColor).setDescription(`✅ Warns de **${target.user.tag}** effacés.`)] });
  },
};
