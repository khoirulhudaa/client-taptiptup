import axios from 'axios';
import { Pause, Play, Settings } from 'lucide-react';
import { useEffect, useState } from 'react';

// true selama mouse bergerak, lalu hilang sendiri (masih dipakai songOverlay)
export const useMouseActive = (ms = 3000) => {
  const [active, setActive] = useState(false);
  useEffect(() => {
    let timer;
    const onMove = () => {
      setActive(true);
      clearTimeout(timer);
      timer = setTimeout(() => setActive(false), ms);
    };
    window.addEventListener('mousemove', onMove);
    return () => { window.removeEventListener('mousemove', onMove); clearTimeout(timer); };
  }, [ms]);
  return active;
};

const btn = {
  background: '#18181b', color: '#fff', border: '1px solid #3f3f46', borderRadius: 8,
  padding: '7px 0', fontSize: 12, fontWeight: 700, cursor: 'pointer',
};

// dirender DI DALAM kartu timer, selalu tampil
export default function SubathonControls({ token, apiUrl, isRunning, onUpdated }) {
  const [open, setOpen] = useState(false);
  const [minutes, setMinutes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const send = async (action, body) => {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const res = await axios.post(`${apiUrl}/api/subathon/public/${token}/${action}`, body);
      onUpdated(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengubah timer');
    } finally {
      setBusy(false);
    }
  };

  const adjust = (seconds) => { if (seconds) send('adjust', { seconds }); };

  const custom = Math.round(Number(minutes) * 60);

  return (
    <div style={{ marginTop: 6, color: '#fff', fontFamily: "'Inter','Segoe UI',sans-serif", display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', gap: 6 }}>
        <button type="button" disabled={busy} onClick={() => send(isRunning ? 'pause' : 'start')}
          style={{ ...btn, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, background: isRunning ? '#f59e0b' : '#22c55e', border: 0 }}>
          {isRunning ? <Pause size={14} /> : <Play size={14} />}
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={() => setOpen(!open)} aria-label="Atur waktu" aria-expanded={open}
          style={{ ...btn, width: 34, padding: 0, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: open ? '#3f3f46' : btn.background }}>
          <Settings size={15} />
        </button>
      </div>
      {open && (<>
      {[1, -1].map((sign) => (
        <div key={sign} style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
          {[1, 5, 10, 30].map((m) => (
            <button key={m} type="button" disabled={busy} onClick={() => adjust(sign * m * 60)}
              style={{ ...btn, color: sign > 0 ? '#4ade80' : '#f87171' }}>
              {sign > 0 ? '+' : '-'}{m}m
            </button>
          ))}
        </div>
      ))}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 6 }}>
        <input type="number" min="0" value={minutes} onChange={(e) => setMinutes(e.target.value)} placeholder="Menit"
          style={{ ...btn, cursor: 'text', padding: '7px 8px', width: '100%', minWidth: 0, boxSizing: 'border-box' }} />
        <button type="button" disabled={busy} onClick={() => adjust(custom)} style={btn}>Tambah</button>
        <button type="button" disabled={busy} onClick={() => adjust(-custom)} style={btn}>Kurang</button>
      </div>
      </>)}
      {error && <div style={{ fontSize: 11, color: '#f87171' }}>{error}</div>}
    </div>
  );
}