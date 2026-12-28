import { useQuery } from "@tanstack/react-query";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../lib/axiosInstance";

const StreamingModeContext = createContext(null);

// Backend diharapkan mengembalikan { isLive: true | false }
const fetchStreamStatus = async () => (await api.get("/api/stream/status")).data;

export function StreamingModeProvider({ children }) {
  // "auto" = ikut status live, "on" = selalu sembunyikan, "off" = selalu tampilkan
  const [mode, setMode] = useState(() => localStorage.getItem("streamingMode") || "auto");

  const { data } = useQuery({
    queryKey: ["streamStatus"],
    queryFn: fetchStreamStatus,
    refetchInterval: 5000,
    refetchIntervalInBackground: true, // tab dashboard biasanya di belakang saat streaming
    enabled: mode === "auto",
  });

  useEffect(() => {
    localStorage.setItem("streamingMode", mode);
  }, [mode]);

  const isLive = Boolean(data?.isLive);
  const hidden = mode === "on" || (mode === "auto" && isLive);

  // Pakai ini di semua tempat yang menampilkan nominal
  const money = useCallback(
    (value) => (hidden ? "Rp ★★★★★" : `Rp ${Number(value || 0).toLocaleString("id-ID")}`),
    [hidden]
  );

  return (
    <StreamingModeContext.Provider value={{ mode, setMode, isLive, hidden, money }}>
      {children}
    </StreamingModeContext.Provider>
  );
}

export const useStreamingMode = () => useContext(StreamingModeContext);

const OPTIONS = [
  ["auto", "Otomatis"],
  ["on", "Sembunyikan"],
  ["off", "Tampilkan"],
];

export function StreamingModeSwitch() {
  const { mode, setMode, isLive } = useStreamingMode();

  return (
    <div className="h-[40px] flex items-center gap-1 px-1 border border-slate-300 bg-slate-100 dark:bg-white/20">
      {mode === "auto" && isLive && <span className="px-1.5 text-sm font-bold text-red-500">Live</span>}
      {OPTIONS.map(([value, label]) => (
        <button
          key={value}
          type="button"
          onClick={() => setMode(value)}
          aria-pressed={mode === value}
          className={`cursor-pointer h-[30px] px-2 text-sm font-bold ${
            mode === value ? "bg-blue-600 text-white" : "text-slate-500 dark:text-white"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}