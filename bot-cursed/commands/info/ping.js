// ping.js
const { EmbedBuilder } = require('discord.js');
const config = require('../../config');
module.exports = {
  name: 'ping', aliases: ['latence'], description: 'Affiche la latence du bot', category: 'info',
  async execute(message) {
    const msg = await message.reply('📡 Calcul...');
    const embed = new EmbedBuilder().setTitle('🏓 Pong!')
      .setColor(config.embedColor)
      .addFields(
        { name: 'Bot Latency', value: `\`${msg.createdTimestamp - message.createdTimestamp}ms\``, inline: true },
        { name: 'API Latency', value: `\`${Math.round(message.client.ws.ping)}ms\``, inline: true },
      ).setTimestamp();
    msg.edit({ content: '', embeds: [embed] });
  },
};
