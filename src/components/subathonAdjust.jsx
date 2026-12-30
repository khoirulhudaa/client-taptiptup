import { useState } from 'react';

const MODES = [
  { id: 'add', label: 'Tambah' },
  { id: 'sub', label: 'Kurangi' },
  { id: 'set', label: 'Atur jadi' },
];
const UNITS = [['h', 'Jam', 3600], ['m', 'Menit', 60], ['s', 'Detik', 1]];
const PRESETS = [['1 mnt', 60], ['5 mnt', 300], ['10 mnt', 600], ['30 mnt', 1800], ['1 jam', 3600], ['5 jam', 18000]];

const format = (s) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':');

// onRequest(delta) menerima detik: positif = tambah, negatif = kurangi
export default function SubathonAdjust({ displaySeconds, maxSeconds, loading, onRequest }) {
  const [mode, setMode] = useState('add');
  const [values, setValues] = useState({ h: '', m: '', s: '' });

  const total = UNITS.reduce((sum, [key, , mult]) => sum + Number(values[key]) * mult, 0);
  const filled = Object.values(values).some((v) => v !== '');

  let delta = mode === 'sub' ? -total : total;
  if (mode === 'set') {
    const target = maxSeconds ? Math.min(total, maxSeconds) : total;
    delta = filled ? target - displaySeconds : 0;
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Atur Waktu Manual</span>
        <span className="font-black text-blue-600 dark:text-blue-400 text-sm font-mono">
          {mode === 'set' ? '=' : mode === 'sub' ? '-' : '+'}{format(total)}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {MODES.map((x) => (
          <button key={x.id} type="button" onClick={() => setMode(x.id)}
            className={`cursor-pointer py-3 rounded-xl border-2 text-xs font-black text-slate-700 dark:text-slate-200 ${
              mode === x.id ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40' : 'border-slate-200 dark:border-slate-700'
            }`}>
            {x.label}
          </button>
        ))}
      </div>

      {mode !== 'set' && (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {PRESETS.map(([label, sec]) => (
            <button key={label} type="button" disabled={loading} onClick={() => onRequest(mode === 'sub' ? -sec : sec)}
              className="cursor-pointer py-3 rounded-xl border-2 text-xs font-black border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-600 disabled:opacity-60">
              {mode === 'sub' ? '-' : '+'}{label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        {UNITS.map(([key, label]) => (
          <label key={key} className="block space-y-1 min-w-0">
            <span className="text-[10px] font-black text-slate-400 uppercase">{label}</span>
            <input type="text" inputMode="numeric" maxLength={3} placeholder="0" value={values[key]}
              onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value.replace(/\D/g, '') }))}
              className="w-full min-w-0 p-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 outline-none focus:border-blue-500 font-bold text-sm text-slate-900 dark:text-slate-100" />
          </label>
        ))}
      </div>

      <button type="button" disabled={loading || delta === 0} onClick={() => onRequest(delta)}
        className={`cursor-pointer w-full py-3.5 rounded-xl font-black text-sm text-white disabled:opacity-60 disabled:cursor-not-allowed ${
          mode === 'sub' ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-600 hover:bg-blue-700'
        }`}>
        {mode === 'set' ? 'Atur Waktu' : mode === 'sub' ? 'Kurangi Waktu' : 'Tambah Waktu'}
      </button>

      {maxSeconds ? <p className="text-[10px] text-slate-400 font-bold">Maksimal total {format(maxSeconds)}.</p> : null}
    </div>
  );
}