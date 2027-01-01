import * as Ably from 'ably';
import axios from 'axios';
import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import FitToScreen from './FitToScreen';

const BASE_URL = 'https://server-taptiptup.web.id';
const BASE_WIDTH = 600;

const MilesMulti = ({
  displayList,
  color,
  bgcolor,
  textcolor,
  width = 600,
  variant = 'miles1',
  fill = false,
  fitScale = 1,
}) => {
  const tc = textcolor ? `#${textcolor}` : '#ffffff';
  const bg = bgcolor ? `#${bgcolor}` : '#0f0f19';
  const bar = color ? `#${color}` : '#6366f1';
  const track = `${tc}33`;
  const rp = (n) => Number(n || 0).toLocaleString('id-ID');

  // Hanya font & tinggi bar yang dikompensasi
  const textBoost = 1 / Math.pow(Math.max(fitScale, 0.3), 1.15);
  const fs = (size) => Math.round(size * textBoost);

  const items = displayList.slice(0, 4).map((m) => {
    const current = Number(m.currentAmount) || 0;
    const reached = m.reached ?? current >= m.targetAmount;
    const pct = m.progress ?? (m.targetAmount > 0 ? Math.min(100, Math.round((current / m.targetAmount) * 100)) : 0);
    return { ...m, current, reached, pct };
  });

  let activeIdx = items.findIndex((m) => !m.reached);
  if (activeIdx === -1) activeIdx = items.length - 1;
  const active = items[activeIdx];
  const others = items.filter((_, i) => i !== activeIdx);
  if (!active) return null;

  const ellipsis = { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };

  const Bar = ({ pct, height }) => (
    <div style={{ height, background: track, borderRadius: 30, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${pct}%`, background: bar, borderRadius: 30, transition: 'width 1s ease' }} />
    </div>
  );

  return (
    <div style={{ width: fill ? '100%' : width, fontFamily: "'Inter','Segoe UI',sans-serif" }}>
      <div
        style={
          fill
            ? { width: '100%', height: '100%' }
            : { width: BASE_WIDTH, transformOrigin: 'top left', transform: `scale(${width / BASE_WIDTH})` }
        }
      >
        <div
          style={{
            width: fill ? 'calc(100% - 8px)' : BASE_WIDTH - 8,
            height: fill ? 'calc(100% - 8px)' : undefined,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            boxSizing: 'border-box',
            background: bg,
            color: tc,
            borderRadius: fs(24),
            padding: fs(20),                  // tetap asli
            border: '2px solid #000',
            boxShadow: '6px 6px 0 #000',
          }}
        >
          {/* Title */}
          <div
            style={{
              fontSize: fs(26),
              fontWeight: 800,
              marginBottom: fs(22),           // tetap asli
              textAlign: variant === 'miles2' ? 'center' : 'left',
              ...ellipsis,
            }}
          >
            {active.title}
          </div>

          {variant === 'miles2' ? (
            <>
              <div
                style={{
                  position: 'relative',
                  height: fs(40),           // bar ikut membesar
                  background: track,
                  borderRadius: 10,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${active.pct}%`,
                    background: active.reached ? '#10b981' : bar,
                    transition: 'width 1s ease',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: fs(24),
                    fontWeight: 800,
                  }}
                >
                  {active.reached ? 'Tercapai! ✓' : `${active.pct}%`}
                </span>
              </div>
              <div style={{ marginTop: fs(32), fontSize: fs(24), fontWeight: 800, textAlign: 'center' }}>
                Rp {rp(active.current)} / {rp(active.targetAmount)}
              </div>
            </>
          ) : (
            <>
              {active.reached ? (
                <div
                  style={{
                    height: fs(40),         // bar ikut membesar
                    background: '#10b981',
                    borderRadius: 10,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: fs(22),
                    fontWeight: 800,
                  }}
                >
                  Tercapai! ✓
                </div>
              ) : (
                <Bar pct={active.pct} height={fs(32)} />
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: 16,
                  fontSize: fs(24),
                  fontWeight: 800,
                }}
              >
                <span>{active.pct}%</span>
                <span>
                  Rp {rp(active.current)} / {rp(active.targetAmount)}
                </span>
              </div>
            </>
          )}

          {others.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${others.length}, minmax(0, 1fr))`,
                gap: 12,                    // tetap asli
                marginTop: 16,              // tetap asli
                paddingTop: 14,             // tetap asli
                borderTop: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              {others.map((m, i) => (
                <div key={`${m._id || ''}-${i}`}>
                  <div
                    style={{
                      position: 'relative',
                      height: fs(52),       // bar ikut membesar
                      background: track,
                      borderRadius: 30,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${m.pct}%`,
                        background: bar,
                        transition: 'width 1s ease',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: fs(others.length > 2 ? 12 : 14),
                        fontWeight: 800,
                        whiteSpace: 'nowrap',
                        textShadow: '0 1px 3px rgba(0,0,0,0.8)',
                      }}
                    >
                      Rp {rp(m.current)} / {rp(m.targetAmount)}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginTop: 6,
                      fontSize: fs(16),
                      fontWeight: 700,
                      opacity: 0.75,
                    }}
                  >
                    <span style={ellipsis}>{m.title}</span>
                    <span>{m.reached ? '✓' : `${m.pct}%`}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// export const Miles1 = ({ displayList, totalDonation, color, bgcolor, textcolor, width = 600 }) => {
//   if (displayList.length > 1) return <MilesMulti displayList={displayList} color={color} bgcolor={bgcolor} textcolor={textcolor} width={width} />;
//   const tc = textcolor ? `#${textcolor}` : '#ffffff';
//   const scale = width / BASE_WIDTH;
//   const getBarBg = (achieved) => {
//     if (achieved) return '#10b981';
//     if (color) return `#${color}`;
//     return 'linear-gradient(90deg,#6366f1,#8b5cf6)';
//   };


//   // total mengikuti milestone yang sedang berjalan (sejak tanggalnya)
//   const focus = displayList.find(m => !(m.reached ?? (m.currentAmount || 0) >= m.targetAmount))
//     || displayList[displayList.length - 1];
//   const shownTotal = focus?.currentAmount ?? 0;

//   return (
//     <div style={{ width, fontFamily: "'Inter','Segoe UI',sans-serif" }}>
//       <div style={{ transformOrigin: 'top left', transform: `scale(${scale})`, width: BASE_WIDTH }}>
//         <div style={{ background: bgcolor ? `#${bgcolor}` : 'rgba(15,15,25,1)', borderRadius: 20, padding: '18px 18px', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, position: 'relative', left: '-2px' }}>
//             <span style={{ fontSize: 23 }}>🎯</span>
//             <span style={{ fontSize: 20, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: tc }}>Milestones</span>
//             <span style={{ marginLeft: 'auto', fontSize: 22, fontWeight: 800, color: tc }}>
//               Rp {Number(shownTotal).toLocaleString('id-ID')}
//             </span>
//           </div>
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//             {displayList.map((m, i) => {
//               const pct = m.progress ?? Math.min(100, Math.round(((m.currentAmount || 0) / m.targetAmount) * 100));
//               const achieved = m.reached ?? (m.currentAmount || 0) >= m.targetAmount;
//               return (
//                 <div key={`${m._id || ''}-${i}`}>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', margin: '4.5px 0px' }}>
//                     <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//                       {achieved && <span style={{ fontSize: 20 }}>✅</span>}
//                       <span style={{ fontSize: 22, fontWeight: 700, color: tc, textDecoration: achieved ? 'line-through' : 'none' }}>{m.title}</span>
//                     </div>
//                     <span style={{ fontSize: 20, fontWeight: 800, color: achieved ? '#10b981' : tc }}>
//                       {achieved ? '✓' : `${pct}%`}
//                     </span>
//                   </div>
//                   <div style={{ height: 6, background: 'rgba(255,255,255,0.12)', borderRadius: 0, overflow: 'hidden', minWidth: 560 }}>
//                     <div style={{ height: '100%', width: `${pct}%`, background: getBarBg(achieved), transition: 'width 1s ease' }} />
//                   </div>
//                   <div style={{ gap: 10, marginTop: 15, display: 'flex', justifyContent: 'end', alignItems: 'center', fontSize: 20, fontWeight: 600, color: tc }}>
//                     <Target size={20} style={{ position: 'relative', top: '0.6px' }} />
//                     <span>Rp {Number(m.targetAmount).toLocaleString('id-ID')}</span>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export const Miles2 = ({ displayList, totalDonation, color, bgcolor, textcolor, width = 600 }) => {
//   if (displayList.length > 1) return <MilesMulti displayList={displayList} color={color} bgcolor={bgcolor} textcolor={textcolor} width={width} />;
//   const tc = textcolor ? `#${textcolor}` : '#ffffff';
//   const scale = width / BASE_WIDTH;
//   const getBarBg = (achieved) => {
//     if (achieved) return '#10b981';
//     if (color) return `#${color}`;
//     return 'linear-gradient(90deg,#6366f1,#8b5cf6)';
//   };
//   return (
//     <div style={{ width, fontFamily: "'Inter','Segoe UI',sans-serif" }}>
//       <div style={{ transformOrigin: 'top left', transform: `scale(${scale})`, width: BASE_WIDTH }}>
//         {displayList.map((m, i) => {
//           const pct = m.progress ?? Math.min(100, Math.round(((m.currentAmount || 0) / m.targetAmount) * 100));
//           const achieved = m.reached ?? (m.currentAmount || 0) >= m.targetAmount;
//           return (
//             <div key={`${m._id || ''}-${i}`} style={{ background: bgcolor ? `#${bgcolor}` : 'rgba(15,15,25,1)', borderRadius: 18, padding: '20px 30px', boxShadow: '0 4px 20px rgba(0,0,0,0.4)', textAlign: 'center' }}>
//               <span style={{ fontSize: 22, fontWeight: 700, color: achieved ? '#10b981' : tc, textDecoration: achieved ? 'line-through' : 'none', display: 'block', marginBottom: 18 }}>
//                 {achieved ? '✅ ' : ''}{m.title}
//               </span>
//               <div style={{ position: 'relative', height: 40, background: 'rgba(255,255,255,0.1)', borderRadius: 30, overflow: 'hidden', margin: '20px 0px' }}>
//                 <div style={{ height: '100%', width: `${pct}%`, background: getBarBg(achieved), borderRadius: 4, transition: 'width 1s ease' }} />
//                 <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: achieved ? '#10b981' : tc, textShadow: '0 1px 3px rgba(0,0,0,0.8)', top: '-2px' }}>
//                   {achieved ? 'Tercapai! ✓' : `${pct}%`}
//                 </span>
//               </div>
//               <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
//                 <span style={{ fontSize: 18, fontWeight: 700, color: achieved ? '#10b981' : tc }}>
//                   Rp {Number(m.currentAmount ?? 0).toLocaleString('id-ID')}
//                 </span>
//                 <span style={{ fontSize: 18, fontWeight: 600, color: achieved ? '#10b981' : tc }}>
//                   / Rp {Number(m.targetAmount).toLocaleString('id-ID')}
//                 </span>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// ── Widget utama ───────────────────────────────────────────

export const Miles1 = (props) => <MilesMulti {...props} variant="miles1" />;
export const Miles2 = (props) => <MilesMulti {...props} variant="miles2" />;

const MilestonesWidget = () => {
  const { token } = useParams();
  const [milestones, setMilestones] = useState([]);
  const [totalDonation, setTotalDonation] = useState(0);
  const [theme, setTheme] = useState('miles1');
  const [color, setColor] = useState(null);
  const [textcolor, setTextcolor] = useState(null);
  const [bgcolor, setBgcolor] = useState(null);
  // const [width, setWidth] = useState(600);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTheme(params.get('theme') || 'miles1');
    setColor(params.get('color') || null);
    setTextcolor(params.get('textcolor') || null);
    setBgcolor(params.get('bgcolor') || null);
    // setWidth(Number(params.get('width')) || 600);
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const msRes = await axios.get(`${BASE_URL}/widget/${token}/milestones`);
      const data = msRes.data;
      if (Array.isArray(data)) {
        setMilestones(data);
      } else {
        setMilestones(data.milestones || []);
        setTotalDonation(data.totalPaid || 0);
      }
    } catch (err) {
      console.error('Failed to fetch milestones');
    }
  }, [token]);

  useEffect(() => {
    if (token) {
      fetchData();
      const interval = setInterval(fetchData, 30000);
      return () => clearInterval(interval);
    }
  }, [token, fetchData]);

  // ==================== ABLY (ganti Socket.io) ====================
  // Subscribe ke channel utama (new-donation, milestones-updated) DAN channel
  // mediashare (new-media-donation) — sama seperti 2 room yang dulu di-join.
  useEffect(() => {
    if (!token) return;

    const ably = new Ably.Realtime({ authUrl: `${BASE_URL}/api/overlay/ably-token?token=${token}` });
    const mainChannel = ably.channels.get(token);
    const mediaChannel = ably.channels.get(`${token}-mediashare`);

    mainChannel.subscribe('new-donation', fetchData);
    mainChannel.subscribe('milestones-updated', fetchData);
    mediaChannel.subscribe('new-media-donation', fetchData);

    return () => {
      mainChannel.unsubscribe();
      mediaChannel.unsubscribe();
      ably.close();
    };
  }, [token, fetchData]);

  if (!milestones.length) return <div style={{ background: 'transparent' }} />;

  // const sorted = [...milestones].sort((a, b) => a.targetAmount - b.targetAmount);
  // const activeIdx = sorted.findIndex(m => !(m.reached ?? (m.currentAmount || 0) >= m.targetAmount));
  // const displayList = activeIdx === -1
  //   ? sorted.slice(-3)
  //   : sorted.slice(Math.max(0, activeIdx - 1), activeIdx + 2);

  const displayList = milestones.slice(0, 4);

  const Miles = theme === 'miles2' ? Miles2 : Miles1;

  return (
    <FitToScreen fill baseWidth={BASE_WIDTH} baseHeight={270}>
      <Miles
        fill
        displayList={displayList}
        totalDonation={totalDonation}
        color={color}
        bgcolor={bgcolor}
        textcolor={textcolor}
      />
    </FitToScreen>
  );

  // return (
  //   <>
  //     <style>{`
  //       html, body { margin: 0 !important; padding: 0 !important; background: transparent !important; overflow: hidden !important; }
  //     `}</style>
  //     {theme === 'miles1'
  //       ? <Miles1 displayList={displayList} totalDonation={totalDonation} color={color} bgcolor={bgcolor} textcolor={textcolor} width={width} />
  //       : <Miles2 displayList={displayList} totalDonation={totalDonation} color={color} bgcolor={bgcolor} textcolor={textcolor} width={width} />
  //     }
  //   </>
  // );
};

export default MilestonesWidget;