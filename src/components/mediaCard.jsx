// components/mediaCard.jsx — tampilan media share untuk MediaShareOverlay dan CombinedOverlay
import { motion } from 'framer-motion';
import { API_URL } from '../hooks/overlayShared';
import { ANIM, renderAmount } from './alertCard';
import { SeasonalAlertCard, SEASONAL_WRAPPER_STYLE, isSeasonalTheme } from './seasonalThemes';
import { TaptipAlertCard, TAPTIP_WRAPPER_STYLE } from './taptiptupAlertCard';

const FONT = "'Inter', sans-serif";

const getYouTubeEmbedUrl = (url, startSeconds = 0) => {
  const start = startSeconds > 0 ? `&start=${Math.floor(startSeconds)}` : '';

  if (/youtube(-nocookie)?\.com\/embed\//.test(url)) {
    if (!start || url.includes('&start=')) return url;
    return url + (url.includes('?') ? '&' : '?') + start.slice(1);
  }

  const live = url.match(/youtube\.com\/live\/([\w-]+)/);
  if (live) return `https://www.youtube.com/embed/${live[1]}?autoplay=1&mute=0&controls=0&enablejsapi=1`;

  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([\w-]+)/);
  if (!match) return null;
  const id = match[1];
  return `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&controls=0&loop=1&playlist=${id}&enablejsapi=1${start}`;
};

const detectMediaType = (url, mediaType) => {
  if (/youtube(-nocookie)?\.com\/(embed|live|shorts)\/|youtube\.com\/watch\?v=|youtu\.be\//.test(url)) return 'youtube';
  if (/tiktok\.com/i.test(url)) return 'tiktok';
  if (mediaType === 'video' || mediaType === 'image') return mediaType;
  return /\.(mp4|webm|mov|ogg)$/i.test(url) ? 'video' : 'image';
};

const MediaBlock = ({ alert, line, playerRef }) => {
  if (!alert.mediaUrl) return null;

  if (alert.videoBlocked) {
    return (
      <div style={{ width: '100%', height: 270, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', borderBottom: line, position: 'relative', zIndex: 2, gap: 10 }}>
        <span style={{ fontSize: 34 }}>⚠️</span>
        <span style={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: '#ff4444', letterSpacing: '0.1em', textTransform: 'uppercase', textAlign: 'center', padding: '0 16px' }}>
          {alert.blockReason || 'Video Melanggar Kebijakan'}
        </span>
      </div>
    );
  }

  const type = detectMediaType(alert.mediaUrl, alert.mediaType);
  const embedUrl = type === 'youtube' ? getYouTubeEmbedUrl(alert.mediaUrl, alert.startTime || 0) : null;
  const fill = { width: '100%', height: '100%', objectFit: 'cover', display: 'block' };

  return (
    <div style={{ width: '100%', aspectRatio: type === 'tiktok' ? '9/16' : '16/9', overflow: 'hidden', background: '#000', borderBottom: line, position: 'relative', zIndex: 2 }}>
      {embedUrl && (
        <iframe ref={playerRef} key={embedUrl} src={embedUrl} width="100%" height="100%" allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
      )}
      {type === 'tiktok' && (
        <video ref={playerRef} src={`${API_URL}/api/midtrans/tiktok-stream?url=${encodeURIComponent(alert.mediaUrl)}`} autoPlay loop playsInline style={fill} />
      )}
      {type === 'video' && <video ref={playerRef} src={alert.mediaUrl} autoPlay loop muted style={fill} />}
      {type === 'image' && <img src={alert.mediaUrl} alt="media" style={fill} />}
    </div>
  );
};

const Bar = ({ progress, color, track, height = 3, style }) => (
  <div style={{ height, background: track, borderRadius: 99, overflow: 'hidden', ...style }}>
    <div style={{ height: '100%', width: `${progress}%`, background: color, transition: 'width 50ms linear' }} />
  </div>
);

const MediaInner = ({ alert, config, progress, playerRef }) => {
  const bg = config.primaryColor || '#6366f1';
  const fg = config.textColor || '#ffffff';
  const hl = config.highlightColor || '#a5b4fc';
  const theme = config.theme || 'modern';
  const bar = config.progressBarColor || hl;
  const scanline = {
    position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
  };
  const media = <MediaBlock alert={alert} playerRef={playerRef} line={theme === 'taptip' ? '1px solid #27272a' : `2px solid ${hl}`} />;
  const message = { fontFamily: FONT, fontSize: 18, color: fg, lineHeight: 1.5, maxWidth: 500 };

  if (isSeasonalTheme(theme)) {
    return (
      <SeasonalAlertCard theme={theme} donorName={alert.donorName} amount={renderAmount(alert)}
        message={alert.message} progress={progress} media={media} />
    );
  }

  if (theme === 'taptip') {
    return (
      <TaptipAlertCard compact textColor={fg} amountColor={hl} donorName={alert.donorName}
        amount={renderAmount(alert)} message={alert.message} progress={progress} media={media} />
    );
  }

  if (theme === 'modern') {
    return (
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={scanline} />
        {media}
        <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: FONT, fontSize: 20, color: fg, lineHeight: 1.5, marginBottom: 6, textAlign: 'center' }}>
            <span style={{ fontWeight: 500 }}>{alert.donorName}</span>
            <span> mengirim </span>
            {renderAmount(alert, { fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` })}
          </div>
          {alert.message && <div style={{ ...message, fontWeight: 600, textAlign: 'center' }}>{alert.message}</div>}
          <Bar progress={progress} color={bar} track={hl + '25'} style={{ marginTop: 10 }} />
        </div>
      </div>
    );
  }

  if (theme === 'smooth') {
    return (
      <div style={{ fontFamily: FONT, overflow: 'hidden' }}>
        {media}
        <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ fontSize: 20, color: fg, lineHeight: 1, textAlign: 'center' }}>
            <span>{alert.donorName}</span>
            <span> mengirim </span>
            {renderAmount(alert, { color: hl, letterSpacing: '-0.5px' })}
          </div>
          {alert.message && (
            <div style={{ ...message, fontWeight: 600, textAlign: 'center', background: 'rgba(255,255,255,0.04)', border: `1px solid ${hl}35`, padding: '4px 10px', borderRadius: 8 }}>
              {alert.message}
            </div>
          )}
          <Bar progress={progress} color={bar} track={hl + '25'} />
        </div>
      </div>
    );
  }

  if (theme === 'gifCard') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', alignItems: 'center' }}>
        <div style={{ width: '100%' }}>{media}</div>
        <div style={{ padding: '10px 12px', display: 'flex', textAlign: 'center', flexDirection: 'column', gap: 7 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontFamily: FONT, fontSize: 20, width: 'max-content', fontWeight: 500, color: fg, borderBottom: `1px solid ${hl}25` }}>
              {alert.donorName} mengirim
            </div>
            {renderAmount(alert, { fontFamily: FONT, fontSize: 20, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` })}
          </div>
          {alert.message && (
            <div style={{ ...message, minWidth: 350, borderRadius: 10, background: bg, border: `1px solid ${hl}25`, padding: '5px 8px' }}>
              {alert.message}
            </div>
          )}
          <Bar progress={progress} color={bar} track={hl + '20'} />
        </div>
      </div>
    );
  }

  // minimal
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={scanline} />
      {media}
      <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
        <div style={{ fontFamily: FONT, fontSize: 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
          <span style={{ fontWeight: 500 }}>{alert.donorName} - </span>
          {renderAmount(alert, { fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` })}
        </div>
        {alert.message && (
          <div style={{ ...message, fontWeight: 600, borderTop: `1px solid ${hl}30`, paddingTop: 8 }}>{alert.message}</div>
        )}
        <Bar progress={progress} color={bar} track="rgba(255,255,255,0.06)" height={2} style={{ marginTop: 10 }} />
      </div>
    </div>
  );
};

const MediaCard = ({ alert, config, progress, playerRef }) => {
  const theme = config.theme || 'modern';
  const isGif = theme === 'gifCard';
  const anim = ANIM[config.animation] || ANIM.bounce;

  return (
    <motion.div
      initial={anim.initial}
      animate={anim.animate}
      exit={anim.exit}
      style={{
        backgroundColor: isGif ? 'transparent' : config.primaryColor || '#6366f1',
        color: config.textColor || '#ffffff',
        width: 480,
        borderRadius: 20,
        border: isGif ? 'none' : `1px solid ${config.borderColor || 'rgba(255,255,255,0.15)'}`,
        boxShadow: isGif ? 'none' : '0 16px 40px rgba(0,0,0,0.55)',
        overflow: isGif ? 'visible' : 'hidden',
        fontFamily: FONT,
        ...(isSeasonalTheme(theme) ? SEASONAL_WRAPPER_STYLE : {}),
        ...(theme === 'taptip' ? { ...TAPTIP_WRAPPER_STYLE, width: 480, maxWidth: 480 } : {}),
      }}
    >
      <MediaInner alert={alert} config={config} progress={progress} playerRef={playerRef} />
    </motion.div>
  );
};

export default MediaCard;