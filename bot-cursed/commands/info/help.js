const { EmbedBuilder } = require('discord.js');
const config = require('../../config');

module.exports = {
  name: 'help',
  aliases: ['h', 'aide'],
  description: 'Affiche toutes les commandes du bot',
  usage: '+help [commande]',
  category: 'info',
  execute(message, args) {
    const embed = new EmbedBuilder()
      .setTitle('📖 Liste des Commandes')
      .setColor(config.embedColor)
      .setThumbnail(message.client.user.displayAvatarURL())
      .setDescription(`Préfixe : \`${config.prefix}\` — Utilise \`${config.prefix}help <commande>\` pour plus d'infos.`)
      .addFields(
        {
          name: '🎉 Fun',
          value: '`+pic` `+cat` `+dog` `+gif` `+8ball` `+joke` `+meme` `+coinflip` `+dice` `+rps`',
        },
        {
          name: '🛡️ Modération',
          value: '`+ban` `+kick` `+mute` `+unmute` `+warn` `+warns` `+clearwarns` `+clear` `+lock` `+unlock` `+slowmode`',
        },
        {
          name: 'ℹ️ Info',
          value: '`+userinfo` `+serverinfo` `+avatar` `+botinfo` `+ping` `+uptime` `+membercount`',
        },
        {
          name: '🔧 Utilitaire',
          value: '`+setlog` `+say` `+embed` `+poll` `+remind` `+calc` `+translate` `+weather`',
        },
      )
      .setFooter({ text: `${message.guild.name} • Bot de gestion`, iconURL: message.guild.iconURL() })
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
