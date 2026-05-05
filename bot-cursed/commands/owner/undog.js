const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');
const dogCommand = require('./dog');

module.exports = {
  name: 'undog',
  aliases: ['unleash', 'unlaisse'],
  description: 'Libérer un membre de la laisse vocale',
  usage: '&undog @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');

    const leashes = dogCommand.leashes;
    const guildLeashes = leashes.get(message.guild.id);
    if (!guildLeashes || !guildLeashes.has(target.id)) return message.reply(`⚠️ **${target.user.tag}** n'est pas en laisse.`);

    guildLeashes.delete(target.id);

    const embed = new EmbedBuilder()
      .setTitle('🔓 Laisse Retirée')
      .setColor('#00C851')
      .setDescription(`**${target.user.tag}** est maintenant libre.`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
