// Dipakai bersama oleh widget OBS dan preview di dashboard
import { useId } from 'react';

export const DEFAULT_STYLE = {
  shape: 'circle',
  colors: ['#7c3aed', '#f59e0b', '#06b6d4', '#ef4444', '#10b981', '#ec4899', '#3b82f6', '#f97316'],
  textColor: '#ffffff',
  frame: 'metal',
  frameColor: '#f5b301',
  lampColor: '#fffdf0',
  pointer: 'arrow',
  pointerColor: '#ef4444',
  centerText: 'SPIN',
  centerColor: '#14112b',
  centerTextColor: '#ffd54a',
  centerImage: '',
  animation: 'smooth',
  duration: 6,
  tickSound: 'click',
  winSound: 'fanfare',
  spinSoundUrl: '',
  winSoundUrl: '',
  volume: 70,
};

// data lama hanya punya `lamps: true/false`
export const getLampStyle = (style) => style?.lampStyle || (style?.lamps === false ? 'none' : 'dots');

export const EASING = {
  smooth: 'cubic-bezier(0.12, 0.75, 0.1, 1)',
  bounce: 'cubic-bezier(0.17, 0.67, 0.3, 1.025)',   // lewat sedikit lalu mundur
  suspense: 'cubic-bezier(0.05, 0.9, 0.05, 1)',     // sangat pelan di akhir
  steady: 'cubic-bezier(0.4, 0, 0.2, 1)',
};

// sudut 0 = jam 12, searah jarum jam
const point = (deg, r) => {
  const rad = (deg - 90) * Math.PI / 180;
  return [200 + r * Math.cos(rad), 200 + r * Math.sin(rad)];
};

const polygon = (sides, r, inner = 1) => {
  const n = inner === 1 ? sides : sides * 2;
  return 'M' + Array.from({ length: n }, (_, i) => point((360 / n) * i, i % 2 ? r * inner : r).join(' ')).join(' L') + 'Z';
};

// textR = posisi ujung teks supaya tidak terpotong bentuk
const SHAPES = {
  circle:  { path: (r) => `M${200 - r} 200a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`, textR: 156 },
  hexagon: { path: (r) => polygon(6, r * 1.04), textR: 138 },
  octagon: { path: (r) => polygon(8, r * 1.02), textR: 148 },
  gear:    { path: (r) => polygon(20, r * 1.03, 0.93), textR: 148 },
};

export const toSlices = (items) => {
  const total = items.reduce((s, i) => s + Number(i.weight || 1), 0);
  let cursor = 0;
  return items.map((item) => {
    const from = cursor;
    cursor += (Number(item.weight || 1) / total) * 360;
    return { ...item, from, to: cursor, mid: (from + cursor) / 2 };
  });
};

// sudut putar berikutnya supaya pilihan `index` berhenti di bawah jarum
export const nextRotation = (current, items, index) =>
  current - (current % 360) + 360 * 6 + ((360 - toSlices(items)[index].mid) % 360);

const Pointer = ({ type, color }) => {
  const common = { fill: color, stroke: '#fff', strokeWidth: 4, strokeLinejoin: 'round' };
  if (type === 'triangle') return <path d="M176 -24 L224 -24 L200 36 Z" {...common} />;
  if (type === 'pin') {
    return (
      <g>
        <path d="M200 42 C188 14 172 4 172 -12 A28 28 0 1 1 228 -12 C228 4 212 14 200 42 Z" {...common} />
        <circle cx="200" cy="-12" r="9" fill="#fff" />
      </g>
    );
  }
  return (
    <g>
      <path d="M170 -22 Q200 -40 230 -22 L200 40 Z" {...common} />
      <circle cx="200" cy="-14" r="7" fill="#fff" />
    </g>
  );
};

export const WheelFace = ({ items, style, rotation = 0, spinning = false, spinRef, size = 'min(94vw, 74vh)' }) => {
  const s = { ...DEFAULT_STYLE, ...style };
  const id = useId().replace(/:/g, '');
  const shape = SHAPES[s.shape] || SHAPES.circle;
  const lampStyle = getLampStyle(style);
  const slices = toSlices(items);
  const colors = s.colors?.length ? s.colors : DEFAULT_STYLE.colors;
  const fontSize = items.length > 10 ? 12 : items.length > 6 ? 14 : 16;
  const colorAt = (i) => colors[i === slices.length - 1 && i > 0 && i % colors.length === 0 ? 1 % colors.length : i % colors.length];
  const frameFill = s.frame === 'metal' ? `url(#metal${id})` : s.frame === 'neon' ? '#0b0a18' : s.frameColor;

  return (
    <svg viewBox="-12 -42 424 460" style={{ width: size, overflow: 'visible' }}>
      <defs>
        <linearGradient id={`metal${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.4" stopColor={s.frameColor} />
          <stop offset="1" stopColor="#3f2a05" />
        </linearGradient>
        <radialGradient id={`shade${id}`} cx="200" cy="200" r="178" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </radialGradient>
        <clipPath id={`clip${id}`}><path d={shape.path(174)} /></clipPath>
      </defs>

      {s.frame !== 'none' && (
        <g style={s.frame === 'neon' ? { filter: `drop-shadow(0 0 10px ${s.frameColor}) drop-shadow(0 0 22px ${s.frameColor})` } : undefined}>
          <path d={shape.path(198)} fill={frameFill} stroke={s.frame === 'neon' ? s.frameColor : 'none'} strokeWidth="5" />
          <path d={shape.path(183)} fill="#14112b" />
        </g>
      )}

      <g clipPath={`url(#clip${id})`}>
        <g ref={spinRef} style={{
          transform: `rotate(${rotation}deg)`,
          transformOrigin: '200px 200px',
          transition: spinning ? `transform ${s.duration * 1000 - 200}ms ${EASING[s.animation] || EASING.smooth}` : 'none',
        }}>
          {slices.map((sl, i) => {
            const [x1, y1] = point(sl.from, 230);
            const [x2, y2] = point(sl.to, 230);
            return (
              <path key={i} d={`M200 200 L${x1} ${y1} A230 230 0 ${sl.to - sl.from > 180 ? 1 : 0} 1 ${x2} ${y2} Z`}
                fill={colorAt(i)} stroke="#fff" strokeOpacity="0.85" strokeWidth="2.5" />
            );
          })}
          <circle cx="200" cy="200" r="230" fill={`url(#shade${id})`} />
          {slices.map((sl, i) => (
            <text key={i} x={200 + shape.textR} y="200" textAnchor="end" dominantBaseline="middle" fill={s.textColor}
              fontSize={fontSize} fontWeight="900" fontFamily="Inter, Segoe UI, sans-serif"
              stroke="#000" strokeOpacity="0.4" strokeWidth="3" style={{ paintOrder: 'stroke' }}
              transform={`rotate(${sl.mid - 90} 200 200)`}>
              {sl.label.length > 15 ? `${sl.label.slice(0, 14)}…` : sl.label}
            </text>
          ))}
        </g>
      </g>

      {/* lampu titik: berkedip bergantian */}
      {lampStyle === 'dots' && s.frame !== 'none' && Array.from({ length: 24 }, (_, i) => {
        // bentuk bersudut: lampu sedikit ke dalam supaya tetap di bingkai
        const [x, y] = point(i * 15, s.shape === 'circle' ? 191 : 181);
        return (
          <circle key={i} cx={x} cy={y} r="4.5" fill={s.lampColor} stroke="#0004"
            style={{ animation: `wheelLamp ${spinning ? 0.35 : 1.4}s ${i % 2 ? (spinning ? 0.175 : 0.7) : 0}s infinite` }} />
        );
      })}

      {/* lampu sambung: garis cahaya yang berlari mengelilingi bingkai */}
      {lampStyle === 'chase' && s.frame !== 'none' && (
        <g fill="none" stroke={s.lampColor} strokeLinecap="round">
          <path d={shape.path(s.shape === 'circle' ? 191 : 186)} strokeWidth="5" strokeOpacity="0.2" />
          <path d={shape.path(s.shape === 'circle' ? 191 : 186)} strokeWidth="6" pathLength="100" strokeDasharray="17 16.333"
            style={{
              filter: `drop-shadow(0 0 4px ${s.lampColor}) drop-shadow(0 0 9px ${s.lampColor})`,
              animation: `wheelChase ${spinning ? 0.45 : 1.8}s linear infinite`,
            }} />
        </g>
      )}

      <circle cx="200" cy="200" r="38" fill={frameFill} stroke={s.frameColor} strokeWidth="3" />
      <circle cx="200" cy="200" r="29" fill={s.centerColor} />
      {s.centerImage ? (
        <image href={s.centerImage} x="171" y="171" width="58" height="58" preserveAspectRatio="xMidYMid slice"
          style={{ clipPath: 'circle(50%)' }} />
      ) : (
        <text x="200" y="201" textAnchor="middle" dominantBaseline="middle" fill={s.centerTextColor} fontSize="14" fontWeight="900"
          fontFamily="Inter, Segoe UI, sans-serif">{s.centerText}</text>
      )}

      <Pointer type={s.pointer} color={s.pointerColor} />
      <style>{`@keyframes wheelLamp { 0%,49% { opacity: 1 } 50%,100% { opacity: 0.25 } }
        @keyframes wheelChase { to { stroke-dashoffset: -33.333 } }`}</style>
    </svg>
  );
};

// ─── Suara (dibuat langsung oleh browser, tanpa file) ────────────────────────
let ctx;
const tone = (freq, dur, volume, type = 'square', delay = 0) => {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + delay;
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(Math.max(0.0001, volume * 0.3), at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + dur);
};

const TICKS = { click: [1400, 0.03, 'square'], wood: [420, 0.06, 'triangle'], beep: [900, 0.07, 'sine'] };

const playFile = (url, volume) => {
  const audio = new Audio(url);
  audio.volume = volume;
  audio.play().catch(() => {});
  return audio;
};

// Jalankan suara selama wheel berputar; mengembalikan fungsi untuk berhenti
export const startSpinSound = (spinRef, items, style) => {
  const s = { ...DEFAULT_STYLE, ...style };
  const volume = s.volume / 100;
  const music = s.spinSoundUrl ? playFile(s.spinSoundUrl, volume) : null;
  const tick = TICKS[s.tickSound];
  const slices = toSlices(items);
  let last = -1;
  let frame;

  const loop = () => {
    const el = spinRef.current;
    if (el) {
      const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      const angle = (360 - (Math.atan2(m.b, m.a) * 180 / Math.PI)) % 360;
      const i = slices.findIndex(sl => angle >= sl.from && angle < sl.to);
      if (tick && last !== -1 && i !== last) tone(tick[0], tick[1], volume, tick[2]);
      last = i;
    }
    frame = requestAnimationFrame(loop);
  };
  loop();

  return () => { cancelAnimationFrame(frame); music?.pause(); };
};

export const playWinSound = (style) => {
  const s = { ...DEFAULT_STYLE, ...style };
  const volume = s.volume / 100;
  if (s.winSoundUrl) return playFile(s.winSoundUrl, volume);
  if (s.winSound === 'fanfare') [523, 659, 784, 1047].forEach((f, i) => tone(f, i === 3 ? 0.5 : 0.15, volume, 'triangle', i * 0.13));
  if (s.winSound === 'bell') [1318, 1760].forEach((f, i) => tone(f, 1, volume, 'sine', i * 0.08));
};