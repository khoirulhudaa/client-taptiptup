// // components/supporterThemes.jsx
// // Tema musiman untuk halaman dukungan (SupporterPage)

// export const SUPPORTER_THEMES = [
//   { id: 'default', label: 'Default', emoji: '💙' },
//   {
//     id: 'christmas', label: 'Natal', emoji: '🎄',
//     greeting: 'Selamat Natal', art: '/hero/natal.svg',
//     bar: 'linear-gradient(90deg,#dc2626,#f8fafc,#16a34a)',
//     tint: 'rgba(220,38,38,.20)', particles: ['❄', '❅', '❆'], color: '#93c5fd',
//   },
//   {
//     id: 'eid', label: 'Idul Fitri', emoji: '🌙',
//     greeting: 'Selamat Idul Fitri', art: '/hero/idul-fitri.svg',
//     bar: 'linear-gradient(90deg,#059669,#fde047,#059669)',
//     tint: 'rgba(5,150,105,.22)', particles: ['✦', '✧', '🌙'], color: '#eab308',
//   },
//   {
//     id: 'newYear', label: 'Tahun Baru', emoji: '🎆',
//     greeting: 'Selamat Tahun Baru', art: '/hero/tahun-baru.svg',
//     bar: 'linear-gradient(90deg,#7c3aed,#ec4899,#fbbf24)',
//     tint: 'rgba(124,58,237,.22)', particles: ['✦', '🎉', '✨'], color: '#ec4899',
//   },
// ];

// export const getSupporterTheme = (id) =>
//   SUPPORTER_THEMES.find((t) => t.id === id) || SUPPORTER_THEMES[0];

// const CSS = `
// @keyframes st-fall { from { transform: translateY(-10vh) rotate(0) } to { transform: translateY(110vh) rotate(360deg) } }
// .st-particle { position: absolute; top: 0; animation: st-fall linear infinite; }
// @media (prefers-reduced-motion: reduce) { .st-particle { display: none } }
// `;

// // warna latar + partikel jatuh, tidak menghalangi klik
// export function SupporterDecor({ theme }) {
//   if (!theme.particles) return null;
//   return (
//     <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
//       <style>{CSS}</style>
//       <div className="absolute inset-x-0 top-0 h-80" style={{ background: `linear-gradient(${theme.tint}, transparent)` }} />
//       {Array.from({ length: 18 }, (_, i) => (
//         <span
//           key={i}
//           className="st-particle"
//           style={{
//             left: `${(i * 37 + 5) % 100}%`,
//             color: theme.color,
//             fontSize: 10 + (i % 4) * 3,
//             opacity: 0.55,
//             animationDuration: `${9 + (i % 5) * 2}s`,
//             animationDelay: `-${(i * 1.7) % 13}s`,
//           }}
//         >
//           {theme.particles[i % theme.particles.length]}
//         </span>
//       ))}
//     </div>
//   );
// }

// components/supporterThemes.jsx
// Tema musiman untuk halaman dukungan (SupporterPage)

export const SUPPORTER_THEMES = [
  { id: 'default', label: 'Default', emoji: '💙' },
  {
    id: 'christmas', label: 'Natal', emoji: '🎄',
    greeting: 'Selamat Natal', art: '/hero/natal.svg',
    bar: 'linear-gradient(90deg,#dc2626,#f8fafc,#16a34a)',
    tint: 'rgba(220,38,38,.20)', particles: ['❄', '❅', '❆'], color: '#93c5fd',
  },
  {
    id: 'eid', label: 'Idul Fitri', emoji: '🌙',
    greeting: 'Selamat Idul Fitri', art: '/hero/idul-fitri.svg',
    bar: 'linear-gradient(90deg,#059669,#fde047,#059669)',
    tint: 'rgba(5,150,105,.22)', particles: ['✦', '✧', '🌙'], color: '#eab308',
  },
  {
    id: 'newYear', label: 'Tahun Baru', emoji: '🎆',
    greeting: 'Selamat Tahun Baru', art: '/hero/tahun-baru.svg',
    bar: 'linear-gradient(90deg,#7c3aed,#ec4899,#fbbf24)',
    tint: 'rgba(124,58,237,.22)', particles: ['✦', '🎉', '✨'], color: '#ec4899',
  },
  {
    id: 'halloween', label: 'Halloween', emoji: '🎃',
    greeting: 'Happy Halloween', art: '/hero/halloween.svg',
    bar: 'linear-gradient(90deg,#f97316,#7c3aed,#f97316)',
    tint: 'rgba(234,88,12,.25)', particles: ['🦇', '🎃', '👻'], color: '#a855f7',
  },
  {
    id: 'pixel', label: 'Pixel', emoji: '👾', pixel: true,
    greeting: 'Player Ready', art: '/hero/pixel.svg',
    bar: 'repeating-linear-gradient(90deg,#4ade80 0 12px,#facc15 12px 24px,#f43f5e 24px 36px)',
    tint: 'rgba(79,70,229,.24)', particles: ['■', '▪', '♥'], color: '#6366f1',
  },
];

// font kotak-kotak + sudut tajam, hanya aktif saat tema pixel dipakai
const PIXEL_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&display=swap');
body * { font-family: 'Pixelify Sans', monospace !important; }
body [class*="rounded"] { border-radius: 0 !important; }
.st-particle { animation-timing-function: steps(40) !important; }
`;

export const getSupporterTheme = (id) =>
  SUPPORTER_THEMES.find((t) => t.id === id) || SUPPORTER_THEMES[0];

const CSS = `
@keyframes st-fall { from { transform: translateY(-10vh) rotate(0) } to { transform: translateY(110vh) rotate(360deg) } }
.st-particle { position: absolute; top: 0; animation: st-fall linear infinite; }
@media (prefers-reduced-motion: reduce) { .st-particle { display: none } }
`;

// warna latar + partikel jatuh, tidak menghalangi klik
export function SupporterDecor({ theme }) {
  if (!theme.particles) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <style>{CSS}</style>
      {theme.pixel && <style>{PIXEL_CSS}</style>}
      <div className="absolute inset-x-0 top-0 h-80" style={{ background: `linear-gradient(${theme.tint}, transparent)` }} />
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          className="st-particle"
          style={{
            left: `${(i * 37 + 5) % 100}%`,
            color: theme.color,
            fontSize: 10 + (i % 4) * 3,
            opacity: 0.55,
            animationDuration: `${9 + (i % 5) * 2}s`,
            animationDelay: `-${(i * 1.7) % 13}s`,
          }}
        >
          {theme.particles[i % theme.particles.length]}
        </span>
      ))}
    </div>
  );
}