const { EmbedBuilder } = require('discord.js');
const { isOwner, addWhitelist, isWhitelisted } = require('../../utils/ownerDB');

module.exports = {
  name: 'addwl',
  aliases: ['wladd', 'whitelist'],
  description: 'Ajouter un utilisateur à la whitelist',
  usage: '&addwl @user',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.users.first() || (args[0] && await message.client.users.fetch(args[0]).catch(() => null));
    if (!target) return message.reply('❌ Mentionne un utilisateur ou donne son ID.');
    if (isWhitelisted(target.id)) return message.reply(`⚠️ **${target.tag}** est déjà whitelisté.`);
    addWhitelist(target.id);
    const embed = new EmbedBuilder()
      .setTitle('✅ Whitelist Ajout')
      .setColor('#00C851')
      .setDescription(`**${target.tag}** a été ajouté à la whitelist.`)
      .addFields({ name: 'Ajouté par', value: `<@${message.author.id}>`, inline: true })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
