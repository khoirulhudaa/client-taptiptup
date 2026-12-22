import { useState } from "react";
import { motion } from "framer-motion";
 
function Reveal({ children, delay = 0, y = 40, x = 0, once = true, amount = 0.2, duration = 0.9, style, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export default function SuggestionForm() {
  const [form, setForm] = useState({ category: "other", title: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const CATEGORIES = [
    { id: "feature", label: "Request Fitur" },
    { id: "bug", label: "Laporkan Bug" },
    { id: "improvement", label: "Perbaikan" },
    { id: "other", label: "Lainnya" },
  ];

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

      <Reveal>
        <small>Kami dengerin kamu</small>
        <h2>Ada saran atau masukan?</h2>
        <p className="ttxf-lead">Request fitur, laporan bug, atau ide perbaikan. Kirim langsung dari sini.</p>
      </Reveal>

      <Reveal delay={0.1}>
        {status === "success" ? (
          <div className="ttxf-done" role="status">
            <h3>Saran terkirim</h3>
            <p>Terima kasih atas masukanmu. Kamu bisa cek statusnya di halaman "Saran Saya".</p>
            <button type="button" className="ttxf-btn" onClick={() => setStatus("idle")}>
              Kirim saran lain
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <span className="ttxf-label">Kategori</span>
            <div className="ttxf-chips">
              {CATEGORIES.map(c => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={form.category === c.id}
                  onClick={() => handleChange("category", c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <label className="ttxf-label" htmlFor="saran-judul">Judul *</label>
            <input
              id="saran-judul"
              type="text"
              value={form.title}
              onChange={e => handleChange("title", e.target.value)}
              placeholder="Ringkasan singkat saranmu"
              maxLength={200}
            />

            <label className="ttxf-label" htmlFor="saran-pesan">Pesan *</label>
            <textarea
              id="saran-pesan"
              value={form.message}
              onChange={e => handleChange("message", e.target.value)}
              placeholder="Jelaskan lebih detail saran, bug, atau masukanmu..."
              rows={5}
              maxLength={2000}
            />

            {status === "error" && <div className="ttxf-error" role="alert">{errorMsg}</div>}

            <button type="submit" className="ttxf-btn" disabled={status === "loading"}>
              {status === "loading" ? "Mengirim..." : "Kirim saran"}
            </button>
          </form>
        )}
      </Reveal>
    </section>
  );
}

const CSS = `
.ttxf{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:6vw;padding:clamp(90px,10vw,140px) 6vw;background:#000;color:#fff;border-top:1px solid #27272a;font-family:'Space Grotesk',sans-serif}
.ttxf small{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}
.ttxf h2{font-size:clamp(34px,6vw,76px);font-weight:500;letter-spacing:-.035em;line-height:1.05;margin:14px 0 24px}
.ttxf h3{font-size:clamp(22px,2.6vw,32px);font-weight:500;margin:0 0 10px}
.ttxf p{color:#a1a1aa;line-height:1.7;margin:0}
.ttxf form{display:flex;flex-direction:column}
.ttxf-label{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa;margin-bottom:12px}
.ttxf-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:36px}
.ttxf-chips button{padding:9px 16px;background:transparent;border:1px solid #3f3f46;color:#a1a1aa;font:500 13px 'Space Grotesk',sans-serif;cursor:pointer;transition:.2s}
.ttxf-chips button:hover{color:#fff;border-color:#fff}
.ttxf-chips button[aria-pressed="true"]{background:#fff;border-color:#fff;color:#000}
.ttxf input,.ttxf textarea{width:100%;box-sizing:border-box;background:transparent;border:0;border-bottom:1px solid #3f3f46;border-radius:0;padding:0 0 14px;margin-bottom:36px;color:#fff;font:300 18px 'Space Grotesk',sans-serif;outline:none;transition:border-color .2s}
.ttxf textarea{resize:vertical}
.ttxf input::placeholder,.ttxf textarea::placeholder{color:#52525b}
.ttxf input:focus,.ttxf textarea:focus{border-color:#a5f3fc}
.ttxf button:focus-visible{outline:2px solid #a5f3fc;outline-offset:2px}
.ttxf-btn{align-self:flex-start;padding:14px 30px;background:#fff;color:#000;border:1px solid #fff;font:500 12px 'Space Grotesk',sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:.25s}
.ttxf-btn:hover:not(:disabled){background:transparent;color:#fff}
.ttxf-btn:disabled{opacity:.5;cursor:not-allowed}
.ttxf-error{margin-bottom:24px;padding:12px 16px;border-left:2px solid #f87171;color:#f87171;font-size:13px}
.ttxf-done{border-top:1px solid #27272a;padding-top:32px}
.ttxf-done .ttxf-btn{margin-top:32px}
@media(max-width:768px){.ttxf{grid-template-columns:1fr;gap:56px}}
`;