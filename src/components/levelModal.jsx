import { motion, useReducedMotion } from "framer-motion";
import { Check, Lock, X } from "lucide-react";
import { useState } from "react";
import { getLevelInfo, MAX_LEVEL, minTotalForLevel } from "../utils/level";

const TIER_STARTS = [1, 11, 21, 31, 41];
const QUICK = [10000, 50000, 250000, 1000000];
const rupiah = (n) => `Rp ${n.toLocaleString("id-ID")}`;
const clamp = (n) => Math.min(100, Math.max(0, n));

// Seberapa penuh ember sebuah tingkatan (0-100)
const tierFill = (start, total) => {
  const from = minTotalForLevel(start);
  const to = minTotalForLevel(Math.min(MAX_LEVEL, start + 10));
  return clamp(((total - from) / (to - from)) * 100);
};

// 8 gelombang di lebar 400; SVG dibuat 200% lebar lalu digeser 50% supaya sambungannya mulus
const WAVE = "M0 6 q12.5 -8 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 V12 H0 Z";

const Wave = ({ x, duration, opacity, still }) => (
  <motion.svg
    viewBox="0 0 400 12"
    preserveAspectRatio="none"
    className="absolute left-0 bottom-full w-[200%] h-3 -mb-px fill-blue-500"
    style={{ opacity }}
    animate={still ? undefined : { x }}
    transition={{ duration, repeat: Infinity, ease: "linear" }}
  >
    <path d={WAVE} />
  </motion.svg>
);

const Water = ({ percent }) => {
  const still = useReducedMotion();
  if (percent <= 0) return null;

  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 bg-blue-500/25"
      initial={{ height: "0%" }}
      // Sisakan ruang di atas supaya gelombangnya tidak terpotong saat penuh
      animate={{ height: `${Math.min(percent, 86)}%` }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <Wave x={["-50%", "0%"]} duration={5} opacity={0.15} still={still} />
      <Wave x={["0%", "-50%"]} duration={3} opacity={0.25} still={still} />
    </motion.span>
  );
};

const Water2 = ({ percent }) => {
  const still = useReducedMotion();
  if (percent <= 0) return null;

  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 bg-blue-500/25"
      initial={{ height: "0%" }}
      // Sisakan ruang di atas supaya gelombangnya tidak terpotong saat penuh
      animate={{ height: `${Math.min(percent, 86)}%` }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
    </motion.span>
  );
};

export default function LevelModal({ total, onClose }) {
  const me = getLevelInfo(total);
  const [selected, setSelected] = useState(Math.min(MAX_LEVEL, me.level + 1));
  const [extra, setExtra] = useState(0);

  const tierStart = Math.floor((selected - 1) / 10) * 10 + 1;
  const need = minTotalForLevel(selected);
  const reached = total >= need;
  const sim = getLevelInfo(total + extra);
  const gained = sim.level - me.level;

  return (
    <div className="fixed inset-0 z-[9999999] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="level-modal-title"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-none border border-slate-300 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 shadow-2xl"
      >
        {/* Posisi kamu: seluruh header jadi ember */}
        <div className="relative overflow-hidden border-b border-slate-200 dark:border-slate-700 p-5">
          <Water percent={me.isMax ? 100 : 12 + me.progress * 0.76} />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <h3 id="level-modal-title" className="text-sm font-bold">Level kamu</h3>
              <p className="text-4xl font-bold">{me.level} <span className="text-lg">{me.name}</span></p>
              <p className="text-sm mt-1">Total donasi diterima {rupiah(total)}</p>
              <p className="text-sm font-bold">
                {me.isMax ? "Sudah level maksimal" : `${rupiah(me.remaining)} lagi ke level ${me.level + 1}`}
              </p>
            </div>
            <button onClick={onClose} aria-label="Tutup" className="cursor-pointer p-1">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <section>
            <p className="text-sm mb-3">
              Setiap donasi yang kamu terima menambah total, dan level naik begitu totalnya mencapai batas. Pilih ember untuk melihat level di dalamnya.
            </p>
            <div className="grid grid-cols-5 gap-2">
              {TIER_STARTS.map((start) => (
                <button
                  key={start}
                  onClick={() => setSelected(start)}
                  aria-pressed={tierStart === start}
                  className={`cursor-pointer relative h-20 overflow-hidden border-2 border-t-0 rounded-none flex flex-col items-center justify-center transition-transform hover:-translate-y-1 ${
                    tierStart === start ? "border-blue-500" : "border-slate-300 dark:border-slate-600"
                  }`}
                >
                  <Water2 percent={tierFill(start, total)} />
                  <span className="relative text-xs font-bold">{getLevelInfo(minTotalForLevel(start)).name}</span>
                  <span className="relative text-xs">{start}-{start + 9}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-2 mt-3">
              {Array.from({ length: 10 }, (_, i) => tierStart + i).map((lv) => (
                <button
                  key={lv}
                  onClick={() => setSelected(lv)}
                  aria-pressed={selected === lv}
                  className={`cursor-pointer h-9 flex items-center justify-center gap-1 text-sm font-bold border rounded-none transition-colors ${
                    selected === lv
                      ? "bg-blue-600 border-blue-600 text-white"
                      : total >= minTotalForLevel(lv)
                        ? "border-blue-400 text-blue-600 dark:text-blue-300"
                        : "border-slate-200 dark:border-slate-700 text-slate-400"
                  }`}
                >
                  {lv}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="mt-3 flex items-center gap-3 p-3 bg-slate-100 dark:bg-slate-800 text-sm">
              {reached ? <Check size={18} className="text-blue-500" /> : <Lock size={18} />}
              <div>
                <p className="font-bold">Level {selected} butuh total {rupiah(need)}</p>
                <p>{reached ? "Sudah kamu lewati." : `Kurang ${rupiah(need - total)} dari total kamu sekarang.`}</p>
              </div>
            </div>
          </section>

          <section className="border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-700 pt-4 md:pt-0 md:pl-6">
            <label htmlFor="level-sim" className="block text-sm font-bold mb-2">
              Coba hitung: kalau dapat donasi tambahan
            </label>
            <input
              id="level-sim"
              inputMode="numeric"
              placeholder="Rp 0"
              value={extra ? rupiah(extra) : ""}
              onChange={(e) => setExtra(Number(e.target.value.replace(/\D/g, "").slice(0, 10)))}
              className="w-full h-10 px-3 rounded-none border border-slate-300 dark:border-slate-600 outline-none bg-transparent font-bold"
            />
            <div className="flex flex-wrap gap-2 mt-2">
              {QUICK.map((n) => (
                <button key={n} onClick={() => setExtra((v) => v + n)} className="cursor-pointer px-2.5 py-1 text-xs font-bold border border-slate-300 dark:border-slate-600 hover:border-blue-500">
                  +{rupiah(n)}
                </button>
              ))}
              {extra > 0 && (
                <button onClick={() => setExtra(0)} className="cursor-pointer px-2.5 py-1 text-xs font-bold text-red-500">
                  Reset
                </button>
              )}
            </div>
            <motion.p
              key={sim.level}
              initial={{ scale: 0.95, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              aria-live="polite"
              className="mt-3 text-sm"
            >
              Kamu akan berada di <b>Level {sim.level} ({sim.name})</b>
              {gained > 0 ? `, naik ${gained} level.` : "."}
            </motion.p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}