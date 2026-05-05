const { EmbedBuilder } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

module.exports = {
  name: 'unban',
  aliases: ['debannir'],
  description: 'Débannir un utilisateur par ID',
  usage: '&unban <ID> [raison]',
  category: 'owner',
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const id = args[0];
    if (!id) return message.reply('❌ Donne un ID utilisateur.');
    const reason = args.slice(1).join(' ') || 'Débanni par owner';

    const ban = await message.guild.bans.fetch(id).catch(() => null);
    if (!ban) return message.reply(`❌ L'utilisateur \`${id}\` n'est pas banni.`);

    await message.guild.members.unban(id, reason);
    const embed = new EmbedBuilder()
      .setTitle('✅ Membre Débanni')
      .setColor('#00C851')
      .setDescription(`**${ban.user.tag}** a été débanni.\n**Raison:** ${reason}`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
