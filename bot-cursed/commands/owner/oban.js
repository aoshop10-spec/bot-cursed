const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'oban',
  aliases: ['forceban'],
  description: '[Owner] Bannir un membre (sans vérif de permissions)',
  usage: '&oban @user [raison]',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    if (!target.bannable) return message.reply('❌ Je ne peux pas bannir ce membre.');
    const reason = args.slice(1).join(' ') || 'Banni par owner';
    await target.ban({ reason });
    const embed = new EmbedBuilder()
      .setTitle('🔨 Membre Banni [Owner]')
      .setColor('#FF0000')
      .setDescription(`**${target.user.tag}** a été banni.\n**Raison:** ${reason}`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
