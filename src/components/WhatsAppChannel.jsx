import { motion } from "framer-motion";

const CHANNEL_URL = "https://whatsapp.com/channel/0029VbELip94o7qESK2d5D3q";

const BENEFITS = [
  ["Fitur terbaru", "Tahu lebih dulu setiap ada update TapTipTup."],
  ["Jadwal maintenance", "Atur jadwal live tanpa terganggu perbaikan."],
  ["Tips streaming", "Maksimalkan overlay dan interaksi dengan penonton."],
];

export default function WhatsAppChannel() {
  return (
    <>
      <style>{CSS}</style>
      <motion.div
        id="saluran"
        className="ttx-wa"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="ttx-wa-main">
          <h2>Gabung saluran<br />WhatsApp kami</h2>
          <p>Kabar resmi TapTipTup langsung di WhatsApp kamu.</p>
          <a className="ttx-wa-btn" href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            Ikuti saluran
          </a>
        </div>

        <ul className="ttx-wa-list">
          {BENEFITS.map(([title, desc]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{desc}</p>
            </li>
          ))}
        </ul>
      </motion.div>
    </>
  );
}

const CSS = `
.ttx-wa{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:10px;padding:10px;background:#27272a;border-radius:37px}
.ttx-wa-main{display:flex;flex-direction:column;align-items:flex-start;justify-content:start;padding:clamp(28px,5vw,30px);background:#25d366;color:#04210f;border-radius:30px}
.ttx .ttx-wa-main h2{margin:0 0 16px;font-size:clamp(32px,4.6vw,60px);width: 50%:}
.ttx-wa-main p{margin:0 0 32px;font-size:clamp(15px,1.6vw,19px);line-height:1.6}
.ttx .ttx-wa-btn{position:relative;overflow:hidden;isolation:isolate;padding:14px 30px;border-radius:10px;background:black;color:#fff;font-weight:700;transition:background .2s,scale .1s ease;-webkit-tap-highlight-color:transparent}
.ttx .ttx-wa-btn:hover{background:#09090b}
.ttx .ttx-wa-btn:active{scale:.98}
.ttx-wa-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}

.ttx-wa-btn::before,.ttx-wa-btn::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:0;transition:opacity .3s}
.ttx-wa-btn::before{background-image:radial-gradient(circle,#fff 1.3px,transparent 1.8px);background-size:22px 18px;background-position:3px 2px}
.ttx-wa-btn::after{background-image:radial-gradient(circle,#fff 1.3px,transparent 1.8px);background-size:33px 22px;background-position:14px 9px}
.ttx-wa-btn:hover::before{opacity:.5;animation:ttx-wa-blink .9s ease-in-out infinite alternate}
.ttx-wa-btn:hover::after{opacity:.5;animation:ttx-wa-blink .9s ease-in-out -.9s infinite alternate}
@keyframes ttx-wa-blink{from{opacity:.05}to{opacity:.7}}
.ttx-wa-list{display:grid;gap:10px;margin:0;padding:0;list-style:none}
.ttx-wa-list li{display:flex;flex-direction:column;justify-content:center;padding:24px 28px;background:#000;border-radius:30px}
.ttx .ttx-wa-list h3{font-size:20px;margin:0 0 6px}
.ttx-wa-list p{margin:0;color:#a1a1aa;font-size:14px;line-height:1.6}
@media(max-width:900px){
  .ttx-wa{grid-template-columns:minmax(0,1fr)}
  .ttx .ttx-wa-main h2{margin:0 0 20px;font-size:26px !important;line-height:1.35}
  .ttx-wa-list{display:none}
  .ttx-wa-main{align-items:center;text-align:center}
}
@media(prefers-reduced-motion:reduce){.ttx-wa-btn,.ttx-wa-btn::before,.ttx-wa-btn::after{transition:none;animation:none!important}}

.ttx .ttx-hang>.ttx-wa{padding:0;background:transparent}


`;