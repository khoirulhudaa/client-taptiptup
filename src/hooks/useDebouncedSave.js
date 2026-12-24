import { useCallback, useEffect, useRef } from 'react';

export function useDebouncedSave(value, save, delay = 1500) {
  const dirty = useRef(false);
  const latest = useRef(value);
  const saveRef = useRef(save);
  const timer = useRef(null);
  latest.current = value;
  saveRef.current = save;

  const flush = useCallback(() => {
    clearTimeout(timer.current);
    if (!dirty.current) return;
    dirty.current = false;
    saveRef.current(latest.current);
  }, []);

  useEffect(() => {
    if (!dirty.current) return;
    timer.current = setTimeout(flush, delay);
    return () => clearTimeout(timer.current);
  }, [value, delay, flush]);

  useEffect(() => flush, [flush]); // simpan saat pindah tab

  return useCallback(() => { dirty.current = true; }, []);
}