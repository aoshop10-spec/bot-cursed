const { EmbedBuilder } = require('discord.js');
const config = require('../../config');
module.exports = {
  name: 'avatar', aliases: ['av', 'pfp'], description: 'Affiche l\'avatar d\'un membre', usage: '+avatar [@user]', category: 'info',
  async execute(message, args) {
    const user = message.mentions.users.first() || message.author;
    const embed = new EmbedBuilder()
      .setTitle(`🖼️ Avatar de ${user.username}`)
      .setColor(config.embedColor)
      .setImage(user.displayAvatarURL({ size: 1024, dynamic: true }))
      .addFields(
        { name: 'PNG', value: `[Lien](${user.displayAvatarURL({ size: 1024, format: 'png' })})`, inline: true },
        { name: 'JPG', value: `[Lien](${user.displayAvatarURL({ size: 1024, format: 'jpg' })})`, inline: true },
        { name: 'WEBP', value: `[Lien](${user.displayAvatarURL({ size: 1024, format: 'webp' })})`, inline: true },
      )
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
