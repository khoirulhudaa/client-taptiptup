import { useCallback, useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';

export function useAutoSave({ slot, save, delay = 1500, onSaved }) {
  const queryClient = useQueryClient();
  const pending = useRef({ A: {}, B: {} });
  const timers = useRef({});
  const busy = useRef({});
  const saveRef = useRef(save);
  saveRef.current = save;
  const onSavedRef = useRef(onSaved);
  onSavedRef.current = onSaved;

  const flush = useCallback(async (s) => {
    clearTimeout(timers.current[s]);
    if (busy.current[s]) return;

    const patch = { ...pending.current[s] };
    // Tier tanpa suara ditolak backend, tunggu sampai lengkap
    if (patch.soundTiers?.some(t => !t.soundUrl)) delete patch.soundTiers;
    if (!Object.keys(patch).length) return;

    busy.current[s] = true;
    let next = null;
    try {
      await saveRef.current(patch, s);
      Object.keys(patch).forEach(k => {
        if (pending.current[s][k] === patch[k]) delete pending.current[s][k];
      });
      await queryClient.cancelQueries({ queryKey: ['profile', s] });
      queryClient.setQueryData(['profile', s], old => old && ({
        ...old,
        settings: { ...old.settings, ...patch },
        overlaySetting: { ...old.overlaySetting, ...patch },
      }));
      onSavedRef.current?.();
      next = delay;
    } catch (err) {
      if (err.response?.status === 429) next = 15000;
      toast.error(err.response?.data?.message || 'Gagal menyimpan otomatis', { id: 'autosave' });
    } finally {
      busy.current[s] = false;
      if (next && Object.keys(pending.current[s]).length) {
        clearTimeout(timers.current[s]);
        timers.current[s] = setTimeout(() => flush(s), next);
      }
    }
  }, [queryClient, delay]);

  const markChange = useCallback((key, val) => {
    pending.current[slot][key] = val;
    clearTimeout(timers.current[slot]);
    timers.current[slot] = setTimeout(() => flush(slot), delay);
  }, [slot, flush, delay]);

  const getPending = useCallback((s) => pending.current[s], []);

  // Simpan sisa perubahan saat keluar dari dashboard
  useEffect(() => () => { flush('A'); flush('B'); }, [flush]);

  return { markChange, getPending };
}