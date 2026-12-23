// src/components/seasonalThemes.jsx
// Tema musiman: Natal, Tahun Baru & Idul Fitri

const THEMES = {
  christmas: {
    icon: '🎄',
    base: '#d31124', // merah polos
    glow: [],
    edge: '#ffffff',
    edgeWidth: 1,
    accent: '#ffffff',
    bar: '#ffffff',
    track: '#ffffff55',
    tile: '#ffffff',
    panel: '#ffffff',
    panelText: '#8f0d18',
  },
  newYear: {
    icon: '🎆',
    base: '#0b0b1e',
    glow: ['rgba(139,92,246,.55)', 'rgba(236,72,153,.38)'],
    edge: 'linear-gradient(135deg, #a78bfa, rgba(255,255,255,.12) 35%, rgba(255,255,255,.08) 65%, #f472b6)',
    accent: '#f9a8d4',
    bar: 'linear-gradient(90deg, #22d3ee, #a78bfa, #f472b6, #fbbf24)',
  },
  eid: {
    icon: '🕌',
    base: '#0a3d31',
    glow: ['rgba(16,185,129,.45)', 'rgba(251,191,36,.3)'],
    edge: 'linear-gradient(135deg, #fbbf24, rgba(255,255,255,.15) 35%, rgba(255,255,255,.1) 65%, #fde047)',
    accent: '#fde047',
    bar: 'linear-gradient(90deg, #84cc16, #fde047, #fbbf24)',
  },
};

export const isSeasonalTheme = (theme) => Object.prototype.hasOwnProperty.call(THEMES, theme);

// Menghapus latar/border bawaan pembungkus alert, karena kartu tema punya sendiri
export const SEASONAL_WRAPPER_STYLE = {
  backgroundColor: 'transparent',
  border: 'none',
  boxShadow: 'none',
  padding: 0,
  overflow: 'visible',
};

const KEYFRAMES = `
@keyframes st-fall { from { top: -5%; opacity: 0 } 15% { opacity: .8 } to { top: 105%; opacity: 0 } }
@keyframes st-twinkle { 0%,100% { opacity: 0; transform: scale(.4) rotate(0deg) } 50% { opacity: .9; transform: scale(1) rotate(45deg) } }
@keyframes st-rocket { 0% { transform: translateY(70px); opacity: 0 } 5% { opacity: 1 } 24% { transform: translateY(0); opacity: 1 } 27%,100% { transform: translateY(0); opacity: 0 } }
@keyframes st-spark { 0%,25% { transform: translateY(0) scaleY(.3); opacity: 0 } 28% { opacity: 1 } 60% { opacity: 1 } 85%,100% { transform: translateY(calc(var(--r) * -1)) scaleY(.5); opacity: 0 } }
@keyframes st-flash { 0%,24% { transform: scale(0); opacity: 0 } 28% { transform: scale(1); opacity: .9 } 45%,100% { transform: scale(2.2); opacity: 0 } }
@keyframes st-swing { 0%,100% { transform: rotate(-7deg) } 50% { transform: rotate(7deg) } }
@keyframes st-blink { 0%,100% { opacity: 1 } 50% { opacity: .3 } }
@keyframes st-confetti { 0% { top: -5%; opacity: 0; transform: rotate(0deg) } 15% { opacity: .85 } 100% { top: 105%; opacity: 0; transform: rotate(540deg) translateX(14px) } }
@keyframes st-drift { from { transform: translate(0, 0) } to { transform: translate(24px, 14px) } }

/* Hanya di kartu pratinjau (.pv-fill). Kartu tema memenuhi wrapper */
.pv-fill .st-fill { padding: 0 !important }
/* radius mengikuti wrapper */
.pv-fill, .pv-fill .st-fill, .pv-fill .st-frame, .pv-fill .st-card { border-radius: inherit !important }
.pv-fill .st-fill .st-frame, .pv-fill .st-fill .st-card { flex: 1; min-height: 0; display: flex; flex-direction: column }
.pv-fill .st-fill .st-media { flex: 1 1 0; min-height: 110px }
.pv-fill .st-fill .st-media-box { position: absolute; inset: 8px 8px 0 }
.pv-fill .st-fill .st-media-box > * { height: 100% !important }
.pv-fill .st-fill .st-body { flex: 1 0 auto; justify-content: center }
.pv-fill .st-fill .st-media ~ .st-body { flex: 0 0 auto }
`;

const layer = { position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' };

const Glow = ({ colors }) => (
  <div style={layer}>
    {colors.map((c, i) => (
      <div key={i} style={{
        position: 'absolute', width: 260, height: 260, borderRadius: '50%',
        background: `radial-gradient(circle, ${c} 0%, transparent 68%)`,
        ...(i === 0 ? { top: -130, left: -90 } : { bottom: -140, right: -90 }),
        animation: `st-drift ${6 + i * 2}s ease-in-out infinite alternate`,
      }} />
    ))}
  </div>
);

const Snow = () => (
  <div style={layer}>
    {Array.from({ length: 60 }, (_, i) => {
      const size = 2 + ((i * 7) % 5); // 2 - 6 px
      return (
        <span key={i} style={{
          position: 'absolute', top: '-5%', left: `${(i * 61.8) % 100}%`,
          width: size, height: size, borderRadius: '50%', background: '#fff', opacity: 0,
          animation: `st-fall ${3 + (i % 6) * 0.8}s linear ${-((i * 0.37) % 7)}s infinite`,
        }} />
      );
    })}
  </div>
);

// ranting cemara: jarum-jarum di sepanjang batang bergelombang
const stemY = (x) => 7 + Math.sin(x / 34) * 3;
const NEEDLES = Array.from({ length: 116 }, (_, i) => {
  const x = i * 4;
  const len = 9 + ((i * 5) % 7);
  const side = i % 2 ? 1 : -1;
  return {
    x, y: stemY(x),
    x2: x + side * len * 0.75, y2: stemY(x) + (i % 5 === 0 ? -6 : len * 0.8),
    color: ['#14532d', '#166534', '#22a04b'][i % 3],
  };
});

// [x, panjang tali, jari-jari, warna]
const BAUBLES = [
  [100, 8, 8, '#fbbf24'],
  [160, 14, 6.5, '#ffffff'],
  [222, 6, 8.5, '#15803d'],
  [292, 15, 7, '#fbbf24'],
  [348, 7, 8.5, '#ffffff'],
  [406, 13, 7, '#15803d'],
];

const Holly = ({ x, y, rotate = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
    {[-1, 1].map((d) => (
      <path key={d} transform={`scale(${d} 1)`} fill="#15803d" stroke="#0f5a2c" strokeWidth="0.8"
        d="M1 0 Q5 -7 9 -4 Q11 -9 15 -5 Q19 -8 22 -1 Q18 0 18 5 Q13 3 11 7 Q7 3 3 5 Z" />
    ))}
    {[[-3, 1], [3, 1], [0, 5]].map(([cx, cy]) => (
      <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="3.2" fill="#ef1d2d" stroke="#fff" strokeWidth="0.6" />
    ))}
  </g>
);

const Garland = () => (
  <svg width="100%" height="42" viewBox="0 0 460 42" preserveAspectRatio="xMidYMin slice" aria-hidden="true"
    style={{ display: 'block', position: 'relative', marginBottom: -6 }}>
    {NEEDLES.map((n, i) => (
      <line key={i} x1={n.x} y1={n.y} x2={n.x2} y2={n.y2} stroke={n.color} strokeWidth="2" strokeLinecap="round" />
    ))}
    {BAUBLES.map(([x, string, r, color], i) => {
      const top = stemY(x);
      const cy = top + string + r;
      return (
        <g key={x} style={{ transformOrigin: `${x}px ${top}px`, animation: `st-swing ${2.6 + (i % 3) * 0.4}s ease-in-out ${-i * 0.5}s infinite` }}>
          <line x1={x} y1={top} x2={x} y2={cy - r} stroke="#fde68a" strokeWidth="1" />
          <rect x={x - 3} y={cy - r - 2.5} width="6" height="4" rx="1" fill="#d4a017" />
          <circle cx={x} cy={cy} r={r} fill={color} />
          <path d={`M${x - r * 0.85} ${cy + r * 0.15} Q${x} ${cy + r * 0.55} ${x + r * 0.85} ${cy + r * 0.15}`} fill="none" stroke={color === '#ffffff' ? '#e11d2e' : '#fff'} strokeWidth="1.2" opacity="0.85" />
          <circle cx={x - r * 0.35} cy={cy - r * 0.35} r={r * 0.22} fill="#fff" opacity="0.9" />
        </g>
      );
    })}
    <Holly x={130} y={9} rotate={-8} />
    <Holly x={260} y={8} rotate={6} />
    <Holly x={380} y={10} rotate={-5} />
  </svg>
);

const PARTY = ['#f472b6', '#fde047', '#22d3ee', '#a78bfa', '#4ade80'];
const STAR = 'M0 -9 L2.6 -2.8 L9 -2.4 L4 1.8 L5.6 8 L0 4.5 L-5.6 8 L-4 1.8 L-9 -2.4 L-2.6 -2.8 Z';

// tali lampu + bendera pesta + bintang gantung
const wireY = (x) => 4 + Math.sin((Math.PI * (x % 115)) / 115) * 9;
const PartyGarland = () => (
  <svg width="100%" height="46" viewBox="0 0 460 46" preserveAspectRatio="xMidYMin slice" aria-hidden="true"
    style={{ display: 'block', position: 'relative', marginBottom: -6 }}>
    <path d="M0 4 Q57.5 22 115 4 Q172.5 22 230 4 Q287.5 22 345 4 Q402.5 22 460 4" fill="none" stroke="#fde68a" strokeWidth="1.2" />
    {Array.from({ length: 19 }, (_, i) => {
      const x = 14 + i * 24;
      const y = wireY(x);
      const color = PARTY[i % PARTY.length];
      return i % 2 ? (
        <circle key={x} cx={x} cy={y + 4} r="3.5" fill={color}
          style={{ filter: `drop-shadow(0 0 4px ${color})`, animation: `st-blink 1.2s ease-in-out ${(i % 5) * 0.2}s infinite` }} />
      ) : (
        <path key={x} d={`M${x - 8} ${y} L${x + 8} ${y} L${x} ${y + 16} Z`} fill={color} />
      );
    })}
    {[115, 230, 345].map((x, i) => (
      <g key={x} style={{ transformOrigin: `${x}px 4px`, animation: `st-swing ${2.6 + i * 0.4}s ease-in-out ${-i * 0.6}s infinite` }}>
        <line x1={x} y1="4" x2={x} y2="26" stroke="#fde68a" strokeWidth="1" />
        <path d={STAR} transform={`translate(${x} 33)`} fill="#fbbf24" stroke="#fff7d6" strokeWidth="1" />
      </g>
    ))}
  </svg>
);

const Confetti = () => (
  <div style={layer}>
    {Array.from({ length: 30 }, (_, i) => (
      <span key={i} style={{
        position: 'absolute', top: '-5%', left: `${(i * 61.8 + 9) % 100}%`,
        width: 4, height: 9, borderRadius: 1, background: PARTY[i % PARTY.length], opacity: 0,
        animation: `st-confetti ${3.5 + (i % 5) * 0.7}s linear ${-((i * 0.53) % 6)}s infinite`,
      }} />
    ))}
  </div>
);

const PartyHat = () => (
  <svg viewBox="0 0 80 90" width="52" height="58" aria-hidden="true" style={{
    position: 'absolute', top: 0, left: 0, zIndex: 3, pointerEvents: 'none',
    transform: 'rotate(-22deg)', filter: 'drop-shadow(0 3px 4px rgba(0,0,0,.45))',
  }}>
    <path d="M40 12 L68 76 Q40 86 12 76 Z" fill="#8b5cf6" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
    <path d="M31 33 Q40 38 50 35 L55 46 Q40 52 26 45 Z" fill="#f472b6" />
    <path d="M21 57 Q40 66 60 58 L65 69 Q40 79 15 69 Z" fill="#fde047" />
    <circle cx="40" cy="11" r="9" fill="#fde047" />
  </svg>
);

const SantaHat = () => (
  <svg viewBox="0 0 100 80" width="66" height="53" aria-hidden="true" style={{
    position: 'absolute', top: 0, left: 0, zIndex: 3, pointerEvents: 'none',
    transform: 'rotate(-18deg)', filter: 'drop-shadow(0 3px 4px rgba(0,0,0,.4))',
  }}>
    <path d="M16 62 C20 30 40 8 60 10 C78 12 88 28 90 46 L80 48 C76 34 70 30 66 30 C70 40 74 52 76 62 Z" fill="#d90f23" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
    <rect x="8" y="57" width="76" height="17" rx="8.5" fill="#fff" />
    <circle cx="86" cy="50" r="10" fill="#fff" />
  </svg>
);

const Sparkles = () => (
  <div style={layer}>
    {Array.from({ length: 14 }, (_, i) => (
      <span key={i} style={{
        position: 'absolute', left: `${(i * 43 + 11) % 96}%`, top: `${(i * 29 + 8) % 92}%`,
        width: 5 + (i % 3) * 3, height: 5 + (i % 3) * 3, opacity: 0,
        background: ['#fde68a', '#f9a8d4', '#a5f3fc'][i % 3],
        clipPath: 'polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)',
        animation: `st-twinkle ${2 + (i % 4) * 0.5}s ease-in-out ${(i % 6) * 0.35}s infinite`,
      }} />
    ))}
  </div>
);

// posisi (%), warna, jari-jari ledakan (px), jeda (detik)
const BURSTS = [
  [12, 30, '#f472b6', 46, 0],
  [86, 24, '#fde047', 52, 0.35],
  [56, 18, '#22d3ee', 40, 0.7],
  [72, 70, '#a78bfa', 48, 1.05],
  [28, 76, '#4ade80', 42, 1.4],
  [92, 74, '#fb7185', 36, 1.75],
  [40, 46, '#fbbf24', 56, 2.1],
  [6, 72, '#60a5fa', 34, 0.55],
];

const Fireworks = () => (
  <div style={layer}>
    {BURSTS.map(([x, y, color, radius, delay], i) => {
      const anim = (name, ease) => `${name} 2.4s ${ease} ${delay}s infinite both`;
      return (
        <div key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y}%` }}>
          {/* roket naik */}
          <span style={{
            position: 'absolute', left: -1.5, top: 0, width: 3, height: 16, borderRadius: 3,
            background: `linear-gradient(${color}, transparent)`, animation: anim('st-rocket', 'ease-out'),
          }} />
          {/* kilatan saat meledak */}
          <span style={{
            position: 'absolute', left: -10, top: -10, width: 20, height: 20, borderRadius: '50%',
            background: `radial-gradient(circle, #fff, ${color} 40%, transparent 70%)`,
            opacity: 0, animation: anim('st-flash', 'ease-out'),
          }} />
          {/* percikan, dua lapis panjang berbeda */}
          {Array.from({ length: 16 }, (_, k) => (
            <span key={k} style={{ position: 'absolute', transform: `rotate(${k * 22.5}deg)` }}>
              <span style={{
                position: 'absolute', left: -1.5, top: -4, width: 3, height: k % 2 ? 5 : 9, borderRadius: 3,
                background: k % 4 === 1 ? '#fff' : color, boxShadow: `0 0 6px ${color}`,
                '--r': `${k % 2 ? radius * 0.6 : radius}px`,
                opacity: 0, animation: anim('st-spark', 'cubic-bezier(.2,.7,.4,1)'),
              }} />
            </span>
          ))}
        </div>
      );
    })}
  </div>
);

// ketupat: tali, anyaman belah ketupat, dan dua pita (titik gantung di 0,0)
const Ketupat = ({ x, y, string = 6, size = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1="0" y1="0" x2="0" y2={string} stroke="#fde68a" strokeWidth="1" />
    <g transform={`translate(0 ${string}) scale(${size})`}>
      <g transform="translate(0 11) rotate(45)">
        <rect x="-8" y="-8" width="16" height="16" rx="1.5" fill="#84cc16" stroke="#fde047" strokeWidth="1.2" />
        <path d="M-2.7 -8 V8 M2.7 -8 V8 M-8 -2.7 H8 M-8 2.7 H8" stroke="#ecfccb" strokeWidth="1" />
      </g>
      <path d="M0 22 L-4 31 M0 22 L4 31" stroke="#bef264" strokeWidth="2" strokeLinecap="round" />
    </g>
  </g>
);

const LAMPS = ['#fde047', '#fb7185', '#67e8f9'];

// tali lampu kerlap-kerlip + ketupat berayun
const EidGarland = () => (
  <svg width="100%" height="46" viewBox="0 0 460 46" preserveAspectRatio="xMidYMin slice" aria-hidden="true"
    style={{ display: 'block', position: 'relative', marginBottom: -6 }}>
    <path d="M0 4 Q57.5 22 115 4 Q172.5 22 230 4 Q287.5 22 345 4 Q402.5 22 460 4" fill="none" stroke="#fde68a" strokeWidth="1.2" />
    {Array.from({ length: 19 }, (_, i) => {
      const x = 14 + i * 24;
      const color = LAMPS[i % LAMPS.length];
      return (
        <circle key={x} cx={x} cy={wireY(x) + 4} r="3.5" fill={color}
          style={{ filter: `drop-shadow(0 0 5px ${color})`, animation: `st-blink 1s ease-in-out ${(i % 3) * 0.33}s infinite` }} />
      );
    })}
    {[115, 230, 345].map((x, i) => (
      <g key={x} style={{ transformOrigin: `${x}px 4px`, animation: `st-swing ${2.6 + i * 0.4}s ease-in-out ${-i * 0.6}s infinite` }}>
        <Ketupat x={x} y={4} string={6} size={0.95} />
      </g>
    ))}
  </svg>
);

// pengganti topi di pojok kiri atas: bulan sabit dan bintang
const Crescent = () => (
  <svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true" style={{
    position: 'absolute', top: 0, left: 0, zIndex: 3, pointerEvents: 'none',
    transform: 'rotate(-12deg)', filter: 'drop-shadow(0 0 6px rgba(253,224,71,.7))',
  }}>
    <path d="M28 4 A20 20 0 1 0 43 34 A16 16 0 1 1 28 4 Z" fill="#fbbf24" stroke="#fff7d6" strokeWidth="1.5" />
    <path d="M35 12 l2.2 4.8 5.2 .6 -3.9 3.5 1.1 5.1 -4.6 -2.6 -4.6 2.6 1.1 -5.1 -3.9 -3.5 5.2 -.6z" fill="#fff7d6"
      style={{ animation: 'st-blink 1.2s ease-in-out infinite' }} />
  </svg>
);

export const SeasonalAlertCard = ({
  theme,
  donorName,
  amount,          // node React: nominal atau item
  message,
  timeColor,
  progress = 100,  // 0 - 100
  timestamp,       // string, opsional
  media,           // node React untuk mediashare, opsional
}) => {
  const t = THEMES[theme];
  if (!t) return null;
  const isXmas = theme === 'christmas';
  const isEid = theme === 'eid';

  return (
    // pembungkus memberi ruang untuk topi di pojok kiri atas
    <div className="st-fill" style={{ position: 'relative', width: '100%', minWidth: 320, boxSizing: 'border-box', paddingTop: 22, paddingLeft: 10 }}>
    {isXmas ? <SantaHat /> : isEid ? <Crescent /> : <PartyHat />}
    <div className="st-frame" style={{
      boxSizing: 'border-box', padding: t.edgeWidth || 1.5, borderRadius: 22,
      background: t.edge, color: '#fff', textAlign: 'left',
      fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif",
    }}>
      <style>{KEYFRAMES}</style>
      <div className="st-card" style={{ position: 'relative', overflow: 'hidden', borderRadius: 20.5, background: t.base }}>
        <Glow colors={t.glow} />
        {isXmas ? <Snow /> : isEid ? <Sparkles /> : <><Sparkles /><Fireworks /><Confetti /></>}

        {isXmas ? <Garland /> : isEid ? <EidGarland /> : <PartyGarland />}

        {media && (
          <div className="st-media" style={{ position: 'relative', padding: 8, paddingBottom: 0 }}>
            <div className="st-media-box" style={{ borderRadius: 14, overflow: 'hidden' }}>{media}</div>
          </div>
        )}

        <div className="st-body" style={{ position: 'relative', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 54, height: 54, flexShrink: 0, borderRadius: 16, fontSize: 28,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: t.tile || 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.16)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,.18)',
            }}>
              {t.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 15, fontWeight: 500, color: isXmas ? '#fff' : 'rgba(255,255,255,.75)', overflowWrap: 'anywhere' }}>
                <span style={{ color: '#fff', fontWeight: 700 }}>{donorName}</span> mengirim
              </div>
              <div style={{
                fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.25,
                color: t.accent, overflowWrap: 'anywhere',
              }}>
                {amount}
              </div>
            </div>
            {timestamp && (
              <div style={{ alignSelf: 'flex-start', fontSize: 11, color: timeColor || (isXmas ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.45)'), fontVariantNumeric: 'tabular-nums' }}>
                {timestamp}
              </div>
            )}
          </div>

          {message && (
            <div style={{
              fontSize: 17, lineHeight: 1.5, padding: '10px 14px', borderRadius: 14, 
              width: '100%',
              maxWidth: 'none',
              boxSizing: 'border-box',
              overflowWrap: 'anywhere',
              background: t.panel || 'rgba(255,255,255,.07)', color: t.panelText || '#fff', fontWeight: isXmas ? 600 : 400,
              border: '1px solid rgba(255,255,255,.10)',
            }}>
              {message}
            </div>
          )}

          <div style={{ height: 4, borderRadius: 99, overflow: 'hidden', background: t.track || 'rgba(255,255,255,.12)' }}>
            <div style={{ height: '100%', width: `${progress}%`, borderRadius: 99, background: t.bar, transition: 'width 50ms linear' }} />
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};