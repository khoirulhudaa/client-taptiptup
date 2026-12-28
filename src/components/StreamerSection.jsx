import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://server-taptiptup.web.id";
const MIN_PER_SET = 10; // supaya layar lebar tetap penuh walau streamer masih sedikit
const SECONDS_PER_CARD = 4; // makin besar makin pelan

function StreamerCard({ streamer, isCopy }) {
  const [broken, setBroken] = useState(false);

  return (
    <Link
      to={`/donate/${streamer.username}`}
      target="_blank"
      className="ttx-str-card"
      // salinan untuk efek looping disembunyikan dari keyboard & pembaca layar
      aria-hidden={isCopy || undefined}
      tabIndex={isCopy ? -1 : undefined}
    >
      <span className="ttx-str-avatar">
        {streamer.profilePicture && !broken
          ? <img src={streamer.profilePicture} alt="" onError={() => setBroken(true)} />
          : streamer.username?.charAt(0).toUpperCase() || "?"}
      </span>
      <span className="ttx-str-name">@{streamer.username}</span>
      <span className="ttx-str-cta">Dukung</span>
    </Link>
  );
}

export default function StreamerSection() {
  const [data, setData] = useState({ streamers: [], total: 0 });

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/overlay/public-streamers`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then((json) => setData({ streamers: json.streamers || [], total: json.total || 0 }))
      .catch((err) => { if (err.name !== "AbortError") console.warn("[StreamerSection]", err.message); });
    return () => controller.abort();
  }, []);

  const { streamers, total } = data;

  // satu set = daftar streamer yang diulang sampai cukup panjang
  const repeat = streamers.length ? Math.ceil(MIN_PER_SET / streamers.length) : 0;
  const set = Array.from({ length: repeat }, () => streamers).flat();

  return (
    <section id="streamer" className="ttx-section ttx-center">
      <style>{CSS}</style>
      <small>Komunitas</small>
      <h2>Streamer taptiptup</h2>

      {streamers.length > 0 ? (
        <div className="ttx-str-slider">
          <div className="ttx-str-track" style={{ animationDuration: `${set.length * SECONDS_PER_CARD}s` }}>
            {/* dua set identik supaya sambungannya tidak terlihat */}
            {[...set, ...set].map((s, i) => (
              <StreamerCard key={`${s.username}-${i}`} streamer={s} isCopy={i >= streamers.length} />
            ))}
          </div>
        </div>
      ) : (
        <p className="ttx-str-empty">Daftar streamer belum bisa ditampilkan.</p>
      )}

      {total > streamers.length && streamers.length > 0 && (
        <p className="ttx-str-empty">+{total - streamers.length} streamer lainnya</p>
      )}
    </section>
  );
}

const CSS = `
.ttx-str-slider{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.ttx-str-track{display:flex;width:max-content;animation:ttx-str-slide linear infinite}
.ttx-str-slider:hover .ttx-str-track,.ttx-str-slider:focus-within .ttx-str-track{animation-play-state:paused}
.ttx-str-card{flex:none;width:170px;margin-right:14px;display:flex;flex-direction:column;align-items:center;gap:10px;padding:24px 12px;background:#0c0c0e;border:1px solid #27272a;border-radius:22px;transition:border-color .2s}
.ttx-str-card:hover{border-color:#a5f3fc66}
.ttx-str-avatar{width:76px;height:76px;border-radius:24px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:#a5f3fc;color:#000;font-size:30px;font-weight:700}
.ttx-str-avatar img{width:100%;height:100%;object-fit:cover}
.ttx-str-name{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:500}
.ttx-str-cta{font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:#a5f3fc}
.ttx-str-empty{margin:24px 0 0;color:#a1a1aa;font-size:13px}
@keyframes ttx-str-slide{to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){.ttx-str-slider{overflow-x:auto}.ttx-str-track{animation:none}}
`;