// import * as Ably from 'ably';
// import axios from 'axios';
// import { AnimatePresence, motion } from 'framer-motion';
// import { useCallback, useEffect, useRef, useState } from 'react';
// import { useObsLive } from '../hooks/useObsLive'; // di bagian import
// import { useParams } from 'react-router-dom';
// import { SeasonalAlertCard, SEASONAL_WRAPPER_STYLE, isSeasonalTheme } from '../components/seasonalThemes';
// import { TaptipAlertCard, TAPTIP_WRAPPER_STYLE } from '../components/taptiptupAlertCard';

// const API_URL = 'https://server-taptiptup.web.id';

// const isTikTokUrl = (url) => !!url && /tiktok\.com/i.test(url);


// const extractTikTokVideoId = (url) => {
//   if (!url) return null;
//   const match = url.match(/tiktok\.com\/@[\w.]+\/video\/(\d+)/);
//   return match ? match[1] : null;
// };
// const getTikTokEmbedUrl = (url) => {
//   const videoId = extractTikTokVideoId(url);
//   if (!videoId) return null;
//   return `https://www.tiktok.com/embed/v2/${videoId}?autoplay=1&loop=1&muted=1`;
// };

// const isYouTubeLiveUrl = (url) => !!url && /youtube\.com\/live\//i.test(url);

// const getYouTubeEmbedUrl = (url, startSeconds = 0) => {
//   if (!url) return null;
//   if (url.includes('youtube.com/embed/') || url.includes('youtube-nocookie.com/embed/')) {
//     if (isYouTubeLiveUrl(url)) return url;
//     if (startSeconds > 0 && !url.includes('&start=')) {
//       return url + (url.includes('?') ? '&' : '?') + `start=${Math.floor(startSeconds)}`;
//     }
//     return url;
//   }
//   const liveMatch = url.match(/youtube\.com\/live\/([\w-]+)/);
//   if (liveMatch) return `https://www.youtube.com/embed/${liveMatch[1]}?autoplay=1&mute=0&controls=0`;

//   const start = startSeconds > 0 ? `&start=${Math.floor(startSeconds)}` : '';
//   const watchMatch = url.match(/youtube\.com\/watch\?v=([\w-]+)/);
//   if (watchMatch) {
//     const id = watchMatch[1];
//     return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0${start}`;
//   }
//   const shortMatch = url.match(/youtu\.be\/([\w-]+)/);
//   if (shortMatch) {
//     const id = shortMatch[1];
//     return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0${start}`;
//   }
//   const shortsMatch = url.match(/youtube\.com\/shorts\/([\w-]+)/);
//   if (shortsMatch) {
//     const id = shortsMatch[1];
//     return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0${start}`;
//   }
//   return null;
// };

// const detectMediaType = (url, mediaType) => {
//   if (!url) return null;
//   if (url.includes('youtube.com/embed/') || url.includes('youtube-nocookie.com/embed/')) return 'youtube';
//   if (
//     url.match(/youtube\.com\/watch\?v=/) || url.match(/youtu\.be\//) ||
//     url.match(/youtube\.com\/shorts\//) || url.match(/youtube\.com\/live\//)
//   ) return 'youtube';
//   if (isTikTokUrl(url)) return 'tiktok';
//   if (mediaType === 'video') return 'video';
//   if (mediaType === 'image') return 'image';
//   if (/\.(mp4|webm|mov|ogg)$/i.test(url)) return 'video';
//   if (/\.(jpg|jpeg|png|gif|webp)$/i.test(url)) return 'image';
//   return 'image';
// };

// // ==================== YOUTUBE PLAYER (deteksi video selesai) ====================
// let youTubeApiPromise;
// const loadYouTubeApi = () => {
//   if (window.YT?.Player) return Promise.resolve(window.YT);
//   if (youTubeApiPromise) return youTubeApiPromise;
//   youTubeApiPromise = new Promise((resolve) => {
//     const previous = window.onYouTubeIframeAPIReady;
//     window.onYouTubeIframeAPIReady = () => { previous?.(); resolve(window.YT); };
//     const script = document.createElement('script');
//     script.src = 'https://www.youtube.com/iframe_api';
//     document.head.appendChild(script);
//   });
//   return youTubeApiPromise;
// };

// const YouTubePlayer = ({ src, start = 0, paused, onEnded, onProgress, onError }) => {
//   const containerRef = useRef(null);
//   const playerRef = useRef(null);
//   const pausedRef = useRef(paused);
//   pausedRef.current = paused;

//   useEffect(() => {
//     if (paused) playerRef.current?.pauseVideo?.();
//     else playerRef.current?.playVideo?.();
//   }, [paused]);
//   const callbacksRef = useRef({});
//   callbacksRef.current = { onEnded, onProgress, onError };

//   useEffect(() => {
//     let player;
//     let ticker;
//     let cancelled = false;

//     // iframe dibuat manual supaya tidak bentrok dengan render React
//     const iframe = document.createElement('iframe');
//     const url = new URL(src);
//     url.searchParams.delete('loop');       
//     url.searchParams.delete('playlist');
//     url.searchParams.set('enablejsapi', '1');
//     url.searchParams.set('origin', window.location.origin);
//     iframe.src = url.toString();
//     iframe.allow = 'autoplay; encrypted-media';
//     iframe.style.cssText = 'display:block;border:none;width:100%;height:100%';
//     containerRef.current.appendChild(iframe);

//     loadYouTubeApi().then((YT) => {
//       if (cancelled) return;
//       player = new YT.Player(iframe, {
//         events: {
//           onReady: () => {
//             playerRef.current = player;
//             if (pausedRef.current) player.pauseVideo();
//           },
//           onError: () => callbacksRef.current.onError?.(),
//           onStateChange: (e) => {
//             // autoplay bisa mulai belakangan, tahan lagi kalau sedang pause
//             if (e.data === YT.PlayerState.PLAYING && pausedRef.current) player.pauseVideo();
//             if (e.data === YT.PlayerState.ENDED) callbacksRef.current.onEnded?.();
//           },
//         },
//       });
//       ticker = setInterval(() => {
//         const total = player.getDuration?.();
//         const current = player.getCurrentTime?.();
//         if (total > start && current >= start) {
//           callbacksRef.current.onProgress?.(((total - current) / (total - start)) * 100);
//         }
//       }, 250);
//     });

//     return () => {
//       cancelled = true;
//       clearInterval(ticker);
//       playerRef.current = null;
//       player?.destroy?.();
//       iframe.remove();
//     };
//   }, [src, start]);

//   return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
// };

// const calculateMediaShareDuration = (config, amount) => {
//   if (!config || !amount || amount <= 0) return 15000;
//   const perAmount = Number(config.mediaShareExtraPerAmount) || 10000;
//   const seconds = Number(config.mediaShareExtraDuration ?? 10);
//   // minimal dihitung 1 kelipatan supaya donasi kecil tidak langsung tertutup
//   const units = Math.max(1, Math.floor(amount / perAmount));
//   return units * seconds * 1000;
// };

// const renderAmountOrItem = (alert, hl, style = {}) => {
//   if (alert?.donationItem?.name) {
//     const qty = alert.donationItem.quantity || 1;
//     return <span style={style}>{alert.donationItem.emoji || '🎁'} {alert.donationItem.name}{qty > 1 ? ` ×${qty}` : ''}</span>;
//   }
//   return <span style={style}>Rp {Number(alert.amount).toLocaleString('id-ID')}</span>;
// };

// const MediaShareOverlay = () => {
//   const { token } = useParams();
//   useObsLive(token, API_URL); // di file ini namanya API_URL
//   const videoRef = useRef(null);

//   const [alert, setAlert]       = useState(null);
//   const [config, setConfig]     = useState(null);
//   const [progress, setProgress] = useState(100);
//   const [mediaError, setMediaError] = useState(false);

//   const audioRef            = useRef(null);
//   const configRef           = useRef(null);
//   const progressIntervalRef = useRef(null);
//   const dismissTimerRef     = useRef(null);
//   const alertIdRef          = useRef(0);
//   const videoRemainingRef   = useRef(100); // sisa video dalam persen
//   const queueRef            = useRef([]);    // donasi yang menunggu giliran
//   const busyRef             = useRef(false); // true selama ada yang tayang
//   const nextTimerRef        = useRef(null);
//   const errorTimerRef       = useRef(null);
//   const seenIdsRef          = useRef(new Set());
//   const [paused, setPaused] = useState(false);
//   const pausedRef           = useRef(false);
//   const playNextRef         = useRef(null);
//   const boxRef              = useRef(null);

//   const applyPause = useCallback((next) => {
//     if (pausedRef.current === next) return;
//     pausedRef.current = next;
//     setPaused(next);
//     if (!next && !busyRef.current) playNextRef.current?.();
//   }, []);

//   // Pause / lanjut video dan suara yang sedang tayang
//   useEffect(() => {
//     const media = [audioRef.current, ...(boxRef.current?.querySelectorAll('video') || [])];
//     media.forEach((m) => {
//       if (!m) return;
//       if (paused) m.pause();
//       else if (m.getAttribute('src') && !m.ended) m.play().catch(() => {});
//     });
//   }, [paused]);

//   const loadActiveConfig = useCallback(async (source = 'initial') => {
//     try {
//       const timestamp = Date.now();
//       const resA = await axios.get(`${API_URL}/api/overlay/config/${token}?slot=A&t=${timestamp}`);
//       const activeSlot = resA.data?.activeSlot || 'A';
//       console.log(`[MediaShare] Active Slot: ${activeSlot} (from ${source})`);

//       let finalConfig;
//       if (activeSlot === 'A') {
//         finalConfig = resA.data;
//       } else {
//         const resB = await axios.get(`${API_URL}/api/overlay/config/${token}?slot=${activeSlot}&t=${timestamp}`);
//         finalConfig = resB.data;
//       }
//       applyPause(!!resA.data?.mediasharePaused);
//       setConfig(finalConfig);
//       configRef.current = finalConfig;
//     } catch (err) {
//       console.error('[MediaShare] Failed to load config:', err);
//     }
//   }, [token, applyPause]);

//   useEffect(() => {
//     if (!token) return;
//     loadActiveConfig('initial');
//   }, [token, loadActiveConfig]);

//   // Tampilkan donasi berikutnya di antrean
//   const playNext = useCallback(() => {
//     if (configRef.current?.overlayEnabled === false) queueRef.current = [];
//     if (pausedRef.current) { busyRef.current = false; return; } // tahan antrean
//     const data = queueRef.current.shift();
//     if (!data) {
//       busyRef.current = false;
//       return;
//     }
//     busyRef.current = true;

//     const id = ++alertIdRef.current;
//     videoRemainingRef.current = 100;
//     setAlert({ ...data, _alertId: id });
//     setProgress(100);
//     setMediaError(false);

//     // video diblokir cukup tampil sebentar supaya tidak menahan antrean
//     const paid = calculateMediaShareDuration(configRef.current, Number(data.amount));
//     const duration = data.videoBlocked ? Math.min(paid, 10000) : paid;

//     let elapsed = 0;
//     let last = Date.now();
//     progressIntervalRef.current = setInterval(() => {
//       const now = Date.now();
//       if (!pausedRef.current) elapsed += now - last; // waktu pause tidak dihitung
//       last = now;
//       const paidRemaining = Math.max(0, 100 - (elapsed / duration) * 100);
//       // bar mengikuti mana yang habis duluan: durasi donasi atau videonya
//       setProgress(Math.min(paidRemaining, videoRemainingRef.current));
//       // batas maksimal sesuai nominal; video yang lebih pendek menutup lebih dulu
//       if (elapsed >= duration) closeAlert(id);
//     }, 40);
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps

//   // Tutup yang sedang tayang lalu lanjut. `id` mencegah video lama menutup donasi baru.
//   const closeAlert = useCallback((id) => {
//     if (id !== alertIdRef.current || !busyRef.current) return;
//     alertIdRef.current += 1; // abaikan event susulan dari video ini
//     clearInterval(progressIntervalRef.current);
//     clearTimeout(dismissTimerRef.current);
//     clearTimeout(errorTimerRef.current);
//     audioRef.current?.pause();
//     setAlert(null);
//     nextTimerRef.current = setTimeout(playNext, 600); // tunggu animasi keluar
//   }, [playNext]);
//   playNextRef.current = playNext;

//   const handleMediaDonation = useCallback((data) => {
//     console.log(`[MediaShare] 📥 Media Donation Diterima!`, data.donorName, 'Rp', data.amount);
//     if (configRef.current?.overlayEnabled === false) return;

//     // abaikan kiriman ganda untuk donasi yang sama
//     if (data._queueId) {
//       if (seenIdsRef.current.has(data._queueId)) return;
//       seenIdsRef.current.add(data._queueId);
//     }

//     queueRef.current.push(data);
//     if (!busyRef.current) playNext();
//   }, [playNext]);

//   // Suara notifikasi diputar setelah elemen <audio> pasti sudah ada
//   useEffect(() => {
//     if (!alert || !audioRef.current) return;
//     const soundToPlay = alert.soundUrl || configRef.current?.soundUrl;
//     if (soundToPlay) {
//       audioRef.current.src = soundToPlay;
//       if (!pausedRef.current) audioRef.current.play().catch(() => {});
//     }
//   }, [alert]);

//   // ==================== ABLY (ganti Socket.io) ====================
//   useEffect(() => {
//     if (!token) return;

//     let ably;
//     let channel;
//     let cancelled = false;

//     async function init() {
//       // Channel mediashare terpisah dari channel utama — token diberi suffix -mediashare
//       // sama seperti room Socket.io lama.
//       const mediaChannelName = `${token}-mediashare`;
//       await loadActiveConfig('init');
//       if (cancelled) return;

//       try {
//         const res = await fetch(`${API_URL}/api/overlay/pending-queue/${mediaChannelName}?events=new-media-donation`);
//         const data = await res.json();
//         if (!cancelled && Array.isArray(data.items) && data.items.length > 0) {
//           data.items.forEach((item) => handleMediaDonation(item.data)); // semua masuk antrean
//         }
//       } catch (err) {
//         console.error('[MediaShare] Gagal ambil pending-queue:', err);
//       }

//       if (cancelled) return;
//       ably = new Ably.Realtime({ authUrl: `${API_URL}/api/overlay/ably-token?token=${token}` });
//       channel = ably.channels.get(mediaChannelName);
//       const mainChannel = ably.channels.get(token);

//       channel.subscribe('new-media-donation', (message) => handleMediaDonation(message.data));
//       channel.subscribe('mediashare-control', ({ data }) => {
//         if (data?.action === 'skip') closeAlert(alertIdRef.current);
//       });
//       mainChannel.subscribe('overlay-control', ({ data }) => {
//         if (data.target === 'mediashare') applyPause(data.paused);
//       });
//       mainChannel.subscribe('settings-updated', () => loadActiveConfig('realtime'));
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
//       clearTimeout(errorTimerRef.current);
//       queueRef.current = [];
//       busyRef.current = false;
//     };
//   }, [token, loadActiveConfig, handleMediaDonation, applyPause, closeAlert]);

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

//   const animVariants = {
//     bounce: {
//       initial: { scale: 0.5, opacity: 0, y: 40 },
//       animate: { scale: [0.5, 1.08, 1], opacity: 1, y: 0, transition: { duration: 0.5 } },
//       exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.3 } },
//     },
//     'slide-left': {
//       initial: { x: -80, opacity: 0 }, animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
//       exit: { x: -60, opacity: 0, transition: { duration: 0.3 } },
//     },
//     'slide-right': {
//       initial: { x: 80, opacity: 0 }, animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
//       exit: { x: 60, opacity: 0, transition: { duration: 0.3 } },
//     },
//     fade: {
//       initial: { opacity: 0, y: -12 }, animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
//       exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
//     },
//   };
//   const anim = animVariants[animation] || animVariants.bounce;

//   const renderInner = () => {
//     const hl = highlight;
//     const monospace = "'Inter', sans-serif";
//     const pixelBorder = `2px solid ${hl}`;
//     const dimBorder = `1px solid ${hl}35`;
//     const mediaLine = theme === 'taptip' ? '1px solid #27272a' : pixelBorder;

//     const scanlineStyle = {
//       position: 'absolute', inset: 0,
//       backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
//       pointerEvents: 'none', zIndex: 1,
//     };

//     const mediaBlock = (() => {
//       if (!alert?.mediaUrl) return null;

//       if (alert.videoBlocked) {
//         return (
//           <div style={{ borderBottom: mediaLine, position: 'relative', zIndex: 2 }}>
//             <div style={{ width: '100%', height: '270px', aspectRatio: '16/9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', gap: 10 }}>
//               <span style={{ fontSize: 34 }}>⚠️</span>
//               <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, color: '#ff4444', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center', padding: '0 16px' }}>
//                 {alert.blockReason || 'Video Melanggar Kebijakan'}
//               </span>
//             </div>
//           </div>
//         );
//       }

//       const t = detectMediaType(alert.mediaUrl, alert.mediaType);
//       const embedUrl = t === 'youtube'
//         ? getYouTubeEmbedUrl(alert.mediaUrl, alert.startTime || 0)
//         : t === 'tiktok' ? getTikTokEmbedUrl(alert.mediaUrl) : null;

//       const alertId = alert._alertId;
//       const handleEnded = () => closeAlert(alertId);
//       const handleProgress = (percent) => {
//         if (alertId === alertIdRef.current) videoRemainingRef.current = Math.max(0, percent);
//       };
//       // media gagal dimuat: lanjut ke antrean berikutnya setelah 5 detik
//       const handleError = () => {
//         setMediaError(true);
//         clearTimeout(errorTimerRef.current);
//         errorTimerRef.current = setTimeout(() => closeAlert(alertId), 5000);
//       };
//       const handleTimeUpdate = (e) => {
//         const { currentTime, duration } = e.currentTarget;
//         if (Number.isFinite(duration) && duration > 0) handleProgress(100 - (currentTime / duration) * 100);
//       };

//       return (
//         <div style={{ width: '100%', aspectRatio: t === 'tiktok' ? '9/16' : '16/9', overflow: 'hidden', background: '#000', borderBottom: mediaLine, position: 'relative', zIndex: 2 }}>
//           {t === 'youtube' && embedUrl && (
//             <YouTubePlayer paused={paused} key={`${alertId}-${embedUrl}`} src={embedUrl} start={Math.floor(alert.startTime || 0)} onEnded={handleEnded} onProgress={handleProgress} onError={handleError} />
//           )}
//           {t === 'tiktok' && (() => {
//             const streamUrl = `${API_URL}/api/midtrans/tiktok-stream?url=${encodeURIComponent(alert.mediaUrl)}`;
//             return (
//               <video key={streamUrl} src={streamUrl} autoPlay muted={false} playsInline
//                 onPlay={(e) => { if (pausedRef.current) e.currentTarget.pause(); }}
//                 onEnded={handleEnded} onTimeUpdate={handleTimeUpdate}
//                 style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={handleError} />
//             );
//           })()}
//           {t === 'video' && (
//             <video ref={videoRef} src={alert.mediaUrl} autoPlay muted playsInline
//               onPlay={(e) => { if (pausedRef.current) e.currentTarget.pause(); }}
//               onEnded={handleEnded} onTimeUpdate={handleTimeUpdate}
//               style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={handleError} />
//           )}
//           {t === 'image' && (
//             <img src={alert.mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={handleError} />
//           )}
//         </div>
//       );
//     })();

//     if (isSeasonalTheme(theme)) {
//       return (
//         <SeasonalAlertCard
//           theme={theme}
//           donorName={alert.donorName}
//           amount={renderAmountOrItem(alert, hl)}
//           message={alert.message}
//           progress={progress}
//           media={mediaBlock}
//         />
//       );
//     }

//     if (theme === 'taptip') {
//       return (
//         <TaptipAlertCard
//           compact
//           textColor={fg}
//           amountColor={highlight}
//           donorName={alert.donorName}
//           amount={renderAmountOrItem(alert, '#fff')}
//           message={alert.message}
//           progress={progress}
//           media={mediaBlock}
//         />
//       );
//     }

//     if (theme === 'modern') {
//       return (
//         <div style={{ position: 'relative', overflow: 'hidden' }}>
//           <div style={scanlineStyle} />
//           {mediaBlock}
//           <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//             <div style={{ fontFamily: monospace, fontSize: 20, color: fg, lineHeight: 1.5, marginBottom: 6, textAlign: 'center' }}>
//               <span style={{ fontWeight: 500 }}>{alert.donorName}</span>
//               <span> mengirim </span>
//               {renderAmountOrItem(alert, hl, { fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` })}
//             </div>
//             {alert.message && (
//               <div style={{ fontFamily: monospace, fontSize: 18, color: fg, fontWeight: 600, lineHeight: 1.5, maxWidth: 500, textAlign: 'center' }}>
//                 {alert.message}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden', marginTop: 10 }}>
//               <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, borderRadius: 99, transition: 'width 50ms linear' }} />
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (theme === 'smooth') {
//       return (
//         <div style={{ fontFamily: "'Inter', sans-serif", overflow: 'hidden' }}>
//           {mediaBlock}
//           <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10, fontFamily: "'Inter', sans-serif" }}>
//             <div style={{ fontSize: 20, color: fg, lineHeight: 1, textAlign: 'center' }}>
//               <span style={{ color: fg }}>{alert.donorName}</span>
//               <span> mengirim </span>
//               {renderAmountOrItem(alert, hl, { color: hl, letterSpacing: '-0.5px' })}
//             </div>
//             {alert.message && (
//               <div style={{
//                 fontFamily: monospace, fontSize: 18, color: fg, fontWeight: 600,
//                 background: 'rgba(255,255,255,0.04)', border: dimBorder, textAlign: 'center',
//                 padding: '4px 10px', lineHeight: 1.5, maxWidth: 500, borderRadius: 8,
//               }}>
//                 {alert.message}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, borderRadius: 99, transition: 'width 50ms linear' }} />
//             </div>
//           </div>
//         </div>
//       );
//     }

//     if (theme === 'gifCard') {
//       return (
//         <div style={{ display: 'flex', flexDirection: 'column', width: '100%', justifyContent: 'center', alignItems: 'center' }}>
//           {mediaBlock}
//           <div style={{ padding: '10px 12px', display: 'flex', textAlign: 'center', flexDirection: 'column', gap: 7 }}>
//             <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
//               <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, width: 'max-content', fontWeight: 500, color: fg, borderBottom: `1px solid ${hl}25` }}>
//                 {alert.donorName} mengirim
//               </div>
//               {renderAmountOrItem(alert, hl, {
//                 fontFamily: "'Inter', sans-serif", fontSize: 20, marginLeft: 5, fontWeight: 500,
//                 color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55`,
//               })}
//             </div>
//             {alert.message && (
//               <div style={{
//                 fontFamily: "'Inter', sans-serif", fontSize: 18, color: fg, fontWeight: 400,
//                 minWidth: 350, maxWidth: 500, borderRadius: 10, background: bg,
//                 border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5,
//               }}>
//                 {alert.message}
//               </div>
//             )}
//             <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
//               <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
//             </div>
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div style={{ position: 'relative', overflow: 'hidden' }}>
//         <div style={scanlineStyle} />
//         {mediaBlock}
//         <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
//           <div style={{ fontFamily: monospace, fontSize: 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
//             <span style={{ fontWeight: 500 }}>{alert.donorName} - </span>
//             {renderAmountOrItem(alert, hl, { fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` })}
//           </div>
//           {alert.message && (
//             <div style={{ fontWeight: 600, fontFamily: monospace, fontSize: 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}30`, paddingTop: 8, maxWidth: 500 }}>
//               {alert.message}
//             </div>
//           )}
//           <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', marginTop: 10 }}>
//             <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
//           </div>
//         </div>
//       </div>
//     );
//   };

//   if (!config) return (
//     <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'transparent', gap: 12, color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter', sans-serif" }}>
//       <span style={{ fontSize: 32 }}>📶</span>
//       <span style={{ fontSize: 18 }}>Menghubungkan...</span>
//     </div>
//   );

//   return (
//     <div ref={boxRef} style={{ width: '480px', height: 'max-content', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', overflow: 'hidden' }}>
//       <audio ref={audioRef} />
//       <AnimatePresence>
//         {alert && (
//           <motion.div
//             key={alert._alertId}
//             initial={anim.initial}
//             animate={anim.animate}
//             exit={anim.exit}
//             style={{
//               backgroundColor: theme === 'gifCard' ? 'transparent' : bg,
//               color: fg, width: '100%', borderRadius: 20,
//               border: theme === 'gifCard' ? 'none' : `1px solid ${borderColor}`,
//               boxShadow: theme === 'gifCard' ? 'none' : '0 16px 40px rgba(0,0,0,0.55)',
//               overflow: theme === 'gifCard' ? 'visible' : 'hidden',
//               fontFamily: "'Inter', sans-serif",
//               ...(isSeasonalTheme(theme) ? SEASONAL_WRAPPER_STYLE : {}),
//               ...(theme === 'taptip' ? { ...TAPTIP_WRAPPER_STYLE, width: '100%', maxWidth: '100%' } : {}),
//             }}
//           >
//             {renderInner()}
//           </motion.div>
//         )}
//       </AnimatePresence>
//       <style>{`
//         * { box-sizing: border-box; margin: 0; padding: 0; }
//         body { background: transparent !important; }
//       `}</style>
//     </div>
//   );
// };

// export default MediaShareOverlay;


import * as Ably from 'ably';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useObsLive } from '../hooks/useObsLive'; // di bagian import
import { useParams } from 'react-router-dom';
import { SeasonalAlertCard, SEASONAL_WRAPPER_STYLE, isSeasonalTheme } from '../components/seasonalThemes';
import { TaptipAlertCard, TAPTIP_WRAPPER_STYLE } from '../components/taptiptupAlertCard';
import { stripLinks } from '../lib/antiLink';

const API_URL = 'https://server-taptiptup.web.id';

const isTikTokUrl = (url) => !!url && /tiktok\.com/i.test(url);


const extractTikTokVideoId = (url) => {
  if (!url) return null;
  const match = url.match(/tiktok\.com\/@[\w.]+\/video\/(\d+)/);
  return match ? match[1] : null;
};
const getTikTokEmbedUrl = (url) => {
  const videoId = extractTikTokVideoId(url);
  if (!videoId) return null;
  return `https://www.tiktok.com/embed/v2/${videoId}?autoplay=1&loop=1&muted=1`;
};

const isYouTubeLiveUrl = (url) => !!url && /youtube\.com\/live\//i.test(url);

const getYouTubeEmbedUrl = (url, startSeconds = 0) => {
  if (!url) return null;
  if (url.includes('youtube.com/embed/') || url.includes('youtube-nocookie.com/embed/')) {
    if (isYouTubeLiveUrl(url)) return url;
    if (startSeconds > 0 && !url.includes('&start=')) {
      return url + (url.includes('?') ? '&' : '?') + `start=${Math.floor(startSeconds)}`;
    }
    return url;
  }
  const liveMatch = url.match(/youtube\.com\/live\/([\w-]+)/);
  if (liveMatch) return `https://www.youtube.com/embed/${liveMatch[1]}?autoplay=1&mute=0&controls=0`;

  const start = startSeconds > 0 ? `&start=${Math.floor(startSeconds)}` : '';
  const watchMatch = url.match(/youtube\.com\/watch\?v=([\w-]+)/);
  if (watchMatch) {
    const id = watchMatch[1];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0${start}`;
  }
  const shortMatch = url.match(/youtu\.be\/([\w-]+)/);
  if (shortMatch) {
    const id = shortMatch[1];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0${start}`;
  }
  const shortsMatch = url.match(/youtube\.com\/shorts\/([\w-]+)/);
  if (shortsMatch) {
    const id = shortsMatch[1];
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0${start}`;
  }
  return null;
};

const detectMediaType = (url, mediaType) => {
  if (!url) return null;
  if (url.includes('youtube.com/embed/') || url.includes('youtube-nocookie.com/embed/')) return 'youtube';
  if (
    url.match(/youtube\.com\/watch\?v=/) || url.match(/youtu\.be\//) ||
    url.match(/youtube\.com\/shorts\//) || url.match(/youtube\.com\/live\//)
  ) return 'youtube';
  if (isTikTokUrl(url)) return 'tiktok';
  if (mediaType === 'video') return 'video';
  if (mediaType === 'image') return 'image';
  if (/\.(mp4|webm|mov|ogg)$/i.test(url)) return 'video';
  if (/\.(jpg|jpeg|png|gif|webp)$/i.test(url)) return 'image';
  return 'image';
};

// ==================== YOUTUBE PLAYER (deteksi video selesai) ====================
let youTubeApiPromise;
const loadYouTubeApi = () => {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youTubeApiPromise) return youTubeApiPromise;
  youTubeApiPromise = new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { previous?.(); resolve(window.YT); };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(script);
  });
  return youTubeApiPromise;
};

const YouTubePlayer = ({ src, start = 0, paused, onEnded, onProgress, onError }) => {
  const containerRef = useRef(null);
  const playerRef = useRef(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (paused) playerRef.current?.pauseVideo?.();
    else playerRef.current?.playVideo?.();
  }, [paused]);
  const callbacksRef = useRef({});
  callbacksRef.current = { onEnded, onProgress, onError };

  useEffect(() => {
    let player;
    let ticker;
    let cancelled = false;

    // iframe dibuat manual supaya tidak bentrok dengan render React
    const iframe = document.createElement('iframe');
    const url = new URL(src);
    url.searchParams.delete('loop');       
    url.searchParams.delete('playlist');
    url.searchParams.set('enablejsapi', '1');
    url.searchParams.set('origin', window.location.origin);
    iframe.src = url.toString();
    iframe.allow = 'autoplay; encrypted-media';
    iframe.style.cssText = 'display:block;border:none;width:100%;height:100%';
    containerRef.current.appendChild(iframe);

    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      player = new YT.Player(iframe, {
        events: {
          onReady: () => {
            playerRef.current = player;
            if (pausedRef.current) player.pauseVideo();
          },
          onError: () => callbacksRef.current.onError?.(),
          onStateChange: (e) => {
            // autoplay bisa mulai belakangan, tahan lagi kalau sedang pause
            if (e.data === YT.PlayerState.PLAYING && pausedRef.current) player.pauseVideo();
            if (e.data === YT.PlayerState.ENDED) callbacksRef.current.onEnded?.();
          },
        },
      });
      ticker = setInterval(() => {
        const total = player.getDuration?.();
        const current = player.getCurrentTime?.();
        if (total > start && current >= start) {
          callbacksRef.current.onProgress?.(((total - current) / (total - start)) * 100);
        }
      }, 250);
    });

    return () => {
      cancelled = true;
      clearInterval(ticker);
      playerRef.current = null;
      player?.destroy?.();
      iframe.remove();
    };
  }, [src, start]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
};

const calculateMediaShareDuration = (config, amount) => {
  if (!config || !amount || amount <= 0) return 15000;
  const perAmount = Number(config.mediaShareExtraPerAmount) || 10000;
  const seconds = Number(config.mediaShareExtraDuration ?? 10);
  // minimal dihitung 1 kelipatan supaya donasi kecil tidak langsung tertutup
  const units = Math.max(1, Math.floor(amount / perAmount));
  return units * seconds * 1000;
};

const renderAmountOrItem = (alert, hl, style = {}) => {
  if (alert?.donationItem?.name) {
    const qty = alert.donationItem.quantity || 1;
    return <span style={style}>{alert.donationItem.emoji || '🎁'} {alert.donationItem.name}{qty > 1 ? ` ×${qty}` : ''}</span>;
  }
  return <span style={style}>Rp {Number(alert.amount).toLocaleString('id-ID')}</span>;
};

const MediaShareOverlay = () => {
  const { token } = useParams();
  useObsLive(token, API_URL); // di file ini namanya API_URL
  const videoRef = useRef(null);

  const [alert, setAlert]       = useState(null);
  const [config, setConfig]     = useState(null);
  const [progress, setProgress] = useState(100);
  const [mediaError, setMediaError] = useState(false);

  const audioRef            = useRef(null);
  const configRef           = useRef(null);
  const progressIntervalRef = useRef(null);
  const dismissTimerRef     = useRef(null);
  const alertIdRef          = useRef(0);
  const videoRemainingRef   = useRef(100); // sisa video dalam persen
  const queueRef            = useRef([]);    // donasi yang menunggu giliran
  const busyRef             = useRef(false); // true selama ada yang tayang
  const nextTimerRef        = useRef(null);
  const errorTimerRef       = useRef(null);
  const seenIdsRef          = useRef(new Set());
  const [paused, setPaused] = useState(false);
  const pausedRef           = useRef(false);
  const playNextRef         = useRef(null);
  const boxRef              = useRef(null);

  const applyPause = useCallback((next) => {
    if (pausedRef.current === next) return;
    pausedRef.current = next;
    setPaused(next);
    if (!next && !busyRef.current) playNextRef.current?.();
  }, []);

  // Pause / lanjut video dan suara yang sedang tayang
  useEffect(() => {
    const media = [audioRef.current, ...(boxRef.current?.querySelectorAll('video') || [])];
    media.forEach((m) => {
      if (!m) return;
      if (paused) m.pause();
      else if (m.getAttribute('src') && !m.ended) m.play().catch(() => {});
    });
  }, [paused]);

  const loadActiveConfig = useCallback(async (source = 'initial') => {
    try {
      const timestamp = Date.now();
      const resA = await axios.get(`${API_URL}/api/overlay/config/${token}?slot=A&t=${timestamp}`);
      const activeSlot = resA.data?.activeSlot || 'A';
      console.log(`[MediaShare] Active Slot: ${activeSlot} (from ${source})`);

      let finalConfig;
      if (activeSlot === 'A') {
        finalConfig = resA.data;
      } else {
        const resB = await axios.get(`${API_URL}/api/overlay/config/${token}?slot=${activeSlot}&t=${timestamp}`);
        finalConfig = resB.data;
      }
      applyPause(!!resA.data?.mediasharePaused);
      setConfig(finalConfig);
      configRef.current = finalConfig;
    } catch (err) {
      console.error('[MediaShare] Failed to load config:', err);
    }
  }, [token, applyPause]);

  useEffect(() => {
    if (!token) return;
    loadActiveConfig('initial');
  }, [token, loadActiveConfig]);

  // Tampilkan donasi berikutnya di antrean
  const playNext = useCallback(() => {
    if (configRef.current?.overlayEnabled === false) queueRef.current = [];
    if (pausedRef.current) { busyRef.current = false; return; } // tahan antrean
    const data = queueRef.current.shift();
    if (!data) {
      busyRef.current = false;
      return;
    }
    busyRef.current = true;

    const id = ++alertIdRef.current;
    videoRemainingRef.current = 100;
    // Anti Link: hanya pesan yang dibersihkan; link media (mediaUrl) tetap dipakai
    const message = configRef.current?.antiLinkMediaShare ? stripLinks(data.message) : data.message;
    setAlert({ ...data, message, _alertId: id });
    setProgress(100);
    setMediaError(false);

    // video diblokir cukup tampil sebentar supaya tidak menahan antrean
    const paid = calculateMediaShareDuration(configRef.current, Number(data.amount));
    const duration = data.videoBlocked ? Math.min(paid, 10000) : paid;

    let elapsed = 0;
    let last = Date.now();
    progressIntervalRef.current = setInterval(() => {
      const now = Date.now();
      if (!pausedRef.current) elapsed += now - last; // waktu pause tidak dihitung
      last = now;
      const paidRemaining = Math.max(0, 100 - (elapsed / duration) * 100);
      // bar mengikuti mana yang habis duluan: durasi donasi atau videonya
      setProgress(Math.min(paidRemaining, videoRemainingRef.current));
      // batas maksimal sesuai nominal; video yang lebih pendek menutup lebih dulu
      if (elapsed >= duration) closeAlert(id);
    }, 40);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Tutup yang sedang tayang lalu lanjut. `id` mencegah video lama menutup donasi baru.
  const closeAlert = useCallback((id) => {
    if (id !== alertIdRef.current || !busyRef.current) return;
    alertIdRef.current += 1; // abaikan event susulan dari video ini
    clearInterval(progressIntervalRef.current);
    clearTimeout(dismissTimerRef.current);
    clearTimeout(errorTimerRef.current);
    audioRef.current?.pause();
    setAlert(null);
    nextTimerRef.current = setTimeout(playNext, 600); // tunggu animasi keluar
  }, [playNext]);
  playNextRef.current = playNext;

  const handleMediaDonation = useCallback((data) => {
    console.log(`[MediaShare] 📥 Media Donation Diterima!`, data.donorName, 'Rp', data.amount);
    if (configRef.current?.overlayEnabled === false) return;

    // abaikan kiriman ganda untuk donasi yang sama
    if (data._queueId) {
      if (seenIdsRef.current.has(data._queueId)) return;
      seenIdsRef.current.add(data._queueId);
    }

    queueRef.current.push(data);
    if (!busyRef.current) playNext();
  }, [playNext]);

  // Suara notifikasi diputar setelah elemen <audio> pasti sudah ada
  useEffect(() => {
    if (!alert || !audioRef.current) return;
    const soundToPlay = alert.soundUrl || configRef.current?.soundUrl;
    if (soundToPlay) {
      audioRef.current.src = soundToPlay;
      if (!pausedRef.current) audioRef.current.play().catch(() => {});
    }
  }, [alert]);

  // ==================== ABLY (ganti Socket.io) ====================
  useEffect(() => {
    if (!token) return;

    let ably;
    let channel;
    let cancelled = false;

    async function init() {
      // Channel mediashare terpisah dari channel utama — token diberi suffix -mediashare
      // sama seperti room Socket.io lama.
      const mediaChannelName = `${token}-mediashare`;
      await loadActiveConfig('init');
      if (cancelled) return;

      try {
        const res = await fetch(`${API_URL}/api/overlay/pending-queue/${mediaChannelName}?events=new-media-donation`);
        const data = await res.json();
        if (!cancelled && Array.isArray(data.items) && data.items.length > 0) {
          data.items.forEach((item) => handleMediaDonation(item.data)); // semua masuk antrean
        }
      } catch (err) {
        console.error('[MediaShare] Gagal ambil pending-queue:', err);
      }

      if (cancelled) return;
      ably = new Ably.Realtime({ authUrl: `${API_URL}/api/overlay/ably-token?token=${token}` });
      channel = ably.channels.get(mediaChannelName);
      const mainChannel = ably.channels.get(token);

      channel.subscribe('new-media-donation', (message) => handleMediaDonation(message.data));
      channel.subscribe('mediashare-control', ({ data }) => {
        if (data?.action === 'skip') closeAlert(alertIdRef.current);
      });
      mainChannel.subscribe('overlay-control', ({ data }) => {
        if (data.target === 'mediashare') applyPause(data.paused);
      });
      mainChannel.subscribe('settings-updated', () => loadActiveConfig('realtime'));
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
      clearTimeout(errorTimerRef.current);
      queueRef.current = [];
      busyRef.current = false;
    };
  }, [token, loadActiveConfig, handleMediaDonation, applyPause, closeAlert]);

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

  const animVariants = {
    bounce: {
      initial: { scale: 0.5, opacity: 0, y: 40 },
      animate: { scale: [0.5, 1.08, 1], opacity: 1, y: 0, transition: { duration: 0.5 } },
      exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.3 } },
    },
    'slide-left': {
      initial: { x: -80, opacity: 0 }, animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
      exit: { x: -60, opacity: 0, transition: { duration: 0.3 } },
    },
    'slide-right': {
      initial: { x: 80, opacity: 0 }, animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
      exit: { x: 60, opacity: 0, transition: { duration: 0.3 } },
    },
    fade: {
      initial: { opacity: 0, y: -12 }, animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
      exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
    },
  };
  const anim = animVariants[animation] || animVariants.bounce;

  const renderInner = () => {
    const hl = highlight;
    const monospace = "'Inter', sans-serif";
    const pixelBorder = `2px solid ${hl}`;
    const dimBorder = `1px solid ${hl}35`;
    const mediaLine = theme === 'taptip' ? '1px solid #27272a' : pixelBorder;

    const scanlineStyle = {
      position: 'absolute', inset: 0,
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
      pointerEvents: 'none', zIndex: 1,
    };

    const mediaBlock = (() => {
      if (!alert?.mediaUrl) return null;

      if (alert.videoBlocked) {
        return (
          <div style={{ borderBottom: mediaLine, position: 'relative', zIndex: 2 }}>
            <div style={{ width: '100%', height: '270px', aspectRatio: '16/9', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', gap: 10 }}>
              <span style={{ fontSize: 34 }}>⚠️</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, color: '#ff4444', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center', padding: '0 16px' }}>
                {alert.blockReason || 'Video Melanggar Kebijakan'}
              </span>
            </div>
          </div>
        );
      }

      const t = detectMediaType(alert.mediaUrl, alert.mediaType);
      const embedUrl = t === 'youtube'
        ? getYouTubeEmbedUrl(alert.mediaUrl, alert.startTime || 0)
        : t === 'tiktok' ? getTikTokEmbedUrl(alert.mediaUrl) : null;

      const alertId = alert._alertId;
      const handleEnded = () => closeAlert(alertId);
      const handleProgress = (percent) => {
        if (alertId === alertIdRef.current) videoRemainingRef.current = Math.max(0, percent);
      };
      // media gagal dimuat: lanjut ke antrean berikutnya setelah 5 detik
      const handleError = () => {
        setMediaError(true);
        clearTimeout(errorTimerRef.current);
        errorTimerRef.current = setTimeout(() => closeAlert(alertId), 5000);
      };
      const handleTimeUpdate = (e) => {
        const { currentTime, duration } = e.currentTarget;
        if (Number.isFinite(duration) && duration > 0) handleProgress(100 - (currentTime / duration) * 100);
      };

      return (
        <div style={{ width: '100%', aspectRatio: t === 'tiktok' ? '9/16' : '16/9', overflow: 'hidden', background: '#000', borderBottom: mediaLine, position: 'relative', zIndex: 2 }}>
          {t === 'youtube' && embedUrl && (
            <YouTubePlayer paused={paused} key={`${alertId}-${embedUrl}`} src={embedUrl} start={Math.floor(alert.startTime || 0)} onEnded={handleEnded} onProgress={handleProgress} onError={handleError} />
          )}
          {t === 'tiktok' && (() => {
            const streamUrl = `${API_URL}/api/midtrans/tiktok-stream?url=${encodeURIComponent(alert.mediaUrl)}`;
            return (
              <video key={streamUrl} src={streamUrl} autoPlay muted={false} playsInline
                onPlay={(e) => { if (pausedRef.current) e.currentTarget.pause(); }}
                onEnded={handleEnded} onTimeUpdate={handleTimeUpdate}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={handleError} />
            );
          })()}
          {t === 'video' && (
            <video ref={videoRef} src={alert.mediaUrl} autoPlay muted playsInline
              onPlay={(e) => { if (pausedRef.current) e.currentTarget.pause(); }}
              onEnded={handleEnded} onTimeUpdate={handleTimeUpdate}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={handleError} />
          )}
          {t === 'image' && (
            <img src={alert.mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={handleError} />
          )}
        </div>
      );
    })();

    if (isSeasonalTheme(theme)) {
      return (
        <SeasonalAlertCard
          theme={theme}
          donorName={alert.donorName}
          amount={renderAmountOrItem(alert, hl)}
          message={alert.message}
          progress={progress}
          media={mediaBlock}
        />
      );
    }

    if (theme === 'taptip') {
      return (
        <TaptipAlertCard
          compact
          textColor={fg}
          amountColor={highlight}
          donorName={alert.donorName}
          amount={renderAmountOrItem(alert, '#fff')}
          message={alert.message}
          progress={progress}
          media={mediaBlock}
        />
      );
    }

    if (theme === 'modern') {
      return (
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <div style={scanlineStyle} />
          {mediaBlock}
          <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
            <div style={{ fontFamily: monospace, fontSize: 20, color: fg, lineHeight: 1.5, marginBottom: 6, textAlign: 'center' }}>
              <span style={{ fontWeight: 500 }}>{alert.donorName}</span>
              <span> mengirim </span>
              {renderAmountOrItem(alert, hl, { fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` })}
            </div>
            {alert.message && (
              <div style={{ fontFamily: monospace, fontSize: 18, color: fg, fontWeight: 600, lineHeight: 1.5, maxWidth: 500, textAlign: 'center' }}>
                {alert.message}
              </div>
            )}
            <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden', marginTop: 10 }}>
              <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, borderRadius: 99, transition: 'width 50ms linear' }} />
            </div>
          </div>
        </div>
      );
    }

    if (theme === 'smooth') {
      return (
        <div style={{ fontFamily: "'Inter', sans-serif", overflow: 'hidden' }}>
          {mediaBlock}
          <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10, fontFamily: "'Inter', sans-serif" }}>
            <div style={{ fontSize: 20, color: fg, lineHeight: 1, textAlign: 'center' }}>
              <span style={{ color: fg }}>{alert.donorName}</span>
              <span> mengirim </span>
              {renderAmountOrItem(alert, hl, { color: hl, letterSpacing: '-0.5px' })}
            </div>
            {alert.message && (
              <div style={{
                fontFamily: monospace, fontSize: 18, color: fg, fontWeight: 600,
                background: 'rgba(255,255,255,0.04)', border: dimBorder, textAlign: 'center',
                padding: '4px 10px', lineHeight: 1.5, maxWidth: 500, borderRadius: 8,
              }}>
                {alert.message}
              </div>
            )}
            <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, borderRadius: 99, transition: 'width 50ms linear' }} />
            </div>
          </div>
        </div>
      );
    }

    if (theme === 'gifCard') {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', justifyContent: 'center', alignItems: 'center' }}>
          {mediaBlock}
          <div style={{ padding: '10px 12px', display: 'flex', textAlign: 'center', flexDirection: 'column', gap: 7 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 20, width: 'max-content', fontWeight: 500, color: fg, borderBottom: `1px solid ${hl}25` }}>
                {alert.donorName} mengirim
              </div>
              {renderAmountOrItem(alert, hl, {
                fontFamily: "'Inter', sans-serif", fontSize: 20, marginLeft: 5, fontWeight: 500,
                color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55`,
              })}
            </div>
            {alert.message && (
              <div style={{
                fontFamily: "'Inter', sans-serif", fontSize: 18, color: fg, fontWeight: 400,
                minWidth: 350, maxWidth: 500, borderRadius: 10, background: bg,
                border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5,
              }}>
                {alert.message}
              </div>
            )}
            <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={scanlineStyle} />
        {mediaBlock}
        <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: monospace, fontSize: 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
            <span style={{ fontWeight: 500 }}>{alert.donorName} - </span>
            {renderAmountOrItem(alert, hl, { fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` })}
          </div>
          {alert.message && (
            <div style={{ fontWeight: 600, fontFamily: monospace, fontSize: 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}30`, paddingTop: 8, maxWidth: 500 }}>
              {alert.message}
            </div>
          )}
          <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', marginTop: 10 }}>
            <div style={{ height: '100%', width: `${progress}%`, background: config.progressBarColor || hl, transition: 'width 50ms linear' }} />
          </div>
        </div>
      </div>
    );
  };

  if (!config) return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'transparent', gap: 12, color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter', sans-serif" }}>
      <span style={{ fontSize: 32 }}>📶</span>
      <span style={{ fontSize: 18 }}>Menghubungkan...</span>
    </div>
  );

  return (
    <div ref={boxRef} style={{ width: '480px', height: 'max-content', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', overflow: 'hidden' }}>
      <audio ref={audioRef} />
      <AnimatePresence>
        {alert && (
          <motion.div
            key={alert._alertId}
            initial={anim.initial}
            animate={anim.animate}
            exit={anim.exit}
            style={{
              backgroundColor: theme === 'gifCard' ? 'transparent' : bg,
              color: fg, width: '100%', borderRadius: 20,
              border: theme === 'gifCard' ? 'none' : `1px solid ${borderColor}`,
              boxShadow: theme === 'gifCard' ? 'none' : '0 16px 40px rgba(0,0,0,0.55)',
              overflow: theme === 'gifCard' ? 'visible' : 'hidden',
              fontFamily: "'Inter', sans-serif",
              ...(isSeasonalTheme(theme) ? SEASONAL_WRAPPER_STYLE : {}),
              ...(theme === 'taptip' ? { ...TAPTIP_WRAPPER_STYLE, width: '100%', maxWidth: '100%' } : {}),
            }}
          >
            {renderInner()}
          </motion.div>
        )}
      </AnimatePresence>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: transparent !important; }
      `}</style>
    </div>
  );
};

export default MediaShareOverlay;