const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');
const { addWarn, getWarns, clearWarns } = require('../../utils/warnDB');
module.exports = {
  name: 'warn', description: 'Avertit un membre', usage: '+warn @user [raison]',
  category: 'moderation', permissions: [PermissionFlagsBits.ModerateMembers], guildOnly: true,
  async execute(message, args, client) {
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    const reason = args.slice(1).join(' ') || 'Aucune raison';
    const count = addWarn(message.guild.id, target.id, reason, message.author.id);
    const embed = new EmbedBuilder().setTitle('⚠️ Avertissement').setColor(config.warningColor)
      .setDescription(`**${target.user.tag}** a reçu un avertissement.\n**Raison:** ${reason}\n**Total:** ${count}/${config.warnLimit}`).setTimestamp();
    message.channel.send({ embeds: [embed] });
    await client.logger.logWarn(message.guild, target.user, message.author, reason, count);
    if (count >= config.warnLimit) {
      if (config.warnAction === 'ban' && target.bannable) {
        await target.ban({ reason: `Limite de warns atteinte (${count})` });
        message.channel.send({ embeds: [new EmbedBuilder().setColor(config.errorColor).setDescription(`🔨 **${target.user.tag}** a été banni automatiquement (${count} warns).`)] });
      } else if (target.kickable) {
        await target.kick(`Limite de warns atteinte (${count})`);
        message.channel.send({ embeds: [new EmbedBuilder().setColor(config.warningColor).setDescription(`👢 **${target.user.tag}** a été expulsé automatiquement (${count} warns).`)] });
      }
    }
  },
};
