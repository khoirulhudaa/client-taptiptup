import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SuggestionForm from "../components/FormSuggestion";
import InstagramSection from "../components/InstagramSection";
import WhatsAppChannel from "../components/WhatsAppChannel";

// Cek berkala di situs resmi tiap platform sebelum dipublikasikan
const FEES = [
  { name: "Sociabuzz", donate: "5%", wd: "Rp 4.500" },
  { name: "TapTipTup", donate: "3,5%", wd: "Rp 4.000", us: true },
  { name: "TipTap", donate: "3%", wd: "Rp 6.500" },
];

const STATS = [
  { value: "Rp 1rb", label: "Minimal dukungan" },
  { value: "3,5%", label: "Potongan per dukungan" },
  { value: "Rp 4rb", label: "Biaya penarikan" },
];

const MODES = [
  { tag: "Nominal", title: "Ketik berapa saja", desc: "Penonton bebas menentukan jumlahnya", sample: "Rp 1.275.000" },
  { tag: "Item / Gift", title: "Kirim hadiah", desc: "Diamond, Sushi, Kue susu dan lainnya", sample: "💎 × 500" },
];

const FEATURES = [
  ["Kustom tema & warna", "Ubah warna, font, dan animasi sesuai brand stream-mu."],
  ["Suara per nominal", "Atur sound berbeda untuk tiap tier dukungan."],
  ["Posisi & ukuran bebas", "Geser posisi alert, goal bar, dan leaderboard dari dashboard."],
];

// [nama, inisial, warna aksen]
const PLATFORMS = [
  ["OBS Studio", "OB", "#d4d4d8"],
  ["Streamlabs", "SL", "#80f5d2"],
  ["YouTube", "YT", "#ff4e45"],
  ["TikTok", "TT", "#25f4ee"],
  ["Twitch", "TW", "#a970ff"],
  ["Facebook Gaming", "FB", "#4c8dff"],
  ["Instagram", "IG", "#f56bb0"],
];

function Reveal({ children, delay = 0, className, style }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Taruh gambar latar milikmu di folder public/, lalu isi path-nya, mis. "/live-bg.jpg"
const CTA_IMAGE = "";

function Marquee({ reverse = false }) {
  const list = reverse ? [...PLATFORMS].reverse() : PLATFORMS;
  // dua set identik supaya gerakannya nyambung tanpa putus
  return (
    <div className={`ttx-marquee ${reverse ? "is-reverse" : ""}`} aria-hidden="true">
      <div className="ttx-track">
        {[0, 1].map(set => (
          <div key={set} className="ttx-set">
            {[...list, ...list].map(([name, initial, color], i) => (
              <span key={i} className="ttx-app">
                <i style={{ color, background: color + "1f" }}>{initial}</i>
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
function Footer() {
  return (
    <footer className="ttx-footer">
      <div className="ttx-foot-row">
        <a href="#top" className="ttx-logo">
          PT TAPTIPTUP DIGITAL NUSANTARA
        </a>
      </div>

      <div className="ttx-foot-row ttx-foot-main">
        <p>Platform dukungan streamer asal Indonesia. <span>Lebih banyak yang sampai ke kamu</span>
        </p>
        <br />
        <nav className="ttx-btn !cursor-pointer" aria-label="Akun">
          <Link to="/register">Daftar gratis sekarang</Link>
        </nav>
      </div>

      <div className="ttx-foot-bottom">
        <span className="uppercase">© 2027 taptiptup.web.id</span>
        -
        <Link to="/privacy-policy" className="uppercase">@ 2027 kebijakan privasi</Link>
      </div>
    </footer>
  );
}

function Kicker({ children, C }) {
  return (
    <span style={{
      fontFamily: "'Space Mono', monospace",
      fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase",
      color: C.lime, marginBottom: 16, display: "block",
    }}>
      {children}
    </span>
  );
}

const THEMES2 = [
  { id: "modern",  label: "Taptip 1" },
  // { id: "minimal", label: "Taptip 2" },
  { id: "smooth",  label: "Taptip 3" },
  { id: "gifCard", label: "Pop Card" },
];
 
const ICONS = ["❤️","🔥","💎","👑","🎮","⭐","🚀","💰","🎯","⚡","🐧","🏆"];
 
const ANIM_OPTIONS = [
  { id: "bounce", label: "Bounce" },
  { id: "slide",  label: "Slide"  },
  { id: "fade",   label: "Fade"   },
];
 
const PRESETS = [
  { label: "Neon Night",  bg: "#0a0f1e", hl: "#39ff14", tx: "#d4ffda" },
  { label: "Toska Dark",  bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff" },
  { label: "Sakura",      bg: "#1a0010", hl: "#ff6eb4", tx: "#ffe0f0" },
];
 
const DEMO_DONORS = [
  { name: "BudiGamer99",   amount: 10000,  msg: "Semangat terus streamnya bang!" },
  { name: "SultanStream",  amount: 10000, msg: "Sultan hadir, kuy naik rank!" },
  { name: "FansSetia01",   amount: 25000,   msg: "Sering-sering livestream ya kak" },
  { name: "AnonymDragon",  amount: 50000,  msg: "GG banget, keep it up brooo!" },
];
 
const ANIM_VARIANTS = {
  bounce: {
    initial: { scale: 0.5, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 350, damping: 18 } },
    exit:    { scale: 0.8, opacity: 0, transition: { duration: 0.2 } },
  },
  slide: {
    initial: { x: -60, opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { duration: 0.38, ease: "easeOut" } },
    exit:    { x: -40, opacity: 0, transition: { duration: 0.2 } },
  },
  fade: {
    initial: { y: -18, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.36 } },
    exit:    { y: -10, opacity: 0, transition: { duration: 0.2 } },
  },
};

const MEDIA_PRESETS = [
  { url: 'https://picsum.photos/400/300?random=1', type: 'image', label: 'Foto' },
  { url: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif', type: 'image', label: 'GIF' },
  { url: 'https://picsum.photos/400/300?random=2', type: 'image', label: 'Foto 2' },
  { url: 'https://media.giphy.com/media/JIX9t2j0ZTN9S/giphy.gif', type: 'image', label: 'GIF Kucing' },
];

function detectMediaType(url) {
  if (!url) return 'image';
  if (/youtube\.com|youtu\.be/.test(url)) return 'youtube';
  if (/\.(mp4|webm|mov)$/i.test(url)) return 'video';
  return 'image';
}

function getYouTubeEmbedUrl(url) {
  const match = url.match(/(?:v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  const id = match ? match[1] : '';
  return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}`;
}

 // ── Render persis sama dengan renderAlert() di dashboard ──────────────────────
function AlertPreview({ cfg, animKey }) {
  const isMobile = window.innerWidth < 800;  // ← tambah ini
  const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
  const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

  const settings = {
    theme:           cfg.theme,
    primaryColor:    cfg.bg,
    highlightColor:  cfg.hl,
    textColor:       cfg.tx,
    customIcon:      cfg.icon,
    borderColor:     cfg.hl + "40",
    progressBarColor: cfg.hl,
    showTimestamp:   false,
  };

  const hl = settings.highlightColor;
  const fg = settings.textColor;
  const bg = settings.primaryColor;

  const renderIconPreview = (icon) => {
    if (!icon) return "❤️";
    if (icon.startsWith("http") || icon.startsWith("/")) {
      return <img src={icon} alt="icon" style={{ width: 26, height: 26, objectFit: "contain", borderRadius: 4, display: "inline-block" }} />;
    }
    return icon;
  };

  const scanlineStyle = {
    position: "absolute", inset: 0,
    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)",
    pointerEvents: "none", zIndex: 1,
  };
  const pixelBorder = `2px solid ${hl}`;
  const dimBorder   = `1px solid ${hl}40`;

  // ── MODERN ──────────────────────────────────────────────────────────────────
  const modernInner = (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 12 }}>
      <div style={scanlineStyle} />
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: hl + "18", borderBottom: pixelBorder,
        padding: "7px 14px", position: "relative", zIndex: 2,
      }}>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          {["#ff4444", "#ffaa00", hl].map((c, i) => (
            <span key={i} style={{ width: 9, height: 9, background: c, display: "inline-block", border: "1px solid rgba(255,255,255,0.2)" }} />
          ))}
        </div>
      </div>
      <div style={{ padding: "14px 16px", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 10 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: fg, marginTop: 4, lineHeight: 1.1, letterSpacing: "-0.5px" }}>
              {donor.name}
            </div>
          </div>
          <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0, position: 'relative', top: -4 }}>
            {renderIconPreview(settings.customIcon)}
          </div>
        </div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", lineHeight: 1, marginBottom: 8, textShadow: `0 0 12px ${hl}60` }}>
          Rp {donor.amount.toLocaleString("id-ID")}
        </div>
        {donor.msg && (
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, background: "rgba(255,255,255,0.04)", border: dimBorder, marginTop: 12, borderRadius: 10, padding: "7px 10px", lineHeight: 1.4, width: "100%", marginBottom: 8 }}>
            {donor.msg}
          </div>
        )}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", marginTop: 6 }}>
          <div style={{ display: "flex", gap: 3 }}>
            {Array.from({ length: 8 }).map((_, i) => (
              <span key={i} style={{ width: 8, height: 8, background: i < 5 ? (settings.progressBarColor || hl) : hl + "25", display: "inline-block" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ── MINIMAL ──────────────────────────────────────────────────────────────────
  const minimalInner = (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <div style={scanlineStyle} />
      <div style={{ padding: "14px 18px 18px", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 26, fontWeight: 500, color: hl, letterSpacing: "-1px", textShadow: `0 0 8px ${hl}50` }}>
            Rp {donor.amount.toLocaleString("id-ID")}
          </span>
        </div>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, marginBottom: 4, borderBottom: `1px solid ${hl}20`, paddingBottom: 7 }}>
          {donor.name}
        </div>
        {donor.msg && (
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 16 : 22, color: fg, lineHeight: 1.4, marginBottom: 5 }}>
            {donor.msg}
          </div>
        )}
        <div style={{ height: 3, marginTop: 8, background: "rgba(255,255,255,0.06)" }}>
          <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
        </div>
      </div>
    </div>
  );

  // ── SMOOTH ──────────────────────────────────────────────────────────────────
  const smoothInner = (
    <div style={{ fontFamily: "'Inter',sans-serif", padding: "18px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
        <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: fg, lineHeight: 1.2 }}>{donor.name}</div>
        <div style={{ width: 40, height: 40, borderRadius: 16, background: hl + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0, border: `1.5px solid ${hl}40`, position: 'relative', top: -3.2 }}>
          {renderIconPreview(settings.customIcon)}
        </div>
      </div>
      <div style={{ height: 1, background: hl + "25", borderRadius: 99 }} />
      <div style={{ fontSize: isMobile ? 17 : 24, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1 }}>
        Rp {donor.amount.toLocaleString("id-ID")}
      </div>
      {donor.msg && (
        <div style={{ fontSize: isMobile ? 16 : 22, fontWeight: 400, color: fg, lineHeight: 1.5 }}>{donor.msg}</div>
      )}
      <div style={{ height: 4, background: hl + "25", borderRadius: 99, overflow: "hidden" }}>
        <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl, borderRadius: 99 }} />
      </div>
    </div>
  );

  // ── GIF CARD ──────────────────────────────────────────────────────────────────
  const gifCardInner = (
    <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
      <div style={{ width: "100%", height: isMobile ? 'max-content' : 130, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, overflow: "hidden" }}>
        {settings.customIcon?.startsWith("http") || settings.customIcon?.startsWith("/") ? (
          <img src={settings.customIcon} alt="icon" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
        ) : (
          <span style={{ fontSize: isMobile ? 50 : 76, lineHeight: 1 }}>{settings.customIcon || "❤️"}</span>
        )}
      </div>
      <div style={{ padding: "10px 14px", display: "flex", textAlign: "center", flexDirection: "column", gap: 8, alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 6 }}>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: fg }}>
            {donor.name} mengirim
          </div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 500, color: hl, letterSpacing: "-0.5px", lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
            Rp {donor.amount.toLocaleString("id-ID")}
          </div>
        </div>
        {donor.msg && (
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: isMobile ? 15 : 18, color: fg, fontWeight: 400, borderRadius: 10, background: hl + "12", border: `1px solid ${hl}25`, padding: "7px 10px", lineHeight: 1.5 }}>
            {donor.msg}
          </div>
        )}
        <div style={{ height: 4, background: hl + "20", overflow: "hidden", width: "100%" }}>
          <div style={{ height: "100%", width: "60%", background: settings.progressBarColor || hl }} />
        </div>
      </div>
    </div>
  );

  const innerMap = { modern: modernInner, minimal: minimalInner, smooth: smoothInner, gifCard: gifCardInner };

  const cardStyle = {
    backgroundColor: settings.theme === "gifCard" ? "transparent" : bg,
    color: fg,
    borderRadius: 24,
    width: "100%",
    maxWidth: window.innerWidth < 800 ? "100%" : "max-content",
    border: settings.theme === "gifCard" ? "none" : `2.5px solid ${settings.borderColor || hl + "40"}`,
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={animKey + "-" + cfg.theme + "-" + cfg.anim}
        initial={variants.initial}
        animate={variants.animate}
        exit={variants.exit}
        style={cardStyle}
      >
        {innerMap[settings.theme] ?? modernInner}
      </motion.div>
    </AnimatePresence>
  );
}

// ── Render persis sama dengan renderMediaAlert() di dashboard ─────────────────
function MediaSharePreview({ cfg, animKey }) {
  const isMobile = window.innerWidth < 800;
  const donor = DEMO_DONORS[animKey % DEMO_DONORS.length];
  const hl = cfg.hl;
  const fg = cfg.tx;
  const bg = cfg.bg;
  const monospace = "'Inter', 'Courier New', monospace";
  const mediaUrl = cfg.mediaUrl || MEDIA_PRESETS[0].url;
  const mType = detectMediaType(mediaUrl);

  // ── FIX: pakai animasi sesuai cfg.anim, sama seperti AlertPreview ──
  const variants = ANIM_VARIANTS[cfg.anim] || ANIM_VARIANTS.bounce;

  const scanlineStyle = {
    position: 'absolute', inset: 0,
    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
    pointerEvents: 'none', zIndex: 1,
  };
  const pixelBorder = `2px solid ${hl}`;

  const MediaBlock = () => (
    <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: pixelBorder, position: 'relative', zIndex: 2 }}>
      {mType === 'youtube' ? (
        <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0"
          allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
      ) : (
        <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      )}
    </div>
  );

  const wrapperBase = {
    backgroundColor: bg, color: fg,
    width: '100%',
    overflow: 'hidden',
  };

  const theme = cfg.theme || 'modern';

  // ── GIF CARD ──────────────────────────────────────────────────────────────
  if (theme === 'gifCard') {
    return (
      <AnimatePresence mode="wait">
        <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
          initial={variants.initial} animate={variants.animate} exit={variants.exit}
          style={{ ...wrapperBase, backgroundColor: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'visible' }}>
          <div style={{ width: '100%', aspectRatio: '16/9', overflow: 'hidden', background: '#000', borderBottom: `1px solid ${hl}25`, borderRadius: 18 }}>
            {mType === 'youtube' ? (
              <iframe src={getYouTubeEmbedUrl(mediaUrl)} width="100%" height="100%" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen style={{ display: 'block', border: 'none' }} />
            ) : (
              <img src={mediaUrl} alt="media" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            )}
          </div>
          <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', textAlign: 'center', gap: 7, alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 500, color: 'white', borderBottom: `1px solid ${hl}25` }}>
                {donor.name} mengirim
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, marginLeft: 5, fontWeight: 500, color: hl, letterSpacing: '-0.5px', lineHeight: 1, textShadow: `0 0 10px ${hl}55` }}>
                Rp {donor.amount.toLocaleString('id-ID')}
              </div>
            </div>
            {donor.msg && (
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: 'black', fontWeight: 400, background: 'white', border: `1px solid ${hl}25`, padding: '5px 8px', lineHeight: 1.5, borderRadius: 8 }}>
                {donor.msg}
              </div>
            )}
            <div style={{ height: 4, background: hl + '20', overflow: 'hidden', width: '100%' }}>
              <div style={{ height: '100%', width: '60%', background: hl }} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // ── SMOOTH ──────────────────────────────────────────────────────────────────
  if (theme === 'smooth') {
    return (
      <AnimatePresence mode="wait">
        <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
          initial={variants.initial} animate={variants.animate} exit={variants.exit}
          style={{ ...wrapperBase, borderRadius: 16, border: `1.5px solid ${hl}30` }}>
          <MediaBlock />
          <div style={{ fontFamily: "'Inter', sans-serif", padding: '14px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6 }}>
              <span style={{ color: hl, fontWeight: 500 }}>{donor.name}</span>
              <span> mengirim </span>
              <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px' }}>Rp {donor.amount.toLocaleString('id-ID')}</span>
            </div>
            {donor.msg && (
              <div style={{ fontWeight: 400, fontSize: isMobile ? 16 : 18, color: fg, background: hl + '10', borderRadius: 8, padding: '7px 12px', lineHeight: 1.6, border: `1px solid ${hl}20` }}>
                {donor.msg}
              </div>
            )}
            <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '60%', background: hl }} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // ── MINIMAL ──────────────────────────────────────────────────────────────────
  if (theme === 'minimal') {
    return (
      <AnimatePresence mode="wait">
        <motion.div key={animKey + '-media-' + theme + '-' + cfg.anim}
          initial={variants.initial} animate={variants.animate} exit={variants.exit}
          style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
          <div style={scanlineStyle} />
          <MediaBlock />
          <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
            <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.6, marginBottom: 6 }}>
              <span style={{ fontWeight: 500 }}>{donor.name} - </span>
              <span style={{ fontWeight: 500, color: hl, letterSpacing: '-0.5px', textShadow: `0 0 8px ${hl}50` }}>
                Rp {donor.amount.toLocaleString('id-ID')}
              </span>
            </div>
            {donor.msg && (
              <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, borderTop: `1px solid ${hl}20`, paddingTop: 8, paddingBottom: 6 }}>
                {donor.msg}
              </div>
            )}
            <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: '60%', background: hl }} />
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    );
  }

  // ── MODERN (default) ─────────────────────────────────────────────────────────
  return (
    <AnimatePresence mode="wait">
      <motion.div key={animKey + '-media-modern-' + cfg.anim}
        initial={variants.initial} animate={variants.animate} exit={variants.exit}
        style={{ ...wrapperBase, border: `2px solid ${hl}40`, position: 'relative', borderRadius: 18 }}>
        <div style={scanlineStyle} />
        <MediaBlock />
        <div style={{ padding: '12px 14px', position: 'relative', zIndex: 2 }}>
          <div style={{ fontFamily: monospace, fontSize: isMobile ? 16 : 20, color: fg, lineHeight: 1.5, marginBottom: 6 }}>
            <span style={{ fontWeight: 500 }}>{donor.name}</span>
            <span> mengirim </span>
            <span style={{ fontWeight: 500, color: hl, textShadow: `0 0 10px ${hl}55` }}>
              Rp {donor.amount.toLocaleString('id-ID')}
            </span>
          </div>
          {donor.msg && (
            <div style={{ fontWeight: 500, fontFamily: monospace, fontSize: isMobile ? 16 : 18, color: fg, lineHeight: 1.5, paddingBottom: 6 }}>
              {donor.msg}
            </div>
          )}
          <div style={{ height: 3, background: hl + '20', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: '60%', background: hl }} />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
 
function ColorRow({ label, colorKey, value, onChange }) {
  const handleHex = (e) => {
    const v = e.target.value;
    if (/^#[0-9a-fA-F]{0,8}$/.test(v)) onChange(colorKey, v);
  };
  return (
    <div className="ttx-color">
      <div className="ttx-swatch" style={{ background: value }}>
        <input type="color" aria-label={label} value={value.length === 7 ? value : "#ffffff"} onChange={e => onChange(colorKey, e.target.value)} />
      </div>
      <span>{label}</span>
      <input aria-label={`Kode warna ${label}`} value={value} onChange={handleHex} maxLength={9} spellCheck={false} />
    </div>
  );
}

function OverlayCustomizer() {
  const [cfg, setCfg] = useState({
    theme: "smooth", bg: "#0d2b45", hl: "#7dd3fc", tx: "#e0f7ff",
    icon: "❤️", anim: "bounce",
    mediaUrl: MEDIA_PRESETS[0].url, // untuk Media Share
  });
  const [animKey, setAnimKey] = useState(1);
  const [previewMode, setPreviewMode] = useState("alert"); // "alert" | "mediaShare"

  const upd = useCallback((key, val) => setCfg(prev => ({ ...prev, [key]: val })), []);
  const replay = () => setAnimKey(k => k + 1);
  const pick = (active) => ({ type: "button", className: "ttx-opt", "aria-pressed": active });

  return (
    <section className="ttx-section ttx-has-dots">
      <Patches name="overlay" />
      <Reveal className="ttx-center">
        <small>Kustomisasi overlay</small>
        <h2>Desain overlay sesukamu</h2>
      </Reveal>

      <div className="ttx-center">
        <div className="ttx-tabs">
          {[["alert", "Alert Dukungan"], ["mediaShare", "Media Share"]].map(([id, label]) => (
            <button key={id} {...pick(previewMode === id)} onClick={() => setPreviewMode(id)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="ttx-studio">
        <Reveal className="ttx-panel ttx-controls">
          <div className="ttx-group">
            <small>Tema alert</small>
            <div className="ttx-seg">
              {THEMES2.map(t => (
                <button key={t.id} {...pick(cfg.theme === t.id)} onClick={() => upd("theme", t.id)}>{t.label}</button>
              ))}
            </div>
          </div>

          <div className="ttx-group">
            <small>Warna alert</small>
            <div className="ttx-presets">
              {PRESETS.map(p => (
                <button key={p.label} {...pick(cfg.bg === p.bg && cfg.hl === p.hl && cfg.tx === p.tx)}
                  onClick={() => setCfg(prev => ({ ...prev, bg: p.bg, hl: p.hl, tx: p.tx }))}>
                  <i style={{ background: `linear-gradient(135deg, ${p.hl} 50%, ${p.bg} 50%)` }} />
                  {p.label}
                </button>
              ))}
            </div>
            <div className="ttx-colors">
              <ColorRow label="Background" colorKey="bg" value={cfg.bg} onChange={upd} />
              <ColorRow label="Highlight" colorKey="hl" value={cfg.hl} onChange={upd} />
              <ColorRow label="Teks" colorKey="tx" value={cfg.tx} onChange={upd} />
            </div>
          </div>

          {previewMode === "alert" ? (
            <div className="ttx-group">
              <small>Icon alert</small>
              <div className="ttx-icons">
                {ICONS.map(ic => (
                  <button key={ic} {...pick(cfg.icon === ic)} onClick={() => upd("icon", ic)}>{ic}</button>
                ))}
              </div>
            </div>
          ) : (
            <div className="ttx-group">
              <small>Pilih media</small>
              <div className="ttx-media">
                {MEDIA_PRESETS.map(m => (
                  <button key={m.url} {...pick(cfg.mediaUrl === m.url)} onClick={() => upd("mediaUrl", m.url)}>
                    <img src={m.url} alt={m.label} />
                    <span>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="ttx-group">
            <small>Animasi masuk</small>
            <div className="ttx-seg">
              {ANIM_OPTIONS.map(a => (
                <button key={a.id} {...pick(cfg.anim === a.id)} onClick={() => { upd("anim", a.id); replay(); }}>{a.label}</button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="ttx-panel ttx-stage">
          <div className="ttx-stage-head">
            <small><i />Pratinjau langsung</small>
            <button type="button" className="ttx-replay" onClick={replay}>↻ Putar ulang</button>
          </div>
          <div className="ttx-canvas">
            <div className={`ttx-alert ${previewMode === "mediaShare" ? "is-media" : ""}`}>
              {previewMode === "alert"
                ? <AlertPreview cfg={cfg} animKey={animKey} />
                : <MediaSharePreview cfg={cfg} animKey={animKey} />}
            </div>
          </div>
        </Reveal>
      </div>

      <div className="ttx-center">
        <Link to="/register" className="ttx-btn ttx-btn-solid ttx-builder-cta">Mulai kustomisasi gratis</Link>
      </div>
      <div className="ttx-beam" aria-hidden="true" />
    </section>
  );
}

const MENU = [
  ["top", "Beranda"],
  ["biaya", "Biaya"],
  ["cara-dukung", "Cara Dukung"],
  ["overlay", "Overlay"],
  ["streamer", "Streamer"],
  ["fitur", "Fitur"],
  ["saran", "Saran"],
];

function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");
  const { scrollYProgress } = useScroll();

  // Tandai menu sesuai section yang sedang dilihat
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    MENU.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const links = MENU.map(([id, label]) => (
    <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} onClick={() => setOpen(false)}>
      {label}
    </a>
  ));

  return (
    <header className="ttx-nav">
      <div className="ttx-bar">
        <a href="#top" className="ttx-logo">
          <img src="/jellyfish.png" alt="" />
          <span className="relative top-[1.2px] !text-sm">
            TAPTIPTUP
          </span>
          <span className="ttx-badge">3,5%</span>
        </a>
        <nav className="ttx-menu">{links}</nav>
        <div className="ttx-nav-actions">
          <Link to="/login" className="ttx-login">Masuk</Link>
          <Link to="/register" className="ttx-cta-btn">Daftar gratis</Link>
          <button type="button" className="ttx-burger" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
        <motion.div className="ttx-progress" style={{ scaleX: scrollYProgress }} />
      </div>
      {open && (
        <nav className="ttx-drawer">
          {links}
          <Link to="/login">Masuk</Link>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="ttx-hero">
      <div className="ttx-beam" aria-hidden="true" />
      {/* <motion.img className="ttx-hero-media" style={{ scale }} src="/gold.gif" alt="" /> */}
      <TwinkleDots />
       <div className="ttx-apps">
        <ul className="ttx-sr">{PLATFORMS.map(([name]) => <li key={name}>{name}</li>)}</ul>
        <Marquee />
        <Marquee reverse />
      </div>
      <div className="ttx-shade" />
      <motion.div style={{ opacity }} className="ttx-hero-content">
        <h1 aria-label="TapTipTup">
          <span aria-hidden="true">
            TapT
            <svg className="ttx-ubur" viewBox="0 6 100 102">
              <path d="M6 58C6 25 25 6 50 6s44 19 44 52c0 8-7 10-14.5 5-8 7-14 7-14.5 0-7 8-23 8-30 0-.5 7-6.5 7-14.5 0C13 68 6 66 6 58Z" fill="currentColor" />
              <path d="M22 70q-7 8.5 0 17t-2 17M41 71q7 8.5 0 17t2 16M59 71q-7 8.5 0 17t-2 16M78 70q7 8.5 0 17t2 17" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
              <circle cx="37" cy="40" r="6" fill="#fff" />
              <circle cx="63" cy="40" r="6" fill="#fff" />
            </svg>
            pTup
          </span>
        </h1>
        <p>Streamingnya jadi lebih cuan. Potongan hanya 3,5%.</p>
        <div className="ttx-actions">
          <Link to="/register" className="ttx-btn ttx-btn-solid">Mulai gratis</Link>
          <a
            href="https://whatsapp.com/channel/0029VbELip94o7qESK2d5D3q"
            target="_blank"
            rel="noopener noreferrer"
            className="ttx-btn"
          >
            Gabung saluran wa
          </a>
        </div>
      </motion.div>
    </section>
  );
}

// Gumpalan titik abstrak tiap section: [left, top, width, height, bentuk]
const PATCHES = {
  statement: [["-6%", "4%", "30%", "42%", 1], ["74%", "58%", "32%", "40%", 4]],
  biaya:     [["68%", "0%", "38%", "30%", 2], ["-10%", "66%", "28%", "34%", 6]],
  saluran: [["-9%", "0%", "34%", "46%", 14], ["72%", "52%", "36%", "48%", 15], ["38%", "-6%", "24%", "26%", 16]],
  dukung:    [["-8%", "2%", "34%", "40%", 3], ["58%", "70%", "26%", "30%", 8]],
  overlay:   [["76%", "3%", "30%", "22%", 5], ["-12%", "40%", "26%", "28%", 7], ["70%", "82%", "34%", "18%", 9]],
  fitur:     [["4%", "0%", "24%", "34%", 10], ["72%", "38%", "36%", "46%", 11]],
  instagram: [["70%", "4%", "34%", "40%", 17], ["-10%", "58%", "32%", "42%", 18]],
  saran:     [["-8%", "8%", "28%", "36%", 12], ["76%", "60%", "30%", "34%", 13]],
};

function Patches({ name }) {
  return PATCHES[name].map(([left, top, width, height, shape]) => (
    <TwinkleDots key={shape} shape={shape} className="ttx-dots-patch" style={{ left, top, width, height }} />
  ));
}

function TwinkleDots({ fade = false, shape, className = "", style }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 11;
    let dots = [], w = 0, h = 0, raf = 0, last = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const d of dots) {
        // gelombang lambat membentuk gumpalan terang yang bergerak
        const cloud = Math.sin(d.x * 0.012 + t * 0.0003) * Math.cos(d.y * 0.018 - t * 0.0002) + Math.sin((d.x + d.y) * 0.007 + t * 0.00015);
        const blink = (Math.sin(t * d.speed + d.phase) + 1) / 2;
        ctx.globalAlpha = d.strength * Math.min(0.6, 0.04 + Math.max(0, cloud) * 0.13 * (0.4 + blink) + blink ** 12 * 0.35);
        ctx.fillRect(d.x, d.y, 3, 3);
      }
    };

    const loop = (t) => {
      if (t - last > 50) { draw(t); last = t; }
      raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = 0; y < h; y += GAP) {
        for (let x = 0; x < w; x += GAP) {
          let depth = fade ? y / h : 1; // 0 = paling atas, 1 = paling bawah
          if (shape) {
            // tepi bergelombang supaya bentuk gumpalannya abstrak
            const nx = (x / w) * 2 - 1, ny = (y / h) * 2 - 1;
            const a = Math.atan2(ny, nx);
            const edge = 0.72 + 0.18 * Math.sin(3 * a + shape) + 0.1 * Math.sin(5 * a + shape * 2.3);
            depth = Math.max(0, 1 - Math.hypot(nx, ny) / edge);
          }
          if (Math.random() > depth * (shape ? 1.8 : 1)) continue; // makin ke tepi makin jarang
          dots.push({ x, y, strength: Math.sqrt(depth), phase: Math.random() * 6.28, speed: 0.0008 + Math.random() * 0.0025 });
        }
      }
      draw(last);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    // animasi hanya jalan saat area terlihat
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    io.observe(canvas);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [fade, shape]);

  return <canvas ref={ref} className={`ttx-dots ${className}`} style={style} aria-hidden="true" />;
}

const TWINKLE_TARGET = "button,.ttx-btn,.ttx-cta-btn,.ttx-login,.ttx-foot-actions a,.ttx-wa-btn,.ttx-ig-btn";

function useButtonTwinkle(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const active = new Map(); // tombol -> fungsi pembersih

    const start = (btn) => {
      const canvas = document.createElement("canvas");
      canvas.className = "ttx-twinkle";
      canvas.setAttribute("aria-hidden", "true");
      btn.appendChild(canvas);

      const w = canvas.clientWidth, h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      ctx.fillStyle = getComputedStyle(btn).getPropertyValue("--dot").trim() || "#fff";

      const dots = [];
      for (let y = 4; y < h; y += 11) {
        for (let x = 4; x < w; x += 11) {
          dots.push({ x, y, phase: Math.random() * 6.28, speed: 0.0008 + Math.random() * 0.0025 });
        }
      }

      let raf = 0, last = 0, timeout = 0;
      const draw = (t) => {
        ctx.clearRect(0, 0, w, h);
        for (const d of dots) {
          const cloud = Math.sin(d.x * 0.012 + t * 0.0003) * Math.cos(d.y * 0.018 - t * 0.0002) + Math.sin((d.x + d.y) * 0.007 + t * 0.00015);
          const blink = (Math.sin(t * d.speed + d.phase) + 1) / 2;
          ctx.globalAlpha = Math.min(0.6, 0.04 + Math.max(0, cloud) * 0.13 * (0.4 + blink) + blink ** 12 * 0.35);
          ctx.fillRect(d.x, d.y, 3, 3);
        }
      };
      const loop = (t) => {
        if (t - last > 50) { draw(t); last = t; }
        raf = requestAnimationFrame(loop);
      };

      draw(performance.now());
      if (!still) raf = requestAnimationFrame(loop);
      requestAnimationFrame(() => { canvas.style.opacity = 1; });

      const remove = () => {
        cancelAnimationFrame(raf);
        clearTimeout(timeout);
        canvas.remove();
        btn.removeEventListener("pointerenter", enter);
        btn.removeEventListener("pointerleave", leave);
        active.delete(btn);
      };
      const enter = () => { clearTimeout(timeout); canvas.style.opacity = 1; };
      const leave = () => { canvas.style.opacity = 0; timeout = setTimeout(remove, 900); };

      btn.addEventListener("pointerenter", enter);
      btn.addEventListener("pointerleave", leave);
      active.set(btn, remove);
    };

    const over = (e) => {
      const btn = e.target.closest(TWINKLE_TARGET);
      if (!btn) return;
      if (btn.matches('.ttxf-cats [aria-pressed="true"]')) return;
      if (!btn.disabled && !active.has(btn)) start(btn);
    };

    root.addEventListener("pointerover", over);
    return () => {
      root.removeEventListener("pointerover", over);
      active.forEach((remove) => remove());
    };
  }, [rootRef]);
}

export default function LandingModern() {
  const rootRef = useRef(null);
  useButtonTwinkle(rootRef);
  
  return (
    <div ref={rootRef} className="ttx" onTouchStart={() => {}}>
      <style>{CSS}</style>


      <picture className="ttx-bg" aria-hidden="true">
        <source media="(max-width: 768px)" srcSet="/uburmobile.png" />
        <img src="/uburlaptop2.png" alt="" />
      </picture>

      <Nav />
      <Hero />

      <section className="ttx-section ttx-center ttx-has-dots">
        <Patches name="statement" />
        <Reveal>
          <p className="ttx-statement">
            Platform dukungan streamer Indonesia. <span>Lebih banyak yang sampai ke kamu</span>
          </p>
        </Reveal>
        <div className="ttx-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <strong>{s.value}</strong>
              <small>{s.label}</small>
            </Reveal>
          ))}
        </div>
        <div className="ttx-beam" aria-hidden="true" />
      </section>

      {/* <section id="biaya" className="ttx-section ttx-has-dots">
        <Patches name="biaya" />
        <Reveal className="ttx-center">
          <small>Transparansi biaya</small>
          <h2>Bandingkan biayanya</h2>
        </Reveal>
        <div className="ttx-cards">
          {FEES.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1} className={`ttx-card ${f.us ? "ttx-us" : ""}`}>
              <h3>{f.name}</h3>
              <strong>{f.donate}</strong>
              <span className={`${f.us ? '!text-white bg-black': ''}`}>per dukungan</span>
              <strong>{f.wd}</strong>
              <span className={`${f.us ? '!text-white bg-black': ''}`}>per penarikan</span>
            </Reveal>
          ))}
        </div>
        <p className="ttx-note">
          Total TapTipTup lebih hemat daripada platform manapun saat ini. Ayo bergabung bersama Taptiptup, yeyy
        </p>
        <div className="ttx-beam" aria-hidden="true" />
      </section> */}

      <section id="cara-dukung" className="ttx-section ttx-has-dots">
        <Patches name="dukung" />
        <Reveal className="ttx-center">
            <small>Cara dukung</small>
            <h2>Pilih cara mendukung</h2>
        </Reveal>
        <div className="ttx-cards ttx-cards-2">
            {MODES.map((m, i) => (
            <Reveal key={m.tag} delay={i * 0.1} className={`ttx-card ${i === 1 ? "ttx-us" : ""}`}>
                <h3>{m.tag}</h3>
                <strong>{m.sample}</strong>
                <span className={`${i === 1 ? "bg-black text-white" : ""}`}>{m.title}</span>
                <br />
                <br />
                <span className={`${i === 1 ? "bg-black text-white w-max !h-max !py-0" : ""}`}>{m.desc}</span>
            </Reveal>
            ))}
        </div>
        <div className="ttx-beam" aria-hidden="true" />
    </section>

    <div id="overlay">
      <OverlayCustomizer />
    </div>

    <section id="fitur" className="ttx-section ttx-center ttx-has-dots">
        <Patches name="fitur" />
        <Reveal>
          <small>Fitur Fleksibel</small>
          <h2>Dibuat untuk fleksibel</h2>
        </Reveal>
        <div className="ttx-features">
          {FEATURES.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.1} className="ttx-feature">
              <small>0{i + 1}</small>
              <h3>{title}</h3>
              <p>{desc}</p>
            </Reveal>
          ))}
        </div>
        <div className="ttx-beam" aria-hidden="true" />
      </section>

     <div className="ttx-has-dots">
        <Patches name="saluran" />
        <div className="ttx-hang">
          <WhatsAppChannel />
        </div>
      </div>

      <section className="ttx-section ttx-has-dots">
        <Patches name="instagram" />
        <Reveal className="ttx-center">
          <small>Instagram official</small>
          <h2>Ikuti Instagram kami</h2>
        </Reveal>
        <div className="ttx-hang"><InstagramSection /></div>
      </section>

      <section id="saran" className="ttx-section ttx-has-dots">
        <Patches name="saran" />
        <Reveal className="ttx-center">
          <small>Kami dengan saran & masukanmu</small>
          <h2>Kirim masukanmu</h2>
        </Reveal>
        <div className="ttx-hang">
          <SuggestionForm C={{ lime: "#a5f3fc", text: "#ffffff", muted: "#a1a1aa", line: "#27272a", line2: "#3f3f46", bg: "#000000", bg2: "#09090b", bg3: "#18181b", dim: "#52525b" }} />
        </div>
      </section>

      <Footer />
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&family=Bebas+Neue&family=Space+Mono&display=swap');
.ttx{background:#000;color:#fff;font-family:'Space Grotesk',sans-serif;overflow-x:clip;-webkit-font-smoothing:antialiased}
.ttx a{text-decoration:none;color:inherit}
html{scroll-behavior:smooth}
.ttx [id]{scroll-margin-top:80px}
.ttx-nav{position:fixed;inset:12px 0 auto;z-index:50;padding:0 2vw}
.ttx-bar{position:relative;overflow:hidden;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:8px 8px 8px 16px;background:rgba(12,12,14,.75);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid #ffffff1f;border-radius:14px;box-shadow:0 10px 30px #0008}
.ttx-logo{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.18em;font-size:13px;margin-left: -6px;}
.ttx-logo img{width:28px;height:28px;object-fit:contain;border-radius: 5px;}
.ttx-badge{letter-spacing:0;font-size:12px;padding:1px 8px;border-radius:10px;background:#a5f3fc;color:#000}
.ttx-menu{display:flex;gap:2px 8px;padding:4px;background:#ffffff0a;border-radius:10px}
.ttx-menu a,.ttx-drawer a{padding:9px 14px;border-radius:7px;font-size:15px;color:#a1a1aa;transition:.2s}
.ttx .ttx-menu a:hover,.ttx .ttx-drawer a:hover{color:#fff;background:#ffffff14}
.ttx .ttx-menu a.is-active,.ttx .ttx-drawer a.is-active{color:#000;background:#fff}
.ttx-nav-actions{display:flex;align-items:center;gap:6px}
.ttx-login{padding:9px 14px;font-size:15px;border-radius: 9px;}
.ttx-nav .ttx-logo{font-size:17px}
.ttx-nav .ttx-logo img{width:40px;height:40px}
.ttx .ttx-cta-btn{padding:9px 16px;border-radius:9px;background:#a5f3fc;color:#000;font-size:15px;font-weight:700;white-space:nowrap}
.ttx-burger{display:none;width:38px;height:38px;border:1px solid #ffffff26;border-radius:9px;background:transparent;color:#fff;cursor:pointer}
.ttx-progress{position:absolute;left:0;right:0;bottom:0;height:2px;background:#a5f3fc;transform-origin:left}
.ttx-drawer{display:none}
@media(max-width:1099px){
  .ttx-menu,.ttx-login{display:none}
  .ttx-burger{display:block}
  .ttx-drawer{display:grid;gap:4px;margin-top:8px;padding:8px;background:#0c0c0ef5;border:1px solid #ffffff1f;border-radius:14px}
  .ttx-drawer a{font-size:17px;padding:12px 14px}
}
@media(max-width:480px){
  .ttx-bar{gap:8px;padding-left:15px}
  .ttx-nav .ttx-logo{font-size:14px;gap:7px;letter-spacing:.1em}
  .ttx-nav .ttx-logo img{width:38px;height:38px}
  .ttx .ttx-cta-btn{padding:9px 11px;font-size:14px}
}
@media(max-width:390px){
  .ttx-nav .ttx-badge{display:none}
}
.ttx .ttx-btn{display:inline-block;padding:14px;border:1px solid #fff6;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;transition:.25s}
.ttx .ttx-btn:hover{background:#fff;color:#000}
.ttx .ttx-btn-solid{background:#fff;color:#000;border-color:#fff}
.ttx .ttx-btn-solid:hover{background:transparent;color:#fff}
.ttx-hero{position:relative;height:100svh;min-height:560px;overflow:hidden}
.ttx-hero-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35}
.ttx-shade{position:absolute;inset:0;background:linear-gradient(#0009,#0007 55%,#000)}
.ttx-hero-content{position:relative;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 5vw}
.ttx h1{font-size:clamp(52px,12vw,180px);font-weight:500;letter-spacing:-.05em;line-height:1;margin:0}
.ttx-hero p{font-size:clamp(15px,2vw,22px);color:#d4d4d8;margin:18px 0 32px}
.ttx-actions{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}
.ttx-section{max-width:100vw;margin:0 auto;padding:clamp(90px,14vw,30px) 6vw}
.ttx-center{text-align:center}
.ttx h2{font-size:clamp(34px,6vw,76px);font-weight:500;letter-spacing:-.035em;line-height:1.05;margin:14px 0 56px}
.ttx h3{font-size:clamp(22px,2.6vw,32px);font-weight:500;margin:0 0 10px}
.ttx small{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}
.ttx-statement{font-size:clamp(28px,4.6vw,56px);line-height:1.2;letter-spacing:-.025em;margin:0}
.ttx-statement span{color:#71717a}
.ttx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:100px;border-top:1px solid #27272a;padding-top:48px}
.ttx-stats strong{display:block;font-size:clamp(34px,7vw,88px);font-weight:300;letter-spacing:-.04em;margin-bottom:10px}
.ttx-cards{padding: 10px;border-radius: 37px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;background:#27272a;border:1px solid #27272a}
.ttx-card{border-radius: 30px;background:#000;padding:clamp(28px,4vw,56px)}
.ttx-card strong{display:block;font-size:clamp(34px,4.5vw,64px);font-weight:300;letter-spacing:-.04em;margin-top:32px}
.ttx-card span{font-size:12px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}
.ttx-us{background:#fff;color:#000}
.ttx-cards-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.ttx-card p{margin:16px 0 0;line-height:1.7;opacity:.6}
.ttx-note{margin:24px 0 0;text-align: center;color:#a1a1aa;font-size:13px;line-height:1.7}
.ttx-modes,.ttx-features{display:grid;gap:16px;max-width:100vw;margin:0 auto;padding: 8px;border-radius: 37px;display:grid;grid-template-columns:repeat(3,1fr);gap:0px;background:#27272a;border:1px solid #27272a;}
.ttx-modes{grid-template-columns:repeat(2,minmax(0,1fr))}
.ttx-features{grid-template-columns:repeat(3,minmax(0,1fr));gap: 10px;}
.ttx-modes>*,.ttx-features>*{display:flex;flex-direction:column;align-items:center;text-align:center;border:1px solid #27272a;border-radius:32px}
.ttx-mode{padding:40px 28px}
.ttx-sample{display:flex;align-items:center;justify-content:center;min-height:120px;font-size:clamp(36px,4.5vw,60px);font-weight:300;letter-spacing:-.04em;white-space:nowrap}
.ttx-mode p,.ttx-feature p{color:#a1a1aa;line-height:1.7;margin:0;max-width:34ch}
.ttx-feature{padding:40px 24px;gap:14px;background-color: black;}
.ttx-feature h3{font-size:22px;margin:0}
.ttx .ttx-feature:nth-child(2){background:#fff;border-color:#fff}
.ttx .ttx-feature:nth-child(2) :is(small,h3,p){color:#000}
.ttx-tabs{display:inline-flex;gap:4px;padding:5px;background:#000;border:1px solid #27272a;border-radius:10px;margin-bottom:24px}
.ttx-studio{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:10px;padding:10px;background:#27272a;border-radius:37px;text-align:left}
.ttx-panel{min-width:0;background:#000;border-radius:30px}
.ttx-controls{padding:clamp(20px,3vw,36px)}
.ttx-group+.ttx-group{margin-top:24px;padding-top:24px;border-top:1px solid #27272a}
.ttx .ttx-group>small{margin-bottom:14px}
.ttx-opt{padding:10px 12px;background:transparent;border:1px solid #27272a;border-radius:10px;color:#a1a1aa;font:500 12px 'Space Grotesk',sans-serif;cursor:pointer;transition:.2s}
.ttx-opt:hover{color:#fff;border-color:#71717a}
.ttx-opt[aria-pressed="true"]{background:#fff;border-color:#fff;color:#000}
.ttx button:focus-visible{outline:2px solid #a5f3fc;outline-offset:2px}
.ttx-tabs .ttx-opt{border-color:transparent;padding:10px 20px}
.ttx-seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:4px;padding:4px;background:#111113;border-radius:10px}
.ttx-seg .ttx-opt{border-color:transparent}
.ttx-presets{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.ttx-presets .ttx-opt{display:flex;align-items:center;gap:8px;padding:6px 14px 6px 6px}
.ttx-presets i{width:20px;height:20px;border-radius:50%;border:1px solid #ffffff33}
.ttx-colors{display:grid;gap:8px}
.ttx-color{display:flex;align-items:center;gap:12px;padding:6px;background:#111113;border-radius:18px}
.ttx-swatch{position:relative;width:36px;height:36px;flex-shrink:0;border:1px solid #ffffff33;border-radius:13px;overflow:hidden}
.ttx-swatch:focus-within{outline:2px solid #a5f3fc}
.ttx-swatch input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.ttx-color span{flex:1;font-size:13px;color:#a1a1aa}
.ttx-color>input{width:108px;height:36px;padding:0 10px;background:#000;border:1px solid #27272a;border-radius:13px;color:#fff;font:12px 'Space Mono',monospace;text-align:center;text-transform:uppercase;outline:none}
.ttx-color>input:focus{border-color:#a5f3fc}
.ttx-icons{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}
.ttx-icons .ttx-opt{aspect-ratio:1;padding:0;font-size:19px;border-radius:16px;background:#111113;border-color:transparent}
.ttx-icons .ttx-opt[aria-pressed="true"]{background:#a5f3fc26;border-color:#a5f3fc}
.ttx-media{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.ttx-media .ttx-opt{position:relative;aspect-ratio:1;padding:0;overflow:hidden;border-radius:18px;border-width:2px}
.ttx-media .ttx-opt[aria-pressed="true"]{border-color:#a5f3fc}
.ttx-media img{width:100%;height:100%;object-fit:cover;display:block}
.ttx-media span{position:absolute;inset:auto 0 0;padding:3px 0;background:#000a;color:#fff;font-size:9px;text-align:center}
.ttx-stage{display:flex;flex-direction:column;padding:12px}
.ttx-stage-head{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:6px 8px 16px 14px}
.ttx .ttx-stage-head small{display:flex;align-items:center;gap:10px}
.ttx-stage-head i{width:7px;height:7px;border-radius:50%;background:#a5f3fc;box-shadow:0 0 10px #a5f3fc;animation:twinkle 1.6s ease-in-out infinite alternate}
.ttx-replay{padding:8px 16px;background:transparent;border:1px solid #3f3f46;border-radius:10px;color:#fff;font:500 12px 'Space Grotesk',sans-serif;white-space:nowrap;cursor:pointer;transition:.2s}
.ttx-replay:hover{background:#fff;color:#000;border-color:#fff}
.ttx-canvas{flex:1;display:flex;align-items:center;justify-content:center;min-height:460px;padding:clamp(16px,4vw,48px);border-radius:22px;overflow:hidden;background-color:#09090b;background-image:radial-gradient(#ffffff1c 1px,transparent 1.5px);background-size:18px 18px}
.ttx-alert{width:100%;display:flex;justify-content:center}
.ttx-alert>div{min-width:min(100%,340px)}
.ttx-alert.is-media>div{max-width:460px}
.ttx .ttx-builder-cta{margin-top:40px}
.ttx-cine{position:relative;overflow:hidden;display:flex;align-items:center;min-height:100svh}
.ttx-cine-media{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ttx-cine-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,#000c,#0000 60%),linear-gradient(#000,#0000 22%,#0000 75%,#000)}
.ttx-cine-body{position:relative;padding:80px 10vw}
.ttx .ttx-cine-body h2{margin:0 0 36px;font-size:clamp(40px,5.4vw,76px);font-weight:400;line-height:1.02;letter-spacing:-.035em}
.ttx .ttx-cine-btn{display:inline-flex;align-items:center;gap:14px;padding:11px 18px;border-radius:3px;background:#ececec;color:#000;font-size:14px;font-weight:500;transition:.2s}
.ttx .ttx-cine-btn:hover{background:#fff}
.ttx-cine-btn b{font-size:18px;line-height:1;transition:transform .2s}
.ttx-cine-btn:hover b{transform:translateX(4px)}
.ttx-dots{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ttx-apps{position:absolute;bottom:-50px;display:grid;gap:10px;padding:24px 0 56px}
.ttx-marquee{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.ttx-track{display:flex;width:max-content;animation:ttx-scroll 45s linear infinite}
.ttx-marquee.is-reverse .ttx-track{animation-direction:reverse}
.ttx-apps:hover .ttx-track{animation-play-state:paused}
.ttx-set{display:flex;gap:10px;padding-right:10px}
.ttx .ttx-app{display:flex;align-items:center;gap:12px;padding:8px 24px 8px 8px;background:#111113;border-radius:10px;font-size:15px;font-weight:500;white-space:nowrap}
.ttx-app i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font:700 12px 'Space Mono',monospace;font-style:normal}
.ttx-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0;padding:0}
@keyframes ttx-scroll{to{transform:translateX(-50%)}}
.ttx-footer{padding:40px 6vw 24px;border-top:1px solid #18181b}
.ttx-foot-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:20px 40px}
.ttx-foot-nav{display:flex;flex-wrap:wrap;gap:12px 32px;font-size:14px}
.ttx-foot-main{margin:32px 0}
.ttx-foot-main p{margin:0;flex:1 1 320px;max-width:34ch;font-size:clamp(22px,2.4vw,32px);line-height:1.3;letter-spacing:-.02em}
.ttx-foot-main p span{color:#71717a}
.ttx-foot-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:30px;}
.ttx .ttx-foot-actions a{padding:12px 22px;border:1px solid #27272a;border-radius:10px;font-size:13px;transition:.2s}
.ttx .ttx-foot-actions a:hover{border-color:#fff}
.ttx .ttx-foot-actions a:first-child{background:#fff;border-color:#fff;color:#000;font-weight:700}
.ttx .ttx-foot-nav a,.ttx .ttx-foot-bottom a{color:#a1a1aa;transition:color .2s}
.ttx .ttx-foot-nav a:hover,.ttx .ttx-foot-bottom a:hover{color:#fff}
.ttx-foot-bottom{display:flex;align-items:center;flex-wrap:wrap;gap:12px 12px;padding-top:20px;border-top:1px solid #18181b;font-size:12px;color:#71717a}
.ttx-foot-bottom span{margin-right:auto}
.ttx-footer{text-align:center}
.ttx-foot-row{flex-direction:column;justify-content:center}
.ttx-foot-nav,.ttx-foot-actions,.ttx-foot-bottom{justify-content:center}
.ttx-foot-main p{flex:none}
.ttx-foot-bottom span{margin-right:0}
.ttx-footer{padding-top:56px;padding-bottom:32px}
.ttx-footer .ttx-logo{font-size:20px;gap:14px}
.ttx-footer .ttx-logo img{width:40px;height:40px}
.ttx-foot-row{gap:28px}
.ttx-foot-nav{font-size:18px;gap:14px 40px}
.ttx-foot-main{margin:44px 0}
.ttx-foot-main p{font-size:clamp(28px,3.6vw,54px)}
.ttx .ttx-foot-actions a{padding:16px 30px;font-size:16px}
.ttx-foot-bottom{font-size:15px;padding-top:28px;color:#a1a1aa}
@keyframes twinkle{0%{opacity:.35}50%{opacity:.95}100%{opacity:.45}}
.ttx .aurora-blob{position:absolute;border-radius:50%;filter:blur(100px);opacity:.4}
.ttx-has-dots{position:relative;isolation:isolate}
.ttx-dots-patch{z-index:-1}
@media(max-width:768px){
  .ttx-modes,.ttx-features{grid-template-columns:1fr}
  .ttx-media{grid-template-columns:repeat(2,minmax(0,1fr))}
  .ttx-stats{grid-template-columns:1fr;gap:40px;margin-top:64px}
  .ttx-cards{grid-template-columns:1fr}
  .ttx-icons{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
  .ttx-cards{padding: 10px;border-radius: 37px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;background:#27272a;border:1px solid #27272a}
  .ttx-features{gap: 10px;padding: 8px;}
}
@media(max-width:900px){
  .ttx-studio{grid-template-columns:minmax(0,1fr)}
  .ttx-stage{order:-1}
  .ttx-canvas{min-height:360px}
}
@media(prefers-reduced-motion:reduce){.ttx-stage-head i,.ttx-track{animation:none}}
@media(max-width:768px){
  .ttx-footer{padding-top:64px}
  .ttx-foot-top{grid-template-columns:repeat(2,minmax(0,1fr));gap:40px 24px}
  .ttx-foot-brand{grid-column:1/-1}
  .ttx-wordmark{margin-top:56px}
}
 /* ── Tombol gelap + twinkle ── */
.ttx :is(button,.ttx-btn,.ttx-cta-btn,.ttx-login,.ttx-foot-actions a):not(:where(.ttx-actions a)){position:relative;overflow:hidden;isolation:isolate;background:#111113!important;color:#fff!important;border:1px solid #3f3f46!important;transition:.2s}
.ttx :is(button,.ttx-btn,.ttx-cta-btn,.ttx-login,.ttx-foot-actions a):not(:where(.ttx-actions a)):active:not(:disabled){scale:.93}
.ttx .ttx-opt[aria-pressed="true"]{border-color:#a5f3fc!important;color:#a5f3fc!important}
.ttx-twinkle{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:0;transition:opacity .9s ease}
.ttx-media .ttx-twinkle{z-index:1}

@media(max-width:900px){
  .ttx .ttx-cards,
  .ttx .ttx-features{grid-template-columns:minmax(0,1fr)!important}

  .ttx .ttx-stats{grid-template-columns:repeat(1,minmax(0,1fr));gap:16px;margin-top:48px;padding:10px;background:#27272a;border:1px solid #27272a;border-radius:22px}
  .ttx .ttx-stats>*{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-width:0;padding:20px 6px;background:#000;border-radius:17px;text-align:center}
  .ttx .ttx-stats strong{font-size:clamp(20px,6vw,44px);margin:0;white-space:nowrap}
  .ttx .ttx-stats small{font-size:9px;letter-spacing:.08em;line-height:1.5}
  .ttx .ttx-stats>:nth-child(2){background:#fff;color:#000}
  .ttx .ttx-stats>:nth-child(2) small{color:#000}
  .ttx-section{max-width:100vw;margin:0 auto;padding:clamp(40px,14vw,30px) 6vw}
  .ttx .ttx-nav .ttx-login{border-radius:9px}
}

.ttx .ttx-btn{border-radius:10.5px}
@media(max-width:480px){
  .ttx .ttx-actions{flex-direction:column;align-items:stretch;width:min(100%,240px)}
  .ttx .ttx-actions .ttx-btn{text-align:center}
}
.ttx :is(button,.ttx-btn,.ttx-cta-btn,.ttx-login,.ttx-foot-actions a){transition:.2s,scale .1s ease;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.ttx :is(button,.ttx-btn,.ttx-cta-btn,.ttx-login,.ttx-foot-actions a):active:not(:disabled){scale:.97}
@media(max-width:768px){
  .ttx h2{font-size:clamp(24px,7.5vw,32px)!important;line-height:1.15;letter-spacing:-.02em}
  .ttx .ttx-statement{font-size:22px}
  .ttx .ttx-foot-actions{margin-top:8px}
  .ttx .ttx-foot-actions a{padding:11px 18px;font-size:13px;border-radius:9px}
}
.ttx .ttx-apps{z-index:1}
.ttx .ttx-shade{z-index:2;pointer-events:none;background:linear-gradient(#0009,#0007 50%,#000c 82%,#000)}
.ttx .ttx-hero-content{z-index:3}
.ttx{isolation:isolate}
.ttx-bg{position:fixed;top:0;left:0;width:100%;height:100vh;height:100lvh;z-index:-1;pointer-events:none}
.ttx-bg img{display:block;width:100%;height:100%;object-fit:cover;object-position:center;opacity:.1}

@media(min-width:901px){
  .ttx .ttx-stats{gap:12px;padding:10px;background:#27272a;border:1px solid #27272a;border-radius:37px}
  .ttx .ttx-stats>*{padding:clamp(28px,4vw,56px) 16px;background:#000;border-radius:30px;text-align:center}
  .ttx .ttx-stats strong{font-size:clamp(34px,5vw,72px);white-space:nowrap}
  .ttx .ttx-stats>:nth-child(2){background:#fff;color:#000}
  .ttx .ttx-stats>:nth-child(2) small{color:#000}
}

/* ── Balok + tali gantung ── */
.ttx :is(.ttx-stats,.ttx-cards,.ttx-studio,.ttx-features,.ttx-hang){position:relative}

/* balok */
.ttx :is(.ttx-stats,.ttx-cards,.ttx-studio,.ttx-features,.ttx-hang)::before{
  content:"";position:absolute;top:-52px;left:calc(50% - 50vw);width:100vw;height:18px;pointer-events:none;
  box-shadow:0 6px 14px #000c;
  background:
    repeating-linear-gradient(90deg,transparent 0 90px,#0003 90px 93px,transparent 93px 170px),
    linear-gradient(#b7834f,#8b5e34 45%,#5c3a1e);
}

/* dua tali */
.ttx :is(.ttx-stats,.ttx-cards,.ttx-studio,.ttx-features,.ttx-hang)::after{
  --ring:radial-gradient(circle,#000 0 2px,#d4d4d8 2.5px 5px,transparent 5.5px);
  --tali:repeating-linear-gradient(45deg,#d4d4d8 0 2px,#71717a 2px 4px);
  content:"";position:absolute;top:-50px;left:32px;right:32px;height:64px;z-index:1;pointer-events:none;
  background:
    var(--ring) left top/14px 14px no-repeat,
    var(--ring) right top/14px 14px no-repeat,
    var(--ring) left bottom/14px 14px no-repeat,
    var(--ring) right bottom/14px 14px no-repeat,
    var(--tali) left 5px center/4px 50px no-repeat,
    var(--tali) right 5px center/4px 50px no-repeat;
}
.ttx .ttx-stats{margin-top:96px}
.ttx .ttx-tabs{margin-bottom:72px}

/* bingkai untuk bagian tanpa card */
.ttx .ttx-hang{margin:96px 4vw 40px;padding:10px;background:#27272a;border-radius:37px}
.ttx .ttx-hang>*{background:#000;border-radius:30px;overflow:hidden}

/* ── Jarak judul, balok, dan antar section ── */
.ttx .ttx-section{padding-top:0px;padding-bottom:140px}
.ttx :is(.ttx-stats,.ttx-cards,.ttx-studio,.ttx-features){margin-top:140px}
.ttx .ttx-tabs{margin-bottom:0}
.ttx .ttx-hang{margin:140px 4vw}

@media(max-width:768px){
  .ttx .ttx-section{padding-top:0px;padding-bottom:88px}
  .ttx :is(.ttx-stats,.ttx-cards,.ttx-studio,.ttx-features){margin-top:112px}
  .ttx .ttx-hang{margin:112px 4vw}
}

/* ── Samakan jarak section & non-section ── */
.ttx{display:flow-root;--jarak:140px}
.ttx .ttx-has-dots:not(.ttx-section){padding-top:var(--jarak);padding-bottom:var(--jarak)}
.ttx .ttx-hang{margin:0 4vw}

@media(max-width:768px){
  .ttx{--jarak:76px}
}

.ttx .ttx-section>.ttx-hang{margin:140px 0 0}
@media(max-width:768px){.ttx .ttx-section>.ttx-hang{margin-top:112px}}

.ttx .ttx-has-dots:not(.ttx-section)>.ttx-hang{margin:0 6vw}
.ttx .ttx-hero + .ttx-section{padding-top:var(--jarak)}

/* ── Hover pink untuk semua tombol ── */
.ttx :is(button,.ttx-btn,.ttx-cta-btn,.ttx-login,.ttx-foot-actions a,.ttx-wa-btn,.ttx-ig-btn):is(:hover,:active):not(:disabled){
  background:#db2777!important;
  border-color:#f472b6!important;
  color:#fff!important;
  filter:none!important;
}
/* tombol hero: supaya titik-titik tidak keluar dari tombol */
.ttx .ttx-actions a{position:relative;overflow:hidden;isolation:isolate}

/* isi kartu kategori dan panah tombol kirim saat hover */
.ttx .ttxf-cats button:hover span{color:#fce7f3}
.ttx .ttxf-cats button:hover i,
.ttx .ttxf-btn:hover:not(:disabled) b{background:#fff;color:#db2777}

/* titik-titik CSS untuk tombol Instagram dan hero */
.ttx :is(.ttx-ig-btn,.ttx-actions a)::before,
.ttx :is(.ttx-ig-btn,.ttx-actions a)::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;background-image:radial-gradient(circle,#fff 1.5px,transparent 2px)}
.ttx :is(.ttx-ig-btn,.ttx-actions a)::before{background-size:22px 18px;background-position:3px 2px}
.ttx :is(.ttx-ig-btn,.ttx-actions a)::after{background-size:33px 22px;background-position:14px 9px}
.ttx :is(.ttx-ig-btn,.ttx-actions a):is(:hover,:active)::before{animation:ttx-dots-blink .9s ease-in-out infinite alternate}
.ttx :is(.ttx-ig-btn,.ttx-actions a):is(:hover,:active)::after{animation:ttx-dots-blink .9s ease-in-out -.9s infinite alternate}
@keyframes ttx-dots-blink{from{opacity:.15}to{opacity:.85}}
.ttx :is(.ttx-ig-btn,.ttx-actions a) .ttx-twinkle{display:none}

.ttx h1 em{font-style:normal;color:#db2777}
.ttx-ubur{display:inline-block;width:.52em;height:.531em;margin:0 .03em;vertical-align:-.031em;color:#db2777}



`;