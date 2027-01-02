import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/axiosInstance';

const URL_API = '/api/announcements/webhook';

export const useAnnouncementWebhook = () =>
  useQuery({
    queryKey: ['announcementWebhook'],
    queryFn: async () => (await api.get(URL_API)).data,
    staleTime: 60000,
    retry: 1,
  });

export default function AnnouncementWebhook() {
  const queryClient = useQueryClient();
  const [url, setUrl] = useState('');

  const { data, isLoading } = useAnnouncementWebhook();

  const options = {
    onSuccess: (res) => {
      toast.success(res.data.message);
      setUrl('');
      queryClient.invalidateQueries({ queryKey: ['announcementWebhook'] });
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Gagal'),
  };
  const save = useMutation({ mutationFn: () => api.put(URL_API, { webhookUrl: url }), ...options });
  const remove = useMutation({ mutationFn: () => api.delete(URL_API), ...options });

  return (
    <div className="bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-[16px] p-4 md:p-6 space-y-3">
      <div>
        <h3 className="font-black text-sm md:text-lg text-slate-800 dark:text-slate-100">Pengumuman ke Discord</h3>
        <p className="text-xs text-slate-400 mt-1">
          Di Discord: Pengaturan Channel → Integrasi → Webhook → Webhook Baru → Salin URL.
        </p>
      </div>

      {isLoading && <p className="text-xs font-bold text-slate-400 animate-pulse">Memeriksa koneksi...</p>}

      {data?.connected && (
        <div className="flex items-center justify-between gap-3 text-xs font-bold">
          <span className={data.lastError ? 'text-red-500' : 'text-emerald-500'}>
            {data.lastError ? `Gagal terkirim: ${data.lastError}` : `● Terhubung (${data.hint})`}
          </span>
          <button onClick={() => remove.mutate()} disabled={remove.isPending}
            className="cursor-pointer text-red-500 font-black disabled:opacity-50">
            Putuskan
          </button>
        </div>
      )}

      <div className="md:flex gap-3 space-y-3 md:space-y-0">
        <input
          type="password"
          autoComplete="off"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder={data?.connected ? 'Tempel URL baru untuk mengganti' : 'https://discord.com/api/webhooks/...'}
          className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-[16px] text-sm outline-none focus:border-blue-500"
        />
        <button onClick={() => save.mutate()} disabled={!url.trim() || save.isPending}
          className="cursor-pointer w-full md:w-max whitespace-nowrap px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-[16px] font-black text-sm disabled:opacity-50">
          {save.isPending ? 'Mengetes...' : 'Simpan & Tes'}
        </button>
      </div>
    </div>
  );
}