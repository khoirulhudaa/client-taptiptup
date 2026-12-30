import axios from 'axios';
import { Settings, X } from 'lucide-react';
import { useEffect, useState } from 'react';

// true selama mouse bergerak (misal di jendela Interact OBS), lalu hilang sendiri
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

export default function SubathonControls({ token, apiUrl, onUpdated }) {
  const [open, setOpen] = useState(false);
  const [minutes, setMinutes] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const active = useMouseActive();

  const adjust = async (seconds) => {
    if (!seconds || busy) return;
    setBusy(true);
    setError('');
    try {
      const res = await axios.post(`${apiUrl}/api/subathon/public/${token}/adjust`, { seconds });
      onUpdated(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mengubah waktu');
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label="Atur waktu"
        style={{ ...btn, position: 'absolute', top: 8, right: 8, width: 30, height: 30, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: active ? 1 : 0, transition: 'opacity .2s' }}>
        <Settings size={15} />
      </button>
    );
  }

  const custom = Math.round(Number(minutes) * 60);

  return (
    <div style={{ position: 'absolute', inset: 0, overflowY: 'auto', background: 'rgba(9,9,11,.96)', borderRadius: 16, padding: 10, color: '#fff', fontFamily: "'Inter',sans-serif", display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, fontWeight: 700 }}>
        <span>Atur Waktu</span>
        <button type="button" onClick={() => setOpen(false)} aria-label="Tutup" style={{ ...btn, border: 0, background: 'transparent', padding: 0 }}><X size={16} /></button>
      </div>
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
          style={{ ...btn, cursor: 'text', padding: '7px 8px', minWidth: 0 }} />
        <button type="button" disabled={busy} onClick={() => adjust(custom)} style={btn}>Tambah</button>
        <button type="button" disabled={busy} onClick={() => adjust(-custom)} style={btn}>Kurang</button>
      </div>
      {error && <div style={{ fontSize: 11, color: '#f87171' }}>{error}</div>}
    </div>
  );
}