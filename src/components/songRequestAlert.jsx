import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';

const ALERT_MS = 8000; // lama alert tampil sebelum lagu masuk ke player
const EXIT_MS = 500;   // jeda untuk animasi keluar

// Antrean alert: tampilkan satu per satu, lalu serahkan datanya ke onDone
export function useSongAlertQueue(onDone) {
  const [alert, setAlert] = useState(null);
  const queueRef  = useRef([]);
  const busyRef   = useRef(false);
  const timerRef  = useRef(null);
  const seenRef   = useRef(new Set());
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const showNext = useCallback(() => {
    const data = queueRef.current.shift();
    if (!data) {
      busyRef.current = false;
      return;
    }
    busyRef.current = true;
    setAlert(data);

    timerRef.current = setTimeout(() => {
      setAlert(null);
      timerRef.current = setTimeout(() => {
        onDoneRef.current(data);
        showNext();
      }, EXIT_MS);
    }, ALERT_MS);
  }, []);

  const push = useCallback((data) => {
    if (!data?.songData?.videoId) return;

    // cegah donasi yang sama masuk dua kali (pending-queue / dua event)
    const id = data.orderId || data._queueId;
    if (id) {
      if (seenRef.current.has(id)) return;
      seenRef.current.add(id);
    }

    queueRef.current.push({
      ...data,
      createdAt: data.createdAt || data.receivedAt || new Date().toISOString(),
    });
    if (!busyRef.current) showNext();
  }, [showNext]);

  useEffect(() => () => {
    clearTimeout(timerRef.current);
    queueRef.current = [];
    busyRef.current = false;
  }, []);

  return [alert, push];
}

export function SongRequestAlert({ alert, bg, fg, accent }) {
  const message = alert?.message && alert.message !== '-' ? alert.message : '';
  const time = alert && new Date(alert.createdAt).toLocaleTimeString('id-ID', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  });
  const ellipsis = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };

  return (
    <AnimatePresence>
      {alert && (
        <motion.div
          key={alert.orderId || alert._queueId || alert.createdAt}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{
            width: 440, boxSizing: 'border-box', marginBottom: 6, padding: '10px 14px',
            background: bg, color: fg, borderRadius: 14, border: `1px solid ${accent}50`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, fontSize: 14, fontWeight: 800 }}>
            <span style={{ ...ellipsis, flex: 1, minWidth: 0 }}>{alert.donorName || 'Seseorang'}</span>
            {Number(alert.amount) > 0 && (
              <span style={{ color: accent }}>Rp {Number(alert.amount).toLocaleString('id-ID')}</span>
            )}
            <span style={{ fontSize: 11, fontWeight: 500, opacity: 0.6 }}>{time}</span>
          </div>

          <div style={{ ...ellipsis, fontSize: 12, fontWeight: 600, marginTop: 4 }}>
            🎵 {alert.songData.title}
            {alert.songData.artist && <span style={{ opacity: 0.65 }}>, {alert.songData.artist}</span>}
          </div>

          {message && (
            <div style={{
              fontSize: 13, lineHeight: 1.4, marginTop: 5, overflow: 'hidden', wordBreak: 'break-word',
              display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
            }}>
              {message}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}