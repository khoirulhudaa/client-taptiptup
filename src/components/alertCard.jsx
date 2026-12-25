// components/alertCard.jsx — tampilan alert untuk OverlayAlert dan CombinedOverlay
import { motion } from 'framer-motion';
import { TaptipAlertCard, TAPTIP_WRAPPER_STYLE } from './taptiptupAlertCard';
import { SeasonalAlertCard, SEASONAL_WRAPPER_STYLE, isSeasonalTheme } from './seasonalThemes';

const SHADOW_CLASS = 'text-slate-900 dark:text-white -translate-y-[3px] translate-x-[-3px] [box-shadow:4px_6px_0_#f1f5f9] dark:[box-shadow:4px_4px_0_#99a3b1] border border-slate-300';

export const ANIM = {
  bounce: {
    initial: { scale: 0.5, opacity: 0, y: 40 },
    animate: { scale: [0.5, 1.08, 1], opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { scale: 0.8, opacity: 0, transition: { duration: 0.3 } },
  },
  'slide-left': {
    initial: { x: -80, opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { x: -60, opacity: 0, transition: { duration: 0.3 } },
  },
  'slide-right': {
    initial: { x: 80, opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
    exit: { x: 60, opacity: 0, transition: { duration: 0.3 } },
  },
  fade: {
    initial: { opacity: 0, y: -12 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, y: -8, transition: { duration: 0.3 } },
  },
};

const formatTimestamp = (date) =>
  new Date(date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

const renderIcon = (icon, size = 20) => {
  if (!icon) return '🤑';
  if (icon.startsWith('http') || icon.startsWith('/')) {
    return <img src={icon} alt="icon" style={{ width: size, height: size, objectFit: 'contain' }} />;
  }
  return icon;
};

export const renderAmount = (alert, style = {}) => {
  const item = alert.donationItem;
  if (item?.name) {
    const qty = item.quantity || 1;
    return <span style={style}>{item.emoji || '🎁'} {item.name}{qty > 1 ? ` ×${qty}` : ''}</span>;
  }
  return <span style={style}>Rp {Number(alert.amount).toLocaleString('id-ID')}</span>;
};

const AlertInner = ({ alert, config, progress }) => {
  const bg = config.primaryColor || '#6366f1';
  const fg = config.textColor || '#ffffff';
  const hl = config.highlightColor || '#a5b4fc';
  const theme = config.theme || 'modern';
  const customIcon = config.customIcon || '';
  const timeColor = config.timestampColor || '';
  const bar = config.progressBarColor || hl;
  const time = config.showTimestamp !== false && alert.receivedAt ? formatTimestamp(alert.receivedAt) : null;
  const font = "'Inter', sans-serif";
  const scanline = {
    position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1,
    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
  };

  if (isSeasonalTheme(theme)) {
    return (
      <SeasonalAlertCard theme={theme} donorName={alert.donorName} timeColor={timeColor}
        amount={renderAmount(alert)} message={alert.message} progress={progress} timestamp={time} />
    );
  }

  if (theme === 'taptip') {
    return (
      <TaptipAlertCard donorName={alert.donorName} amount={renderAmount(alert)} message={alert.message}
        textColor={fg} amountColor={hl} timeColor={timeColor} progress={progress}
        timestamp={time} gif={alert.donorGifChoice} />
    );
  }

  if (theme === 'modern') {
    return (
      <div className={SHADOW_CLASS} style={{ position: 'relative', overflow: 'hidden', borderRadius: 10 }}>
        <div style={scanline} />
        <div style={{ display: 'flex', gap: 4, background: hl + '18', borderBottom: `2px solid ${hl}`, padding: '5px 13px', position: 'relative', zIndex: 2 }}>
          {['#ff4444', '#ffaa00', hl].map((c, i) => (
            <span key={i} style={{ width: 7, height: 7, background: c, display: 'inline-block', border: '1px solid rgba(255,255,255,0.2)' }} />
          ))}
        </div>
        <div style={{ padding: '10px 13px', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
            <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'start' }}>
              <div style={{ fontFamily: font, fontSize: 20, fontWeight: 500, color: fg, marginBottom: 8 }}>{alert.donorName}</div>
              {renderAmount(alert, { position: 'relative', top: 1, fontFamily: font, fontSize: 18, fontWeight: 500, color: hl, marginBottom: 6, textShadow: `0 0 10px ${hl}55` })}
            </div>
            <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, position: 'relative', top: -6 }}>
              {renderIcon(customIcon, 20)}
            </div>
          </div>
          {alert.message && (
            <div style={{ fontFamily: font, fontSize: 18, color: fg, borderRadius: 8, maxWidth: 500, background: 'rgba(255,255,255,0.04)', border: `1px solid ${hl}35`, padding: '5px 8px', lineHeight: 1.4, marginBottom: 6 }}>
              {alert.message}
            </div>
          )}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
            <div style={{ fontFamily: font, fontSize: 14, color: timeColor || 'rgba(255,255,255,0.35)', letterSpacing: '0.05em' }}>{time}</div>
            <div style={{ display: 'flex', gap: 2 }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} style={{ width: 6, height: 6, display: 'inline-block', background: i < Math.round(progress / 12.5) ? bar : hl + '22' }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'gifCard') {
    const isImage = customIcon.startsWith('http') || customIcon.startsWith('/');
    return (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
        <div style={{ width: '100%', height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16, overflow: 'hidden' }}>
          {isImage
            ? <img src={customIcon} alt="icon" style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', marginLeft: -6 }} />
            : <span style={{ fontSize: 72, lineHeight: 1 }}>{customIcon || '💜'}</span>}
        </div>
        <div style={{ padding: '10px 0', display: 'flex', textAlign: 'center', flexDirection: 'column', alignItems: 'center', gap: 7, width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ fontFamily: font, fontSize: 20, width: 'max-content', fontWeight: 500, color: fg, borderBottom: `1px solid ${hl}25` }}>
              {alert.donorName} mengirim
            </div>
            {renderAmount(alert, { fontFamily: font, fontSize: 20, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` })}
          </div>
          {alert.message && (
            <div style={{ fontFamily: font, fontSize: 18, color: fg, minWidth: 400, maxWidth: 500, borderRadius: 12, background: bg, border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5 }}>
              {alert.message}
            </div>
          )}
          <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${progress}%`, background: bar, transition: 'width 50ms linear' }} />
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'smooth') {
    return (
      <div className={`${SHADOW_CLASS} rounded-xl`} style={{ fontFamily: font, padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ fontSize: 20, fontWeight: 500, color: fg }}>{alert.donorName}</div>
        <div style={{ height: 1, background: hl + '25', borderRadius: 99 }} />
        {renderAmount(alert, { fontSize: 18, padding: '0 3px', fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, marginLeft: -3 })}
        {alert.message && <div style={{ fontSize: 18, color: fg, maxWidth: 500, lineHeight: 1.5 }}>{alert.message}</div>}
        {time && <div style={{ fontSize: 14, color: timeColor || fg, opacity: timeColor ? 1 : 0.7, letterSpacing: '0.04em' }}>{time}</div>}
        <div style={{ height: 3, background: hl + '25', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${progress}%`, background: bar, borderRadius: 99, transition: 'width 50ms linear' }} />
        </div>
      </div>
    );
  }

  // minimal
  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={scanline} />
      <div style={{ padding: '10px 6px', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
          {renderAmount(alert, { fontFamily: font, fontSize: 20, fontWeight: 500, color: hl, textShadow: `0 0 8px ${hl}50`, marginLeft: -3 })}
        </div>
        <div style={{ fontFamily: font, fontSize: 20, fontWeight: 500, color: fg, marginBottom: 3, borderBottom: `1px solid ${hl}20`, paddingBottom: 5 }}>
          {alert.donorName}
        </div>
        {alert.message && (
          <div style={{ fontFamily: font, fontSize: 18, color: fg, lineHeight: 1.4, marginBottom: 4, maxWidth: 500 }}>{alert.message}</div>
        )}
        <div style={{ fontFamily: font, fontSize: 14, color: timeColor || 'rgba(255,255,255,0.35)' }}>{time}</div>
        <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', marginTop: 6 }}>
          <div style={{ height: '100%', width: `${progress}%`, background: bar, transition: 'width 50ms linear' }} />
        </div>
      </div>
    </div>
  );
};

const AlertCard = ({ alert, config, progress }) => {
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
        position: 'relative',
        padding: 6,
        width: isGif ? 500 : 'max-content',
        minWidth: isGif ? undefined : 320,
        maxWidth: isGif ? undefined : 460,
        borderRadius: 20,
        border: isGif ? 'none' : `1px solid ${config.borderColor || 'rgba(255,255,255,0.15)'}`,
        boxShadow: isGif ? 'none' : '0 16px 40px rgba(0,0,0,0.55)',
        overflow: isGif ? 'visible' : 'hidden',
        fontFamily: "'Inter', -apple-system, 'Segoe UI', sans-serif",
        ...(isSeasonalTheme(theme) ? SEASONAL_WRAPPER_STYLE : {}),
        ...(theme === 'taptip' ? TAPTIP_WRAPPER_STYLE : {}),
      }}
    >
      {alert.donorGifChoice && theme !== 'taptip' && (
        <img src={alert.donorGifChoice} alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.25, pointerEvents: 'none', borderRadius: 20 }} />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <AlertInner alert={alert} config={config} progress={progress} />
      </div>
    </motion.div>
  );
};

export default AlertCard;