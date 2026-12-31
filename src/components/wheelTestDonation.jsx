// components/wheelTestDonation.jsx
import { Send } from 'lucide-react';
import { useState } from 'react';
import api from '../lib/axiosInstance';

const input = 'w-full h-11 rounded-[16px] min-w-0 bg-slate-100 dark:bg-slate-800 p-3 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none';
const field = 'text-[10px] font-black text-slate-400';

export default function TestDonation({ wheels, notify }) {
  const [form, setForm] = useState({ donorName: 'Test Donor', amount: 10000, message: 'Test donasi!' });
  const [sending, setSending] = useState(false);
  const set = (key, value) => setForm({ ...form, [key]: value });
  // nominal pemicu dari semua wheel, sebagai tombol cepat
  const presets = [...new Set(wheels.flatMap(w => (w.triggers || []).map(t => t.amount)))].sort((a, b) => a - b);

  const send = async () => {
    setSending(true);
    try {
      const { data } = await api.post('/api/wheels/test-donation', form);
      notify('Test terkirim', data.spins ? `${data.spins} spin dikirim ke OBS` : 'Alert saja, nominal tidak cocok dengan wheel mana pun');
    } catch (e) {
      notify('Test gagal', e.response?.data?.message || 'Gagal memproses', 'error');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-4 md:p-6 rounded-[16px] border border-slate-100 dark:border-slate-800 space-y-3">
      <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">Test Donasi ke Overlay Saya</h3>
      {presets.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {presets.map(a => (
            <button key={a} type="button" onClick={() => set('amount', a)}
              className={`cursor-pointer rounded-[16px] h-11 text-sm font-black ${form.amount === a ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
              Rp {a.toLocaleString('id-ID')}
            </button>
          ))}
        </div>
      )}
      <div className="grid md:grid-cols-3 gap-2">
        <label className={field}>NAMA
          <input className={input} value={form.donorName} maxLength={50} onChange={e => set('donorName', e.target.value)} />
        </label>
        <label className={field}>NOMINAL (Rp)
          <input type="number" min="1000" className={input} value={form.amount}
            onChange={e => set('amount', e.target.value === '' ? '' : Number(e.target.value))} />
        </label>
        <label className={field}>PESAN
          <input className={input} value={form.message} maxLength={200} onChange={e => set('message', e.target.value)} />
        </label>
      </div>
      <button type="button" onClick={send} disabled={sending || !(form.amount >= 1000)}
        className="cursor-pointer rounded-[16px] w-full h-11 flex items-center justify-center gap-2 text-sm font-black text-white bg-rose-600 hover:bg-rose-700 disabled:opacity-50">
        <Send size={16} /> {sending ? 'Mengirim...' : 'Kirim Test Donasi'}
      </button>
    </div>
  );
}