import { AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMouseActive } from './subathonControl';

const ALERT_MS = 8000; // lama alert tampil sebelum lagu masuk ke player
const EXIT_MS = 500;   // jeda untuk animasi keluar
const POS_KEY = 'songAlertPosition';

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

const readPosition = () => {
  try {
    const p = JSON.parse(localStorage.getItem(POS_KEY));
    if (Number.isFinite(p?.x) && Number.isFinite(p?.y)) return p;
  } catch { /* storage tidak tersedia */ }
  return { x: 8, y: 8 };
};

// contoh untuk mengatur posisi saat belum ada request
const SAMPLE = {
  donorName: 'Geser untuk atur posisi',
  amount: 25000,
  message: 'Ini contoh posisi alert request lagu.',
  songData: { title: 'Judul Lagu', artist: 'Nama Artis' },
};

const ellipsis = { whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };

export function SongRequestAlert({ alert, bg, fg, accent, locked = false }) {
  const [start] = useState(readPosition);
  const x = useMotionValue(start.x);
  const y = useMotionValue(start.y);
  const [dragging, setDragging] = useState(false);
  const mouseActive = useMouseActive();

  const shown = alert || (!locked && (mouseActive || dragging) ? SAMPLE : null);
  const message = shown?.message && shown.message !== '-' ? shown.message : '';
  const time = shown?.createdAt && new Date(shown.createdAt).toLocaleTimeString('id-ID', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  });

  const savePosition = () => {
    setDragging(false);
    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ x: x.get(), y: y.get() }));
    } catch { /* abaikan */ }
  };

  return (
    <motion.div
      dragMomentum={false}
      onDragStart={() => setDragging(true)}
      drag={!locked}
      style={{ position: 'fixed', left: 0, top: 0, x: locked ? 8 : x, y: locked ? 8 : y, zIndex: 60, cursor: locked ? 'default' : 'grab' }}
    >
      <AnimatePresence>
        {shown && (
          <motion.div
            key={alert ? alert.orderId || alert._queueId || alert.createdAt : 'sample'}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              width: 400, boxSizing: 'border-box', padding: 18, userSelect: 'none',
              background: bg, color: 'white', borderRadius: 18, border: `1px solid ${accent}40`,
              boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
            }}
          >
            {/* 1. judul lagu */}
            <div style={{ ...ellipsis, fontSize: 15 }}>
              {shown.songData.title}
            </div>

            {/* 2. nama mengirim nominal */}
            <div style={{ fontSize: 14, marginTop: 8, wordBreak: 'break-word' }}>
              <span>{shown.donorName || 'Seseorang'}</span>
              {Number(shown.amount) > 0 && (
                <>
                  {' mengirim '}
                  <span style={{ color: accent }}>
                    Rp {Number(shown.amount).toLocaleString('id-ID')}
                  </span>
                </>
              )}
            </div>

            {/* 3. garis putih dan pesan */}
            {message && (
              <div style={{
                marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.2)',
                fontSize: 13, lineHeight: 1.5, wordBreak: 'break-word', overflow: 'hidden',
                display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical',
              }}>
                {message}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}