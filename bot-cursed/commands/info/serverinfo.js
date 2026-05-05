const { EmbedBuilder } = require('discord.js');
const config = require('../../config');
module.exports = {
  name: 'serverinfo', aliases: ['si', 'guildinfo'], description: 'Infos sur le serveur', category: 'info',
  async execute(message) {
    const g = message.guild;
    await g.members.fetch();
    const bots = g.members.cache.filter(m => m.user.bot).size;
    const humans = g.memberCount - bots;
    const embed = new EmbedBuilder()
      .setTitle(`🏰 ${g.name}`)
      .setColor(config.embedColor)
      .setThumbnail(g.iconURL({ size: 256 }))
      .addFields(
        { name: 'ID', value: g.id, inline: true },
        { name: 'Propriétaire', value: `<@${g.ownerId}>`, inline: true },
        { name: 'Région', value: g.preferredLocale, inline: true },
        { name: '👥 Membres', value: `${humans} humains / ${bots} bots`, inline: true },
        { name: '💬 Salons', value: `${g.channels.cache.size}`, inline: true },
        { name: '😀 Emojis', value: `${g.emojis.cache.size}`, inline: true },
        { name: '🎭 Rôles', value: `${g.roles.cache.size}`, inline: true },
        { name: 'Boost', value: `Niveau ${g.premiumTier} (${g.premiumSubscriptionCount} boosts)`, inline: true },
        { name: 'Créé le', value: `<t:${Math.floor(g.createdTimestamp / 1000)}:F>` },
      )
      .setFooter({ text: `Demandé par ${message.author.tag}` })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
