const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');
const { isOwner } = require('../../utils/ownerDB');

// Stockage des laisses en mémoire (ou tu peux persister dans un JSON)
const leashes = new Map(); // guildId -> Map(userId -> { moderatorId, channelId })

module.exports = {
  name: 'dog',
  aliases: ['leash', 'laisse'],
  description: 'Mettre un membre en laisse vocale (le suit dans ton salon)',
  usage: '&dog @user',
  category: 'owner',
  leashes,
  async execute(message, args) {
    if (!isOwner(message.author.id)) return message.reply('❌ Commande réservée aux **owners** du bot.');
    const target = message.mentions.members.first();
    if (!target) return message.reply('❌ Mentionne un membre.');
    if (target.id === message.author.id) return message.reply('❌ Tu ne peux pas te mettre toi-même en laisse.');

    if (!leashes.has(message.guild.id)) leashes.set(message.guild.id, new Map());
    const guildLeashes = leashes.get(message.guild.id);

    if (guildLeashes.has(target.id)) return message.reply(`⚠️ **${target.user.tag}** est déjà en laisse.`);

    const modVoice = message.member.voice.channel;
    guildLeashes.set(target.id, { moderatorId: message.author.id, channelId: modVoice?.id || null });

    // Si le membre est en vocal, le déplacer immédiatement
    if (target.voice.channel && modVoice) {
      await target.voice.setChannel(modVoice).catch(() => {});
    }

    const embed = new EmbedBuilder()
      .setTitle('🐕 En Laisse')
      .setColor('#FF7800')
      .setDescription(`**${target.user.tag}** est maintenant en laisse.\nIl suivra **${message.author.tag}** dans ses salons vocaux.`)
      .setTimestamp();
    message.channel.send({ embeds: [embed] });
  },
};
