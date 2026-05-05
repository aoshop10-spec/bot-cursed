const { EmbedBuilder } = require('discord.js');
const { isOwner, getOwners, getWhitelist } = require('../../utils/ownerDB');

module.exports = {
  name: 'ownerlist',
  aliases: ['owners', 'listowners', 'listaccess'],
  description: 'Voir les owners et la whitelist',
  usage: '&ownerlist',
  category: 'owner',
  async execute(message) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');

    const owners = getOwners();
    const whitelist = getWhitelist();

    const fetchTags = async (ids) => {
      const tags = [];
      for (const id of ids) {
        const u = await message.client.users.fetch(id).catch(() => null);
        tags.push(u ? `<@${id}> — \`${u.tag}\`` : `\`${id}\` *(introuvable)*`);
      }
      return tags.join('\n') || '*Aucun*';
    };

    const ownerText = await fetchTags(owners);
    const wlText = await fetchTags(whitelist);

    const embed = new EmbedBuilder()
      .setTitle('👑 Owners & Whitelist')
      .setColor('#FFD700')
      .addFields(
        { name: `👑 Owners (${owners.length})`, value: ownerText },
        { name: `✅ Whitelist (${whitelist.length})`, value: wlText },
      )
      .setFooter({ text: `Demandé par ${message.author.tag}` })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
