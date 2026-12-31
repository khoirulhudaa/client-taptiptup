// components/wheelTriggerEditor.jsx
import { Trash2 } from 'lucide-react';

const input = 'w-full h-11 min-w-0 bg-slate-100 rounded-[16px] dark:bg-slate-800 p-3 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none';
const field = 'text-[10px] font-black text-slate-400';

export default function TriggerEditor({ type, triggers, onChange }) {
  const set = (i, patch) => onChange(triggers.map((t, n) => n === i ? { ...t, ...patch } : t));
  if (!triggers.length) return null;

  // lebar kolom disamakan dengan baris pilihan supaya input Nominal sejajar dengan input Label
  // wheel waktu: Jumlah Spin = Jenis + Jam, Hasil = Mnt + Dtk + Peluang
  const spinWidth = type === 'time' ? 'w-24 md:w-46' : 'w-20';

  return (
    <div className="my-3 space-y-2">
      <p className={field}>SPIN OTOMATIS DARI NOMINAL DONASI (harus sama persis)</p>
      {triggers.map((t, i) => (
        <div key={i} className="flex flex-wrap items-end gap-2">
          <label className={`${field} flex-1 min-w-32`}>
            <div className='mb-1'>
              NOMINAL (Rp)
            </div>
            <input type="number" min="1000" className={input} value={t.amount}
              onChange={e => set(i, { amount: e.target.value === '' ? '' : Number(e.target.value) })} />
          </label>
          <label className={`${field} ${spinWidth}`}>
            <div className='mb-1'>
              JUMLAH SPIN
            </div>
            <input type="number" min="1" max="10" className={input} value={t.spins}
              onChange={e => set(i, { spins: e.target.value === '' ? '' : Math.min(10, Number(e.target.value)) })} />
          </label>
          {type === 'time' && (
            <label className={`${field} w-40 md:w-56`}>
              <div className='mb-1'>
                HASIL
              </div>
              <select className={input} value={t.mode} onChange={e => set(i, { mode: e.target.value })}>
                <option value="any">Acak (+/−)</option>
                <option value="plus">Selalu + waktu</option>
                <option value="minus">Selalu − waktu</option>
              </select>
            </label>
          )}
          <button type="button" aria-label="Hapus nominal"
            className="cursor-pointer h-11 w-11 flex-shrink-0 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white"
            onClick={() => onChange(triggers.filter((_, n) => n !== i))}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}