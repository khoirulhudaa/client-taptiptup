import { motion, useReducedMotion } from 'framer-motion';

// grain halus, senada dengan DashboardHero
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 7 0 0 0 -3"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`
)}")`;

const EASE = [0.16, 1, 0.3, 1];

export default function DiscordHero({ active }) {
  const reduce = useReducedMotion();

  return (
    <section
      className="relative isolate overflow-hidden rounded-[16px]"
      // blurple Discord (#5865F2) ke navy gelap
      style={{ background: 'linear-gradient(115deg, #23272a 0%, #2c2f6b 35%, #404eed 70%, #5865f2 100%)', color: '#fff' }}
    >
      {/* cahaya lembut di belakang gambar */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(circle at 85% 50%, rgba(255,255,255,.28), transparent 45%)' }} />
      {/* titik-titik */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,.22) 1.5px, transparent 1.5px)',
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(to left, #000, transparent 65%)',
          WebkitMaskImage: 'linear-gradient(to left, #000, transparent 65%)',
        }}
      />
      {/* grain */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: GRAIN, backgroundSize: '260px 260px', opacity: 0.35 }} />

      <div className="relative flex min-h-[180px] md:min-h-[210px] items-center justify-between gap-3 px-5 md:px-6">
        <motion.div
          className="max-w-md py-6"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <h2 className="uppercase text-xl md:text-3xl font-black leading-[1.08] tracking-tight" style={{ color: '#fff' }}>
            Integrasi Discord
          </h2>
          <p className="mt-3 text-xs md:text-sm font-medium leading-relaxed" style={{ color: '#e0e3ff' }}>
            Setiap dukungan yang sudah dibayar dikirim ke channel Discord kamu.
          </p>
          <span className="rounded-[16px] mt-4 inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-black" style={{ background: '#fff', color: '#404eed' }}>
            <span className="h-2 w-2 rounded-full" style={{ background: active ? '#23a55a' : '#80848e' }} />
            {active ? 'Terhubung' : 'Belum aktif'}
          </span>
        </motion.div>

        {/* gambar di area kanan, file: public/bird.png */}
        <motion.img
          src="/bird.png"
          alt=""
          draggable={false}
          className="absolute right-15 top-6 pointer-events-none w-24 sm:w-40  md:flex w-[500px] max-h-[200px] scale-[1.4] shrink-0 self-end object-contain object-bottom select-none"
          initial={reduce ? false : { opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
        />
      </div>
    </section>
  );
}