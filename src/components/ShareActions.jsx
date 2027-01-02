// components/ShareActions.jsx
import { Check, Copy, MessageCircle, Send, Share2, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const buildContent = (ann) => {
  const lines = [`*${ann.title}*`, '', ann.description];

  if (ann.expiresAt) {
    const date = new Date(ann.expiresAt).toLocaleDateString('id-ID', {
      day: '2-digit', month: 'long', year: 'numeric',
    });
    lines.push('', `Berlaku hingga ${date}`);
  }

  if (ann.imageUrl) {
    // ubah path relatif jadi URL lengkap
    lines.push('', `Gambar: ${new URL(ann.imageUrl, window.location.origin).href}`);
  }

  return { text: lines.join('\n'), url: window.location.origin };
};

const copyText = async (value) => {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(value);
  }

  // fallback untuk HTTP biasa (mis. akses lewat IP / domain .test)
  const el = document.createElement('textarea');
  el.value = value;
  el.style.position = 'fixed';
  el.style.opacity = '0';
  document.body.appendChild(el);
  el.select();
  const ok = document.execCommand('copy');
  el.remove();
  if (!ok) throw new Error('copy failed');
};

const btn = `
  cursor-pointer flex items-center rounded-[10px] gap-1.5 px-3 py-1.5
  text-[10px] font-black border border-slate-300 dark:border-slate-600
  bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300
  hover:bg-slate-100 dark:hover:bg-slate-700 active:scale-[0.98]
transition-all
`;

export default function ShareActions({ announcement }) {
  const [copyStatus, setCopyStatus] = useState('idle'); // idle | ok | error

  useEffect(() => {
    if (copyStatus === 'idle') return;
    const t = setTimeout(() => setCopyStatus('idle'), 2000);
    return () => clearTimeout(t);
  }, [copyStatus]);

  const openWindow = (href) => window.open(href, '_blank', 'noopener,noreferrer');

  const shareWhatsApp = () => {
    const { text, url } = buildContent(announcement);
    openWindow(`https://wa.me/?text=${encodeURIComponent(`${text}\n\n${url}`)}`);
  };

  const shareTelegram = () => {
    const { text, url } = buildContent(announcement);
    openWindow(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
  };

  const handleCopy = async () => {
    const { text, url } = buildContent(announcement);
    try {
      await copyText(`${text}\n\n${url}`);
      setCopyStatus('ok');
    } catch {
      setCopyStatus('error');
    }
  };

  const shareNative = async () => {
    const { text, url } = buildContent(announcement);
    try {
      await navigator.share({ title: announcement.title, text, url });
    } catch (err) {
      // AbortError = user menutup dialog share
      if (err.name !== 'AbortError') handleCopy();
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={shareWhatsApp} className={btn}>
        <MessageCircle size={12} className="text-emerald-500" /> WhatsApp
      </button>
      <button type="button" onClick={shareTelegram} className={btn}>
        <Send size={12} className="text-sky-500" /> Telegram
      </button>
      <button type="button" onClick={handleCopy} className={btn}>
        {copyStatus === 'ok' && <><Check size={12} className="text-emerald-500" /> Tersalin</>}
        {copyStatus === 'error' && <><X size={12} className="text-red-500" /> Gagal menyalin</>}
        {copyStatus === 'idle' && <><Copy size={12} /> Salin</>}
      </button>
      {typeof navigator.share === 'function' && (
        <button type="button" onClick={shareNative} className={btn}>
          <Share2 size={12} className="text-blue-500" /> Lainnya
        </button>
      )}
    </div>
  );
}