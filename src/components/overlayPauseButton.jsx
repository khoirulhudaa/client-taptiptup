import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pause, Play } from 'lucide-react';
import api from '../lib/axiosInstance';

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
    <button
        type="button"
        onClick={() => mutation.mutate(!paused)}
        disabled={isLoading || mutation.isPending}
        className={`cursor-pointer rounded-[16px] flex-shrink-0 px-5 py-4 font-black text-sm text-white flex items-center justify-center gap-2 border border-slate-300 -translate-y-[3px] translate-x-[-3px] [box-shadow:4px_6px_0_#f1f5f9] dark:[box-shadow:4px_4px_0_#99a3b1] hover:translate-y-0 hover:translate-x-0 hover:[box-shadow:none] disabled:opacity-60 ${
        paused ? 'bg-green-600 hover:bg-green-700' : 'bg-amber-500 hover:bg-amber-600'
        }`}
    >
        {paused ? <Play size={16} /> : <Pause size={16} />}
        {paused ? 'Lanjutkan' : 'Pause'}
    </button>
    );
};