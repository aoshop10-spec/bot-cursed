const { EmbedBuilder } = require('discord.js');
const { isOwner, addOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'addowner',
  aliases: ['ao'],
  description: 'Ajouter un owner du bot',
  usage: '&addowner @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.users.first() || (args[0] && await message.client.users.fetch(args[0]).catch(() => null));
    if (!target) return message.reply('❌ Mentionne un utilisateur ou donne son ID.');
    if (isOwner(target.id)) return message.reply(`⚠️ **${target.tag}** est déjà owner.`);
    addOwner(target.id);
    const embed = new EmbedBuilder()
      .setTitle('👑 Nouveau Owner')
      .setColor('#FFD700')
      .setThumbnail(target.displayAvatarURL({ size: 256 }))
      .setDescription(`**${target.tag}** a été ajouté comme owner du bot.`)
      .addFields({ name: 'Ajouté par', value: `<@${message.author.id}>`, inline: true })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
