const MEDALS = ['🥇', '🥈', '🥉'];

export const LEADERBOARD_THEMES = {
  default: {
    label: 'Default',
    bg: 'rgba(15,15,25,1)', border: 'rgba(255,255,255,0.08)',
    row: 'transparent', text: '#ffffff', sub: 'rgba(255,255,255,0.4)', amount: '#f59e0b',
  },
  christmas: {
    label: '🎄 Natal',
    bg: 'linear-gradient(170deg,#d11226,#9b0c1c)', border: '#ffffffcc',
    row: 'rgba(255,255,255,0.12)', text: '#ffffff', sub: '#ffd9d9', amount: '#ffe27a',
    deco: ['🎄', '🔔', '⭐', '🎁', '❄️', '🔔', '🎄'], corner: '🎅', particle: '❄',
  },
  newYear: {
    label: '🎆 Tahun Baru',
    bg: 'linear-gradient(170deg,#1b1650,#0b0a24)', border: '#f5c451',
    row: 'rgba(245,196,81,0.10)', text: '#ffffff', sub: '#b9b5e6', amount: '#f5c451',
    deco: ['🎆', '✨', '🎉', '🥂', '🎊', '✨', '🎇'], corner: '🥳', fireworks: true,
  },
};

// [posisi x, posisi y, warna, jeda detik]
const BURSTS = [
  ['14%', '22%', '#f5c451', 0],
  ['82%', '16%', '#ff6b9d', 0.6],
  ['62%', '52%', '#5ee7ff', 1.1],
  ['24%', '76%', '#a78bfa', 1.5],
  ['86%', '82%', '#7cff9b', 0.3],
];

export const LeaderboardCard = ({ donors, title, showAmount = true, theme = 'default' }) => {
  const t = LEADERBOARD_THEMES[theme] || LEADERBOARD_THEMES.default;

  return (
    <div style={{ position: 'relative', width: 420, maxWidth: '100%', paddingTop: 14, display: 'flex', flexDirection: 'column', fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      <style>{`
        @keyframes lbIn { from { opacity: 0; transform: translateX(-8px) } to { opacity: 1; transform: none } }
        @keyframes lbFall { from { transform: translateY(-20px); opacity: .9 } to { transform: translateY(380px); opacity: 0 } }
        @keyframes lbBoom { 0% { transform: translateY(0) scaleY(.3); opacity: 1 } 70% { opacity: .9 } 100% { transform: translateY(-46px) scaleY(1); opacity: 0 } }
      `}</style>

      {t.corner && (
        <span style={{ position: 'absolute', top: 0, left: -2, fontSize: 34, zIndex: 3, transform: 'rotate(-18deg)' }}>{t.corner}</span>
      )}

      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderRadius: 20, background: t.bg, border: `1.5px solid ${t.border}` }}>
        {t.particle && Array.from({ length: 14 }).map((_, i) => (
          <span key={i} style={{
            position: 'absolute', top: 0, left: `${(i * 37) % 97}%`, color: t.amount, fontSize: 8 + (i % 3) * 4,
            pointerEvents: 'none', animation: `lbFall ${5 + (i % 4)}s linear ${-i * 0.7}s infinite`,
          }}>{t.particle}</span>
        ))}

        {t.fireworks && BURSTS.map(([x, y, color, delay]) => (
          <div key={color} style={{ position: 'absolute', left: x, top: y, pointerEvents: 'none' }}>
            {Array.from({ length: 12 }).map((_, k) => (
              <span key={k} style={{ position: 'absolute', transform: `rotate(${k * 30}deg)` }}>
                <span style={{ display: 'block', width: 3, height: 11, borderRadius: 3, background: color, boxShadow: `0 0 6px ${color}`, opacity: 0, animation: `lbBoom 1.8s ease-out ${delay}s infinite` }} />
              </span>
            ))}
          </div>
        ))}

        {t.deco && (
          <div style={{ display: 'flex', justifyContent: 'space-around', padding: '6px 30px 0', borderTop: `4px dashed ${t.amount}`, fontSize: 16 }}>
            {t.deco.map((d, i) => <span key={i}>{d}</span>)}
          </div>
        )}

        <div style={{ position: 'relative', padding: '14px 18px', borderBottom: `1px solid ${t.border}33`, fontSize: 18, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: t.text }}>
          {title || 'Leaderboard Donatur'}
        </div>

        <div style={{ position: 'relative', padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {donors.length === 0 && (
            <p style={{ margin: 0, padding: '20px 10px', textAlign: 'left', fontSize: 15, fontWeight: 600, color: t.sub }}>
              Belum ada donasi hari ini 🥲
            </p>
          )}
          {donors.map((d, i) => (
            <div key={d.name + i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 12, background: t.row, animation: `lbIn .3s ease ${i * 0.05}s both` }}>
              <span style={{ width: 36, textAlign: 'center', fontSize: i < 3 ? 22 : 14, fontWeight: 800, color: t.sub, flexShrink: 0 }}>
                {i < 3 ? MEDALS[i] : `#${i + 1}`}
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 700, color: t.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</p>
                <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: t.sub }}>{d.count}x donasi</p>
              </div>
              {showAmount && (
                <span style={{ fontSize: 16, fontWeight: 900, color: t.amount, flexShrink: 0 }}>
                  Rp {Number(d.totalAmount).toLocaleString('id-ID')}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};