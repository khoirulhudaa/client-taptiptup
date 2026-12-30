import { Ban, Eye, EyeOff, ListMusic, Pause, Play, RefreshCw, SkipBack, SkipForward, Trash2, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const btn = {
  background: 'transparent', color: '#fff', border: '1px solid #ffffff22', borderRadius: '50%',
  cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5,
  width: 28, height: 28, padding: 0, flexShrink: 0, boxSizing: 'border-box', fontSize: 11, fontWeight: 700,
};

// untuk tombol yang ada teksnya
const pill = { width: 'auto', padding: '0 9px', borderRadius: 999 };

// dirender DI DALAM kartu player
export default function SongControls({
  token, apiUrl, nowPlaying, setNowPlaying, isPlaying, queueList,
  hidden, setHidden, ytPlayerRef, songQueueRef, nowPlayingRef, busyRef, playIdRef,
  syncQueue, finishSong,
}) {
  const [showList, setShowList] = useState(false);
  const [muted, setMuted] = useState(false);
  const [confirmBan, setConfirmBan] = useState(null);
  const [notice, setNotice] = useState('');

  const historyRef = useRef([]);   // lagu yang sudah lewat
  const lastRef = useRef(null);
  const noHistoryRef = useRef(false);

  useEffect(() => {
    if (lastRef.current && !noHistoryRef.current) {
      historyRef.current = [...historyRef.current, lastRef.current].slice(-20);
    }
    noHistoryRef.current = false;
    lastRef.current = nowPlaying;
  }, [nowPlaying?.playId]);

  // diterapkan ulang setiap ganti lagu
  useEffect(() => {
    if (muted) ytPlayerRef.current?.mute?.();
    else ytPlayerRef.current?.unMute?.();
  }, [muted, isPlaying, nowPlaying?.playId]);

  const togglePlay = () => {
    if (isPlaying) ytPlayerRef.current?.pauseVideo?.();
    else ytPlayerRef.current?.playVideo?.();
  };

  const next = () => { if (nowPlayingRef.current) finishSong.current(); };

  const previous = () => {
    if (busyRef.current && !nowPlayingRef.current) return; // alert sedang tampil
    const song = historyRef.current.pop();
    if (!song) return;
    const current = nowPlayingRef.current;
    if (current) {
      songQueueRef.current.unshift({ songData: current, donorName: current.donorName, orderId: current.orderId });
    }
    noHistoryRef.current = true;
    busyRef.current = true;
    const replay = { ...song, playId: ++playIdRef.current };
    nowPlayingRef.current = replay;
    setNowPlaying(replay);
    syncQueue();
  };

  const removeQueued = (i) => {
    songQueueRef.current.splice(i, 1);
    syncQueue();
    setConfirmBan(null);
  };

  const removeCurrent = () => {
    if (!nowPlayingRef.current) return;
    noHistoryRef.current = true;
    finishSong.current();
  };

  // klik pertama minta konfirmasi, klik kedua baru ban
  const ban = async (orderId) => {
    if (confirmBan !== orderId) return setConfirmBan(orderId);
    setConfirmBan(null);
    try {
      const res = await fetch(`${apiUrl}/api/midtrans/song-ban/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId }),
      });
      const data = await res.json().catch(() => ({}));
      setNotice(res.ok ? 'IP diblokir' : data.message || 'Gagal ban IP');
    } catch {
      setNotice('Gagal ban IP');
    }
  };

  const banButton = (orderId) => (
    <button type="button" disabled={!orderId} onClick={() => ban(orderId)} aria-label="Ban IP" title="Ban IP"
      style={{ ...btn, ...(orderId && confirmBan === orderId ? pill : {}), opacity: orderId ? 1 : 0.35, color: orderId && confirmBan === orderId ? '#f87171' : '#fff' }}>
      <Ban size={13} />{orderId && confirmBan === orderId ? 'Yakin?' : null}
    </button>
  );

  return (
    <div style={{ width: '100%', boxSizing: 'border-box', padding: '0 12px 10px', color: '#fff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" onClick={previous} aria-label="Sebelumnya" style={btn}><SkipBack size={14} /></button>
          <button type="button" onClick={togglePlay} aria-label="Play atau pause" style={{ ...btn, background: '#fff', color: '#111113' }}>
            {isPlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button type="button" onClick={next} aria-label="Berikutnya" style={btn}><SkipForward size={14} /></button>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button type="button" onClick={() => setHidden(!hidden)} aria-label="Sembunyikan overlay" style={btn}>
            {hidden ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
          <button type="button" onClick={() => setMuted(!muted)} aria-label="Mute" style={btn}>
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <button type="button" onClick={() => window.location.reload()} aria-label="Muat ulang" style={btn}><RefreshCw size={14} /></button>
          {banButton(nowPlaying?.orderId)}
          <button type="button" onClick={removeCurrent} aria-label="Hapus lagu ini" style={btn}><Trash2 size={13} /></button>
          <button type="button" onClick={() => setShowList(!showList)} aria-label="Daftar antrean" style={{ ...btn, ...pill }}>
            <ListMusic size={14} /> {queueList.length}
          </button>
        </div>
      </div>

      {notice && <div style={{ fontSize: 10, marginTop: 6, opacity: 0.7 }}>{notice}</div>}

      {showList && (
        <div style={{ maxHeight: 180, overflowY: 'auto', marginTop: 8 }}>
          {queueList.length === 0 && <div style={{ fontSize: 11, opacity: 0.6 }}>Antrean kosong</div>}
          {queueList.map((s, i) => (
            <div key={`${s.videoId}-${i}`} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 0', borderTop: '1px solid #ffffff18' }}>
              <div style={{ flex: 1, minWidth: 0, fontSize: 11, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {i + 1}. {s.title} · @{s.donorName}
              </div>
              {banButton(s.orderId)}
              <button type="button" onClick={() => removeQueued(i)} aria-label="Hapus dari antrean" style={btn}><Trash2 size={13} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}