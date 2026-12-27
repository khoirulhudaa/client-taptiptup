import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://server-taptiptup.web.id";
const LIMIT = 12; // jumlah kartu yang ditampilkan

function StreamerCard({ streamer, index, progress }) {
  const ref = useRef(null);
  const [broken, setBroken] = useState(false);
  const fromX = useMotionValue(0);
  const fromY = useMotionValue(0);

  // jarak kartu ke tengah grid = titik awal sebelum "meledak"
  useEffect(() => {
    const el = ref.current;
    const grid = el.parentElement;
    const measure = () => {
      fromX.set(grid.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2));
      fromY.set(grid.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(grid);
    return () => ro.disconnect();
  }, [fromX, fromY]);

  const tilt = ((index % 5) - 2) * 7;
  const x = useTransform([progress, fromX], ([p, d]) => d * (1 - p));
  const y = useTransform([progress, fromY], ([p, d]) => d * (1 - p) - index * 2 * (1 - p));
  const rotate = useTransform(progress, [0, 1], [tilt, 0]);
  const scale = useTransform(progress, [0, 1], [0.82, 1]);
  const initial = streamer.username?.charAt(0).toUpperCase() || "?";

  return (
    <motion.div ref={ref} className="ttx-str-slot" style={{ x, y, rotate, scale, zIndex: LIMIT - index }}>
      <Link to={`/@${streamer.username}`} className="ttx-str-link" aria-label={`Dukung @${streamer.username}`}>
        <div className="ttx-str-3d">
          <div className="ttx-str-layer ttx-str-plate" />
          <div className="ttx-str-layer ttx-str-face">
            <div className="ttx-str-avatar">
              {streamer.profilePicture && !broken
                ? <img src={streamer.profilePicture} alt="" loading="lazy" onError={() => setBroken(true)} />
                : initial}
            </div>
          </div>
          <div className="ttx-str-layer ttx-str-label">
            <span className="ttx-str-name">@{streamer.username}</span>
            <span className="ttx-str-cta">Dukung</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function StreamerSection() {
  const [data, setData] = useState({ streamers: [], total: 0 });
  const gridRef = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/overlay/public-streamers`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then((json) => setData({ streamers: json.streamers || [], total: json.total || 0 }))
      .catch((err) => { if (err.name !== "AbortError") console.warn("[StreamerSection]", err.message); });
    return () => controller.abort();
  }, []);

  return (
    <section id="streamer" className="ttx-section ttx-center">
      <style>{CSS}</style>
      <small>Komunitas</small>
      <h2>Streamer yang sudah bergabung</h2>
      {data.streamers.length > 0 ? (
        <Grid gridRef={gridRef} reduce={reduce} streamers={data.streamers.slice(0, LIMIT)} />
      ) : (
        <p className="ttx-str-empty">Daftar streamer belum bisa ditampilkan.</p>
      )}
      {data.total > LIMIT && <p className="ttx-str-empty">+{data.total - LIMIT} streamer lainnya</p>}
    </section>
  );
}

// dipisah supaya useScroll dipasang setelah grid benar-benar ada di halaman
function Grid({ gridRef, reduce, streamers }) {
  const { scrollYProgress } = useScroll({ target: gridRef, offset: ["start 0.95", "start 0.25"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const done = useMotionValue(1);
  const progress = reduce ? done : smooth;

  return (
    <div ref={gridRef} className="ttx-str-grid">
      {streamers.map((s, i) => (
        <StreamerCard key={s.username} streamer={s} index={i} progress={progress} />
      ))}
    </div>
  );
}

const CSS = `
.ttx-str-grid{position:relative;display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:18px;max-width:1100px;margin:0 auto}
.ttx-str-slot{perspective:800px}
.ttx-str-link{display:block;outline-offset:6px}
.ttx-str-3d{position:relative;aspect-ratio:4/5;transform-style:preserve-3d;transition:transform .5s cubic-bezier(.16,1,.3,1)}
.ttx-str-layer{position:absolute;inset:0;border-radius:22px;transition:transform .5s cubic-bezier(.16,1,.3,1),border-color .3s}
.ttx-str-plate{background:#0c0c0e;border:1px solid #27272a}
.ttx-str-face{display:flex;align-items:center;justify-content:center;padding-bottom:36px}
.ttx-str-avatar{width:76px;height:76px;border-radius:24px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#a5f3fc;color:#000;font-size:30px;font-weight:700;box-shadow:0 12px 30px #000a}
.ttx-str-avatar img{width:100%;height:100%;object-fit:cover}
.ttx-str-label{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;padding:14px 10px;pointer-events:none}
.ttx-str-name{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:500}
.ttx-str-cta{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#a5f3fc}
.ttx-str-empty{margin:24px 0 0;color:#a1a1aa;font-size:13px}
@media(hover:hover){
  .ttx-str-link:hover .ttx-str-3d,.ttx-str-link:focus-visible .ttx-str-3d{transform:rotateX(48deg) rotateZ(-32deg)}
  .ttx-str-link:hover .ttx-str-plate,.ttx-str-link:focus-visible .ttx-str-plate{transform:translateZ(-30px);border-color:#a5f3fc66}
  .ttx-str-link:hover .ttx-str-face,.ttx-str-link:focus-visible .ttx-str-face{transform:translateZ(36px)}
  .ttx-str-link:hover .ttx-str-label,.ttx-str-link:focus-visible .ttx-str-label{transform:translateZ(82px)}
}
@media(hover:none){
  .ttx-str-3d{transform:rotateX(14deg)}
  .ttx-str-face{transform:translateZ(24px)}
  .ttx-str-label{transform:translateZ(40px)}
}
@media(prefers-reduced-motion:reduce){.ttx-str-3d,.ttx-str-layer{transition:none}}
`;