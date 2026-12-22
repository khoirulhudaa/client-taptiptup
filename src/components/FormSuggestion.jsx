// import { useState } from "react";
// import { motion } from "framer-motion";
 
// /* ─────────────────────────────────────────
//    Reveal helper (copy dari file utama agar
//    file ini bisa berdiri sendiri / mudah di-import)
// ───────────────────────────────────────── */
// function Reveal({ children, delay = 0, y = 40, x = 0, once = true, amount = 0.2, duration = 0.7, style, className }) {
//   return (
//     <motion.div
//       className={className}
//       initial={{ opacity: 0, y, x }}
//       whileInView={{ opacity: 1, y: 0, x: 0 }}
//       viewport={{ once, amount }}
//       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
//       style={style}
//     >
//       {children}
//     </motion.div>
//   );
// }

// export default function SuggestionForm({ C }) {
//   const [form, setForm] = useState({ category: "other", title: "", message: "" });
//   const [status, setStatus] = useState("idle"); // idle | loading | success | error
//   const [errorMsg, setErrorMsg] = useState("");

//   const CATEGORIES = [
//     { id: "feature", label: "💡 Request Fitur" },
//     { id: "bug", label: "🐛 Laporkan Bug" },
//     { id: "improvement", label: "⚡ Perbaikan" },
//     { id: "other", label: "💬 Lainnya" },
//   ];

//   const handleChange = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!form.title.trim()) {
//       setErrorMsg("Judul wajib diisi");
//       setStatus("error");
//       return;
//     }
//     if (!form.message.trim()) {
//       setErrorMsg("Pesan wajib diisi");
//       setStatus("error");
//       return;
//     }

//     setStatus("loading");
//     setErrorMsg("");

//     try {
//       // Sesuaikan key localStorage dengan yang dipakai auth system-mu (mis. "token", "authToken", "accessToken")
//       const token = localStorage.getItem("token");

//       if (!token) {
//         setErrorMsg("Kamu harus login dulu untuk mengirim saran");
//         setStatus("error");
//         return;
//       }

//       const res = await fetch(`${'https://server-taptiptup.web.id' || ""}/api/suggestions`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Gagal mengirim saran");
//       }

//       setStatus("success");
//       setForm({ category: "other", title: "", message: "" });
//     } catch (err) {
//       setErrorMsg(err.message);
//       setStatus("error");
//     }
//   };

//   const inputStyle = {
//     width: "100%",
//     background: "rgba(255,255,255,0.05)",
//     border: "1.5px solid rgba(255,255,255,0.15)",
//     borderRadius: 10,
//     padding: "12px 16px",
//     color: "white",
//     fontFamily: "'Space Grotesk',sans-serif",
//     fontSize: 14,
//     outline: "none",
//     transition: "border-color 0.2s",
//   };

//   const labelStyle = {
//     fontFamily: "'Space Mono',monospace",
//     fontSize: 10,
//     letterSpacing: "0.08em",
//     textTransform: "uppercase",
//     color: "rgba(255,255,255,0.5)",
//     marginBottom: 8,
//     display: "block",
//   };

//   return (
//     <section
//       id="saran"
//       className="relative overflow-hidden w-full flex flex-col justify-center !pt-[80px] md:!pt-[100px] !pb-[60px] md:!pb-[100px] items-center"
//       style={{
//         background: "#0a0f1e",
//         borderTop: "1px solid rgba(255,255,255,0.08)",
//       }}
//     >
//       <div className="absolute inset-0 pointer-events-none select-none" style={{ zIndex: 0 }}>
//         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
//           <defs>
//             <pattern id="suggestion-grid" width="40" height="40" patternUnits="userSpaceOnUse">
//               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#suggestion-grid)" />
//         </svg>
//       </div>

//       <Reveal className="relative text-center flex flex-col items-center px-6 mb-12" style={{ zIndex: 2 }}>
//         <span style={{
//           fontFamily: "'Space Mono', monospace",
//           fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase",
//           color: "azure", marginBottom: 20, display: "block",
//         }}>
//           Kami Dengerin Kamu
//         </span>
//         <h2 style={{
//           fontFamily: "'Bebas Neue', sans-serif",
//           fontSize: "clamp(32px,6vw,72px)",
//           lineHeight: 1.1, color: "white", letterSpacing: "0.01em",
//         }}>
//           ADA SARAN ATAU <span style={{ color: "azure" }}>MASUKAN?</span>
//         </h2>
//       </Reveal>

//       <Reveal delay={0.1} className="relative w-[90vw] md:w-[80vw] !mt-4" style={{ zIndex: 2 }}>
//         <div style={{
//           background: "rgba(255,255,255,0.03)",
//           border: "1px solid rgba(255,255,255,0.1)",
//           borderRadius: 16,
//           padding: "32px 28px",
//         }}>

//           {status === "success" ? (
//             <div style={{ textAlign: "center", padding: "20px 0" }}>
//               <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
//               <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 24, color: "white", marginBottom: 8 }}>
//                 Saran Terkirim!
//               </div>
//               <p style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>
//                 Terima kasih atas masukanmu. Kamu bisa cek statusnya di halaman "Saran Saya".
//               </p>
//               <button
//                 onClick={() => setStatus("idle")}
//                 style={{
//                   fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 700,
//                   letterSpacing: "0.05em", textTransform: "uppercase",
//                   padding: "10px 24px", borderRadius: 8,
//                   border: "1px solid azure", background: "transparent", color: "azure",
//                   cursor: "pointer",
//                 }}
//               >
//                 Kirim Saran Lain
//               </button>
//             </div>
//           ) : (
//             <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 18 }}>

//               <div>
//                 <label style={labelStyle}>Kategori</label>
//                 <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
//                   {CATEGORIES.map(c => (
//                     <button
//                       key={c.id}
//                       type="button"
//                       onClick={() => handleChange("category", c.id)}
//                       style={{
//                         padding: "8px 14px", borderRadius: 8,
//                         border: form.category === c.id ? "1.5px solid azure" : "1.5px solid rgba(255,255,255,0.15)",
//                         background: form.category === c.id ? "rgba(240,255,255,0.1)" : "transparent",
//                         color: form.category === c.id ? "azure" : "rgba(255,255,255,0.6)",
//                         fontFamily: "'Space Grotesk',sans-serif", fontSize: 12, fontWeight: 600,
//                         cursor: "pointer", transition: "all 0.15s",
//                       }}
//                     >
//                       {c.label}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div>
//                 <label style={labelStyle}>Judul *</label>
//                 <input
//                   type="text"
//                   value={form.title}
//                   onChange={e => handleChange("title", e.target.value)}
//                   placeholder="Ringkasan singkat saranmu"
//                   maxLength={200}
//                   style={inputStyle}
//                 />
//               </div>

//               <div>
//                 <label style={labelStyle}>Pesan *</label>
//                 <textarea
//                   value={form.message}
//                   onChange={e => handleChange("message", e.target.value)}
//                   placeholder="Jelaskan lebih detail saran, bug, atau masukanmu..."
//                   rows={5}
//                   maxLength={2000}
//                   style={{ ...inputStyle, resize: "vertical", fontFamily: "'Space Grotesk',sans-serif" }}
//                 />
//               </div>

//               {status === "error" && (
//                 <div style={{
//                   fontFamily: "'Space Grotesk',sans-serif", fontSize: 12,
//                   color: "#ff6b6b", background: "rgba(255,107,107,0.1)",
//                   border: "1px solid rgba(255,107,107,0.3)", borderRadius: 8,
//                   padding: "10px 14px",
//                 }}>
//                   ⚠️ {errorMsg}
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 disabled={status === "loading"}
//                 style={{
//                   fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700,
//                   letterSpacing: "0.05em", textTransform: "uppercase",
//                   padding: "14px 24px", borderRadius: 10,
//                   border: "1px solid azure",
//                   background: status === "loading" ? "rgba(240,255,255,0.3)" : "azure",
//                   color: "#0d2b45", cursor: status === "loading" ? "not-allowed" : "pointer",
//                   transition: "all 0.15s",
//                 }}
//               >
//                 {status === "loading" ? "Mengirim..." : "Kirim Saran"}
//               </button>
//             </form>
//           )}
//         </div>
//       </Reveal>
//     </section>
//   );
// }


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

            <label className="ttxf-label" htmlFor="saran-judul">Judul <span className="text-red-500">*</span></label>
            <input
              id="saran-judul"
              type="text"
              value={form.title}
              onChange={e => handleChange("title", e.target.value)}
              placeholder="Ringkasan singkat saranmu"
              maxLength={200}
            />

            <label className="ttxf-label" htmlFor="saran-pesan">Pesan <span className="text-red-500">*</span></label>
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
.ttxf{display:flex;flex-direction:column;align-items:center;gap:48px;padding:clamp(90px,10vw,140px) 6vw;background:#000;color:#fff;text-align:center;border-top:1px solid #27272a;font-family:'Space Grotesk',sans-serif}
.ttxf>div{width:100%;max-width:100vw}
.ttxf small{display:block;font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa}
.ttxf h2{font-size:clamp(34px,6vw,76px);font-weight:500;letter-spacing:-.035em;line-height:1.05;margin:14px 0 24px}
.ttxf h3{font-size:clamp(22px,2.6vw,32px);font-weight:500;margin:0 0 10px}
.ttxf p{color:#a1a1aa;line-height:1.7;margin:0}
.ttxf form{display:flex;flex-direction:column}
.ttxf-label{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a1a1aa;margin-bottom:12px}
.ttxf-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:32px}
.ttxf-chips button{padding:9px 16px;background:transparent;border:1px solid #3f3f46;color:#a1a1aa;font:500 13px 'Space Grotesk',sans-serif;cursor:pointer;transition:.2s}
.ttxf-chips button:hover{color:#fff;border-color:#fff}
.ttxf-chips button[aria-pressed="true"]{background:#fff;border-color:#fff;color:#000}
.ttxf input,.ttxf textarea{width:100%;box-sizing:border-box;background:#09090b;border:1px solid #3f3f46;border-radius:10px;padding:14px 16px;margin-bottom:24px;color:#fff;font:300 16px 'Space Grotesk',sans-serif;text-align:left;outline:none;transition:border-color .2s}
.ttxf textarea{resize:vertical}
.ttxf input::placeholder,.ttxf textarea::placeholder{color:#52525b}
.ttxf input:focus,.ttxf textarea:focus{border-color:#a5f3fc}
.ttxf button:focus-visible{outline:2px solid #a5f3fc;outline-offset:2px}
.ttxf-btn{align-self:center;padding:14px 30px;background:#fff;color:#000;border:1px solid #fff;font:500 12px 'Space Grotesk',sans-serif;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:.25s}
.ttxf-btn:hover:not(:disabled){background:transparent;color:#fff}
.ttxf-btn:disabled{opacity:.5;cursor:not-allowed}
.ttxf-error{margin-bottom:24px;padding:12px 16px;border:1px solid #7f1d1d;border-radius:10px;color:#f87171;font-size:13px}
.ttxf-done{border-top:1px solid #27272a;padding-top:32px}
.ttxf-done .ttxf-btn{margin-top:32px}
@media(max-width:768px){.ttxf{gap:40px}}
`;