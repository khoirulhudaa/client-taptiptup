// components/MediaShareControl.jsx
import { useState, useRef } from 'react';
import { Check, Copy, SkipForward, Volume2, VolumeX, Zap } from 'lucide-react';
import api from '../lib/axiosInstance';

const PRESETS = [
  // { label: 'Mute', value: 0 },
  { label: '25%',  value: 25 },
  { label: '50%',  value: 50 },
  { label: '70%',  value: 70 },
  { label: '100%', value: 100 },
];

export const MediaShareControl = ({ overlayToken }) => {
  const [volume, setVolume]     = useState(70);
  const [status, setStatus]     = useState('');
  const [skipping, setSkipping] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const volTimeout = useRef(null);

  const pushStatus = (msg) => {
    setStatus(msg);
    setTimeout(() => setStatus(''), 3000);
  };

  const BASE = window.location.origin;
  const shortcuts = [
    { label: 'skip',     icon: <SkipForward size={18} />, url: `${BASE}/api/mediashare/shortcut/${overlayToken}/skip` },
    // { label: 'mute',     icon: <VolumeX size={18} />,     url: `${BASE}/api/mediashare/shortcut/${overlayToken}/volume?volume=0` },
    { label: 'vol 50%',  icon: <Volume2 size={18} />,     url: `${BASE}/api/mediashare/shortcut/${overlayToken}/volume?volume=50` },
    { label: 'vol 100%', icon: <Volume2 size={18} />,     url: `${BASE}/api/mediashare/shortcut/${overlayToken}/volume?volume=100` },
  ];

  const copyShortcut = (url, idx) => {
    navigator.clipboard.writeText(url);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const sendControl = async (action, vol) => {
    try {
      await api.post('/api/midtrans/mediashare/control', { action, volume: vol ?? volume });
      return true;
    } catch (err) {
      pushStatus('Gagal: ' + (err.response?.data?.message || err.message));
      return false;
    }
  };

  const handleSkip = async () => {
    setSkipping(true);
    const ok = await sendControl('skip');
    if (ok) pushStatus('Skip terkirim');
    setTimeout(() => setSkipping(false), 800);
  };

  const handleVolumeChange = (v) => {
    const val = Number(v);
    setVolume(val);
    clearTimeout(volTimeout.current);
    volTimeout.current = setTimeout(async () => {
      if (await sendControl('volume', val)) pushStatus(`Volume diset ke ${val}%`);
    }, 200);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-none p-4 md:p-6 shadow-xs border border-slate-100 dark:border-slate-800 space-y-5">

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2 w-10 h-10 bg-rose-500 rounded-none flex items-center justify-center text-white">
          <SkipForward size={18} />
        </div>
        <div>
          <p className="font-black text-slate-800 dark:text-white text-sm uppercase md:capitalize md:text-xl">
            Mediashare Control
          </p>
          {/* <p className="text-[11px] text-slate-400">
            Skip atau atur volume langsung dari dashboard
          </p> */}
        </div>
      </div>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        disabled={skipping}
        className="
        text-slate-900 dark:text-white bg-slate-100 dark:bg-white/20
          -translate-y-[3px] translate-x-[-3px]
          [box-shadow:4px_6px_0_#f1f5f9]
          dark:[box-shadow:4px_4px_0_#99a3b1]
          hover:translate-y-0 hover:translate-x-0
          hover:bg-slate-200 dark:hover:bg-slate-700
          border border-slate-300
          hover:[box-shadow:0_0_0_#f1f5f9]
          dark:hover:[box-shadow:0_0_0_#94a3b8]
          active:translate-y-[2px] active:translate-x-[2px]
          active:[box-shadow:none]
          active:bg-slate-300 dark:active:bg-slate-800
        cursor-pointer active:scale-[0.99] hover:brightness-90 w-full bg-slate-900/70 dark:bg-slate-700 text-white py-3 md:py-4 rounded-none font-black text-sm transition-all shadow-xl shadow-slate-200 dark:shadow-none disabled:opacity-70 flex items-center justify-center gap-3"
      >
        {/* <SkipForward size={18} /> */}
        {skipping ? 'Mengirim skip...' : 'Skip MediaShare Sekarang'}
      </button>

      {/* Volume */}
      <div className="bg-slate-50 dark:bg-slate-800 rounded-none space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
            Volume Overlay
          </span>
          <span className="font-black text-slate-700 dark:text-slate-200 text-sm">{volume}%</span>
        </div>

        <div className="flex items-center gap-3">
          <VolumeX size={16} className="text-slate-400 flex-shrink-0" />
          <input
            type="range" min={0} max={100} step={1}
            value={volume}
            onChange={e => handleVolumeChange(e.target.value)}
            className="flex-1 accent-blue-600"
          />
          <Volume2 size={16} className="text-slate-400 flex-shrink-0" />
        </div>

        {/* Preset buttons */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-3 md:mt-0 mt-6 justify-between">
          {PRESETS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => handleVolumeChange(value)}
              className={`
                -translate-y-[3px] translate-x-[-3px]
                [box-shadow:4px_6px_0_#f1f5f9]
                dark:[box-shadow:4px_4px_0_#99a3b1]
                hover:translate-y-0 hover:translate-x-0
                hover:[box-shadow:0_0_0_#f1f5f9]
                dark:hover:[box-shadow:0_0_0_#94a3b8]
                active:translate-y-[2px] active:translate-x-[2px]
                active:[box-shadow:none]
                cursor-pointer flex-1 py-3 text-xs font-black rounded-none border transition-all active:scale-[0.99] ${
                volume === value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                  : 'border-slate-200 dark:border-slate-300 text-slate-400 dark:text-slate-300 hover:border-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Stream Deck Shortcuts */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[12px] font-black text-slate-500 block">
            Stream Deck Shortcuts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-2 gap-y-1.5">
          {shortcuts.map(({ label, url, icon }, idx) => {
            const copied = copiedIdx === idx;
            return (
              <button
                key={idx}
                onClick={() => copyShortcut(url, idx)}
                className={`w-full cursor-pointer flex items-center gap-3 p-3 border transition-all active:scale-[0.99] rounded-none text-left ${
                  copied
                    ? 'border-green-400 bg-green-50 dark:bg-green-950/30'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                {/* Icon */}
                <span className={`flex-shrink-0 w-10 h-10 rounded-none flex items-center justify-center ${
                  copied
                    ? 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400'
                    : 'bg-slate-100 dark:bg-slate-500 text-slate-500 dark:text-white'
                }`}>
                  {copied ? <Check size={18} /> : icon}
                </span>

                {/* Label */}
                <span className={`flex-shrink-0 text-sm font-bold w-max relative top-[-1.6px] ${
                  copied ? 'text-green-700 dark:text-green-400' : 'text-slate-700 dark:text-slate-200'
                }`}>
                  {label}
                </span>

                {/* URL preview */}
                <span className={`flex-1 font-mono text-sm truncate min-w-0 ${
                  copied ? 'text-green-600 dark:text-green-500' : 'text-slate-400 dark:text-blue-400'
                }`}>
                  {url}
                </span>

                {/* Copy icon */}
                <span className={`
                    text-slate-900 dark:text-white 
                          -translate-y-[3px] translate-x-[-3px]
                          [box-shadow:4px_6px_0_#f1f5f9]
                          dark:[box-shadow:4px_4px_0_#99a3b1]
                          hover:translate-y-0 hover:translate-x-0
                          border border-slate-300
                          hover:[box-shadow:0_0_0_#f1f5f9]
                          dark:hover:[box-shadow:0_0_0_#94a3b8]
                          active:translate-y-[2px] active:translate-x-[2px]
                          active:[box-shadow:none]
                          active:bg-slate-300 dark:active:bg-slate-800
                          cursor-pointer active:scale-[0.99] p-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-600 dark:hover:bg-blue-800text-white rounded-none transition-all flex-shrink-0">
                flex-shrink-0 transition-colors ${
                  copied ? 'text-green-500' : 'text-slate-300 dark:text-slate-500'
                }`}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status toast */}
      {status && (
        <div className="text-[11px] font-black text-center text-blue-600 dark:text-blue-400 py-1.5 border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
          {status}
        </div>
      )}
    </div>
  );
};