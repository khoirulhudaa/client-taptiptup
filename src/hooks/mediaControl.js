// hooks/mediaControl.js — skip / volume dari dashboard
export const controlMedia = ({ action, volume }, { playerRef, audioRef, skip }) => {
  if (action === 'skip') return skip();
  if (action !== 'volume' || typeof volume !== 'number') return;

  const level = Math.min(100, Math.max(0, volume));
  if (audioRef.current) audioRef.current.volume = level / 100;

  const player = playerRef.current;
  if (!player) return;
  if (player.tagName === 'IFRAME') {
    player.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'setVolume', args: [level] }), '*');
  } else {
    player.volume = level / 100;
  }
};