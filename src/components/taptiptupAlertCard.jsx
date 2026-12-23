import { useEffect, useRef } from 'react';

// Wrapper overlay dibuat polos, semua tampilan diatur oleh kartu
export const TAPTIP_WRAPPER_STYLE = {
  backgroundColor: 'transparent',
  border: 'none',
  boxShadow: 'none',
  padding: 0,
  width: 420,
  maxWidth: 460,
  overflow: 'visible',
};

// Gumpalan titik abstrak yang berkelap-kelip, sama seperti di halaman TapTipTup
function Dots({ shape, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let dots = [], w = 0, h = 0, raf = 0, last = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (const d of dots) {
        const cloud = Math.sin(d.x * 0.012 + t * 0.0003) * Math.cos(d.y * 0.018 - t * 0.0002) + Math.sin((d.x + d.y) * 0.007 + t * 0.00015);
        const blink = (Math.sin(t * d.speed + d.phase) + 1) / 2;
        ctx.globalAlpha = d.strength * Math.min(0.8, 0.08 + Math.max(0, cloud) * 0.17 * (0.4 + blink) + blink ** 12 * 0.5);
        ctx.fillRect(d.x, d.y, 3, 3);
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = 0; y < h; y += 11) {
        for (let x = 0; x < w; x += 11) {
          const nx = (x / w) * 2 - 1, ny = (y / h) * 2 - 1;
          const a = Math.atan2(ny, nx);
          const edge = 0.72 + 0.18 * Math.sin(3 * a + shape) + 0.1 * Math.sin(5 * a + shape * 2.3);
          const depth = Math.max(0, 1 - Math.hypot(nx, ny) / edge);
          if (Math.random() > depth * 1.8) continue;
          dots.push({ x, y, strength: Math.sqrt(depth), phase: Math.random() * 6.28, speed: 0.001 + Math.random() * 0.003 });
        }
      }
      draw(last);
    };

    const loop = (t) => {
      if (t - last > 50) { last = t; draw(t); }
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    raf = requestAnimationFrame(loop);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [shape]);

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'absolute', pointerEvents: 'none', ...style }} />;
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&display=swap');
.tta-wrap{display:flex;flex-direction:column;width:100%;font-family:'Space Grotesk',sans-serif;text-align:left}
.tta-wrap *{box-sizing:border-box}
.tta-card{position:relative;isolation:isolate;overflow:hidden;flex:1;display:flex;flex-direction:column;justify-content:center;background:#000;color:#fff;border:1px solid #27272a;border-radius:24px}
.tta-body{position:relative;display:flex;flex-direction:column;gap:12px;padding:8px 22px 12px 22px}
.tta-kicker{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a5f3fc}
.tta-name{font-size:22px;font-weight:500;line-height:1.2;overflow-wrap:anywhere}
.tta-amount{font-size:38px;font-weight:300;letter-spacing:-.04em;line-height:1.1}
.tta-msg{font-size:17px;line-height:1.5;color:#d4d4d8;overflow-wrap:anywhere}
.tta-time{font-size:12px;color:#71717a}
.tta-bar{height:3px;border-radius:99px;background:#27272a;overflow:hidden}
.tta-bar i{display:block;height:100%;background:#a5f3fc;transition:width 50ms linear}
.pv-fill .tta-wrap{padding:0;height:100%}
.tta-line{font-size:20px;line-height:1.5;overflow-wrap:anywhere}
.tta-line b{font-weight:500}
.pv-fill .tta-card{border:0;border-radius:0}
`;

export function TaptipAlertCard({ donorName, amount, amountColor, message, progress = 60, textColor, timestamp, media, gif, compact, timeColor }) {
  return (
    <div className="tta-wrap">
      <style>{CSS}</style>
      <div className="tta-card">
        {gif && (
          <img src={gif} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.2, zIndex: -2 }} />
        )}
        <Dots shape={2} style={{ top: '-30%', right: '-18%', width: '70%', height: '95%', zIndex: -1 }} />
        <Dots shape={6} style={{ bottom: '-30%', left: '-18%', width: '60%', height: '80%', zIndex: -1 }} />
        {media}
        <div className="tta-body">
          {compact ? (
            <div className="tta-line"><b style={{ color: textColor }}>{donorName}</b> mengirim <b style={{ color: amountColor }}>{amount}</b></div>
          ) : (
            <>
              <span className="tta-kicker">Dukungan masuk</span>
              <div className="tta-name" style={{ color: textColor }}>{donorName}</div>
              <div className="tta-amount" style={{ color: amountColor }}>{amount}</div>
            </>
          )}
          {message && <div className="tta-msg" style={{ color: textColor }}>{message}</div>}
          {timestamp && <div className="tta-time" style={timeColor ? { color: timeColor } : undefined}>{timestamp}</div>}
          <div className="tta-bar"><i style={{ width: `${progress}%` }} /></div>
        </div>
      </div>
    </div>
  );
}