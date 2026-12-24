// hooks/useLanguage.js
// Pakai: const { t } = useLanguage();  t('Simpan', 'Save')
import { useEffect, useState } from 'react';

const KEY = 'taptip-lang';
const EVENT = 'taptip-lang-change';

const read = () => {
  try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'id'; } catch { return 'id'; }
};

export const useLanguage = () => {
  const [lang, setLang] = useState(read);

  // semua komponen yang memakai hook ini ikut berubah bersamaan
  useEffect(() => {
    const sync = () => setLang(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const toggle = () => {
    try { localStorage.setItem(KEY, lang === 'id' ? 'en' : 'id'); } catch { return; }
    window.dispatchEvent(new Event(EVENT));
  };

  const t = (id, en) => (lang === 'en' ? en : id);

  return { lang, toggle, t };
};