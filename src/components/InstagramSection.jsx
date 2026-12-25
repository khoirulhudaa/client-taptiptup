import { motion } from "framer-motion";

const IG_URL = "https://www.instagram.com/taptiptup.official/";

// Perbarui manual kalau angka atau postingan berubah
const STATS = [
  ["22", "postingan"],
  ["15", "pengikut"],
  ["0", "mengikuti"],
];

const POSTS = [
  ["official", "Saluran WhatsApp resmi TapTipTup"],
  ["live-aman", "Live aman bersama TapTipTup"],
  ["kirim-dukungan", "Kirim dukungan untuk streamer favoritmu"],
  ["terjamin", "Kumpulkan dukungan sesuai target"],
];

const fade = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
};

export default function InstagramSection() {
  return (
    <section id="instagram" className="ttx-section">
      <style>{CSS}</style>

      <motion.div className="ttx-center" {...fade}>
        <small>Instagram</small>
        <h2>Ikuti keseruan kami</h2>
      </motion.div>

      <motion.div className="ttx-ig" {...fade}>
        <div className="ttx-ig-panel ttx-ig-profile">
          <div className="ttx-ig-head">
            <span className="ttx-ig-ring">
              <img src="/jellyfish.png" alt="Logo TapTipTup" />
            </span>
            <div>
              <h3>taptiptup.official</h3>
              <p>TAPTIPTUP 🇮🇩</p>
            </div>
          </div>

          <dl className="ttx-ig-stats">
            {STATS.map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <p className="ttx-ig-bio">
            Hanya 3,5% per dukungan ✨
            <span>Info fitur, tips live, dan kabar terbaru TapTipTup.</span>
          </p>

          <a className="ttx-ig-btn" href={IG_URL} target="_blank" rel="noopener noreferrer">
            Ikuti di Instagram
          </a>
        </div>

        <div className="ttx-ig-panel ttx-ig-grid">
          {POSTS.map(([file, alt]) => (
            <a key={file} href={IG_URL} target="_blank" rel="noopener noreferrer">
              <img src={`/ig/${file}.webp`} alt={alt} width="600" height="750" loading="lazy" />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

const CSS = `
.ttx-ig{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:10px;padding:10px;background:#27272a;border-radius:37px}
.ttx-ig-panel{min-width:0;background:#000;border-radius:30px}
.ttx-ig-profile{display:flex;flex-direction:column;justify-content:center;gap:28px;padding:clamp(24px,4vw,56px)}
.ttx-ig-head{display:flex;align-items:center;gap:18px}
.ttx-ig-ring{flex-shrink:0;width:88px;height:88px;padding:3px;border-radius:50%;background:linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)}
.ttx-ig-ring img{width:100%;height:100%;box-sizing:border-box;padding:10px;object-fit:contain;border-radius:50%;background:#000;border:3px solid #000}
.ttx .ttx-ig-head h3{margin:0 0 4px;font-size:clamp(18px,2.2vw,28px);overflow-wrap:anywhere}
.ttx-ig-head p{margin:0;color:#a1a1aa;font-size:14px}
.ttx-ig-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0}
.ttx-ig-stats div{display:flex;flex-direction:column-reverse;align-items:center;padding:14px 6px;background:#111113;border-radius:18px}
.ttx-ig-stats dd{margin:0;font-size:26px;font-weight:500}
.ttx-ig-stats dt{color:#a1a1aa;font-size:12px}
.ttx-ig-bio{margin:0;font-size:18px;line-height:1.6}
.ttx-ig-bio span{display:block;color:#a1a1aa;font-size:14px}
.ttx .ttx-ig-btn{position:relative;overflow:hidden;isolation:isolate;display:block;padding:18px 30px;text-align:center;border-radius:14px;background:linear-gradient(90deg,#d62976,#962fbf,#4f5bd5);color:#fff;font-size:16px;font-weight:700;transition:filter .2s,scale .1s ease;-webkit-tap-highlight-color:transparent}
.ttx .ttx-ig-btn:hover{filter:brightness(.82)}
.ttx .ttx-ig-btn:active{scale:.98}
.ttx-ig-btn:focus-visible,.ttx-ig-grid a:focus-visible{outline:2px solid #a5f3fc;outline-offset:3px}
.ttx-ig-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:8px}
.ttx-ig-grid a{display:block;overflow:hidden;border-radius:22px}
.ttx-ig-grid img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;transition:scale .4s ease}
.ttx-ig-grid a:hover img{scale:1.04}
@media(max-width:900px){.ttx-ig{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.ttx-ig-btn,.ttx-ig-grid img{transition:none}}
`;