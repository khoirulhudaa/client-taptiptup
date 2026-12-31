import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import api from "../lib/axiosInstance";
import { getLevelInfo } from "../utils/level";
import LevelModal from "./levelModal";

// Ukuran isi kotak (samakan dengan w-[68px] h-[40px])
const W = 68;
const H = 40;
const WATER = "#3b82f6"; // warna air dan tetesan


// Gelombang periode 32, dibuat lebih lebar dari kotak supaya bisa digeser tanpa putus
const SURFACE = "M-32 0 q8 -3.5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0";
const BODY = `${SURFACE} V48 H-32 Z`;

const fetchUserLevel = async () => (await api.get("/api/auth/profile")).data;

export default function LevelBadge() {
  const queryClient = useQueryClient();
  const reduceMotion = useReducedMotion();
  const [filledY, setFilledY] = useState(null); // ketinggian air yang sudah selesai dicapai
  const { data } = useQuery({
    queryKey: ["userLevel"],
    queryFn: fetchUserLevel,
    refetchInterval: 15000, // donasi baru masuk paling lambat 15 detik
  });

  useEffect(() => {
    const refresh = () => queryClient.invalidateQueries({ queryKey: ["userLevel"] });
    window.addEventListener("balanceUpdate", refresh);
    return () => window.removeEventListener("balanceUpdate", refresh);
  }, [queryClient]);

  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    if (!showDetail) return;
    const onKey = (e) => e.key === "Escape" && setShowDetail(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showDetail]);

  // Jangan tampilkan apa pun sebelum data ada, supaya tidak sempat muncul "Lv 1"
  if (!data?.user) return null;

  const { level, isMax, name, progress, remaining } = getLevelInfo(data.user.totalDonations);

  // Permukaan air dijaga di rentang 15%-90% supaya gelombangnya selalu terlihat
  const fill = isMax ? 100 : 15 + (Math.min(100, progress) * 75) / 100;
  const waterY = H - (H * fill) / 100;

  const label = isMax
    ? `Level ${level} ${name}, level maksimal`
    : `Level ${level} ${name}, kurang Rp ${remaining.toLocaleString("id-ID")} lagi ke level ${level + 1}`;

  const loop = (animate, transition) =>
    reduceMotion ? {} : { animate, transition: { repeat: Infinity, ease: "linear", ...transition } };

  // Portal ke body: backdrop-blur di navbar membuat "fixed" terkurung di dalam navbar
  const modal = createPortal(
    <AnimatePresence>
      {showDetail && (
        <LevelModal total={Number(data.user.totalDonations) || 0} onClose={() => setShowDetail(false)} />
      )}
    </AnimatePresence>,
    document.body
  );

  return (
    <div className="flex items-center gap-2">
      <div
        id="tour-level"
        role="img"
        aria-label={label}
        title={label}
        className="
          relative w-[68px] h-[40px] overflow-hidden rounded-[12px]
          bg-slate-100 dark:bg-white/10
          border-2 border-t-0 border-slate-300
          -translate-y-[3px] translate-x-[-3px]
          [box-shadow:4px_6px_0_#f1f5f9]
          dark:[box-shadow:4px_4px_0_#99a3b1]
          hover:translate-y-0 hover:translate-x-0
          hover:[box-shadow:0_0_0_#f1f5f9]
          dark:hover:[box-shadow:0_0_0_#94a3b8]
          transition-all"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Air naik saat pertama muncul dan setiap kali progres bertambah */}
          <motion.g
            initial={{ y: reduceMotion ? waterY : H + 4 }}
            animate={{ y: waterY }}
            onAnimationComplete={(target) => setFilledY(target.y)}
            transition={{ duration: 2.2, delay: reduceMotion ? 0 : 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Gelombang belakang */}
            <motion.path d={BODY} fill={WATER} opacity="0.2" {...loop({ x: [0, 32] }, { duration: 3.2 })} />

            {/* Gelombang depan + kilau permukaan */}
            <motion.g {...loop({ x: [0, -32] }, { duration: 2.2 })}>
              <path d={BODY} fill={WATER} opacity="0.45" transform="translate(0 1.5)" />
              <path d={SURFACE} fill="none" stroke="#fff" strokeWidth="1" opacity="0.6" transform="translate(0 1.5)" />
            </motion.g>
          </motion.g>

          {!reduceMotion && !isMax && filledY === waterY && (
            <>
              {/* Tetesan dari bibir ember */}
              <motion.ellipse
                cx="56"
                rx="1.6"
                ry="2.4"
                fill={WATER}
                initial={{ cy: -4 }}
                animate={{ cy: [-4, waterY] }}
                transition={{ duration: 0.8, repeat: Infinity, repeatDelay: 0.8, ease: "easeIn" }}
              />
              {/* Riak saat tetesan kena air */}
              <motion.ellipse
                cx="56"
                cy={waterY}
                fill="none"
                stroke={WATER}
                strokeWidth="1"
                initial={{ rx: 0, ry: 0, opacity: 0 }}
                animate={{ rx: [1, 9], ry: [0.5, 2.5], opacity: [0.9, 0] }}
                transition={{ duration: 0.6, delay: 0.8, repeat: Infinity, repeatDelay: 1 }}
              />
            </>
          )}

          {/* Gelembung di dalam air */}
          {!reduceMotion &&
            [
              { cx: 10, r: 1.4, duration: 2.6, delay: 0 },
              { cx: 46, r: 1, duration: 2.1, delay: 1.1 },
            ].map((b) => (
              <motion.circle
                key={b.cx}
                cx={b.cx}
                r={b.r}
                fill="#fff"
                initial={{ cy: H, opacity: 0 }}
                animate={{ cy: [H, waterY + 5], opacity: [0, 0.8, 0] }}
                transition={{ duration: b.duration, delay: b.delay, repeat: Infinity, ease: "easeOut" }}
              />
            ))}
        </svg>

        <span
          className="
            relative z-10 flex h-full items-center justify-center
            font-bold text-md whitespace-nowrap
            text-slate-900 dark:text-white
            [text-shadow:0_1px_2px_rgba(255,255,255,0.8)]
            dark:[text-shadow:0_1px_3px_rgba(0,0,0,0.85)]"
        >
          Lv {level}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setShowDetail(true)}
        title="Cara kerja level"
        aria-label="Cara kerja level"
        className="
          cursor-pointer h-[40px] w-[40px] flex items-center justify-center rounded-[16px]
          text-slate-500 dark:text-white bg-slate-100 dark:bg-white/20
          border border-slate-300
          -translate-y-[3px] translate-x-[-3px]
          [box-shadow:4px_6px_0_#f1f5f9]
          dark:[box-shadow:4px_4px_0_#99a3b1]
          hover:translate-y-0 hover:translate-x-0
          hover:[box-shadow:0_0_0_#f1f5f9]
          dark:hover:[box-shadow:0_0_0_#94a3b8]
          transition-all"
      >
        <Info size={16} />
      </button>

      {modal}
    </div>
  );
}