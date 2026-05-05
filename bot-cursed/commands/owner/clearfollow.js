const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');
const dogCommand = require('./dog');

module.exports = {
  name: 'clearfollow',
  aliases: ['stofollow'],
  description: 'Arrêter de suivre tout le monde (supprimer tes laisses)',
  usage: '&clearfollow',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');

    const leashes = dogCommand.leashes;
    const guildLeashes = leashes.get(message.guild.id);
    if (!guildLeashes) return message.reply('ℹ️ Aucune laisse active.');

    let count = 0;
    for (const [userId, data] of guildLeashes.entries()) {
      if (data.moderatorId === message.author.id) { guildLeashes.delete(userId); count++; }
    }

    const embed = new EmbedBuilder()
      .setTitle('🔓 Laisses Supprimées')
      .setColor('#00C851')
      .setDescription(`Tu as libéré **${count}** membre(s).`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
