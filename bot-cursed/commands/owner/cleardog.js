const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');
const dogCommand = require('./dog');

module.exports = {
  name: 'cleardog',
  aliases: ['clearlaisses'],
  description: 'Supprimer toutes les laisses actives',
  usage: '&cleardog',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');

    const leashes = dogCommand.leashes;
    const count = leashes.get(message.guild.id)?.size || 0;
    leashes.delete(message.guild.id);

    const embed = new EmbedBuilder()
      .setTitle('🔓 Toutes les Laisses Supprimées')
      .setColor('#00C851')
      .setDescription(`**${count}** laisse(s) supprimée(s).`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
