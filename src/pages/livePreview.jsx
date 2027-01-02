import { AnimatePresence, motion } from 'framer-motion';
import {
  Check
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const renderIconPreview = (customIcon, size = 20) => {
  if (!customIcon) return '❤️';
  if (customIcon.startsWith('http') || customIcon.startsWith('/')) {
    return <img src={customIcon} alt="icon" style={{ width: size, height: size, objectFit: 'contain', borderRadius: 4, display: 'inline-block' }} />;
  }
  return customIcon;
};

import { SeasonalAlertCard, isSeasonalTheme } from '../components/seasonalThemes';
import { TaptipAlertCard } from '../components/taptiptupAlertCard';

const SEASONAL_TABS = { christmas: '🎄 Natal', newYear: '🎆 Tahun Baru', eid: '🌙 Idul Fitri' };

// penanda tema yang sedang dipakai: centang di pojok kanan atas
const ActiveMark = () => (
  <>
    <div className="pointer-events-none border !border-white/80 gap-x-2 p-2 absolute right-2.5 bottom-3 z-20 flex h-6 w-max items-center justify-center rounded-[16px] bg-emerald-600 text-white shadow-md">
      <Check className="text-white bg-green-700 rounded-full p-[1px]" size={14} strokeWidth={3} />
      <p className="text-xs font-medium">Dipakai</p>
    </div>
  </>
);

// Hanya berlaku di kartu pratinjau (bukan fullscreen): alert memenuhi lebar & tinggi wrapper
const FILL_CSS = `
.pv-fill{position:absolute;inset:0;display:flex;flex-direction:column;text-align:left}
.pv-fill>:not(style){flex:1;display:flex!important;flex-direction:column;width:100%!important;height:100%!important;min-width:0!important;max-width:none!important;min-height:0;border-radius:inherit!important;}
.pv-fill .pv-inner{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0}
.pv-fill .pv-body{flex:1;display:flex;flex-direction:column;justify-content:center}
.pv-fill .pv-media{flex:1 1 0;position:relative;min-height:90px;aspect-ratio:auto!important}
.pv-fill .pv-media>*{position:absolute;inset:0}
.pv-fill .pv-art{flex:1 1 0;min-height:0;height:auto!important}
.pv-fill .pv-auto{width:auto!important;max-width:100%}
.pv-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
@media (max-width:767px){
  .pv-grid{grid-template-columns:minmax(0,1fr)!important}
}
`;

// ceklis kotak penanda tab yang sedang dipakai
const CheckBox = () => (
  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[6px] bg-gradient-to-br from-emerald-400 to-emerald-600 text-white ring-1 ring-inset ring-white/40 shadow-[0_2px_8px_rgba(16,185,129,.55)]">
    <Check size={10} strokeWidth={3.5} />
  </span>
);

export const YouTubeLivePreview2 = ({ settings, username, testFullScreen, onPreviewModeChange, autoPreviewTick, onTogglePreview, onThemeChange }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const [currentDonor, setCurrentDonor] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const timerRef = useRef(null);
  const donorIdxRef = useRef(0);
  // tab awal: kalau tema aktif musiman (Natal / Tahun Baru), langsung buka tab itu
  const [previewMode, setPreviewMode] = useState(() => (SEASONAL_TABS[settings.theme] ? settings.theme : 'alert')); // 'alert' | 'media' | 'christmas' | 'newYear' | 'eid'
  const [mediaUrl, setMediaUrl] = useState('https://picsum.photos/400/300');

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;
    const watchMatch = url.match(/youtube\.com\/watch\?v=([\w-]+)/);
    if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}?autoplay=1&mute=1&controls=0&loop=1&playlist=${watchMatch[1]}`;
    const shortMatch = url.match(/youtu\.be\/([\w-]+)/);
    if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}?autoplay=1&mute=1&controls=0&loop=1&playlist=${shortMatch[1]}`;
    return null;
  };

  const detectMediaType = (url) => {
    if (!url) return 'image';
    if (url.match(/youtube\.com\/watch\?v=/) || url.match(/youtu\.be\//)) return 'youtube';
    if (/\.(mp4|webm|mov)$/i.test(url)) return 'video';
    return 'image';
  };

  const renderMediaAlert = (themeOverride, mediaRatio = '16/9') => {
    if (!currentDonor) return null;
    // if (settings.theme === 'gifCard') return null;
    const hl = settings.highlightColor || '#39ff14';
    const fg = settings.textColor || '#c8f5c8';
    const bg = settings.primaryColor || '#2e2f42';
    const monospace = "'Inter', 'Courier New', monospace";
    const scanlineStyle = {
      position: 'absolute', inset: 0,
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
      pointerEvents: 'none', zIndex: 1,
    };
    const pixelBorder = `2px solid ${hl}`;
    const mType = detectMediaType(mediaUrl);

    const MediaBlock = ({ fixedHeight, line = pixelBorder }) => (
      <div className={fixedHeight ? undefined : 'pv-media'} style={{ width: '100%', ...(fixedHeight ? { height: fixedHeight } : { aspectRatio: mediaRatio }), overflow: 'hidden', background: '#000', borderBottom: line, position: 'relative', zIndex: 2 }}>
        {mType === 'youtube' ? (
          <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
            allow="autoplay; encrypted-media" allowFullScreen
            style={{ display: 'block', border: 'none', pointerEvents: 'none' }} />
        ) : mType === 'video' ? (
          <video src={mediaUrl} autoPlay loop muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
      </div>
    );

    const theme = themeOverride || settings.theme || 'modern';
    if (isSeasonalTheme(theme)) {
      return (
        <SeasonalAlertCard
          theme={theme}
          donorName={currentDonor.name}
          amount={`Rp ${currentDonor.amount.toLocaleString('id-ID')}`}
          message={currentDonor.msg}
          progress={60}
          media={<MediaBlock fixedHeight={192} />}
        />
      );
    }

    if (theme === 'taptip') {
      return (
         <TaptipAlertCard
          compact
          textColor={settings.textColor}
          amountColor={settings.highlightColor}
          donorName={currentDonor.name}
          amount={`Rp ${currentDonor.amount.toLocaleString('id-ID')}`}
          message={currentDonor.msg}
          progress={60}
          media={<MediaBlock line="1px solid #27272a" />}
        />
      );
    }

    const wrapperBase = {
      backgroundColor: bg, color: fg,
      maxWidth: `${settings.maxWidth || 380}px`,
      minWidth: '340px',
      width: '100%', overflow: 'hidden',
    };

     if (theme === 'gifCard') {
      return (
          <div style={{
            ...wrapperBase,
            backgroundColor: 'transparent',
            border: 'none',
            boxShadow: 'none',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            overflow: 'visible',
          }}>   
          {/* Media block */}
          <div className="pv-media" style={{ width: '100%', aspectRatio: mediaRatio, overflow: 'hidden', background: '#000', borderBottom: `1px solid ${hl}25`, borderRadius: 0 }}>
            {mType === 'youtube' ? (
              <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
                allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
            ) : mType === 'video' ? (
              <video src={mediaUrl} autoPlay loop muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>
          {/* Info area */}
          <div style={{ width: '100%', padding: '10px 12px', display: 'flex', flexDirection: 'column', textAlign: 'center', gap: 7, alignItems: 'center', justifyContent: 'center'}}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', width: 'max-content' }} className="pv-auto">
              {/* nama */}
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 500, color: fg, borderBottom: `1px solid ${hl}25` }}>
                {currentDonor.name} mengirim
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
                Rp {currentDonor.amount.toLocaleString('id-ID')}
              </div>
            </div>
            {currentDonor.msg && (
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: fg, fontWeight: 400, background: hl + '12', border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5, maxWidth: '100%', borderRadius: 8 }}>
                {currentDonor.msg}
              </div>
            )}
            <div style={{ height: 4, background: hl + '20', overflow: 'hidden', width: '100%' }}>
              <div style={{ height: '100%', width: '60%', background: settings.progressBarColor || hl }} />
            </div>
          </div>
        </div>
      );
    }

    // ── MODERN ──────────────────────────────────────────────────────────────────
    if (theme === 'modern') {
      return (
        <>
          <style>{`@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }`}</style>
          <div style={{ ...wrapperBase, 
            // boxShadow: `0 0 0 2px ${hl}30, 0 8px 32px rgba(0,0,0,0.6)`, 
            border: `2px solid ${settings.borderColor || hl + '40'}`, width: 'max-content', position: 'relative', borderRadius: 18 }}>
            <div style={scanlineStyle} />
            <MediaBlock />
            <div className="pv-auto" style={{ padding: '12px 14px', position: 'relative', zIndex: 2, width: 'max-content' }}>
              <div className="pv-auto" style={{ fontFamily: monospace, fontSize: 20, color: fg, lineHeight: 1.5, marginBottom: 6, width: 'max-content' }}>
                <span style={{ fontWeight: 500 }}>{currentDonor.name}</span>
                <span> mengirim </span>
                <span style={{ fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` }}>
                  Rp {currentDonor.amount.toLocaleString('id-ID')}
                </span>
              </div>
              {currentDonor.msg && (
                <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: 18, color: fg, lineHeight: 1.5, paddingBottom: 6 }}>
                  {currentDonor.msg}
                </div>
              )}
              <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: '60%', background: settings.progressBarColor || hl }} />
              </div>
            </div>
          </div>
        </>
      );
    }

    // ── SMOOTH ──────────────────────────────────────────────────────────────────
    if (theme === 'smooth') {
      return (
        <div style={{ ...wrapperBase, borderRadius: 16, border: `1.5px solid ${hl}30`, 
          }}>
          <MediaBlock />
          <div style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 20, color: fg, lineHeight: 1.6 }}>
              <span style={{ color: fg, fontWeight: 500 }}>{currentDonor.name}</span>
              <span> mengirim </span>
              <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px' }}>
                Rp {currentDonor.amount.toLocaleString('id-ID')}
              </span>
            </div>
            {/* <div style={{ height: 1, background: hl + '25', borderRadius: 99 }} /> */}
            {currentDonor.msg && (
              <div style={{ fontWeight: 400, fontSize: 18, color: fg, background: hl + '10', borderRadius: 8, padding: '1px 12px', lineHeight: 1.6, border: `1px solid ${hl}20` }}>
                {currentDonor.msg}
              </div>
            )}
            <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '60%', background: settings.progressBarColor || hl }} />
            </div>
          </div>
        </div>
      );
    }

    // ── MINIMAL ──────────────────────────────────────────────────────────────────
    return (
      <div style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
        <div style={scanlineStyle} />
        <MediaBlock />
        <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: monospace, fontSize: 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
            <span style={{ fontWeight: 500 }}>{currentDonor.name} - </span>
            <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` }}>
              Rp {currentDonor.amount.toLocaleString('id-ID')}
            </span>
          </div>
          {currentDonor.msg && (
            <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}20`, paddingTop: 8, paddingBottom: 6 }}>
              {currentDonor.msg}
            </div>
          )}
          <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '60%', background: settings.progressBarColor || hl }} />
          </div>
        </div>
      </div>
    );
  };

  const donors = [
    { name: 'Budi', amount: 50000,  msg: 'Semangat terus ngodingnya' },
    { name: 'Reza',  amount: 150000, msg: 'Mantap konten-kontennya'   },
    { name: 'Denis',       amount: 20000,  msg: 'Seru banget streamingnya'                       },
    { name: 'Rizky',     amount: 20000, msg: 'Dukung creator Indonesia'      },
  ];

  const triggerDemo = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const d = donors[donorIdxRef.current % donors.length];
    donorIdxRef.current++;
    setCurrentDonor(d);
    setAnimKey(k => k + 1);
    setShowAlert(true);
  };

  useEffect(() => {
    if (!autoPreviewTick) return;
    triggerDemo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPreviewTick]);

  // tema aktif berubah jadi musiman (termasuk saat settings baru selesai dimuat) -> tab ikut pindah
  useEffect(() => {
    if (!SEASONAL_TABS[settings.theme]) return;
    setPreviewMode(settings.theme);
    if (!currentDonor) triggerDemo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.theme]);

  // useEffect(() => () => timerRef.current && clearTimeout(timerRef.current), []);

  const posMap = {
    'top-left':      { top: '14%', left: '2%' },
    'top-right':     { top: '14%', right: '2%' },
    'bottom-left':   { bottom: '28%', left: '2%' },
    // 'bottom-left':  { bottom: '18%', right: '2%' },
    'top-center':    { top: '14%', left: '50%', transform: 'translateX(-50%)' },
    'bottom-center': { bottom: '18%', left: '50%', transform: 'translateX(-50%)' },
  };

  const animVariants = {
    bounce:        { initial: { scale: 0.5, opacity: 0 }, animate: { scale: [0.5, 1.08, 1], opacity: 1, transition: { duration: 0.5 } }, exit: { scale: 0.8, opacity: 0, transition: { duration: 0.3 } } },
    'slide-left':  { initial: { x: -80, opacity: 0 }, animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } }, exit: { x: -60, opacity: 0, transition: { duration: 0.3 } } },
    'slide-right': { initial: { x: 80,  opacity: 0 }, animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } }, exit: { x:  60, opacity: 0, transition: { duration: 0.3 } } },
    fade:          { initial: { opacity: 0, y: -12 }, animate: { opacity: 1, y: 0, transition: { duration: 0.4 } }, exit: { opacity: 0, y: -8, transition: { duration: 0.3 } } },
  };

  const anim  = animVariants[settings.animation] || animVariants.bounce;
  const pos   = posMap[settings.overlayPosition || 'bottom-left'];
  const bg    = settings.primaryColor || '#2e2f42';
  const fg    = settings.textColor || '#ffffff';
  const maxW  = settings.maxWidth || 280;
  const theme = settings.theme || 'modern';
  // const dur   = currentDonor ? getDuration(settings, currentDonor.amount) : 5;

  // tab yang berisi tema aktif: Natal/Tahun Baru/Idul Fitri -> tab itu; tema biasa -> Alert OBS & Media share
  const tabInUse = (id) => (SEASONAL_TABS[settings.theme] ? id === settings.theme : id === 'alert' || id === 'media');

  const handleFullScreen = () => { testFullScreen(); setIsFullscreen(!isFullscreen); };
  
  const renderAlert = (themeOverride) => {
  if (!currentDonor) return null;
  const hl = settings.highlightColor || '#39ff14';
  const fg = settings.textColor || '#c8f5c8';
  const bg = settings.primaryColor || '#0a1f0a';

  const ts = settings.showTimestamp !== false
    ? (
      <div style={{
        fontSize: 14,
        color: settings.timestampColor || 'rgba(255,255,255,0.35)',
        fontFamily: "Inter', sans-serif",
        letterSpacing: '0.05em',
        fontWeight: 500
      }}>
        {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
      </div>
    )
    : <div />;

  // ── Scanline overlay style (retro CRT) ──
  const scanlineStyle = {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
    pointerEvents: 'none',
    zIndex: 1,
  };

  // ── Pixel border helper ──
  const pixelBorder = `2px solid ${hl}`;
  const dimBorder = `1px solid ${hl}40`;

  // ══════════════════════════════════════════
  // MODERN — Retro terminal HUD
  // ══════════════════════════════════════════
  const modernInner = (
    <div className="pv-inner" style={{ position: 'relative', overflow: 'hidden', }}>
      <div style={scanlineStyle} />
      {/* Header bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: hl + '18',
        borderBottom: pixelBorder,
        padding: '5px 10px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {/* Pixel status dots */}
          {['#ff4444', '#ffaa00', hl].map((c, i) => (
            <span key={i} style={{ width: 7, height: 7, background: c, display: 'inline-block', border: '1px solid rgba(255,255,255,0.2)' }} />
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="pv-body" style={{ padding: '10px 12px', position: 'relative', zIndex: 2 }}>
        {/* Icon + info */}
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 8 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontFamily: "Inter', sans-serif",
              fontSize: 20,
              fontWeight: 500,
              color: fg,
              marginTop: 10,
              lineHeight: 1.1,
              letterSpacing: '-0.5px',
            }}>
              {currentDonor.name}
            </div>
          </div>
          <div style={{
            width: 40,
            height: 40,
            // border: pixelBorder,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 20,
            flexShrink: 0,
            // background: hl + '12',
            imageRendering: 'pixelated',
          }}>
            {renderIconPreview(settings.customIcon, 20)}
          </div>
        </div>

        {/* Amount — big retro display */}
        <div style={{
          fontFamily: "Inter', sans-serif",
          fontSize: 20,
          fontWeight: 500,
          color: hl,
          letterSpacing: '-1px',
          lineHeight: 1,
          marginBottom: 6,
          textShadow: `0 0 12px ${hl}60`,
        }}>
          Rp {currentDonor.amount.toLocaleString('id-ID')}
        </div>

        {/* Message */}
        {currentDonor.msg && (
          <div style={{
            fontFamily: "Inter', sans-serif",
            fontSize: 18,
            color: fg,
            background: 'rgba(255,255,255,0.04)',
            border: dimBorder,
            marginTop: 14,
            borderRadius: 8,
            padding: '5px 8px',
            lineHeight: 1.4,
            width: '100%',
            marginBottom: 10,
          }}>
            {currentDonor.msg}
          </div>
        )}

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
          {ts}
          {/* Pixel progress bar */}
          <div style={{ display: 'flex', gap: 2 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} style={{
                width: 6,
                height: 6,
                background: i < 5 ? (settings.progressBarColor || hl) : hl + '25',
                display: 'inline-block',
              }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const gifCardInner = (
    <div className="pv-inner" style={{ display: 'flex', flexDirection: 'column', width: '100%'}}>
      {/* GIF area — lebar sama dengan card, transparan */}
      <div className="pv-art" style={{
        width: '100%',
        height: 'max-content',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        overflow: 'hidden',
      }}>
        {settings.customIcon?.startsWith('http') || settings.customIcon?.startsWith('/') ? (
          <img
            src={settings.customIcon}
            alt="icon"
            style={{
              width: '100%',      // ← full lebar container
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              marginLeft: -6
            }}
          />
        ) : (
          <span style={{ fontSize: 70, lineHeight: 1 }}>{settings.customIcon || '❤️'}</span>
        )}
      </div>

      {/* Info area */}
      <div style={{
        padding: '10px 12px',
        display: 'flex',
        textAlign: 'center',
        flexDirection: 'column',
        gap: 7,
      }}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap'}}>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18, fontWeight: 500, color: fg,
            borderBottom: `1px solid ${hl}25`, 
            // paddingBottom: 7,
          }}>
            {currentDonor.name} mengirim
          </div>
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            marginLeft: 5,
            fontWeight: 500, color: hl,
            letterSpacing: '-0.5px', lineHeight: 1,
            textShadow: `0 0 10px ${hl}55`,
          }}>
            Rp {currentDonor.amount.toLocaleString('id-ID')}
          </div>
        </div>
        {currentDonor.msg && (
          <div style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18, color: fg, fontWeight: 400,
            borderRadius: 9,
            background: hl + '12', border: `1px solid ${hl}25`,
            padding: '5px 8px', lineHeight: 1.5,
          }}>
            {currentDonor.msg}
          </div>
        )}
        <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '60%', background: settings.progressBarColor || hl, transition: 'width 50ms linear' }} />
        </div>
      </div>
    </div>
  );

  // ══════════════════════════════════════════
  // SMOOTH — Soft rounded card with Poppins
  // ══════════════════════════════════════════
  const smoothInner = (
    <div className="pv-inner" style={{
      fontFamily: "'Inter', sans-serif",
      padding: '14px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
    }}>
      {/* Icon + Nama */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{
            fontSize: 18,
            fontWeight: 500,
            color: fg,          // sebelumnya: settings.timestampColor || fg
            lineHeight: 1.2,    // baris opacity dihapus
          }}>
            {currentDonor.name}
          </div>
        </div>
        <div style={{
          width: 44,
          height: 44,
          borderRadius: 14,
          background: hl + '22',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 18,
          flexShrink: 0,
          border: `1.5px solid ${hl}40`,
        }}>
          {renderIconPreview(settings.customIcon, 22)}
        </div>
      </div>

      {/* Divider tipis */}
      <div style={{ height: 1, background: hl + '25', borderRadius: 99 }} />

      {/* Amount */}
      <div style={{
        fontSize: 18,
        fontWeight: 500,
        color: hl,
        margin: "2px 0px",
        letterSpacing: '-0.5px',
        lineHeight: 1,
      }}>
        Rp {currentDonor.amount.toLocaleString('id-ID')}
      </div>

      {/* Pesan */}
      {currentDonor.msg && (
        <div className="pv-auto" style={{
          fontSize: 18,
          fontWeight: 400,
          color: fg,
          width: 'max-content',
          padding: '0px 0px',
          lineHeight: 1.5
        }}>
          {currentDonor.msg}
        </div>
      )}

      {/* Timestamp */}
      {settings.showTimestamp !== false && (
        <div style={{
          fontSize: 14,
          color: settings.timestampColor || fg,
          opacity: settings.timestampColor ? 1 : 0.35,
          fontWeight: 400,
          letterSpacing: '0.04em',
        }}>
          {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
        </div>
      )}

      <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: '60%', background: settings.progressBarColor || hl, borderRadius: 99, transition: 'width 50ms linear' }} />
      </div>
    </div>
  );

  // ══════════════════════════════════════════
  // MINIMAL — Retro ticker tape
  // ══════════════════════════════════════════
  const minimalInner = (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={scanlineStyle} />
      <div style={{ padding: '10px 12px', position: 'relative', zIndex: 2 }}>
        {/* Top row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 4,
        }}>
          <span style={{
            fontFamily: "Inter', sans-serif",
            fontSize: 20,
            fontWeight: 500,
            color: hl,
            letterSpacing: '-1px',
            textShadow: `0 0 8px ${hl}50`,
          }}>
            Rp {currentDonor.amount.toLocaleString('id-ID')}
          </span>
        </div>

        {/* Name */}
        <div style={{
          fontFamily: "Inter', sans-serif",
          fontSize: 20,
          fontWeight: 500,
          color: fg,
          marginBottom: 3,
          borderBottom: `1px solid ${hl}20`,
          paddingBottom: 5,
        }}>
          {currentDonor.name}
        </div>

        {/* Message */}
        {currentDonor.msg && (
          <div style={{
            fontFamily: "Inter', sans-serif",
            fontSize: 18,
            color: fg,
            width: 'max-content',
            // opacity: 0.7,
            lineHeight: 1.4,
            marginBottom: 4,
          }}>
            {currentDonor.msg}
          </div>
        )}

        {/* Bottom */}
        <div style={{ display: 'flex', fontSize: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          {ts}
        </div>

        <div style={{ height: 2, marginTop: 6, background: 'rgba(255,255,255,0.06)' }}>
          <div style={{ height: '100%', width: '60%', background: settings.progressBarColor || hl, transition: 'width 50ms linear' }} />
        </div>
      </div>
    </div>
  );

 const activeTheme = themeOverride || settings.theme || 'modern';
 if (isSeasonalTheme(activeTheme)) {
   return (
     <SeasonalAlertCard
       theme={activeTheme}
       timeColor={settings.timestampColor}
       donorName={currentDonor.name}
       amount={`Rp ${currentDonor.amount.toLocaleString('id-ID')}`}
       message={currentDonor.msg}
       progress={60}
       timestamp={settings.showTimestamp !== false ? new Date().toLocaleTimeString('id-ID', { hour12: false }) : null}
     />
   );
 }

 if (activeTheme === 'taptip') {
    return (
      <TaptipAlertCard
        donorName={currentDonor.name}
        timeColor={settings.timestampColor}
        textColor={settings.textColor}   
        amount={`Rp ${currentDonor.amount.toLocaleString('id-ID')}`}
        message={currentDonor.msg}
        progress={60}
        amountColor={settings.highlightColor}
        timestamp={settings.showTimestamp !== false ? new Date().toLocaleTimeString('id-ID', { hour12: false }) : null}
      />
    );
  }

 const innerMap = { modern: modernInner, smooth: smoothInner, gifCard: gifCardInner };

  return (
    <>
      <style>{`@keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }`}</style>
      <div style={{
        backgroundColor: activeTheme === 'gifCard' ? 'transparent' : bg,
        color: fg,
        borderRadius: 20,
        width: '100%',
        border: activeTheme === 'gifCard' ? 'none' : `2px solid ${settings.borderColor || hl + '40'}`,
        imageRendering: 'pixelated',
      }}>
        {innerMap[activeTheme] ?? modernInner}
      </div>
    </>
  );
};

  const FullscreenPreview = () => (
    <AnimatePresence>
      {isFullscreen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed w-[100%] right-0 inset-0 z-[999999999] bg-black flex flex-col">
          <div className="flex items-center justify-between py-3 md:py-4 bg-black/80 backdrop-blur-sm border-b border-white/10 flex-shrink-0">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 bg-red-500 rounded-[16px]  animate-pulse" />
              <span className="text-white font-black text-sm tracking-wide">LIVE PREVIEW</span>
              <span className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-black rounded-[16px]  tracking-widest">OBS SIMULATION</span>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={triggerDemo} className="cursor-pointer active:scale-[0.99] flex items-center gap-3 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-[16px] font-black text-xs transition-all">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-[16px]  animate-pulse" /> Simulasi Donasi
              </button>
              <button onClick={() => handleFullScreen()} className="cursor-pointer active:scale-[0.99] flex items-center gap-3 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-[16px]  font-black text-xs transition-all border border-white/10">
                ✕ Tutup
              </button>
            </div>
          </div>
          <div className="flex-1 relative overflow-hidden" style={{ background: '#09090b' }}>
            <div className="absolute inset-0 pointer-events-none">
              <AnimatePresence>
                {showAlert && (
                  <motion.div key={animKey} initial={animVariants[settings.animation]?.initial || animVariants.bounce.initial} animate={animVariants[settings.animation]?.animate || animVariants.bounce.animate} exit={animVariants[settings.animation]?.exit || animVariants.bounce.exit} style={{ position: 'absolute', ...posMap[settings.overlayPosition || 'bottom-left'], zIndex: 10, width: settings.theme === 'taptip' ? 420 : undefined }}>
                    {renderAlert()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

    return (
    <div className="relative space-y-2.5 block">
      <style>{FILL_CSS}</style>
      <FullscreenPreview />

      {/* Tab switcher */}
      <div className="flex gap-2.5">
        {/* Tab switcher */}
        <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-1.5 rounded-[16px] bg-slate-100 dark:bg-slate-800 p-2 border border-slate-500 rounded-[16px]">
          {[{ id: 'alert', label: '⚡ Alert OBS' }, { id: 'media', label: '🎬 Media share' },
            ...Object.entries(SEASONAL_TABS).map(([id, label]) => ({ id, label }))].map(tab => (
           <button key={tab.id} onClick={() => {
              setPreviewMode(tab.id);
              if (SEASONAL_TABS[tab.id]) {
                if (!currentDonor) triggerDemo();
              } else {
                onPreviewModeChange?.(tab.id);
              }
            }}
              className={`cursor-pointer flex-1 py-3 text-[13px] font-black rounded-[12px] border transition-all ${
                tabInUse(tab.id)
                  ? `bg-[#A5F3FC] text-black ${previewMode === tab.id ? 'border-white shadow-md' : 'border-transparent opacity-70 hover:opacity-100'}`
                  : previewMode === tab.id
                    ? 'border-slate-400/70 dark:border-slate-500/80 bg-white/30 dark:bg-slate-900/60 text-slate-800 dark:text-slate-100 shadow-sm'
                    : 'border-slate-300/80 dark:border-slate-600 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

     {SEASONAL_TABS[previewMode] && currentDonor && (
        <div
          className="grid w-full gap-3.5 mt-3"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))' }}
        >
          {[
            { id: 'alert', label: 'Alert OBS', render: renderAlert },
            { id: 'media', label: 'Media share', render: renderMediaAlert },
          ].map(({ id, label, render }) => {
            const isActive = settings.theme === previewMode;
            return (
              <button
                type="button"
                key={id}
                onClick={() => onThemeChange?.(previewMode)}
                className="flex flex-col gap-1.5 cursor-pointer text-left"
              >
                <div
                  className={`relative overflow-hidden flex-1 w-full rounded-[16px] min-h-[410px] shadow-xl transition-all border-2`}
                  style={{
                    background: '#09090b',
                  }}
                >
                  {isActive && <ActiveMark />}
                  <div className="pv-fill pointer-events-none">{render(previewMode)}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      <div className={`${SEASONAL_TABS[previewMode] ? 'hidden' : 'grid'} pv-grid gap-2.5 mt-3`}>
        {['modern', 'taptip', 'smooth', 'gifCard'].map((themeName) => {
          const isActive = (settings.theme || 'modern') === themeName;
          return (
          <button
            type="button"
            key={themeName}
            onClick={() => onThemeChange?.(themeName)}
            className="flex flex-col gap-1.5 cursor-pointer text-left"
          >
            <div
              className={`relative overflow-hidden rounded-[16px] w-full h-[340px] shadow-xl transition-all border-2 ${isActive ? 'border-slate-300 !p-4' : 'border-slate-600 hover:border-slate-400'}`}
              style={{ aspectRatio: '16/9', background: '#000' }}
            >
            <div
                className="absolute inset-0"
                style={{
                  background: '#09090b',
                }}
              />
              {isActive && <ActiveMark />}
              <div className="pv-fill pointer-events-none">
                {showAlert && previewMode === 'alert' && renderAlert(themeName)}
                {showAlert && previewMode === 'media' && renderMediaAlert(themeName, '2/1')}
              </div>
            </div>
          </button>
          );
        })}
      </div>
    </div>
  );
}