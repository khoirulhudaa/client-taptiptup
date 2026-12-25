// hooks/overlayShared.js — logika bersama untuk OverlayAlert, MediaShare, dan Combined
import * as Ably from 'ably';
import axios from 'axios';
import { useCallback, useEffect, useRef, useState } from 'react';

export const API_URL = import.meta.env.VITE_API_URL || 'https://server-taptiptup.web.id';

export const getAlertDuration = (config) => (Number(config?.alertBaseDuration) || 12) * 1000;

export const getMediaDuration = (config, amount) => {
  if (!config || !amount || amount <= 0) return 15000;
  const base = Number(config.mediaShareBaseDuration) || 15;
  const perAmount = Number(config.mediaShareExtraPerAmount) || 10000;
  const extraDur = Number(config.mediaShareExtraDuration) || 10;
  const extras = perAmount > 0 ? Math.floor(amount / perAmount) : 0;
  return (base + extras * extraDur) * 1000;
};

export const withTime = (data) => ({ ...data, receivedAt: data.receivedAt || new Date().toISOString() });

// ── Config slot aktif ────────────────────────────────────────────────────────
export const useOverlayConfig = (token) => {
  const [config, setConfig] = useState(null);
  const configRef = useRef(null);

  const reload = useCallback(async () => {
    try {
      const t = Date.now();
      const url = (slot) => `${API_URL}/api/overlay/config/${token}?slot=${slot}&t=${t}`;
      const resA = await axios.get(url('A'));
      const slot = resA.data?.activeSlot || 'A';
      const next = slot === 'A' ? resA.data : (await axios.get(url(slot))).data;

      // hanya re-render kalau isinya benar-benar berubah
      if (JSON.stringify(next) !== JSON.stringify(configRef.current)) {
        configRef.current = next;
        setConfig(next);
      }
    } catch (err) {
      console.error('[Overlay] Gagal load config:', err);
    }
  }, [token]);

  return { config, configRef, reload };
};

// ── Satu item yang tampil selama durasi tertentu + progress bar ──────────────
export const useTimedItem = () => {
  const [item, setItem] = useState(null);
  const [progress, setProgress] = useState(100);
  const seqRef = useRef(0);
  const intervalRef = useRef(null);
  const timerRef = useRef(null);

  const stopTimers = useCallback(() => {
    seqRef.current += 1; // batalkan dismiss milik item lama
    clearInterval(intervalRef.current);
    clearTimeout(timerRef.current);
  }, []);

  const clear = useCallback(() => {
    stopTimers();
    setItem(null);
    setProgress(100);
  }, [stopTimers]);

  const show = useCallback((next, duration, waitFor) => {
    stopTimers();
    const seq = seqRef.current;
    const start = Date.now();
    setItem(next);
    setProgress(100);

    intervalRef.current = setInterval(() => {
      const remaining = Math.max(0, 100 - ((Date.now() - start) / duration) * 100);
      setProgress(remaining);
      if (remaining <= 0) clearInterval(intervalRef.current);
    }, 50);

    timerRef.current = setTimeout(async () => {
      await waitFor; // tunggu TTS selesai
      if (seq === seqRef.current) clear();
    }, duration);
  }, [stopTimers, clear]);

  useEffect(() => stopTimers, [stopTimers]);

  return { item, progress, show, clear };
};

// ── Sound notifikasi + TTS ───────────────────────────────────────────────────
const pickAlertSound = (data, config) => {
  const amount = Number(data.amount);
  const tier = [...(config?.soundTiers || [])]
    .sort((a, b) => b.minAmount - a.minAmount)
    .find((t) => amount >= t.minAmount && (t.maxAmount === null || amount <= t.maxAmount));
  return tier?.soundUrl || data.soundUrl || data.voiceUrl || config?.soundUrl;
};

export const useDonationAudio = (configRef) => {
  const audioRef = useRef(null);
  const ttsRef = useRef(null); // { audio, done }
  const seqRef = useRef(0);

  const playSound = useCallback((src) => {
    if (!src || !audioRef.current) return;
    audioRef.current.src = src;
    audioRef.current.play().catch(() => {});
  }, []);

  const stop = useCallback(() => {
    seqRef.current += 1;
    audioRef.current?.pause();
    ttsRef.current?.audio.pause();
    ttsRef.current?.done();
  }, []);

  const speak = useCallback(async (donation) => {
    const config = configRef.current;
    if (!config) return;
    const seq = seqRef.current;
    const text = `${donation.donorName || 'Seseorang'} mengirimkan Rp ${Number(donation.amount).toLocaleString('id-ID')}. ${donation.message || ''}`;

    try {
      const res = await fetch(`${API_URL}/api/overlay/tts/speak`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, rate: 1.35, voiceName: 'id-ID-GadisNeural' }),
      });
      if (!res.ok) throw new Error('TTS gagal');
      const blob = await res.blob();
      if (seq !== seqRef.current) return; // sudah ada donasi baru

      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      // tetap diputar walau disabled (volume 0) supaya durasi alert konsisten
      audio.volume = config.ttsEnabled ? Math.min(1, Number(config.ttsVolume ?? 1)) : 0;

      await new Promise((resolve) => {
        const done = () => { URL.revokeObjectURL(url); resolve(); };
        ttsRef.current = { audio, done };
        audio.onended = done;
        audio.onerror = done;
        audio.play().catch(done);
      });
    } catch (err) {
      console.error('[TTS]', err);
    }
  }, [configRef]);

  // donasi biasa: sound + TTS, return promise TTS
  const playAlert = useCallback((donation) => {
    stop();
    playSound(pickAlertSound(donation, configRef.current));
    return speak(donation);
  }, [stop, playSound, speak, configRef]);

  useEffect(() => stop, [stop]);

  return { audioRef, playSound, playAlert, stop };
};

// ── Ably + pending queue + polling config ────────────────────────────────────
// channels : suffix channel, mis. ['', '-mediashare']
// pending  : [{ suffix, event, latestOnly }]
export const useOverlayRealtime = ({ token, channels, pending, handlers, reload, pollMs = 2000 }) => {
  const latest = useRef();
  latest.current = { channels, pending, handlers };

  useEffect(() => {
    if (!token) return;

    let ably;
    let subscribed = [];
    let cancelled = false;
    const emit = (event, data) => latest.current.handlers[event]?.(data || {});

    const init = async () => {
      await reload();

      // donasi yang masuk saat overlay belum terbuka
      for (const { suffix = '', event, latestOnly } of latest.current.pending) {
        try {
          const res = await fetch(`${API_URL}/api/overlay/pending-queue/${token}${suffix}?events=${event}`);
          const data = await res.json();
          if (cancelled) return;
          const items = data.items || [];
          (latestOnly ? items.slice(-1) : items).forEach((i) => emit(event, i.data));
        } catch (err) {
          console.error('[Overlay] Gagal ambil pending-queue:', err);
        }
      }
      if (cancelled) return;

      ably = new Ably.Realtime({ authUrl: `${API_URL}/api/overlay/ably-token?token=${token}` });
      subscribed = latest.current.channels.map((suffix) => ably.channels.get(`${token}${suffix}`));
      subscribed.forEach((channel) => {
        [...Object.keys(latest.current.handlers), 'settings-updated'].forEach((event) => {
          channel
            .subscribe(event, (msg) => (event === 'settings-updated' ? reload() : emit(event, msg.data)))
            ?.catch?.((err) => console.error(`[Ably] ${channel.name}:`, err.message));
        });
      });
      ably.connection.on('connected', () => reload());
    };

    init();
    const polling = setInterval(reload, pollMs);

    return () => {
      cancelled = true;
      subscribed.forEach((c) => c.unsubscribe());
      ably?.close();
      clearInterval(polling);
    };
  }, [token, reload, pollMs]);
};