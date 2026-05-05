const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../../config');
module.exports = {
  name: 'clear', aliases: ['purge', 'clean'], description: 'Supprime des messages', usage: '+clear [1-100]',
  category: 'moderation', permissions: [PermissionFlagsBits.ManageMessages], guildOnly: true,
  async execute(message, args) {
    const amount = Math.min(parseInt(args[0]) || 10, 100);
    if (isNaN(amount) || amount < 1) return message.reply('❌ Indique un nombre entre 1 et 100.');
    await message.delete();
    const deleted = await message.channel.bulkDelete(amount, true);
    const msg = await message.channel.send({ embeds: [new EmbedBuilder().setColor(config.successColor).setDescription(`🗑️ **${deleted.size}** message(s) supprimé(s).`)] });
    setTimeout(() => msg.delete().catch(() => {}), 3000);
  },
};
