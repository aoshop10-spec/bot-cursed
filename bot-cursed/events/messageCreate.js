const { isBlacklisted } = require('../utils/ownerDB');

module.exports = {
  name: 'messageCreate',
  async execute(message, client) {
    if (message.author.bot) return;
    if (!message.content.startsWith(client.config.prefix)) return;

    // ── Blacklist ──
    if (isBlacklisted(message.author.id)) {
      return message.reply('🚷 Tu es blacklisté et ne peux pas utiliser ce bot.')
        .then(m => setTimeout(() => m.delete().catch(() => {}), 3000));
    }

    const args = message.content.slice(client.config.prefix.length).trim().split(/ +/);
    const commandName = args.shift().toLowerCase();

    const command = client.commands.get(commandName)
      || client.commands.find(c => c.aliases?.includes(commandName));
    if (!command) return;

    if (command.guildOnly && !message.guild) {
      return message.reply('❌ Cette commande ne peut être utilisée qu\'en serveur.');
    }

    if (command.permissions) {
      const missing = command.permissions.filter(p => !message.member?.permissions.has(p));
      if (missing.length) return message.reply(`❌ Permission manquante : \`${missing.join(', ')}\``);
    }

    try {
      await command.execute(message, args, client);
    } catch (err) {
      console.error(`[ERREUR] Commande "${commandName}":`, err);
      message.reply('❌ Une erreur est survenue.').catch(() => {});
    }
  },
};
