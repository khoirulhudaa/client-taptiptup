import * as Ably from 'ably';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { nextRotation, playWinSound, startSpinSound, WheelFace } from './wheelFace';

const BASE_URL = 'https://server-taptiptup.web.id';
const RESULT_MS = 5000;
const getScale = () => Math.min(window.innerWidth / 600, window.innerHeight / 700) || 1;

const WheelWidget = () => {
  const { token } = useParams();
  const [wheels, setWheels] = useState([]);
  const [queue, setQueue] = useState([]);
  const [scale, setScale] = useState(getScale);
  const [activeId, setActiveId] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [sending, setSending] = useState(false);

  // ?wheel=<id> untuk menampilkan satu wheel tertentu saja
  const only = new URLSearchParams(window.location.search).get('wheel');
  const current = queue[0];
  const spinRef = useRef(null);

  // wheel selalu tampil; diambil ulang supaya perubahan dari dashboard ikut muncul
  useEffect(() => {
    if (!token) return;
    const load = () => axios.get(`${BASE_URL}/api/wheels/public/${token}`)
      .then(res => setWheels(Array.isArray(res.data) ? res.data : []))
      .catch(() => {});
    load();
    const id = setInterval(load, 10000);
    return () => clearInterval(id);
  }, [token]);

  useEffect(() => {
    if (!token) return;
    const ably = new Ably.Realtime({ authUrl: `${BASE_URL}/api/overlay/ably-token?token=${token}` });
    const channel = ably.channels.get(token);
    channel.subscribe('wheel-spin', ({ data }) => {
      if (!only || only === data.wheelId) setQueue(q => [...q, data]);
    });
    return () => { channel.unsubscribe(); ably.close(); };
  }, [token, only]);

  useEffect(() => {
    if (!current) return;
    setActiveId(current.wheelId);
    setResult(null);

    let stopSound = () => {};
    const start = setTimeout(() => {
      setSpinning(true);
      setRotation(r => nextRotation(r, current.items, current.index));
      stopSound = startSpinSound(spinRef, current.items, current.style);
    }, 150);
    const end = setTimeout(() => {
      stopSound();
      playWinSound(current.style);
      setSpinning(false);
      setResult(current.items[current.index].label);
      axios.post(`${BASE_URL}/api/wheels/public/${token}/claim`, { wheelId: current.wheelId, spinId: current.spinId }).catch(() => {});
    }, current.durationMs + 100);
    const done = setTimeout(() => {
      setResult(null);
      setQueue(q => q.slice(1));
    }, current.durationMs + RESULT_MS);

    return () => { stopSound(); clearTimeout(start); clearTimeout(end); clearTimeout(done); };
  }, [current?.spinId]); // eslint-disable-line react-hooks/exhaustive-deps

  const shown = current
    || wheels.find(w => w._id === (only || activeId))
    || (only ? null : wheels[0]);

  useEffect(() => {
    const resize = () => setScale(getScale());
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const spin = async () => {
    if (sending || current) return;
    setSending(true);
    try {
      // hasilnya datang lewat Ably 'wheel-spin', jadi animasi tidak perlu dipicu di sini
      await axios.post(`${BASE_URL}/api/wheels/public/${token}/spin/${shown._id}`);
    } catch (e) {
      console.warn('[wheel] spin gagal', e.response?.data?.message || e.message);
    } finally {
      setSending(false);
    }
  };

  if (!shown) return null;

  return (
    <>
      <style>{`
        html, body { margin: 0 !important; background: transparent !important; overflow: hidden !important; }
        @keyframes pop { from { transform: scale(0.4); opacity: 0 } 70% { transform: scale(1.1) } to { transform: scale(1); opacity: 1 } }
      `}</style>
      <div style={{ position: 'fixed', top: '50%', left: '50%', width: 600, height: 700, transform: `translate(-50%, -50%) scale(${scale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, fontFamily: "'Inter', 'Segoe UI', sans-serif", color: '#fff' }}>
        <div style={{ padding: '8px 26px', borderRadius: 99, background: '#14112b', border: `3px solid ${shown.style?.frameColor || '#f5b301'}`, fontSize: 22, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1 }}>
          {shown.name}
        </div>
        <div style={{ position: 'relative', width: 500 }}>
          <WheelFace items={shown.items} style={shown.style} rotation={rotation} spinning={spinning} spinRef={spinRef} size="min(100%, 500px)" />
          <button
            type="button"
            aria-label="Spin wheel"
            onClick={spin}
            disabled={sending || !!current}
            style={{
              position: 'absolute', top: '50%', left: '50%', width: '24%', height: '24%',
              transform: 'translate(-50%, -50%)', borderRadius: '50%', border: 'none',
              background: 'transparent', cursor: 'pointer', zIndex: 10,
            }}
          />
        </div>
        <div style={{ height: 72, display: 'flex', alignItems: 'center' }}>
          {result && (
            <div style={{ padding: '12px 34px', borderRadius: 18, background: 'linear-gradient(135deg, #fff3b0, #f5b301)', color: '#14112b', fontSize: 30, fontWeight: 900, boxShadow: '0 8px 30px rgba(245,179,1,0.55)', animation: 'pop 0.45s ease-out' }}>
              🎉 {result}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default WheelWidget;