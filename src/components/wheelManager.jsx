import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import api from '../lib/axiosInstance';
import { DEFAULT_STYLE, nextRotation, playWinSound, startSpinSound, WheelFace } from './wheelFace';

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

const SELECTS = [
  ['shape', 'BENTUK', [['circle', 'Bulat'], ['hexagon', 'Segi enam'], ['octagon', 'Segi delapan'], ['gear', 'Bergerigi']]],
  ['frame', 'BINGKAI', [['metal', 'Metalik'], ['solid', 'Polos'], ['neon', 'Neon'], ['none', 'Tanpa bingkai']]],
  ['pointer', 'JARUM', [['arrow', 'Panah'], ['triangle', 'Segitiga'], ['pin', 'Pin']]],
  ['animation', 'ANIMASI PUTAR', [['smooth', 'Halus'], ['bounce', 'Memantul'], ['suspense', 'Menegangkan'], ['steady', 'Santai']]],
  ['tickSound', 'SUARA PUTAR', [['click', 'Klik'], ['wood', 'Kayu'], ['beep', 'Beep'], ['none', 'Mati']]],
  ['winSound', 'SUARA MENANG', [['fanfare', 'Fanfare'], ['bell', 'Lonceng'], ['none', 'Mati']]],
];
const COLOR_FIELDS = [
  ['frameColor', 'BINGKAI'], ['lampColor', 'LAMPU'], ['pointerColor', 'JARUM'],
  ['centerColor', 'TENGAH'], ['centerTextColor', 'TEKS TENGAH'], ['textColor', 'TEKS PILIHAN'],
];
const field = 'block text-[10px] font-black text-slate-400';

const StylePanel = ({ items, style, onChange }) => {
  const [rotation, setRotation] = useState(0);
  const [testing, setTesting] = useState(false);
  const [uploading, setUploading] = useState('');
  const spinRef = useRef(null);
  const set = (key, value) => onChange({ ...style, [key]: value });

  // coba animasi dan suara tanpa menambah waktu atau tampil di OBS
  const test = () => {
    const index = Math.floor(Math.random() * items.length);
    setTesting(true);
    setRotation(r => nextRotation(r, items, index));
    const stop = startSpinSound(spinRef, items, style);
    setTimeout(() => { stop(); playWinSound(style); setTesting(false); }, style.duration * 1000);
  };

  const upload = async (key, file) => {
    if (!file) return;
    const body = new FormData();
    body.append('audio', file);
    setUploading(key);
    try {
      const { data } = await api.post('/api/overlay/upload-audio', body, { headers: { 'Content-Type': 'multipart/form-data' } });
      set(key, data.url);
    } catch (e) {
      apiError(e);
    } finally {
      setUploading('');
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 border-t border-slate-100 dark:border-slate-800 pt-4">
      <div className="flex flex-col items-center gap-3">
        <WheelFace items={items} style={style} rotation={rotation} spinning={testing} spinRef={spinRef} size="min(100%, 320px)" />
        <button type="button" className={`${btn} bg-slate-600`} disabled={testing} onClick={test}>Coba Animasi & Suara</button>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {SELECTS.map(([key, label, options]) => (
            <label key={key} className={field}>
              {label}
              <select className={input} value={style[key]} onChange={e => set(key, e.target.value)}>
                {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
            </label>
          ))}
        </div>

        <div className={field}>
          WARNA PILIHAN
          <div className="flex flex-wrap gap-2 mt-1">
            {style.colors.map((c, i) => (
              <input key={i} type="color" value={c} className="w-9 h-9 cursor-pointer bg-transparent"
                onChange={e => set('colors', style.colors.map((x, n) => n === i ? e.target.value : x))} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {COLOR_FIELDS.map(([key, label]) => (
            <label key={key} className={field}>
              {label}
              <input type="color" value={style[key]} className="block w-full h-9 cursor-pointer bg-transparent" onChange={e => set(key, e.target.value)} />
            </label>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs font-black text-slate-400">
          <input type="checkbox" checked={style.lamps} onChange={e => set('lamps', e.target.checked)} /> Lampu berkedip
        </label>

        <label className={field}>
          TEKS TENGAH (maks. 6 huruf)
          <input className={input} maxLength={6} value={style.centerText} onChange={e => set('centerText', e.target.value)} />
        </label>
        <label className={field}>
          GAMBAR TENGAH (URL https, opsional)
          <input className={input} value={style.centerImage} placeholder="https://..." onChange={e => set('centerImage', e.target.value)} />
        </label>

        <label className={field}>
          LAMA PUTARAN: {style.duration} DETIK
          <input type="range" min="4" max="15" value={style.duration} className="w-full" onChange={e => set('duration', Number(e.target.value))} />
        </label>
        <label className={field}>
          VOLUME: {style.volume}%
          <input type="range" min="0" max="100" value={style.volume} className="w-full" onChange={e => set('volume', Number(e.target.value))} />
        </label>

        {[['spinSoundUrl', 'MUSIK SAAT BERPUTAR'], ['winSoundUrl', 'SUARA HASIL SENDIRI']].map(([key, label]) => (
          <div key={key} className={field}>
            {label} {uploading === key && '(mengupload...)'}
            <div className="flex items-center gap-2 mt-1">
              <input type="file" accept="audio/*" className="flex-1 min-w-0 text-xs" onChange={e => upload(key, e.target.files[0])} />
              {style[key] && <button type="button" className={`${btn} bg-red-500`} onClick={() => set(key, '')}>Hapus</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const WheelEditor = ({ wheel, token }) => {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(() => ({ ...wheel, style: { ...DEFAULT_STYLE, ...wheel.style } }));
  const [showStyle, setShowStyle] = useState(false);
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
      <label className="block text-[10px] font-black uppercase text-slate-400">
        {form.type === 'time' ? 'Wheel Waktu' : 'Wheel Biasa'}
        <input className={input} value={form.name} maxLength={40} onChange={e => change({ ...form, name: e.target.value })} />
      </label>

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
          <button type="button" aria-label="Hapus pilihan" disabled={form.items.length <= 2} className="cursor-pointer h-11 w-11 flex-shrink-0 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white disabled:opacity-30 disabled:cursor-not-allowed"
            onClick={() => change({ ...form, items: form.items.filter((_, n) => n !== i) })}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      <button type="button" disabled={form.items.length >= 16} className="cursor-pointer flex items-center gap-2 text-sm font-black text-blue-500"
        onClick={() => change({ ...form, items: [...form.items, { label: '', seconds: form.type === 'time' ? 60 : 0, weight: 1 }] })}>
        <Plus size={14} /> Tambah Pilihan
      </button>

      <button type="button" className="cursor-pointer block text-sm font-black text-violet-500" onClick={() => setShowStyle(!showStyle)}>
        {showStyle ? 'Tutup pengaturan tampilan' : '🎨 Atur tampilan, suara & animasi'}
      </button>
      {showStyle && <StylePanel items={form.items} style={form.style} onChange={style => change({ ...form, style })} />}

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

export const WheelManager = ({ overlayToken: tokenProp }) => {
  const queryClient = useQueryClient();
  const { data: profile } = useQuery({
    queryKey: ['wheelProfile'],
    queryFn: async () => (await api.get('/api/overlay/settings')).data,
    enabled: !tokenProp,
  });
  const overlayToken = tokenProp || profile?.User?.overlayToken;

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