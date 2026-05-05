const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'mv',
  aliases: ['move', 'deplacer'],
  description: 'Déplacer un membre dans ton salon vocal',
  usage: '&mv @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');

    const myChannel = message.member.voice.channel;
    if (!myChannel) return message.reply('❌ Tu dois être dans un salon vocal.');
    if (!target.voice.channel) return message.reply(`❌ **${target.user.tag}** n'est pas en vocal.`);

    await target.voice.setChannel(myChannel);
    const embed = new EmbedBuilder()
      .setTitle('↗️ Membre Déplacé')
      .setColor('#7289DA')
      .setDescription(`**${target.user.tag}** a été déplacé dans **${myChannel.name}**.`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
