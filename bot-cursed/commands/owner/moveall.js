const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'moveall',
  aliases: ['mvall', 'toutdeplacer'],
  description: 'Déplacer tous les membres vocaux dans ton salon',
  usage: '&moveall',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');

    const myChannel = message.member.voice.channel;
    if (!myChannel) return message.reply('❌ Tu dois être dans un salon vocal.');

    let moved = 0;
    for (const [, channel] of message.guild.channels.cache.filter(c => c.isVoiceBased() && c.id !== myChannel.id)) {
      for (const [, member] of channel.members) {
        await member.voice.setChannel(myChannel).catch(() => {});
        moved++;
      }
    }

    const embed = new EmbedBuilder()
      .setTitle('🔀 Déplacement Massif')
      .setColor('#7289DA')
      .setDescription(`**${moved}** membre(s) déplacé(s) dans **${myChannel.name}**.`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
