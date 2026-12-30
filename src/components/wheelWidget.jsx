import * as Ably from 'ably';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const BASE_URL = "https://server-taptiptup.web.id";
const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#ec4899', '#8b5cf6', '#f97316'];
const RESULT_MS = 5000;

// sudut 0 = jam 12, searah jarum jam
const point = (deg, r) => {
  const rad = (deg - 90) * Math.PI / 180;
  return [200 + r * Math.cos(rad), 200 + r * Math.sin(rad)];
};

const Wheel = ({ spin, token, onDone }) => {
  const [rotation, setRotation] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = spin.items.reduce((s, i) => s + i.weight, 0);
  let cursor = 0;
  const slices = spin.items.map((item) => {
    const from = cursor;
    cursor += (item.weight / total) * 360;
    return { ...item, from, to: cursor, mid: (from + cursor) / 2 };
  });

  useEffect(() => {
    const start = setTimeout(() => setRotation(360 * 6 - slices[spin.index].mid), 100);
    const end = setTimeout(() => {
      setFinished(true);
      axios.post(`${BASE_URL}/api/wheels/public/${token}/claim`, { wheelId: spin.wheelId, spinId: spin.spinId }).catch(() => {});
    }, spin.durationMs + 200);
    const hide = setTimeout(onDone, spin.durationMs + RESULT_MS);
    return () => { clearTimeout(start); clearTimeout(end); clearTimeout(hide); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, fontFamily: "'Inter', sans-serif", color: '#fff' }}>
      <div style={{ fontSize: 24, fontWeight: 900, textShadow: '0 2px 6px #000' }}>{spin.name}</div>
      <svg viewBox="0 0 400 400" width="min(90vw, 500px)">
        <g style={{ transform: `rotate(${rotation}deg)`, transformOrigin: '200px 200px', transition: `transform ${spin.durationMs - 100}ms cubic-bezier(0.15, 0.8, 0.15, 1)` }}>
          {slices.map((s, i) => {
            const [x1, y1] = point(s.from, 190);
            const [x2, y2] = point(s.to, 190);
            return (
              <g key={i}>
                <path d={`M200 200 L${x1} ${y1} A190 190 0 ${s.to - s.from > 180 ? 1 : 0} 1 ${x2} ${y2} Z`}
                  fill={COLORS[i % COLORS.length]} stroke="#fff" strokeWidth="2" />
                <text x="370" y="200" textAnchor="end" dominantBaseline="middle" fill="#fff" fontSize="14" fontWeight="800"
                  transform={`rotate(${s.mid - 90} 200 200)`}>
                  {s.label.length > 18 ? `${s.label.slice(0, 17)}…` : s.label}
                </text>
              </g>
            );
          })}
        </g>
        <circle cx="200" cy="200" r="22" fill="#0f0f19" stroke="#fff" strokeWidth="4" />
        <polygon points="182,0 218,0 200,40" fill="#fff" stroke="#0f0f19" strokeWidth="3" />
      </svg>
      <div style={{ minHeight: 60, padding: '10px 24px', borderRadius: 14, fontSize: 28, fontWeight: 900, background: finished ? '#0f0f19' : 'transparent' }}>
        {finished ? spin.items[spin.index].label : ''}
      </div>
    </div>
  );
};

const WheelWidget = () => {
  const { token } = useParams();
  const [queue, setQueue] = useState([]);

  useEffect(() => {
    if (!token) return;
    const ably = new Ably.Realtime({ authUrl: `${BASE_URL}/api/overlay/ably-token?token=${token}` });
    const channel = ably.channels.get(token);
    // ?wheel=<id> untuk menampilkan satu wheel tertentu saja
    const only = new URLSearchParams(window.location.search).get('wheel');
    channel.subscribe('wheel-spin', ({ data }) => {
      if (!only || only === data.wheelId) setQueue(q => [...q, data]);
    });
    return () => { channel.unsubscribe(); ably.close(); };
  }, [token]);

  return (
    <>
      <style>{`html, body { margin: 0 !important; background: transparent !important; overflow: hidden !important; }`}</style>
      {queue[0] && <Wheel key={queue[0].spinId} spin={queue[0]} token={token} onDone={() => setQueue(q => q.slice(1))} />}
    </>
  );
};

export default WheelWidget;