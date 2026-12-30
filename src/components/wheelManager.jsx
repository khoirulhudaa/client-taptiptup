import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import api from '../lib/axiosInstance';

const input = 'w-full h-11 min-w-0 bg-slate-100 dark:bg-slate-800 p-3 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none';
const btn = 'cursor-pointer px-4 py-3 text-xs font-black text-white disabled:opacity-60';
const apiError = (e) => alert(e.response?.data?.message || 'Gagal memproses');

const TIME_DEFAULT = [
  { label: '+30 detik', seconds: 30, weight: 5 },
  { label: '+1 menit', seconds: 60, weight: 3 },
  { label: '+10 menit', seconds: 600, weight: 2 },
  { label: '+1 jam', seconds: 3600, weight: 1 },
];
const BASIC_DEFAULT = [
  { label: 'Nyanyi', seconds: 0, weight: 1 },
  { label: 'Push up', seconds: 0, weight: 1 },
  { label: 'Zonk', seconds: 0, weight: 1 },
];

const split = (s = 0) => ({ h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 });

const WheelEditor = ({ wheel, token }) => {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(wheel);
  const [dirty, setDirty] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState('');
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['wheels'] });

  const change = (next) => { setForm(next); setDirty(true); };
  const setItem = (i, patch) => change({ ...form, items: form.items.map((x, n) => n === i ? { ...x, ...patch } : x) });
  const setTime = (i, key, value) => {
    const t = { ...split(form.items[i].seconds), [key]: Math.max(0, Number(value) || 0) };
    setItem(i, { seconds: t.h * 3600 + t.m * 60 + t.s });
  };

  const save = useMutation({
    mutationFn: () => api.put(`/api/wheels/${wheel._id}`, form),
    onSuccess: () => { setDirty(false); refresh(); },
    onError: apiError,
  });
  const remove = useMutation({ mutationFn: () => api.delete(`/api/wheels/${wheel._id}`), onSuccess: refresh, onError: apiError });

  const spin = async () => {
    setSpinning(true);
    setResult('');
    try {
      const { data } = await api.post(`/api/wheels/${wheel._id}/spin`);
      setTimeout(async () => {
        setResult(data.items[data.index].label);
        setSpinning(false);
        // cadangan kalau widget OBS tidak dibuka; server menjamin waktu hanya ditambah sekali
        if (token) await api.post(`/api/wheels/public/${token}/claim`, { wheelId: data.wheelId, spinId: data.spinId }).catch(() => {});
        queryClient.invalidateQueries({ queryKey: ['subathon'] });
      }, data.durationMs + 300);
    } catch (e) {
      setSpinning(false);
      apiError(e);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-4 md:p-6 border border-slate-100 dark:border-slate-800 space-y-3">
      <div className="flex gap-3">
        <label className="block w-full text-[10px] font-black uppercase text-slate-400">
          {form.type === 'time' ? 'Wheel Waktu' : 'Wheel Biasa'}
          <input className={input} value={form.name} maxLength={40} onChange={e => change({ ...form, name: e.target.value })} />
        </label>
      </div>

      {form.items.map((item, i) => (
        <div key={i} className="flex flex-wrap items-end gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
          <label className="flex-1 min-w-32 text-[10px] font-black text-slate-400">
            LABEL
            <input className={input} value={item.label} maxLength={30} onChange={e => setItem(i, { label: e.target.value })} />
          </label>
          {form.type === 'time' && [['h', 'JAM'], ['m', 'MNT'], ['s', 'DTK']].map(([key, label]) => (
            <label key={key} className="w-16 text-[10px] font-black text-slate-400">
              {label}
              <input type="number" min="0" className={input} value={split(item.seconds)[key]} onChange={e => setTime(i, key, e.target.value)} />
            </label>
          ))}
          <label className="w-20 text-[10px] font-black text-slate-400">
            PELUANG
            <input type="number" min="1" className={input} value={item.weight} onChange={e => setItem(i, { weight: e.target.value })} />
          </label>
          <button
            type="button"
            aria-label="Hapus pilihan"
            disabled={form.items.length <= 2}
            className="cursor-pointer h-11 w-11 flex-shrink-0 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white disabled:opacity-30 disabled:cursor-not-allowed"
            onClick={() => change({ ...form, items: form.items.filter((_, n) => n !== i) })}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      <button type="button" disabled={form.items.length >= 16} className="cursor-pointer flex items-center gap-2 text-sm font-black text-blue-500"
        onClick={() => change({ ...form, items: [...form.items, { label: '', seconds: form.type === 'time' ? 60 : 0, weight: 1 }] })}>
        <Plus size={14} /> Tambah Pilihan
      </button>

      <div className="flex flex-wrap gap-3">
        <button type="button" className={`${btn} bg-blue-600`} disabled={!dirty || save.isPending} onClick={() => save.mutate()}>
          {save.isPending ? 'Menyimpan...' : 'Simpan'}
        </button>
        <button type="button" className={`${btn} flex-1 bg-green-600`} disabled={dirty || spinning} onClick={spin}>
          {spinning ? 'Berputar...' : dirty ? 'Simpan dulu sebelum spin' : 'Spin Sekarang'}
        </button>
        <button type="button" className={`${btn} bg-red-500`} onClick={() => window.confirm('Hapus wheel ini?') && remove.mutate()}>
          Hapus
        </button>
      </div>
      {result && <p className="text-center text-sm font-black text-green-500">Hasil: {result}</p>}
    </div>
  );
};

export const WheelManager = ({ overlayToken }) => {
  const queryClient = useQueryClient();
  const { data: wheels = [] } = useQuery({
    queryKey: ['wheels'],
    queryFn: async () => (await api.get('/api/wheels')).data,
  });

  const create = useMutation({
    mutationFn: (type) => api.post('/api/wheels', {
      type,
      name: type === 'time' ? 'Wheel Waktu' : 'Wheel Tantangan',
      items: type === 'time' ? TIME_DEFAULT : BASIC_DEFAULT,
    }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['wheels'] }),
    onError: apiError,
  });

  const url = `${window.location.origin}/widget/${overlayToken}/wheel`;

  return (
    <div className="space-y-5 mt-5">
      <h3 className="text-sm md:text-xl font-black uppercase text-slate-800 dark:text-slate-100">Wheel</h3>
      {wheels.map(w => <WheelEditor key={w._id} wheel={w} token={overlayToken} />)}
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className={`${btn} bg-blue-600`} disabled={create.isPending} onClick={() => create.mutate('time')}>+ Wheel Waktu</button>
        <button type="button" className={`${btn} bg-violet-600`} disabled={create.isPending} onClick={() => create.mutate('basic')}>+ Wheel Biasa</button>
      </div>
      <div className="flex gap-3 items-center bg-slate-500/20 p-3">
        <input readOnly value={url} className="flex-1 bg-transparent font-mono text-xs font-bold text-blue-500 outline-none truncate" />
        <button type="button" className={`${btn} bg-blue-600`} onClick={() => navigator.clipboard.writeText(url)}>Salin</button>
      </div>
      <p className="text-[11px] text-slate-400">Browser Source OBS disarankan 600×700. Widget hanya muncul saat wheel diputar.</p>
    </div>
  );
};