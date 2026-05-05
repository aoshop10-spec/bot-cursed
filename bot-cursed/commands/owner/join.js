const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'join',
  aliases: ['rejoin'],
  description: 'Rejoindre le salon vocal d\'un membre',
  usage: '&join @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    if (!target.voice.channel) return message.reply(`❌ **${target.user.tag}** n'est pas en vocal.`);
    if (!message.member.voice.channel) return message.reply('❌ Tu dois être en vocal pour utiliser cette commande.');

    await message.member.voice.setChannel(target.voice.channel);
    const embed = new EmbedBuilder()
      .setTitle('🔊 Déplacement Vocal')
      .setColor('#7289DA')
      .setDescription(`Tu as rejoint le salon de **${target.user.tag}** : **${target.voice.channel.name}**`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
