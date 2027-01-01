import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
 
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

function ActiveDots() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dots = [], w = 0, h = 0, raf = 0, last = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#fff";
      for (const d of dots) {
        const cloud = Math.sin(d.x * 0.012 + t * 0.0003) * Math.cos(d.y * 0.018 - t * 0.0002) + Math.sin((d.x + d.y) * 0.007 + t * 0.00015);
        const blink = (Math.sin(t * d.speed + d.phase) + 1) / 2;
        ctx.globalAlpha = Math.min(0.6, 0.04 + Math.max(0, cloud) * 0.13 * (0.4 + blink) + blink ** 12 * 0.35);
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
      for (let y = 4; y < h; y += 11) {
        for (let x = 4; x < w; x += 11) {
          dots.push({ x, y, phase: Math.random() * 6.28, speed: 0.0008 + Math.random() * 0.0025 });
        }
      }
      draw(last);
    };

    const loop = (t) => {
      if (t - last > 50) { draw(t); last = t; }
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (!still) raf = requestAnimationFrame(loop);

    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas ref={ref} className="ttxf-dots" aria-hidden="true" />;
}

export default function SuggestionForm() {
  const [form, setForm] = useState({ category: "other", title: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const CATEGORIES = [
    { id: "feature", icon: "✦", label: "Request Fitur", hint: "Ide yang ingin kamu lihat", placeholder: "Fitur apa yang kamu butuhkan, dan dipakai untuk apa?" },
    { id: "bug", icon: "⚠", label: "Laporkan Bug", hint: "Ada yang tidak jalan", placeholder: "Apa yang terjadi, dan bagaimana cara mengulanginya?" },
    { id: "improvement", icon: "↗", label: "Perbaikan", hint: "Bisa dibuat lebih baik", placeholder: "Bagian mana yang kurang nyaman, dan harusnya seperti apa?" },
    { id: "other", icon: "⋯", label: "Lainnya", hint: "Hal di luar itu", placeholder: "Jelaskan lebih detail saran atau masukanmu..." },
  ];
  const active = CATEGORIES.find(c => c.id === form.category);

  const handleChange = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setErrorMsg("Judul wajib diisi");
      setStatus("error");
      return;
    }
    if (!form.message.trim()) {
      setErrorMsg("Pesan wajib diisi");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      // Sesuaikan key localStorage dengan yang dipakai auth system-mu (mis. "token", "authToken", "accessToken")
      const token = localStorage.getItem("token");

      if (!token) {
        setErrorMsg("Kamu harus login dulu untuk mengirim saran");
        setStatus("error");
        return;
      }

      const res = await fetch(`${'https://server-taptiptup.web.id' || ""}/api/suggestions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Gagal mengirim saran");
      }

      setStatus("success");
      setForm({ category: "other", title: "", message: "" });
    } catch (err) {
      setErrorMsg(err.message);
      setStatus("error");
    }
  };

  return (
    <section className="ttxf">
      <style>{CSS}</style>

      <Reveal delay={0.1} className="ttxf-wrap">
        {status === "success" ? (
          <div className="ttxf-panel ttxf-done" role="status">
            <span className="ttxf-check" aria-hidden="true">✓</span>
            <h3>Saran terkirim</h3>
            <p>Terima kasih atas masukanmu. Kamu bisa cek statusnya di halaman "Saran Saya".</p>
            <button type="button" className="ttxf-btn" onClick={() => setStatus("idle")}>
              Kirim saran lain
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="ttxf-panel ttxf-cats" role="group" aria-label="Kategori">
              {CATEGORIES.map(c => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={form.category === c.id}
                  onClick={() => handleChange("category", c.id)}
                >
                  <i aria-hidden="true">{c.icon}</i>
                  <strong>{c.label}</strong>
                  <span>{c.hint}</span>
                  {form.category === c.id && <ActiveDots />}
                </button>
              ))}
            </div>

            <div className="ttxf-panel ttxf-fields">
              <label className="ttxf-field">
                <span>Judul <em>{form.title.length}/200</em></span>
                <input
                  type="text"
                  value={form.title}
                  onChange={e => handleChange("title", e.target.value)}
                  placeholder="Ringkas dalam satu kalimat"
                  maxLength={200}
                />
              </label>

              <label className="ttxf-field ttxf-grow">
                <span>Pesan <em>{form.message.length}/2000</em></span>
                <textarea
                  value={form.message}
                  onChange={e => handleChange("message", e.target.value)}
                  placeholder={active.placeholder}
                  rows={6}
                  maxLength={2000}
                />
              </label>

              {status === "error" && <div className="ttxf-error" role="alert">{errorMsg}</div>}

              <button type="submit" className="ttxf-btn" disabled={status === "loading"}>
                {status === "loading" ? "Mengirim..." : "Kirim saran"}
                <b aria-hidden="true">→</b>
              </button>
            </div>
          </form>
        )}
      </Reveal>
    </section>
  );
}

const CSS = `
.ttxf{display:flex;flex-direction:column;align-items:center;gap:56px;padding:2vw;color:#fff;text-align:center;font-family:'Space Grotesk',sans-serif}
.ttxf>div{width:100%;max-width:100vw}
.ttxf small{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}
.ttxf h2{font-size:clamp(34px,6vw,76px);font-weight:500;letter-spacing:-.035em;line-height:1.05;margin:14px 0 0}
.ttxf h3{font-size:clamp(22px,2.6vw,32px);font-weight:500;margin:0 0 10px}
.ttxf p{color:#a1a1aa;line-height:1.7;margin:0}
.ttxf-wrap{box-sizing:border-box;padding:0px;border-radius:37px;text-align:left}
.ttxf form{margin:0;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:8px}
.ttxf-panel{min-width:0;box-sizing:border-box;background:#000;border-radius:30px;padding:clamp(14px,2vw,24px);}
.ttxf-cats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.ttxf-cats button{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:6px;min-height:140px;padding:18px;background:#111113;border:1px solid transparent;border-radius:20px;color:#fff;font-family:'Space Grotesk',sans-serif;text-align:left;cursor:pointer;transition:background .25s,color .25s,transform .25s,border-color .25s}
.ttxf-cats button:hover{border-color:#52525b;transform:translateY(-2px)}
.ttxf-cats i{display:grid;place-items:center;width:38px;height:38px;margin-bottom:auto;border-radius:50%;background:#ffffff12;color:#a5f3fc;font-style:normal;font-size:17px}
.ttxf-cats strong{font-size:16px;font-weight:500}
.ttxf-cats span{font-size:12px;line-height:1.5;color:#a1a1aa}
.ttxf .ttxf-cats button{position:relative;overflow:hidden;isolation:isolate}
.ttxf .ttxf-cats button[aria-pressed="true"]{background:#db2777!important;border-color:#f472b6!important;color:#fff!important}
.ttxf .ttxf-cats button[aria-pressed="true"] i{background:#fff;color:#db2777}
.ttxf .ttxf-cats button[aria-pressed="true"] span{color:#fce7f3}
.ttxf-dots{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.ttxf-fields{display:flex;flex-direction:column;gap:12px}
.ttxf-field{display:flex;flex-direction:column;gap:8px;padding:16px 20px;background:#111113;border:1px solid transparent;border-radius:20px;transition:border-color .2s;cursor:text}
.ttxf-field:focus-within{border-color:#a5f3fc}
.ttxf-grow{flex:1}
.ttxf-field>span{display:flex;justify-content:space-between;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}
.ttxf-field em{font:400 11px 'Space Mono',monospace;letter-spacing:0;color:#71717a}
.ttxf input,.ttxf textarea{width:100%;box-sizing:border-box;padding:0;background:transparent;border:0;outline:none;color:#fff;font:400 16px/1.6 'Space Grotesk',sans-serif}
.ttxf textarea{flex:1;min-height:110px;resize:none}
.ttxf input::placeholder,.ttxf textarea::placeholder{color:#71717a}
.ttxf button:focus-visible{outline:2px solid #a5f3fc;outline-offset:2px}
.ttxf-btn{margin-top:2px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:8px 8px 8px 24px;background:#fff;color:#000;border:0;border-radius:99px;font:700 14px 'Space Grotesk',sans-serif;cursor:pointer;transition:background .25s}
.ttxf-btn b{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#000;color:#fff;font-size:18px;transition:transform .25s}
.ttxf-btn:hover:not(:disabled){background:#a5f3fc}
.ttxf-btn:hover:not(:disabled) b{transform:rotate(-45deg)}
.ttxf-btn:disabled{opacity:.5;cursor:not-allowed}
.ttxf-error{padding:12px 20px;background:#450a0a66;border-radius:20px;color:#fca5a5;font-size:13px}
.ttxf-done{display:flex;flex-direction:column;align-items:center;padding:56px 24px;text-align:center}
.ttxf-check{display:grid;place-items:center;width:64px;height:64px;margin-bottom:20px;border-radius:50%;background:#a5f3fc;color:#000;font-size:28px}
.ttxf-done .ttxf-btn{margin-top:32px;padding:14px 28px}
@media(max-width:900px){.ttxf form{grid-template-columns:minmax(0,1fr)}}
@media(max-width:768px){.ttxf{gap:40px;padding: 40px 6vw}.ttxf-cats button{min-height:122px;padding:14px}.ttxf-wrap{padding: 10px !important;}.ttxf-cats{grid-template-columns:repeat(1,minmax(0,1fr));gap: 14px;}.ttxf-fields{gap:12px;padding: 11px !important;}.ttxf-panel{padding: 12px 12px;}}
@media(prefers-reduced-motion:reduce){.ttxf-cats button,.ttxf-btn,.ttxf-btn b{transition:none}}

@media(max-width:768px){
  .ttx .ttx-hang:has(>.ttxf){padding:0;background:transparent}
  .ttx .ttx-hang>.ttxf{padding:0;background:transparent;border-radius:0;overflow:visible}
}


`;