import { useEffect } from "react";

// Panggil di halaman overlay yang dipasang sebagai Browser Source di OBS
export function useObsLive(overlayKey, apiBase) {
  useEffect(() => {
    if (!window.obsstudio || !overlayKey) return; // bukan di dalam OBS

    let live = null; // null = belum tahu

    const send = () => {
      if (live === null) return;
      fetch(`${apiBase}/api/stream/obs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: overlayKey, isLive: live }),
      }).catch(() => {}); // dicoba lagi di heartbeat berikutnya
    };

    const set = (value) => {
      live = value;
      send();
    };
    const onStart = () => set(true);
    const onStop = () => set(false);

    window.addEventListener("obsStreamingStarted", onStart);
    window.addEventListener("obsStreamingStopped", onStop);

    // Kalau overlay baru dimuat saat OBS sudah streaming (butuh izin baca status OBS)
    window.obsstudio.getStatus?.((status) => set(Boolean(status.streaming)));

    const heartbeat = setInterval(send, 30000);

    return () => {
      clearInterval(heartbeat);
      window.removeEventListener("obsStreamingStarted", onStart);
      window.removeEventListener("obsStreamingStopped", onStop);
    };
  }, [overlayKey, apiBase]);
}