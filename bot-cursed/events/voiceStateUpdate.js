const dogCommand = require('../commands/owner/dog');

module.exports = {
  name: 'voiceStateUpdate',
  async execute(oldState, newState) {
    // Si quelqu'un CHANGE de salon vocal
    if (!newState.member || newState.member.user.bot) return;
    if (oldState.channelId === newState.channelId) return;

    const leashes = dogCommand.leashes;
    const guildLeashes = leashes.get(newState.guild.id);
    if (!guildLeashes) return;

    // Vérifier si ce membre a quelqu'un en laisse
    for (const [leashedId, data] of guildLeashes.entries()) {
      // Si le moderateur bouge, déplacer le membre en laisse
      if (data.moderatorId === newState.member.id && newState.channelId) {
        const leashedMember = await newState.guild.members.fetch(leashedId).catch(() => null);
        if (leashedMember?.voice.channelId && leashedMember.voice.channelId !== newState.channelId) {
          await leashedMember.voice.setChannel(newState.channelId).catch(() => {});
        }
      }
    }
  },
};
