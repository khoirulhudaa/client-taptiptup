// components/voiceCard.jsx — voice donation; memutar audionya sendiri lalu memanggil onDone
import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ANIM, renderAmount } from './alertCard';

const INTRO_DELAY = 1000;
const FALLBACK_MS = 10000;
const MAX_AUDIO_MS = 60000;
const MONO = "'Courier New', 'Lucida Console', monospace";

const KEYFRAMES = `
  @keyframes vbar0 { from{height:20%} to{height:85%} }
  @keyframes vbar1 { from{height:35%} to{height:70%} }
  @keyframes vbar2 { from{height:50%} to{height:95%} }
  @keyframes vbar3 { from{height:25%} to{height:75%} }
  @keyframes vbar4 { from{height:40%} to{height:60%} }
`;

const useVoicePlayback = (voiceUrl, onDone) => {
  const [state, setState] = useState({ progress: 100, audioProgress: 0, isPlaying: false });
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    let interval;
    let timer;
    let audio;
    const done = () => onDoneRef.current();
    const patch = (p) => setState((s) => ({ ...s, ...p }));

    // tanpa audio: hitung mundur biasa
    const fallback = () => {
      clearInterval(interval);
      clearTimeout(timer);
      const start = Date.now();
      patch({ isPlaying: false });
      interval = setInterval(() => patch({ progress: Math.max(0, 100 - ((Date.now() - start) / FALLBACK_MS) * 100) }), 50);
      timer = setTimeout(done, FALLBACK_MS);
    };

    const intro = setTimeout(() => {
      if (!voiceUrl) return fallback();
      audio = new Audio(voiceUrl);
      audio.onplay = () => {
        patch({ isPlaying: true });
        interval = setInterval(() => {
          if (!(audio.duration > 0) || !isFinite(audio.duration)) return;
          const pct = (audio.currentTime / audio.duration) * 100;
          patch({ audioProgress: pct, progress: 100 - pct });
        }, 100);
        timer = setTimeout(done, MAX_AUDIO_MS);
      };
      audio.onended = done;
      audio.onerror = fallback;
      audio.play().catch(fallback);
    }, INTRO_DELAY);

    return () => {
      clearTimeout(intro);
      clearTimeout(timer);
      clearInterval(interval);
      if (audio) {
        audio.onplay = audio.onended = audio.onerror = null;
        audio.pause();
      }
    };
  }, [voiceUrl]);

  return state;
};

const VoiceCard = ({ alert, config, onDone }) => {
  const { progress, audioProgress, isPlaying } = useVoicePlayback(alert.voiceUrl, onDone);
  const hl = config.highlightColor || '#a5b4fc';
  const fg = config.textColor || '#ffffff';
  const smooth = config.theme === 'smooth';
  const font = smooth ? "'Inter', sans-serif" : MONO;
  const radius = smooth ? 10 : 0;
  const anim = ANIM[config.animation] || ANIM.bounce;
  const time = config.showTimestamp !== false && alert.receivedAt
    ? new Date(alert.receivedAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    : '';

  return (
    <motion.div
      initial={anim.initial}
      animate={anim.animate}
      exit={anim.exit}
      style={{
        width: 480, backgroundColor: config.primaryColor || '#6366f1', color: fg, fontFamily: font,
        borderRadius: smooth ? 20 : 0, overflow: 'hidden',
        border: `1px solid ${config.borderColor || 'rgba(255,255,255,0.15)'}`,
        boxShadow: '0 16px 40px rgba(0,0,0,0.55)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', background: hl + '18', borderBottom: `2px solid ${hl}`, padding: '6px 14px', fontSize: 12, color: hl, letterSpacing: '0.15em' }}>
        <span style={{ fontWeight: 700 }}>VOICE DONATION</span>
        <span style={{ color: isPlaying ? '#22c55e' : hl }}>{isPlaying ? 'PLAYING' : 'READY'}</span>
      </div>
      <div style={{ padding: '12px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: radius, border: `2px solid ${hl}`, background: hl + '12', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>🎙️</div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 600 }}>{alert.donorName}</div>
            {renderAmount(alert, { fontSize: 18, fontWeight: 700, color: hl })}
          </div>
        </div>
        {alert.message && (
          <div style={{ fontSize: 18, lineHeight: 1.4, background: hl + '10', border: `1px solid ${hl}35`, borderRadius: radius, padding: '6px 10px' }}>
            {alert.message}
          </div>
        )}
        <div style={{ background: 'rgba(0,0,0,0.25)', border: `1px solid ${hl}35`, borderRadius: radius, padding: '8px 10px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 24, marginBottom: 6 }}>
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} style={{
                width: 4, display: 'inline-block',
                background: isPlaying ? hl : hl + '30',
                height: isPlaying ? '50%' : '20%',
                animation: isPlaying ? `vbar${i % 5} ${0.35 + (i % 4) * 0.07}s ease-in-out infinite alternate` : 'none',
              }} />
            ))}
          </div>
          <div style={{ height: 3, background: hl + '25' }}>
            <div style={{ height: '100%', width: `${audioProgress}%`, background: isPlaying ? '#22c55e' : hl, transition: 'width 100ms linear' }} />
          </div>
        </div>
        {time && <div style={{ fontSize: 14, color: config.timestampColor || fg, opacity: 0.7 }}>{time}</div>}
        <div style={{ height: 3, background: hl + '20' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 100ms linear' }} />
        </div>
      </div>
      <style>{KEYFRAMES}</style>
    </motion.div>
  );
};

export default VoiceCard;