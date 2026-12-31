import { useState } from 'react';

const UNITS = [['h', 'Jam'], ['m', 'Menit'], ['s', 'Detik']];
const PRESETS = [['1 mnt', 60], ['5 mnt', 300], ['10 mnt', 600], ['30 mnt', 1800], ['1 jam', 3600], ['5 jam', 18000]];
const BOX = 'bg-slate-50 dark:bg-slate-800/50 rounded-[16px] p-5 border border-slate-100 dark:border-slate-700 space-y-4';
const LABEL = 'text-[10px] font-black text-slate-400 uppercase tracking-widest';
const EMPTY = { h: '', m: '', s: '' };

const split = (total) => ({ h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 });
const pad = (n) => String(n).padStart(2, '0');
const format = (total) => { const t = split(total); return `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`; };

// onRequest(delta) menerima detik: positif = tambah, negatif = kurangi
export default function SubathonAdjust({ displaySeconds, maxSeconds, loading, onRequest }) {
  const [sign, setSign] = useState(1);
  const [values, setValues] = useState(EMPTY);

  // kolom yang dikosongkan tetap memakai angka timer saat ini
  const current = split(displaySeconds);
  const pick = (key) => (values[key] === '' ? current[key] : Number(values[key]));
  const raw = pick('h') * 3600 + pick('m') * 60 + pick('s');
  const target = maxSeconds ? Math.min(raw, maxSeconds) : raw;
  const changed = Object.values(values).some((v) => v !== '');
  const delta = changed ? target - displaySeconds : 0;

  return (
    <>
      <div className={BOX}>
        <div className="flex items-center justify-between">
          <span className={LABEL}>Setel Waktu</span>
          <span className="font-black text-blue-600 dark:text-blue-400 text-sm font-mono">
            {changed ? `${format(displaySeconds)} → ${format(target)}` : format(displaySeconds)}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {UNITS.map(([key, label]) => (
            <label key={key} className="block space-y-1 min-w-0">
              <span className={LABEL}>{label}</span>
              <input type="text" inputMode="numeric" maxLength={3} value={values[key]} placeholder={pad(current[key])}
                onChange={(e) => setValues((v) => ({ ...v, [key]: e.target.value.replace(/\D/g, '') }))}
                className="w-full min-w-0 p-3 text-center font-mono rounded-[16px] bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 outline-none focus:border-blue-500 font-black text-lg text-slate-900 dark:text-slate-100" />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button type="button" disabled={!changed} onClick={() => setValues(EMPTY)}
            className="cursor-pointer py-3.5 rounded-[16px] font-black text-sm border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-50">
            Batal
          </button>
          <button type="button" disabled={loading || delta === 0} onClick={() => onRequest(delta)}
            className="col-span-2 cursor-pointer py-3.5 rounded-[16px] font-black text-sm text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed">
            Terapkan Waktu
          </button>
        </div>

        <p className="text-[10px] text-slate-400 font-bold">
          Isi hanya angka yang mau diganti.{maxSeconds ? ` Maksimal total ${format(maxSeconds)}.` : ''}
        </p>
      </div>

      <div className={BOX}>
        <div className="flex items-center justify-between gap-3">
          <span className={LABEL}>Tambah / Kurangi Cepat</span>
          <div className="flex gap-2">
            {[[1, 'Tambah'], [-1, 'Kurangi']].map(([value, label]) => (
              <button key={value} type="button" onClick={() => setSign(value)}
                className={`cursor-pointer px-3 py-2 rounded-[16px] border-2 text-xs font-black text-slate-700 dark:text-slate-200 ${
                  sign === value ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40' : 'border-slate-200 dark:border-slate-700'
                }`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {PRESETS.map(([label, seconds]) => (
            <button key={label} type="button" disabled={loading} onClick={() => onRequest(sign * seconds)}
              className="cursor-pointer py-3 rounded-[16px] border-2 text-xs font-black border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-600 disabled:opacity-60">
              {sign > 0 ? '+' : '-'}{label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}