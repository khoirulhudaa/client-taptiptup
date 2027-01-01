import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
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

const EASE = [0.16, 1, 0.3, 1];

// teks masuk berurutan, keluar sekaligus
const textWrap = { show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } };
const rise = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.2 } },
};
// kotak latar judul: muncul dari kiri, lalu kata-katanya menyusul
const pillIn = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45, ease: EASE, staggerChildren: 0.06 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};
const PILL_SHADOW = '0 8px 20px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.1)';
const word = {
  hidden: { y: '115%', rotate: 6 },
  show: { y: '0%', rotate: 0, transition: { duration: 0.7, ease: EASE } },
  exit: { y: '-115%', transition: { duration: 0.22 } },
};

// tekstur grain kasar: butiran gelap saja
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 7 0 0 0 -3"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`
)}")`;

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

export default function DashboardHero({ onUseTheme }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const slide = SLIDES[index];

  const go = (i) => setIndex((i + SLIDES.length) % SLIDES.length);

  const handleUseTheme = () => {
    onUseTheme?.(slide.theme);
    document.getElementById('tour-tema-visual')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-roledescription="carousel"
        aria-label="Berita tema alert baru"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="relative isolate overflow-hidden rounded-[16px]"
        style={{ background: '#09090b', border: '1px solid #27272a', color: '#fff' }}
      >
        <style>{`@keyframes hero-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>

        {/* gambar tema sebagai latar penuh */}
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.theme}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-contain"
            style={{ backgroundImage: `url(${slide.image})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          />
        </AnimatePresence>
        <TwinkleDots shape={2} style={{ right: '-6%', top: '-25%', width: '55%', height: '150%' }} />
        <TwinkleDots shape={7} style={{ left: '-12%', bottom: '-45%', width: '42%', height: '110%' }} />

        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 40 }}
          onDragEnd={(_, { offset }) => {
            if (offset.x < -60) go(index + 1);
            if (offset.x > 60) go(index - 1);
          }}
          className="relative flex min-h-[210px] cursor-grab items-center px-5 py-8 active:cursor-grabbing sm:px-6 lg:px-6"
        >
          <div className="max-w-xl">
            {/* <AnimatePresence mode="wait">
              <motion.div key={slide.theme} variants={textWrap} initial="hidden" animate="show" exit="exit">
                <motion.h2 aria-label={slide.title} variants={pillIn} className="w-fit max-w-full rounded-[16px] px-4 py-2.5 uppercase text-xl font-black leading-[1.08] tracking-tight md:w-max md:max-w-none md:text-3xl" style={{ color: '#fff', background: slide.pill, boxShadow: PILL_SHADOW }}>
                  {slide.title.split(' ').map((w, i, all) => (
                    <span key={i} aria-hidden="true" className="-my-1 mr-[0.24em] inline-block overflow-hidden py-1 align-bottom">
                      <motion.span variants={word} className="inline-block origin-bottom-left" style={{ color: i >= all.length - 2 ? slide.highlight : undefined }}>{w}</motion.span>
                    </span>
                  ))}
                </motion.h2>
                <motion.p variants={rise} className="mt-2 w-fit max-w-full rounded-[12px] px-4 py-2 text-sm font-medium leading-relaxed md:w-max md:max-w-none" style={{ color: '#fff', background: slide.pill, boxShadow: PILL_SHADOW }}>
                  {slide.desc}
                </motion.p>
              </motion.div>
            </AnimatePresence> */}

            {/* tombol dan pagination sebelahan */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              {/* <button
                type="button"
                onClick={handleUseTheme}
                className="group inline-flex cursor-pointer rounded-[12px] items-center gap-3 px-2 md:px-2.5 py-1.5 md:py-2 text-sm font-medium hover:brightness-75 active:scale-[0.98]"
                style={{ background: slide.accent, color: '#09090b' }}
              >
                Pakai tema ini
                <span className="flex h-6 w-6 items-center justify-center" style={{ background: '#09090b', color: slide.accent }}>
                  <ArrowRight size={14} />
                </span>
              </button> */}

              <div className="flex items-center gap-2">
                {/* {SLIDES.map((s, i) => (
                  <button
                    key={s.theme}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Slide ${i + 1}: ${s.tag}`}
                    aria-current={i === index}
                    className="cursor-pointer py-2"
                    style={{ background: 'transparent', border: 0 }}
                  >
                    <span
                      className="block h-1.5 overflow-hidden rounded-full transition-all duration-500"
                      style={{ width: i === index ? 48 : 12, background: i === index ? `${s.accent}55` : 'rgba(255,255,255,.18)' }}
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
                ))} */}
              </div>
            </div>
          </div>

        </motion.div>
      </section>
    </MotionConfig>
  );
}