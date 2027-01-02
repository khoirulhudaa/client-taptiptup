// components/instantTests.jsx
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Loader2, Music, Pause, Play, Search, Send, Trash, Video, X, Zap } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ITEM_GIFS } from '../constants/itemGifs';
import toast from 'react-hot-toast';
import api from '../lib/axiosInstance';
import SaveToast from './saveToast';
import { VoiceRecorder } from './voiceOver';
import { OverlayPauseButton } from './overlayPauseButton';

// ─── Toast ────────────────────────────────────────────────────────────────────
export const useSaveToast = () => {
  const [state, setState] = useState({ open: false, id: 0, title: '', message: '' });
  const showToast = useCallback((title, message) => {
    setState((s) => ({ open: true, id: s.id + 1, title, message }));
  }, []);
  const closeToast = useCallback(() => setState((s) => ({ ...s, open: false })), []);
  const toastNode = (
    <SaveToast key={state.id} open={state.open} onClose={closeToast} title={state.title} message={state.message} />
  );
  return [showToast, toastNode];
};

// ─── Style & bagian bersama ───────────────────────────────────────────────────
const SHADOW = `text-slate-900 dark:text-white -translate-y-[3px] translate-x-[-3px]
  [box-shadow:4px_6px_0_#f1f5f9] dark:[box-shadow:4px_4px_0_#99a3b1]
  hover:translate-y-0 hover:translate-x-0 border border-slate-300
  hover:[box-shadow:0_0_0_#f1f5f9] dark:hover:[box-shadow:0_0_0_#94a3b8]
  active:translate-y-[2px] active:translate-x-[2px] active:[box-shadow:none]
  cursor-pointer active:scale-[0.99] rounded-[16px] transition-all`;

const BIG_BTN = `${SHADOW} w-full py-4 bg-slate-900/70 dark:bg-slate-700 hover:brightness-90 text-white
  font-black text-sm flex items-center justify-center gap-3 disabled:opacity-60`;

const CARD = `md:bg-white/30 rounded-[16px] md:dark:bg-slate-900/60 p-4 md:p-6 shadow-xs
  border border-slate-100 dark:border-slate-800 space-y-4`;


const Header = ({ icon, title, color = 'bg-blue-600' }) => (
  <div className="flex items-center gap-3">
    <div className={`${color} p-3 text-white rounded-[16px] shadow-lg`}>{icon}</div>
    <h3 className="text-sm uppercase md:capitalize md:text-xl font-black text-slate-800 dark:text-slate-100">{title}</h3>
  </div>
);

const SendButton = ({ sending, disabled, onClick, label, extra }) => (
  <div className="w-full flex gap-3">
    <button onClick={onClick} disabled={sending || disabled} className={`${BIG_BTN} flex-1 min-w-0`}>
      {sending
        ? <><Loader2 size={18} className="animate-spin" /> Mengirim...</>
        : <><Send size={18} /> {label}</>}
    </button>
    {extra}
  </div>
);

const LastSent = ({ time, label }) => time && (
  <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
    className="flex items-center gap-3 rounded-[16px] text-xs font-bold text-emerald-600 dark:text-white bg-emerald-50 dark:bg-emerald-950/40 px-4 py-3 border border-emerald-100 dark:border-emerald-900">
    <CheckCircle2 size={14} /> {label}: {time.toLocaleTimeString('id-ID')}
  </motion.div>
);

const LinkBox = ({ label, url, onCopy }) => (
  <div className="flex items-center justify-between gap-3 bg-blue-50 rounded-[16px] dark:bg-blue-950/30 p-4 border border-blue-200 dark:border-blue-800">
    <div className="flex-1 min-w-0">
      <p className="text-[11px] font-black text-blue-400 dark:text-white uppercase tracking-widest mb-1">{label}</p>
      <input readOnly value={url} aria-label={label}
        className="w-full bg-transparent font-mono text-xs text-blue-600 dark:text-blue-300 font-bold outline-none truncate" />
    </div>
    <button onClick={onCopy} className={`${SHADOW} px-3 py-3 text-xs font-black bg-blue-600 text-white`}>Salin</button>
  </div>
);

const formatTime = (s) => {
  if (!s || isNaN(s)) return '0:00';
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

const TEST_GROUPS = [
  { title: 'Nominal', items: [null] },
  { title: 'Emoji', items: ['🎁', '☕', '🌹', '💎'].map((emoji) => ({ emoji })) },
  { title: 'GIF', items: ITEM_GIFS.slice(0, 13).map((gif) => ({ gif })) },
];

// ─── Test Alert ───────────────────────────────────────────────────────────────
// export const InstantTestAlert = ({ overlayToken, user, copyToClipboard }) => {
//   const [sending, setSending] = useState(false);
//   const [lastSent, setLastSent] = useState(null);
//   const [showToast, toastNode] = useSaveToast();

//   const sendTest = async () => {
//     if (!overlayToken) return;
//     setSending(true);
//     try {
//       await api.post('/api/test-alert/send', {
//         targetUsername: user.username,
//         donorName: 'Seseorang',
//         amount: 50000,
//         message: 'Ini test dukungan dari dashboard! 🎉',
//         mediaUrl: null,
//         mediaType: null,
//         voiceUrl: null,
//         donationItem: null,
//       });
//       setLastSent(new Date());
//       showToast('Test Alert Terkirim!', 'Cek overlay alert di OBS kamu.');
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Gagal mengirim test alert');
//     } finally {
//       setSending(false);
//     }
//   };

//   return (
//     <div className={CARD}>
//       <Header icon={<Zap size={20} />} title="Testing Alert" />
//       <SendButton sending={sending} disabled={!overlayToken} onClick={sendTest} label="Kirim Test ke OBS Sekarang"
//         extra={<OverlayPauseButton target="alert" />} />
//       <LinkBox label="Link OBS Alert" url={user.overlayUrl} onCopy={() => copyToClipboard(user.overlayUrl, 'URL OBS Alert')} />
//       <LastSent time={lastSent} label="Test terakhir dikirim" />
//       {toastNode}
//     </div>
//   );
// };

export const InstantTestAlert = ({ overlayToken, user, copyToClipboard }) => {
  const [sending, setSending] = useState(false);
  const [lastSent, setLastSent] = useState(null);
  const [item, setItem] = useState(null); // null = nominal biasa
  const [showToast, toastNode] = useSaveToast();

  const sendTest = async () => {
    if (!overlayToken) return;
    setSending(true);
    try {
      await api.post('/api/test-alert/send', {
        targetUsername: user.username,
        donorName: 'Seseorang',
        amount: 50000,
        message: 'Ini test dukungan dari dashboard! 🎉',
        mediaUrl: null,
        mediaType: null,
        voiceUrl: null,
        donationItem: item
          ? { name: 'Hadiah Test', emoji: item.emoji || '🎁', gif: item.gif || null, price: 50000, quantity: 1 }
          : null,
      });
      setLastSent(new Date());
      showToast('Test Alert Terkirim!', 'Cek overlay alert di OBS kamu.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim test alert');
    } finally {
      setSending(false);
    }
  };

  const optionClass = (active) =>
    `h-16 w-16 flex items-center justify-center rounded-[16px] border-2 cursor-pointer active:scale-95 ${
      active ? 'border-blue-500 bg-blue-500/20' : 'border-slate-200 dark:border-slate-700'
    }`;

  const renderOption = (opt, label) => (
    <button key={opt.gif || opt.emoji} type="button" onClick={() => setItem(opt)}
      aria-pressed={item === opt} aria-label={label} className={optionClass(item === opt)}>
      {opt.gif
        ? <img src={opt.gif} alt="" className="w-full h-full object-contain p-1" />
        : <span className="text-2xl">{opt.emoji}</span>}
    </button>
  );

  return (
    <div className={CARD}>
      <Header icon={<Zap size={20} />} title="Testing Alert" />

                 

      <SendButton sending={sending} disabled={!overlayToken} onClick={sendTest} label="Kirim Test ke OBS Sekarang"
        extra={<OverlayPauseButton target="alert" />} />
      <div className="flex flex-wrap items-center gap-2 lg:gap-5">
        {TEST_GROUPS.map((group, g) => (
          <div key={group.title} className="contents lg:flex lg:items-center lg:gap-2">
            {g > 0 && (
              <span aria-hidden="true" className="hidden lg:block h-7 w-px mr-3 bg-slate-300 dark:bg-slate-700" />
            )}
            {group.items.map((opt, i) => (
              <button key={opt?.gif || opt?.emoji || 'nominal'} type="button"
                onClick={() => setItem(opt)} aria-pressed={item === opt}
                aria-label={opt?.gif ? `GIF ${i + 1}` : opt ? `Emoji ${opt.emoji}` : 'Nominal'}
                className={optionClass(item === opt)}>
                {!opt && <span className="text-[10px] font-black">Nominal</span>}
                {opt?.emoji && <span className="text-[38px] leading-none">{opt.emoji}</span>}
                {opt?.gif && <img src={opt.gif} alt="" className="w-full h-full object-contain p-1" />}
              </button>
            ))}
          </div>
        ))}
      </div>
      <LinkBox label="Link OBS Alert" url={user.overlayUrl} onCopy={() => copyToClipboard(user.overlayUrl, 'URL OBS Alert')} />
      <LastSent time={lastSent} label="Test terakhir dikirim" />
      {toastNode}
    </div>
  );
};

// ─── Test Media Share ─────────────────────────────────────────────────────────
const TEST_GIF = 'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZXd5djgzdm84Z3Q5eWNpaWlobjVmbnd1bmwza2E2N3JmeXZoazY1NSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/0vcCfc5y3MXCHzpzRw/giphy.gif';

export const InstantTestMediaShare = ({ overlayToken, user, copyToClipboard }) => {
  const [sending, setSending] = useState(false);
  const [lastSent, setLastSent] = useState(null);
  const [showToast, toastNode] = useSaveToast();
  const url = `${window.location.origin}/overlay/${user.overlayToken}/mediashare`;

  const sendTest = async () => {
    if (!overlayToken) return;
    setSending(true);
    try {
      await api.post('/api/midtrans/test-mediashare/send', {
        targetUsername: user.username,
        donorName: 'Seseorang',
        amount: 25000,
        message: 'Terima kasih atas dukungannya! 🔥',
        mediaUrl: TEST_GIF,
        mediaType: 'image',
        donationItem: null,
      });
      setLastSent(new Date());
      showToast('Test Media Share Terkirim!', 'Cek overlay media share di OBS kamu.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim media share');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={CARD}>
      <Header icon={<Video size={20} />} title="Testing Medshare" />
      <SendButton sending={sending} disabled={!overlayToken} onClick={sendTest} label="Kirim Test ke OBS Sekarang"
        extra={<OverlayPauseButton target="mediashare" />} />
      <LinkBox label="Link OBS Mediashare" url={url} onCopy={() => copyToClipboard(url, 'URL OBS Mediashare')} />
      <LastSent time={lastSent} label="MediaShare berhasil dikirim" />
      {toastNode}
    </div>
  );
};

// ─── Test Song Request ────────────────────────────────────────────────────────
export const InstantTestSong = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [selected, setSelected] = useState(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const holderRef = useRef(null);
  const ytRef = useRef(null);
  const timerRef = useRef(null);
  const [showToast, toastNode] = useSaveToast();

  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(tag);
    }
    return () => {
      clearInterval(timerRef.current);
      ytRef.current?.destroy();
      ytRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!selected?.videoId) return;
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    const init = () => {
      ytRef.current?.destroy();
      // YT mengganti elemen target dengan iframe, jadi buat node baru tiap kali
      const node = document.createElement('div');
      holderRef.current.replaceChildren(node);
      ytRef.current = new window.YT.Player(node, {
        videoId: selected.videoId,
        playerVars: { autoplay: 0, controls: 0, modestbranding: 1, rel: 0, disablekb: 1 },
        events: {
          onReady: (e) => setDuration(e.target.getDuration()),
          onStateChange: (e) => {
            clearInterval(timerRef.current);
            const playing = e.data === window.YT.PlayerState.PLAYING;
            setIsPlaying(playing);
            if (playing) {
              timerRef.current = setInterval(() => {
                setCurrentTime(ytRef.current?.getCurrentTime() || 0);
                setDuration(ytRef.current?.getDuration() || 0);
              }, 500);
            } else if (e.data === window.YT.PlayerState.ENDED) {
              setCurrentTime(0);
            }
          },
        },
      });
    };

    if (window.YT?.Player) init();
    else window.onYouTubeIframeAPIReady = init;

    return () => clearInterval(timerRef.current);
  }, [selected?.videoId]);

  const search = async () => {
    if (!query.trim()) return;
    setSearching(true);
    setSearchError('');
    try {
      const res = await api.get('/api/midtrans/youtube-search', { params: { q: query.trim() } });
      setResults(res.data.tracks || []);
    } catch (err) {
      setSearchError(err.response?.data?.message || 'Gagal mencari lagu');
    } finally {
      setSearching(false);
    }
  };

  const selectTrack = (track) => {
    setSelected(track);
    setResults([]);
    setQuery('');
    setSendError('');
  };

  const clearSelected = () => {
    ytRef.current?.stopVideo?.();
    setSelected(null);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) ytRef.current?.pauseVideo?.();
    else ytRef.current?.playVideo?.();
  };

  const seek = (e) => {
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const to = ((e.clientX - rect.left) / rect.width) * duration;
    ytRef.current?.seekTo?.(to, true);
    setCurrentTime(to);
  };

  const sendTest = async () => {
    if (!selected) return;
    setSending(true);
    setSendError('');
    try {
      const { videoId, title, artist, artworkUrl, duration: length } = selected;
      await api.post('/api/overlay/test-song', {
        videoId, title, artist, artworkUrl, duration: length, donorName: 'Seseorang',
      });
      showToast('Test Lagu Terkirim!', `${title} sudah dikirim ke overlay.`);
    } catch (err) {
      setSendError(err.response?.data?.message || 'Gagal mengirim test lagu');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={CARD}>
      <Header icon={<Music size={20} />} title="Test Song Request" />
      <div ref={holderRef} className="absolute w-px h-px overflow-hidden opacity-0 pointer-events-none" />

      <div className="flex gap-3">
        <input value={query} onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && search()} placeholder="Judul lagu atau nama artis..."
          className="flex-1 min-w-0 bg-slate-50 rounded-[16px] dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-3 text-sm font-bold text-slate-800 dark:text-white outline-none focus:border-blue-400" />
        <button onClick={search} disabled={searching || !query.trim()} aria-label="Cari lagu"
          className={`${SHADOW} w-14 flex items-center justify-center bg-blue-600 text-white disabled:opacity-50`}>
          {searching ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
        </button>
      </div>
      {searchError && <p className="text-red-500 text-xs font-bold">{searchError}</p>}

      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 px-1">
          {results.slice(0, 8).map((track) => (
            <button key={track.id} onClick={() => selectTrack(track)}
              className={`${SHADOW} flex gap-3 p-3 items-center text-left bg-slate-50 dark:bg-slate-800`}>
              <img src={track.artworkUrl} alt="" className="w-12 h-12 rounded-[16px] object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate text-sm">{track.title}</p>
                <p className="text-xs text-slate-400 truncate">
                  {track.artist}{track.duration ? ` · ${formatTime(track.duration)}` : ''}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="bg-slate-50 dark:bg-slate-800 border border-blue-200 dark:border-blue-800 p-4 space-y-3">
            <div className="flex items-center gap-3">
              <img src={selected.artworkUrl || '/default-cover.png'} alt={selected.title}
                className={`w-14 h-14 object-cover ${isPlaying ? 'ring-2 ring-blue-400' : ''}`} />
              <div className="flex-1 min-w-0">
                <p className="font-black truncate text-sm text-slate-800 dark:text-white">{selected.title}</p>
                <p className="text-[11px] text-slate-400 font-bold truncate">{selected.artist}</p>
              </div>
              <button onClick={clearSelected} aria-label="Hapus pilihan"
                className="cursor-pointer text-slate-400 hover:bg-red-600 active:scale-[0.95] hover:text-white">
                <Trash size={30} className='bg-red-500 text-white cursor-pointer hover:bg-red-600 p-[6px]' />
              </button>
            </div>
            <div onClick={seek} className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full cursor-pointer overflow-hidden">
              <div className="h-full bg-blue-500" style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }} />
            </div>
            <div className="flex justify-between text-[11px] font-bold text-slate-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <button onClick={togglePlay} aria-label={isPlaying ? 'Jeda' : 'Putar'}
              className="cursor-pointer mx-auto w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center">
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {selected && (
        <>
          {sendError && <p className="text-red-500 text-xs font-bold">{sendError}</p>}
          <SendButton sending={sending} onClick={sendTest} label="Kirim Test ke Overlay" />
        </>
      )}
      {toastNode}
    </div>
  );
};

// ─── Test Voice ───────────────────────────────────────────────────────────────
export const InstantTestVoice = ({ user, localSettings }) => {
  const [sending, setSending] = useState(false);
  const [lastSent, setLastSent] = useState(null);
  const [voiceUrl, setVoiceUrl] = useState('');
  const [showToast, toastNode] = useSaveToast();
  const url = `${window.location.origin}/overlay/${user.overlayToken}/voice`;

  const amount = 50000;
  const base = Number(localSettings?.voiceBaseDuration) || 10;
  const perAmount = Number(localSettings?.voiceExtraPerAmount) || 10000;
  const extra = Number(localSettings?.voiceExtraDuration) || 5;
  const maxSeconds = base + Math.floor(amount / perAmount) * extra;

  const sendTest = async () => {
    if (!user?.overlayToken || !voiceUrl) return;
    setSending(true);
    try {
      await api.post('/api/test-alert/send', {
        targetUsername: user.username,
        donorName: 'Seseorang',
        amount,
        message: null,
        mediaUrl: null,
        mediaType: null,
        voiceUrl,
      });
      setLastSent(new Date());
      showToast('Voice Test Terkirim!', 'Cek overlay voice di OBS kamu.');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim test');
    } finally {
      setSending(false);
    }
  };

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url);
      showToast('Berhasil Disalin!', 'URL OBS Voice sudah disalin ke clipboard.');
    } catch {
      toast.error('Gagal menyalin URL');
    }
  };

  return (
    <div className={CARD}>
      <Header icon={<Zap size={20} />} title="Testing Rekam" color="bg-rose-500" />
      <p className="text-xs font-medium text-slate-500 dark:text-white">Maksimal {maxSeconds} detik</p>
      <VoiceRecorder onVoiceReady={(v) => setVoiceUrl(v || '')} maxSeconds={maxSeconds} disabled={false} />
      <SendButton sending={sending} disabled={!voiceUrl || !user?.overlayToken} onClick={sendTest} label="Kirim Voice Test ke OBS" />
      <LastSent time={lastSent} label="Voice test terakhir dikirim" />
      <LinkBox label="Link OBS Voice" url={url} onCopy={copyUrl} />
      {toastNode}
    </div>
  );
};