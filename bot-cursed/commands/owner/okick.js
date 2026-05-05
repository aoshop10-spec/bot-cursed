const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'okick',
  aliases: ['forcekick'],
  description: '[Owner] Expulser un membre',
  usage: '&okick @user [raison]',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    if (!target.kickable) return message.reply('❌ Je ne peux pas expulser ce membre.');
    const reason = args.slice(1).join(' ') || 'Expulsé par owner';
    await target.kick(reason);
    const embed = new EmbedBuilder()
      .setTitle('👢 Membre Expulsé [Owner]')
      .setColor('#FF7800')
      .setDescription(`**${target.user.tag}** a été expulsé.\n**Raison:** ${reason}`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
