import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pause, Play } from 'lucide-react';
import api from '../lib/axiosInstance';

const NAMES = { alert: 'Alert', mediashare: 'MediaShare' };

export const OverlayPauseButton = ({ target }) => {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['overlayControl'],
    queryFn: async () => (await api.get('/api/overlay/control')).data,
  });
  const paused = !!data?.[target];

  const mutation = useMutation({
    mutationFn: (next) => api.post('/api/overlay/control', { target, paused: next }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['overlayControl'] }),
    onError: (e) => alert(e.response?.data?.message || 'Gagal mengubah status'),
  });

  return (
    <div className="bg-white dark:bg-slate-900 rounded-none p-4 md:p-6 border border-slate-100 dark:border-slate-800 space-y-3">
      <button
        type="button"
        onClick={() => mutation.mutate(!paused)}
        disabled={isLoading || mutation.isPending}
        className={`cursor-pointer w-full py-3.5 rounded-none font-black text-sm text-white flex items-center justify-center gap-3 disabled:opacity-60 ${
          paused ? 'bg-green-600 hover:bg-green-700' : 'bg-amber-500 hover:bg-amber-600'
        }`}
      >
        {paused ? <Play size={18} /> : <Pause size={18} />}
        {paused ? `Lanjutkan ${NAMES[target]}` : `Pause ${NAMES[target]}`}
      </button>
      {paused && (
        <p className="text-xs font-bold text-amber-500 text-center">
          Sedang di-pause. Durasi berhenti dan dukungan baru menunggu di antrean.
        </p>
      )}
    </div>
  );
};