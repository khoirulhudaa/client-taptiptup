import { CheckCircle2, Copy } from 'lucide-react';
import { useState } from 'react';

export default function SongAlertLink({ overlayToken }) {
  const [copied, setCopied] = useState(false);
  if (!overlayToken) return null;

  const url = `${window.location.origin}/widget/${overlayToken}/song-alert`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt('Salin URL ini:', url);
    }
  };

  return (
    <div className="space-y-2">
      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
        URL Alert Request Lagu (OBS 420×260)
      </span>
      <div className="flex gap-3 items-center bg-slate-500/20 p-3">
        <input readOnly value={url} aria-label="URL alert request lagu"
          className="flex-1 min-w-0 truncate bg-transparent font-mono text-xs font-bold text-blue-600 dark:text-blue-400 outline-none" />
        <button type="button" onClick={copy}
          className={`cursor-pointer flex-shrink-0 flex items-center gap-2 px-4 py-3 text-xs font-black text-white active:scale-[0.98] ${
            copied ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'
          }`}>
          {copied ? <CheckCircle2 size={12} /> : <Copy size={12} />}
          {copied ? 'Tersalin!' : 'Salin'}
        </button>
      </div>
    </div>
  );
}