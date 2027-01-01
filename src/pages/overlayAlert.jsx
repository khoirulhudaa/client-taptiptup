// import * as Ably from 'ably';
// import axios from 'axios';
// import { AnimatePresence, motion } from 'framer-motion';
// import { useCallback, useEffect, useRef, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { useObsLive } from '../hooks/useObsLive'; // di bagian import
// import { TaptipAlertCard, TAPTIP_WRAPPER_STYLE } from '../components/taptiptupAlertCard';
// import { SeasonalAlertCard, SEASONAL_WRAPPER_STYLE, isSeasonalTheme } from '../components/seasonalThemes';

// const API_BASE = 'https://server-taptiptup.web.id';

// const formatTimestamp = (date) => {
//   const d = date ? new Date(date) : new Date();
//   return d.toLocaleTimeString('id-ID', {
//     hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
//   });
// };

// const renderIcon = (customIcon, size = 20) => {
//   if (!customIcon) return '🤑';
//   if (customIcon.startsWith('http') || customIcon.startsWith('/')) {
//     return <img src={customIcon} alt="icon" style={{ width: size, height: size, objectFit: 'contain', borderRadius: 0 }} />;
//   }
//   return customIcon;
// };

// const getAlertDuration = (config) => (Number(config?.alertBaseDuration) || 12) * 1000;

// const OverlayAlert = () => {
//   const { token } = useParams();
//   useObsLive(token, API_BASE);
//   const [alert, setAlert]       = useState(null);
//   const [config, setConfig]     = useState(null);
//   const [progress, setProgress] = useState(100);


//   const configRef           = useRef(null);
//   const progressIntervalRef = useRef(null);
//   const queueRef     = useRef([]);        // donasi yang menunggu giliran
//   const busyRef      = useRef(false);     // true selama ada yang tayang
//   const seenIdsRef   = useRef(new Set()); // cegah kiriman ganda
//   const nextTimerRef = useRef(null);
//   const audioRef     = useRef(null);
//   if (!audioRef.current) audioRef.current = new Audio();
//   const dismissTimerRef     = useRef(null);
//   const pausedRef           = useRef(false);
//   const ttsAudioRef         = useRef(null);
//   const playNextRef         = useRef(null);

//   // Pause / lanjut: hentikan durasi, suara, dan antrean
//   const applyPause = useCallback((paused) => {
//     if (pausedRef.current === paused) return;
//     pausedRef.current = paused;
//     [audioRef.current, ttsAudioRef.current].forEach((a) => {
//       if (!a) return;
//       if (paused) a.pause();
//       else if (a.src && !a.ended) a.play().catch(() => {});
//     });
//     if (!paused && !busyRef.current) playNextRef.current?.();
//   }, []);

//   const speakDonation = useCallback(async (donation) => {
//     const config = configRef.current;
//     if (!config) return Promise.resolve();

//     const text = `${donation.donorName || 'Seseorang'} mengirimkan Rp ${Number(donation.amount).toLocaleString('id-ID')}. ${donation.message || ''}`;

//     // batas waktu supaya antrian tidak macet kalau server TTS lambat
//     const controller = new AbortController();
//     const ttsTimeout = setTimeout(() => controller.abort(), 15000);

//     try {
//       const res = await fetch(`${API_BASE}/api/overlay/tts/speak`, {
//         signal: controller.signal,
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ text, rate: 1.35, voiceName: 'id-ID-GadisNeural' }),
//       });
//       if (!res.ok) throw new Error('TTS gagal');

//       const blob = await res.blob();
//       clearTimeout(ttsTimeout);
//       const url = URL.createObjectURL(blob);
//       const audio = new Audio(url);
//       audio.volume = config.ttsEnabled ? (config.ttsVolume || 1.0) : 0;

//       ttsAudioRef.current = audio;

//       return new Promise((resolve) => {
//         audio.onended = () => { URL.revokeObjectURL(url); resolve(); };
//         audio.onerror = () => { URL.revokeObjectURL(url); resolve(); };
//         // kalau sedang di-pause, diputar saat dilanjutkan
//         if (!pausedRef.current) audio.play().catch(() => resolve());
//       });
//     } catch (err) {
//       console.error('[TTS]', err);
//       return Promise.resolve();
//     }
//   }, []);

//   const loadActiveConfig = useCallback(async (source = 'initial') => {
//     try {
//       const timestamp = Date.now();
//       const resA = await axios.get(`${API_BASE}/api/overlay/config/${token}?slot=A&t=${timestamp}`);
//       const activeSlot = resA.data?.activeSlot || 'A';
//       console.log(`[Overlay] Active Slot terdeteksi: ${activeSlot} (from ${source})`);

//       let finalConfig;
//       if (activeSlot === 'A') {
//         finalConfig = resA.data;
//       } else {
//         const resB = await axios.get(`${API_BASE}/api/overlay/config/${token}?slot=${activeSlot}&t=${timestamp}`);
//         finalConfig = resB.data;
//       }
//       applyPause(!!resA.data?.alertPaused);
//       setConfig(finalConfig);
//       configRef.current = finalConfig;
//     } catch (err) {
//       console.error('[Overlay] Failed to load config:', err);
//     }
//   }, [token, applyPause]);

//   useEffect(() => {
//     if (!token) return;
//     loadActiveConfig('initial');
//   }, [token, loadActiveConfig]);

//   const showDonation = useCallback(async (data, done) => {
//     const donationWithTime = { ...data, receivedAt: data.receivedAt || new Date().toISOString() };
//     setAlert(donationWithTime);
//     setProgress(100);

//     let soundToPlay = null;
//     const config = configRef.current;
//     if (config?.soundTiers?.length) {
//       const sorted = [...config.soundTiers].sort((a, b) => b.minAmount - a.minAmount);
//       for (const tier of sorted) {
//         if (Number(data.amount) >= tier.minAmount &&
//             (tier.maxAmount === null || Number(data.amount) <= tier.maxAmount)) {
//           soundToPlay = tier.soundUrl;
//           break;
//         }
//       }
//     }
//     if (!soundToPlay && data.voiceUrl) soundToPlay = data.voiceUrl;
//     if (!soundToPlay && config?.soundUrl) soundToPlay = config.soundUrl;

//     if (soundToPlay && audioRef.current) {
//       audioRef.current.src = soundToPlay;
//       audioRef.current.play().catch(() => {});
//     }

//     const ttsPromise = speakDonation(donationWithTime);
//     const baseDurationMs = getAlertDuration(config);

//     if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
//     if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);

//     let elapsed = 0;
//     let last = Date.now();
//     progressIntervalRef.current = setInterval(async () => {
//       const now = Date.now();
//       if (!pausedRef.current) elapsed += now - last; // waktu pause tidak dihitung
//       last = now;
//       setProgress(Math.max(0, 100 - (elapsed / baseDurationMs) * 100));
//       if (elapsed < baseDurationMs) return;

//       clearInterval(progressIntervalRef.current);
//       await ttsPromise;
//       setAlert(null);
//       setProgress(100);
//       nextTimerRef.current = setTimeout(done, 600); // tunggu animasi keluar
//     }, 50);
//   }, [speakDonation]);

//   // ==================== ANTRIAN ====================
//   const playNext = useCallback(() => {
//     if (pausedRef.current) { busyRef.current = false; return; } // tahan antrean
//     const data = queueRef.current.shift();
//     if (!data) { busyRef.current = false; return; }
//     busyRef.current = true;
//     showDonation(data, playNext);
//   }, [showDonation]);
//   playNextRef.current = playNext;

//   const enqueue = useCallback((data) => {
//     if (configRef.current?.overlayEnabled === false) return;
//     if (data._queueId) {
//       if (seenIdsRef.current.has(data._queueId)) return;
//       seenIdsRef.current.add(data._queueId);
//     }
//     queueRef.current.push(data);
//     if (!busyRef.current) playNext();
//   }, [playNext]);

//   // ==================== ABLY CONNECTION (ganti Socket.io) ====================
//   useEffect(() => {
//     if (!token) return;

//     let ably;
//     let channel;
//     let cancelled = false;

//     async function init() {
//       await loadActiveConfig('init');
//       if (cancelled) return;

//       try {
//         const res = await fetch(`${API_BASE}/api/overlay/pending-queue/${token}?events=new-donation`);
//         const data = await res.json();
//         if (!cancelled && Array.isArray(data.items)) {
//           data.items.forEach((item) => enqueue(item.data));
//         }
//       } catch (err) {
//         console.error('[Overlay] Gagal ambil pending-queue:', err);
//       }

//       if (cancelled) return;
//       ably = new Ably.Realtime({ authUrl: `${API_BASE}/api/overlay/ably-token?token=${token}` });
//       channel = ably.channels.get(token);

//       channel.subscribe('new-donation', (message) => enqueue(message.data));
//       channel.subscribe('overlay-control', ({ data }) => {
//         if (data.target === 'alert') applyPause(data.paused);
//       });
//       channel.subscribe('settings-updated', () => loadActiveConfig('realtime'));
//       ably.connection.on('connected', () => loadActiveConfig('reconnect'));
//     }

//     init();

//     const polling = setInterval(() => loadActiveConfig('polling'), 2000);

//     return () => {
//       cancelled = true;
//       channel?.unsubscribe();
//       ably?.close();
//       clearInterval(polling);
//       if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
//       if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
//       clearTimeout(nextTimerRef.current);
//       queueRef.current = [];
//       busyRef.current = false;
//       audioRef.current.pause();
//       ttsAudioRef.current?.pause();
//     };
//   }, [token, loadActiveConfig, enqueue, applyPause]);

//   if (!config) return null;
//   if (config.overlayEnabled === false) {
//     return <div style={{ width: '100vw', height: '100vh', background: 'transparent' }} />;
//   }

//   const bg          = config.primaryColor   || '#6366f1';
//   const fg          = config.textColor      || '#ffffff';
//   const borderColor = config.borderColor    || 'rgba(255,255,255,0.15)';
//   const theme       = config.theme          || 'modern';
//   const highlight   = config.highlightColor || '#a5b4fc';
//   const animation   = config.animation      || 'bounce';
//   const customIcon  = config.customIcon     || '';
//   const showTs      = config.showTimestamp  !== false;
//   const timeColor = config.timestampColor || '';

//   const animVariants = {
//     bounce: {
//       initial: { scale: 0.5, opacity: 0, y: 40 },
//       animate: { scale: [0.5, 1.08, 1], opacity: 1, y: 0, transition: { duration: 0.5 } },
//       exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.3 } },
//     },
//     'slide-left': {
//       initial: { x: -80, opacity: 0 },
//       animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
//       exit:    { x: -60, opacity: 0, transition: { duration: 0.3 } },
//     },
//     'slide-right': {
//       initial: { x: 80, opacity: 0 },
//       animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
//       exit:    { x: 60, opacity: 0, transition: { duration: 0.3 } },
//     },
//     fade: {
//       initial: { opacity: 0, y: -12 },
//       animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
//       exit:    { opacity: 0, y: -8,  transition: { duration: 0.3 } },
//     },
//   };

//   const anim = animVariants[animation] || animVariants.bounce;

//   const renderAmountOrItem = (alert, hl, style = {}) => {
//     if (alert?.donationItem?.name) {
//       const qty = alert.donationItem.quantity || 1;
//       return (
//         <span style={style}>
//           {alert.donationItem.emoji || '🎁'} {alert.donationItem.name}{qty > 1 ? ` ×${qty}` : ''}
//         </span>
//       );
//     }
//     return <span style={style}>Rp {Number(alert.amount).toLocaleString('id-ID')}</span>;
//   };

//   const renderInner = () => {
//     const hl = highlight;
//     const monospace = "'Inter'";
//     const scanlineStyle = {
//       position: 'absolute', inset: 0,
//       backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
//       pointerEvents: 'none', zIndex: 1,
//     };
//     const pixelBorder = `2px solid ${hl}`;
//     const dimBorder = `1px solid ${hl}35`;

//     if (isSeasonalTheme(theme)) {
//       return (
//         <SeasonalAlertCard
//           theme={theme}
//           donorName={alert.donorName}
//           timeColor={timeColor}
//           amount={renderAmountOrItem(alert, hl)}
//           message={alert.message}
//           progress={progress}
//           timestamp={showTs && alert.receivedAt ? formatTimestamp(alert.receivedAt) : null}
//         />
//       );
//     }

//     if (theme === 'taptip') {
//       return (
//         <TaptipAlertCard
//           donorName={alert.donorName}
//           amount={renderAmountOrItem(alert, '#fff')}
//           message={alert.message}
//           textColor={fg}
//           amountColor={highlight}
//           timeColor={timeColor}
//           progress={progress}
//           timestamp={showTs && alert.receivedAt ? formatTimestamp(alert.receivedAt) : null}
//           gif={alert.donorGifChoice}
//         />
//       );
//     }

//     if (theme === 'modern') {
//       return (
//         <div 
//           style={{ position: 'relative', overflow: 'hidden', borderRadius: 10 }}
//           className="
//             text-slate-900 dark:text-white 
//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             border border-slate-300
//           "
//         >
//           <div style={scanlineStyle} />
//           <div style={{
//             display: 'flex', alignItems: 'center', justifyContent: 'space-between',
//             background: hl + '18', borderBottom: pixelBorder,
//             padding: '5px 13px', position: 'relative', zIndex: 2,
//           }}>
//             <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
//               {['#ff4444', '#ffaa00', hl].map((c, i) => (
//                 <span key={i} style={{ width: 7, height: 7, background: c, display: 'inline-block', border: '1px solid rgba(255,255,255,0.2)' }} />
//               ))}
//             </div>
//           </div>
//           <div style={{ padding: '10px 13px', position: 'relative', zIndex: 2 }}>
//             <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 0 }}>
//               <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
//                 <div style={{ fontFamily: monospace, fontSize: 20, fontWeight: 500, color: fg, marginBottom: 8 }}>
//                   {alert.donorName}
//                 </div>
//                 {renderAmountOrItem(alert, hl, {
//                   marginLeft: '0px', position: 'relative', top: 1,
//                   fontFamily: monospace, fontSize: 18, fontWeight: 500, color: hl,
//                   marginBottom: 6, textShadow: `0 0 10px ${hl}55`,
//                 })}
//               </div>
//               <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, position: 'relative', top: -6 }}>
//                 {renderIcon(customIcon, 20)}
//               </div>
//             </div>
//             {alert.message && (
//               <div style={{
//                 fontFamily: monospace, fontSize: 18, color: fg, fontWeight: 400, marginTop: 0,
//                 borderRadius: 8, maxWidth: 500, background: 'rgba(255,255,255,0.04)', border: dimBorder,
//                 padding: '5px 8px', lineHeight: 1.4, marginBottom: 6,
//               }}>
//                 {alert.message}
//               </div>
//             )}
//             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
//               {showTs && alert?.receivedAt
//                 ? <div style={{ fontFamily: monospace, fontSize: 14, color: timeColor || 'rgba(255,255,255,0.35)', letterSpacing: '0.05em' }}>
//                     {formatTimestamp(alert.receivedAt)}
//                   </div>
//                 : <div />}
//               <div style={{ display: 'flex', gap: 2 }}>
//                 {Array.from({ length: 8 }).map((_, i) => (
//                   <span key={i} style={{ width: 6, height: 6, display: 'inline-block', background: i < Math.round(progress / 12.5) ? (config.progressBarColor || hl) : hl + '22' }} />
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (theme === 'gifCard') {
//       return (
//         <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
//           <div style={{ width: '100%', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, overflow: 'hidden' }}>
//             {customIcon?.startsWith('http') || customIcon?.startsWith('/') ? (
//               <img src={customIcon} alt="icon" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', marginLeft: -6 }} />
//             ) : (
//               <span style={{ fontSize: 72, lineHeight: 1 }}>{customIcon || '💜'}</span>
//             )}
//           </div>
//           <div style={{ padding: '10px 0px', display: 'flex', textAlign: 'center', flexDirection: 'column', alignItems: 'center', gap: 7, width: '100%' }}>
//             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, width: 'max-content', fontWeight: 500, color: fg, borderBottom: `1px solid ${highlight}25` }}>
//                 {alert.donorName} mengirim
//               </div>
//               {renderAmountOrItem(alert, hl, {
//                 fontFamily: "'Inter', sans-serif", fontSize: 20, marginLeft: 5, fontWeight: 500,
//                 color: highlight, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${highlight}55`,
//               })}
//             </div>
//             {alert.message && (
//               <div style={{
//                 fontFamily: "'Inter', sans-serif", fontSize: 18, color: fg, fontWeight: 400,
//                 minWidth: 400, borderRadius: 12, maxWidth: 500, background: bg,
//                 border: `1px solid ${highlight}25`, padding: '5px 8px', lineHeight: 1.5,
//               }}>
//                 {alert.message}
//               </div>
//             )}
//             <div style={{ height: 3, background: highlight + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (theme === 'smooth') {
//       return (
//          <div
//           className="
//             text-slate-900 dark:text-white 
//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             border border-slate-300
//             rounded-xl
//           "
//           style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}
//         >
//           <div style={{ justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
//             <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//               <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', alignItems: 'center', fontSize: 20, fontWeight: 500, color: fg, position: 'relative' }}>
//                 {alert.donorName}
//               </div>
//             </div>
//           </div>
//           <div style={{ height: 1, background: hl + '25', borderRadius: 99 }} />
//           {renderAmountOrItem(alert, hl, { fontSize: 18, padding: '0px 3px', fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, marginLeft: '-3px' })}
//           {alert.message && (
//             <div style={{ fontSize: 18, color: fg, maxWidth: 500, fontWeight: 400, borderRadius: 10, lineHeight: 1.5 }}>
//               {alert.message}
//             </div>
//           )}
//           {showTs && alert?.receivedAt && (
//             <div style={{ fontSize: 14, color: timeColor || fg, opacity: timeColor ? 1 : 0.7, right: 0, fontWeight: 400, letterSpacing: '0.04em' }}>
//               {formatTimestamp(alert.receivedAt)}
//             </div>
//           )}
//           <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden' }}>
//             <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, borderRadius: 99, transition: 'width 50ms linear' }} />
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div style={{ position: 'relative', overflow: 'hidden' }}>
//         <div style={scanlineStyle} />
//         <div style={{ padding: '10px 6px', position: 'relative', zIndex: 2 }}>
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
//             {renderAmountOrItem(alert, hl, { fontFamily: monospace, fontSize: 20, fontWeight: 500, color: hl, textShadow: `0 0 8px ${hl}50`, marginLeft: '-3px' })}
//           </div>
//           <div style={{ fontFamily: monospace, fontSize: 20, fontWeight: 500, color: fg, marginBottom: 3, borderBottom: `1px solid ${hl}20`, paddingBottom: 5 }}>
//             {alert.donorName}
//           </div>
//           {alert.message && (
//             <div style={{ fontFamily: monospace, fontSize: 18, color: fg, lineHeight: 1.4, marginBottom: 4, maxWidth: 500 }}>
//               {alert.message}
//             </div>
//           )}
//           <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//             {showTs && alert?.receivedAt
//               ? <div style={{ fontFamily: monospace, fontSize: 14, color: timeColor || 'rgba(255,255,255,0.35)' }}>{formatTimestamp(alert.receivedAt)}</div>
//               : <div />}
//           </div>
//           <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', marginTop: 6 }}>
//             <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
//           </div>
//         </div>
//       </div>
//     );
//   };

//   if (!config) return (
//     <div style={{
//       width: '100vw', height: '100vh', position: 'relative', display: 'flex', flexDirection: 'column',
//       alignItems: 'center', justifyContent: 'center', background: 'transparent', gap: 12,
//       color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace',
//     }}>
//       <span style={{ fontSize: 32 }}>📶</span>
//       <span style={{ fontSize: 13 }}>Menghubungkan...</span>
//     </div>
//   );

//   return (
//     <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', overflow: 'hidden' }}>
//       <AnimatePresence>
//         {alert && (
//           <motion.div
//             key={alert.receivedAt || Date.now()}
//             initial={anim.initial}
//             animate={anim.animate}
//             exit={anim.exit}
//             style={{
//               backgroundColor: theme === 'gifCard' ? 'transparent' : bg,
//               color: fg, position: 'relative', padding: 6,
//               width: theme === 'gifCard' ? '500px' : 'max-content',
//               minWidth: theme === 'gifCard' ? undefined : 320,
//               maxWidth: theme === 'gifCard' ? undefined : 460,
//               borderRadius: 20,
//               border: theme === 'gifCard' ? 'none' : `1px solid ${borderColor}`,
//               boxShadow: theme === 'gifCard' ? 'none' : '0 16px 40px rgba(0,0,0,0.55)',
//               overflow: theme === 'gifCard' ? 'visible' : 'hidden',
//               fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif",
//               ...(isSeasonalTheme(theme) ? SEASONAL_WRAPPER_STYLE : {}),
//               ...(theme === 'taptip' ? TAPTIP_WRAPPER_STYLE : {}),
//             }}
//           >
//             {alert.donorGifChoice && theme !== 'taptip' && (
//               <img
//                 src={alert.donorGifChoice}
//                 alt=""
//                 style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25, pointerEvents: 'none', zIndex: 0, borderRadius: 20 }}
//               />
//             )}
//             <div style={{ position: 'relative', zIndex: 1 }}>{renderInner()}</div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// export default OverlayAlert;

import * as Ably from 'ably';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useObsLive } from '../hooks/useObsLive'; // di bagian import
import { TaptipAlertCard, TAPTIP_WRAPPER_STYLE } from '../components/taptiptupAlertCard';
import { SeasonalAlertCard, SEASONAL_WRAPPER_STYLE, isSeasonalTheme } from '../components/seasonalThemes';
import { stripLinks } from '../lib/antiLink';

const API_BASE = 'https://server-taptiptup.web.id';

const formatTimestamp = (date) => {
  const d = date ? new Date(date) : new Date();
  return d.toLocaleTimeString('id-ID', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  });
};

const renderIcon = (customIcon, size = 20) => {
  if (!customIcon) return '🤑';
  if (customIcon.startsWith('http') || customIcon.startsWith('/')) {
    return <img src={customIcon} alt="icon" style={{ width: size, height: size, objectFit: 'contain', borderRadius: 0 }} />;
  }
  return customIcon;
};

const getAlertDuration = (config) => (Number(config?.alertBaseDuration) || 12) * 1000;

const OverlayAlert = () => {
  const { token } = useParams();
  useObsLive(token, API_BASE);
  const [alert, setAlert]       = useState(null);
  const [config, setConfig]     = useState(null);
  const [progress, setProgress] = useState(100);


  const configRef           = useRef(null);
  const progressIntervalRef = useRef(null);
  const queueRef     = useRef([]);        // donasi yang menunggu giliran
  const busyRef      = useRef(false);     // true selama ada yang tayang
  const seenIdsRef   = useRef(new Set()); // cegah kiriman ganda
  const nextTimerRef = useRef(null);
  const audioRef     = useRef(null);
  if (!audioRef.current) audioRef.current = new Audio();
  const dismissTimerRef     = useRef(null);
  const pausedRef           = useRef(false);
  const ttsAudioRef         = useRef(null);
  const playNextRef         = useRef(null);

  // Pause / lanjut: hentikan durasi, suara, dan antrean
  const applyPause = useCallback((paused) => {
    if (pausedRef.current === paused) return;
    pausedRef.current = paused;
    [audioRef.current, ttsAudioRef.current].forEach((a) => {
      if (!a) return;
      if (paused) a.pause();
      else if (a.src && !a.ended) a.play().catch(() => {});
    });
    if (!paused && !busyRef.current) playNextRef.current?.();
  }, []);

  const speakDonation = useCallback(async (donation) => {
    const config = configRef.current;
    if (!config) return Promise.resolve();

    const text = `${donation.donorName || 'Seseorang'} mengirimkan Rp ${Number(donation.amount).toLocaleString('id-ID')}. ${donation.message || ''}`;

    // batas waktu supaya antrian tidak macet kalau server TTS lambat
    const controller = new AbortController();
    const ttsTimeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(`${API_BASE}/api/overlay/tts/speak`, {
        signal: controller.signal,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, rate: 1.35, voiceName: 'id-ID-GadisNeural' }),
      });
      if (!res.ok) throw new Error('TTS gagal');

      const blob = await res.blob();
      clearTimeout(ttsTimeout);
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.volume = config.ttsEnabled ? (config.ttsVolume || 1.0) : 0;

      ttsAudioRef.current = audio;

      return new Promise((resolve) => {
        audio.onended = () => { URL.revokeObjectURL(url); resolve(); };
        audio.onerror = () => { URL.revokeObjectURL(url); resolve(); };
        // kalau sedang di-pause, diputar saat dilanjutkan
        if (!pausedRef.current) audio.play().catch(() => resolve());
      });
    } catch (err) {
      console.error('[TTS]', err);
      return Promise.resolve();
    }
  }, []);

  const loadActiveConfig = useCallback(async (source = 'initial') => {
    try {
      const timestamp = Date.now();
      const resA = await axios.get(`${API_BASE}/api/overlay/config/${token}?slot=A&t=${timestamp}`);
      const activeSlot = resA.data?.activeSlot || 'A';
      console.log(`[Overlay] Active Slot terdeteksi: ${activeSlot} (from ${source})`);

      let finalConfig;
      if (activeSlot === 'A') {
        finalConfig = resA.data;
      } else {
        const resB = await axios.get(`${API_BASE}/api/overlay/config/${token}?slot=${activeSlot}&t=${timestamp}`);
        finalConfig = resB.data;
      }
      applyPause(!!resA.data?.alertPaused);
      setConfig(finalConfig);
      configRef.current = finalConfig;
    } catch (err) {
      console.error('[Overlay] Failed to load config:', err);
    }
  }, [token, applyPause]);

  useEffect(() => {
    if (!token) return;
    loadActiveConfig('initial');
  }, [token, loadActiveConfig]);

  const showDonation = useCallback(async (data, done) => {
    // Anti Link: link di pesan dihapus sebelum tampil dan sebelum dibacakan TTS
    const message = configRef.current?.antiLinkAlert ? stripLinks(data.message) : data.message;
    const donationWithTime = { ...data, message, receivedAt: data.receivedAt || new Date().toISOString() };
    setAlert(donationWithTime);
    setProgress(100);

    let soundToPlay = null;
    const config = configRef.current;
    if (config?.soundTiers?.length) {
      const sorted = [...config.soundTiers].sort((a, b) => b.minAmount - a.minAmount);
      for (const tier of sorted) {
        if (Number(data.amount) >= tier.minAmount &&
            (tier.maxAmount === null || Number(data.amount) <= tier.maxAmount)) {
          soundToPlay = tier.soundUrl;
          break;
        }
      }
    }
    if (!soundToPlay && data.voiceUrl) soundToPlay = data.voiceUrl;
    if (!soundToPlay && config?.soundUrl) soundToPlay = config.soundUrl;

    if (soundToPlay && audioRef.current) {
      audioRef.current.src = soundToPlay;
      audioRef.current.play().catch(() => {});
    }

    const ttsPromise = speakDonation(donationWithTime);
    const baseDurationMs = getAlertDuration(config);

    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);

    let elapsed = 0;
    let last = Date.now();
    progressIntervalRef.current = setInterval(async () => {
      const now = Date.now();
      if (!pausedRef.current) elapsed += now - last; // waktu pause tidak dihitung
      last = now;
      setProgress(Math.max(0, 100 - (elapsed / baseDurationMs) * 100));
      if (elapsed < baseDurationMs) return;

      clearInterval(progressIntervalRef.current);
      await ttsPromise;
      setAlert(null);
      setProgress(100);
      nextTimerRef.current = setTimeout(done, 600); // tunggu animasi keluar
    }, 50);
  }, [speakDonation]);

  // ==================== ANTRIAN ====================
  const playNext = useCallback(() => {
    if (pausedRef.current) { busyRef.current = false; return; } // tahan antrean
    const data = queueRef.current.shift();
    if (!data) { busyRef.current = false; return; }
    busyRef.current = true;
    showDonation(data, playNext);
  }, [showDonation]);
  playNextRef.current = playNext;

  const enqueue = useCallback((data) => {
    if (configRef.current?.overlayEnabled === false) return;
    if (data._queueId) {
      if (seenIdsRef.current.has(data._queueId)) return;
      seenIdsRef.current.add(data._queueId);
    }
    queueRef.current.push(data);
    if (!busyRef.current) playNext();
  }, [playNext]);

  // ==================== ABLY CONNECTION (ganti Socket.io) ====================
  useEffect(() => {
    if (!token) return;

    let ably;
    let channel;
    let cancelled = false;

    async function init() {
      await loadActiveConfig('init');
      if (cancelled) return;

      try {
        const res = await fetch(`${API_BASE}/api/overlay/pending-queue/${token}?events=new-donation`);
        const data = await res.json();
        if (!cancelled && Array.isArray(data.items)) {
          data.items.forEach((item) => enqueue(item.data));
        }
      } catch (err) {
        console.error('[Overlay] Gagal ambil pending-queue:', err);
      }

      if (cancelled) return;
      ably = new Ably.Realtime({ authUrl: `${API_BASE}/api/overlay/ably-token?token=${token}` });
      channel = ably.channels.get(token);

      channel.subscribe('new-donation', (message) => enqueue(message.data));
      channel.subscribe('overlay-control', ({ data }) => {
        if (data.target === 'alert') applyPause(data.paused);
      });
      channel.subscribe('settings-updated', () => loadActiveConfig('realtime'));
      ably.connection.on('connected', () => loadActiveConfig('reconnect'));
    }

    init();

    const polling = setInterval(() => loadActiveConfig('polling'), 2000);

    return () => {
      cancelled = true;
      channel?.unsubscribe();
      ably?.close();
      clearInterval(polling);
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
      clearTimeout(nextTimerRef.current);
      queueRef.current = [];
      busyRef.current = false;
      audioRef.current.pause();
      ttsAudioRef.current?.pause();
    };
  }, [token, loadActiveConfig, enqueue, applyPause]);

  if (!config) return null;
  if (config.overlayEnabled === false) {
    return <div style={{ width: '100vw', height: '100vh', background: 'transparent' }} />;
  }

  const bg          = config.primaryColor   || '#6366f1';
  const fg          = config.textColor      || '#ffffff';
  const borderColor = config.borderColor    || 'rgba(255,255,255,0.15)';
  const theme       = config.theme          || 'modern';
  const highlight   = config.highlightColor || '#a5b4fc';
  const animation   = config.animation      || 'bounce';
  const customIcon  = config.customIcon     || '';
  const showTs      = config.showTimestamp  !== false;
  const timeColor = config.timestampColor || '';

  const animVariants = {
    bounce: {
      initial: { scale: 0.5, opacity: 0, y: 40 },
      animate: { scale: [0.5, 1.08, 1], opacity: 1, y: 0, transition: { duration: 0.5 } },
      exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.3 } },
    },
    'slide-left': {
      initial: { x: -80, opacity: 0 },
      animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
      exit:    { x: -60, opacity: 0, transition: { duration: 0.3 } },
    },
    'slide-right': {
      initial: { x: 80, opacity: 0 },
      animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
      exit:    { x: 60, opacity: 0, transition: { duration: 0.3 } },
    },
    fade: {
      initial: { opacity: 0, y: -12 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
      exit:    { opacity: 0, y: -8,  transition: { duration: 0.3 } },
    },
  };

  const anim = animVariants[animation] || animVariants.bounce;

  const renderAmountOrItem = (alert, hl, style = {}) => {
    if (alert?.donationItem?.name) {
      const qty = alert.donationItem.quantity || 1;
      return (
        <span style={style}>
          {alert.donationItem.gif ? '' : `${alert.donationItem.emoji || '🎁'} `}
          {alert.donationItem.name}{qty > 1 ? ` ×${qty}` : ''}
        </span>
      );
    }
    return <span style={style}>Rp {Number(alert.amount).toLocaleString('id-ID')}</span>;
  };

  const renderInner = () => {
    const hl = highlight;
    const monospace = "'Inter'";
    const scanlineStyle = {
      position: 'absolute', inset: 0,
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
      pointerEvents: 'none', zIndex: 1,
    };
    const pixelBorder = `2px solid ${hl}`;
    const dimBorder = `1px solid ${hl}35`;

    if (isSeasonalTheme(theme)) {
      return (
        <SeasonalAlertCard
          theme={theme}
          donorName={alert.donorName}
          timeColor={timeColor}
          amount={renderAmountOrItem(alert, hl)}
          message={alert.message}
          progress={progress}
          timestamp={showTs && alert.receivedAt ? formatTimestamp(alert.receivedAt) : null}
        />
      );
    }

    if (theme === 'taptip') {
      return (
        <TaptipAlertCard
          donorName={alert.donorName}
          amount={renderAmountOrItem(alert, '#fff')}
          message={alert.message}
          textColor={fg}
          amountColor={highlight}
          timeColor={timeColor}
          progress={progress}
          timestamp={showTs && alert.receivedAt ? formatTimestamp(alert.receivedAt) : null}
          gif={alert.donorGifChoice}
        />
      );
    }

    if (theme === 'modern') {
      return (
        <div 
          style={{ position: 'relative', overflow: 'hidden', borderRadius: 10 }}
          className="
            text-slate-900 dark:text-white 
            -translate-y-[3px] translate-x-[-3px]
            [box-shadow:4px_6px_0_#f1f5f9]
            dark:[box-shadow:4px_4px_0_#99a3b1]
            border border-slate-300
          "
        >
          <div style={scanlineStyle} />
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: hl + '18', borderBottom: pixelBorder,
            padding: '5px 13px', position: 'relative', zIndex: 2,
          }}>
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              {['#ff4444', '#ffaa00', hl].map((c, i) => (
                <span key={i} style={{ width: 7, height: 7, background: c, display: 'inline-block', border: '1px solid rgba(255,255,255,0.2)' }} />
              ))}
            </div>
          </div>
          <div style={{ padding: '10px 13px', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 0 }}>
              <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
                <div style={{ fontFamily: monospace, fontSize: 20, fontWeight: 500, color: fg, marginBottom: 8 }}>
                  {alert.donorName}
                </div>
                {renderAmountOrItem(alert, hl, {
                  marginLeft: '0px', position: 'relative', top: 1,
                  fontFamily: monospace, fontSize: 18, fontWeight: 500, color: hl,
                  marginBottom: 6, textShadow: `0 0 10px ${hl}55`,
                })}
              </div>
              <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, position: 'relative', top: -6 }}>
                {renderIcon(customIcon, 20)}
              </div>
            </div>
            {alert.message && (
              <div style={{
                fontFamily: monospace, fontSize: 18, color: fg, fontWeight: 400, marginTop: 0,
                borderRadius: 8, maxWidth: 500, background: 'rgba(255,255,255,0.04)', border: dimBorder,
                padding: '5px 8px', lineHeight: 1.4, marginBottom: 6,
              }}>
                {alert.message}
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
              {showTs && alert?.receivedAt
                ? <div style={{ fontFamily: monospace, fontSize: 14, color: timeColor || 'rgba(255,255,255,0.35)', letterSpacing: '0.05em' }}>
                    {formatTimestamp(alert.receivedAt)}
                  </div>
                : <div />}
              <div style={{ display: 'flex', gap: 2 }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} style={{ width: 6, height: 6, display: 'inline-block', background: i < Math.round(progress / 12.5) ? (config.progressBarColor || hl) : hl + '22' }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (theme === 'gifCard') {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <div style={{ width: '100%', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, overflow: 'hidden' }}>
            {alert.donationItem?.gif || customIcon?.startsWith('http') || customIcon?.startsWith('/') ? (
              <img
                src={alert.donationItem?.gif || customIcon}
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', marginLeft: -6 }}
              />
            ) : (
              <span style={{ fontSize: 72, lineHeight: 1 }}>{customIcon || '💜'}</span>
            )}
          </div>
          <div style={{ padding: '10px 0px', display: 'flex', textAlign: 'center', flexDirection: 'column', alignItems: 'center', gap: 7, width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, width: 'max-content', fontWeight: 500, color: fg, borderBottom: `1px solid ${highlight}25` }}>
                {alert.donorName} mengirim
              </div>
              {renderAmountOrItem(alert, hl, {
                fontFamily: "'Inter', sans-serif", fontSize: 20, marginLeft: 5, fontWeight: 500,
                color: highlight, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${highlight}55`,
              })}
            </div>
            {alert.message && (
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 18, color: fg, fontWeight: 400,
                minWidth: 400, borderRadius: 12, maxWidth: 500, background: bg,
                border: `1px solid ${highlight}25`, padding: '5px 8px', lineHeight: 1.5,
              }}>
                {alert.message}
              </div>
            )}
            <div style={{ height: 3, background: highlight + '20', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
            </div>
          </div>
        </div>
      );
    }

    if (theme === 'smooth') {
      return (
         <div
          className="
            text-slate-900 dark:text-white 
            -translate-y-[3px] translate-x-[-3px]
            [box-shadow:4px_6px_0_#f1f5f9]
            dark:[box-shadow:4px_4px_0_#99a3b1]
            border border-slate-300
            rounded-xl
          "
          style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          <div style={{ justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', alignItems: 'center', fontSize: 20, fontWeight: 500, color: fg, position: 'relative' }}>
                {alert.donorName}
              </div>
            </div>
          </div>
          <div style={{ height: 1, background: hl + '25', borderRadius: 99 }} />
          {renderAmountOrItem(alert, hl, { fontSize: 18, padding: '0px 3px', fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, marginLeft: '-3px' })}
          {alert.message && (
            <div style={{ fontSize: 18, color: fg, maxWidth: 500, fontWeight: 400, borderRadius: 10, lineHeight: 1.5 }}>
              {alert.message}
            </div>
          )}
          {showTs && alert?.receivedAt && (
            <div style={{ fontSize: 14, color: timeColor || fg, opacity: timeColor ? 1 : 0.7, right: 0, fontWeight: 400, letterSpacing: '0.04em' }}>
              {formatTimestamp(alert.receivedAt)}
            </div>
          )}
          <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, borderRadius: 99, transition: 'width 50ms linear' }} />
          </div>
        </div>
      );
    }

    return (
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={scanlineStyle} />
        <div style={{ padding: '10px 6px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
            {renderAmountOrItem(alert, hl, { fontFamily: monospace, fontSize: 20, fontWeight: 500, color: hl, textShadow: `0 0 8px ${hl}50`, marginLeft: '-3px' })}
          </div>
          <div style={{ fontFamily: monospace, fontSize: 20, fontWeight: 500, color: fg, marginBottom: 3, borderBottom: `1px solid ${hl}20`, paddingBottom: 5 }}>
            {alert.donorName}
          </div>
          {alert.message && (
            <div style={{ fontFamily: monospace, fontSize: 18, color: fg, lineHeight: 1.4, marginBottom: 4, maxWidth: 500 }}>
              {alert.message}
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {showTs && alert?.receivedAt
              ? <div style={{ fontFamily: monospace, fontSize: 14, color: timeColor || 'rgba(255,255,255,0.35)' }}>{formatTimestamp(alert.receivedAt)}</div>
              : <div />}
          </div>
          <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', marginTop: 6 }}>
            <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
          </div>
        </div>
      </div>
    );
  };

  if (!config) return (
    <div style={{
      width: '100vw', height: '100vh', position: 'relative', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', background: 'transparent', gap: 12,
      color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace',
    }}>
      <span style={{ fontSize: 32 }}>📶</span>
      <span style={{ fontSize: 13 }}>Menghubungkan...</span>
    </div>
  );

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', overflow: 'hidden' }}>
      <AnimatePresence>
        {alert && (
          <motion.div
            key={alert.receivedAt || Date.now()}
            initial={anim.initial}
            animate={anim.animate}
            exit={anim.exit}
            style={{
              backgroundColor: theme === 'gifCard' ? 'transparent' : bg,
              color: fg, position: 'relative', padding: 6,
              width: theme === 'gifCard' ? '500px' : 'max-content',
              minWidth: theme === 'gifCard' ? undefined : 320,
              maxWidth: theme === 'gifCard' ? undefined : 460,
              borderRadius: 20,
              border: theme === 'gifCard' ? 'none' : `1px solid ${borderColor}`,
              boxShadow: theme === 'gifCard' ? 'none' : '0 16px 40px rgba(0,0,0,0.55)',
              overflow: theme === 'gifCard' ? 'visible' : 'hidden',
              fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif",
              ...(isSeasonalTheme(theme) ? SEASONAL_WRAPPER_STYLE : {}),
              ...(theme === 'taptip' ? TAPTIP_WRAPPER_STYLE : {}),
            }}
          >
            {alert.donorGifChoice && theme !== 'taptip' && (
              <img
                src={alert.donorGifChoice}
                alt=""
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25, pointerEvents: 'none', zIndex: 0, borderRadius: 20 }}
              />
            )}
            <div style={{ position: 'relative', zIndex: 1 }}>
              {alert.donationItem?.gif && theme !== 'gifCard' && (
                <img
                  src={alert.donationItem.gif}
                  alt={alert.donationItem.name}
                  style={{ display: 'block', width: 140, height: 140, objectFit: 'contain', margin: '4px auto 10px' }}
                />
              )}
              {renderInner()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OverlayAlert;