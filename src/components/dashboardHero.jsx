import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const DURATION = 6; // detik per slide

const SLIDES = [
  {
    theme: 'christmas',
    image: '/banner2/23-natal.png',
    tag: 'Baru · Tema Natal',
    title: 'Meriahkan alert Natal',
    desc: 'Salju, cemara, dan topi Santa.',
    accent: '#fca5a5',
    pill: '#5E0A16', // latar judul & deskripsi
    highlight: '#FFE3A3', // warna 2 kata terakhir judul
    word: 'NATAL',
    donor: { name: 'Budi', amount: 'Rp 50.000', message: 'Selamat Natal, semangat streamnya!' },
  },
  {
    theme: 'newYear',
    image: '/banner2/24-tahun-baru.png',
    tag: 'Baru · Tema Tahun Baru',
    title: 'Sambut tahun baru',
    desc: 'Kembang api dan konfeti meriah.',
    accent: '#fdba74',
    pill: '#5A2204', // latar judul & deskripsi
    highlight: '#FFE08A', // warna 2 kata terakhir judul
    word: '2027',
    donor: { name: 'Reza', amount: 'Rp 150.000', message: 'Selamat tahun baru, makin sukses!' },
  },
  {
    theme: 'eid',
    image: '/banner2/22-lebaran.png',
    tag: 'Baru · Tema Idul Fitri',
    title: 'Hangatnya Idul Fitri',
    desc: 'Ketupat, lampu, dan bulan sabit.',
    accent: '#93c5fd',
    pill: '#0F1B52', // latar judul & deskripsi
    highlight: '#B8F0FF', // warna 2 kata terakhir judul
    word: 'LEBARAN',
    donor: { name: 'Denis', amount: 'Rp 20.000', message: 'Mohon maaf lahir dan batin ya!' },
  },
];

// Gumpalan titik abstrak berkelap-kelip seperti di TapTipTup
function TwinkleDots({ shape, style }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const GAP = 11;
    let dots = [], w = 0, h = 0, raf = 0, last = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (const d of dots) {
        // gelombang lambat membentuk gumpalan terang yang bergerak
        const cloud = Math.sin(d.x * 0.012 + t * 0.0003) * Math.cos(d.y * 0.018 - t * 0.0002) + Math.sin((d.x + d.y) * 0.007 + t * 0.00015);
        const blink = (Math.sin(t * d.speed + d.phase) + 1) / 2;
        const glow = Math.max(0, cloud);
        ctx.globalAlpha = d.strength * Math.min(0.6, 0.04 + glow * 0.13 * (0.4 + blink) + blink ** 12 * 0.35);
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
          // tepi bergelombang supaya bentuknya abstrak
          const nx = (x / w) * 2 - 1, ny = (y / h) * 2 - 1;
          const a = Math.atan2(ny, nx);
          const edge = 0.72 + 0.18 * Math.sin(3 * a + shape) + 0.1 * Math.sin(5 * a + shape * 2.3);
          const depth = Math.max(0, 1 - Math.hypot(nx, ny) / edge);
          if (Math.random() > depth * 1.4) continue; // makin ke tepi makin jarang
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
  }, [shape]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute" style={style} />;
}

export default function DashboardHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const slide = SLIDES[index];

  const go = (i) => setIndex((i + SLIDES.length) % SLIDES.length);

  return (
    <MotionConfig reducedMotion="user">
      <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <section
          aria-roledescription="carousel"
          aria-label="Berita tema alert baru"
          className="relative isolate overflow-hidden rounded-[16px]"
        >
          <style>{`@keyframes hero-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>

          {/* penentu tinggi: hero mengikuti rasio asli gambar */}
          <img src={slide.image} alt="" aria-hidden="true" className="invisible block h-auto w-full" />

          <AnimatePresence initial={false}>
            <motion.img
              key={slide.theme}
              src={slide.image}
              alt={slide.title}
              draggable={false}
              className="absolute inset-0 h-full w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
            />
          </AnimatePresence>
          <TwinkleDots shape={2} style={{ right: '-6%', top: '-25%', width: '55%', height: '150%' }} />
          <TwinkleDots shape={7} style={{ left: '-12%', bottom: '-45%', width: '42%', height: '110%' }} />

          {/* lapisan geser (swipe) */}
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0}
            onDragEnd={(_, { offset }) => {
              if (offset.x < -60) go(index + 1);
              if (offset.x > 60) go(index - 1);
            }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
          />
        </section>

        {/* dots pagination di bawah hero: bar aktif terisi lalu pindah slide */}
        <div className="flex w-full items-center gap-2 md:bg-white/30 md:dark:bg-slate-900/60 rounded-[16px] px-6 py-3 mt-4 shadow-xs border border-slate-100">
          {SLIDES.map((s, i) => (
            <button
              key={s.theme}
              type="button"
              onClick={() => go(i)}
              aria-label={`Slide ${i + 1}: ${s.tag}`}
              aria-current={i === index}
              className="min-w-0 flex-1 cursor-pointer px-0 py-2"
              style={{ background: 'transparent', border: 0 }}
            >
              <span
                className={`block h-1.5 w-full overflow-hidden rounded-full transition-colors duration-500 ${i === index ? '' : 'bg-slate-300 dark:bg-white/25'}`}
                style={{ background: i === index ? `${s.accent}55` : undefined }}
              >
                {i === index && (
                  <span
                    key={index}
                    className="block h-full w-full origin-left rounded-full"
                    onAnimationEnd={() => go(index + 1)}
                    style={{
                      background: s.accent,
                      animation: reduce ? 'none' : `hero-progress ${DURATION}s linear forwards`,
                      animationPlayState: paused ? 'paused' : 'running',
                    }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}