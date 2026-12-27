import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, CheckCircle2, Loader2, Plug, Save, Send, Trash2 } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/axiosInstance';

const ENDPOINT = '/api/integrations/discord';
const QUERY_KEY = ['discordIntegration'];

const onError = (err) => toast.error(err?.response?.data?.message || 'Terjadi kesalahan. Coba lagi.');

const IntegrationPage = () => {
  const queryClient = useQueryClient();
  const [url, setUrl] = useState('');

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => (await api.get(ENDPOINT)).data,
  });

  const save = useMutation({
    mutationFn: async (body) => (await api.put(ENDPOINT, body)).data,
    onSuccess: (result) => {
      queryClient.setQueryData(QUERY_KEY, result);
      setUrl('');
      toast.success('Tersimpan');
    },
    onError,
  });

  const test = useMutation({
    mutationFn: async () => (await api.post(`${ENDPOINT}/test`)).data,
    onSuccess: (result) => toast.success(result.message),
    onError,
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  const remove = useMutation({
    mutationFn: async () => (await api.delete(ENDPOINT)).data,
    onSuccess: (result) => {
      queryClient.setQueryData(QUERY_KEY, result);
      toast.success('Integrasi diputus');
    },
    onError,
  });

  if (isLoading) {
    return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-blue-500" /></div>;
  }

  if (isError) {
    return (
      <div className="text-center py-20 space-y-3">
        <p className="text-sm font-bold text-red-500">Gagal memuat integrasi.</p>
        <button onClick={() => refetch()} className="px-4 py-2 border border-slate-300 text-sm font-black text-slate-600 dark:text-slate-300 cursor-pointer">Coba lagi</button>
      </div>
    );
  }

  const busy = save.isPending || test.isPending || remove.isPending;
  const button = 'flex items-center justify-center gap-2 px-4 py-3 text-sm font-black cursor-pointer transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <div className="bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm p-4 md:p-6 border border-slate-100 dark:border-slate-800 space-y-5">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 p-3 text-white shadow-lg"><Plug size={20} /></div>
        <div>
          <h3 className="text-sm md:text-xl font-black text-slate-800 dark:text-slate-100">Integrasi Discord</h3>
          <p className="text-xs font-medium text-slate-400">Setiap dukungan yang sudah dibayar dikirim ke channel Discord kamu.</p>
        </div>
      </div>

      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
        <p className="text-xs font-black text-slate-700 dark:text-slate-200 mb-2">Cara mendapatkan URL webhook</p>
        <ol className="list-decimal ml-4 space-y-1 text-xs font-medium text-slate-500 dark:text-slate-400">
          <li>Di Discord, buka pengaturan channel tujuan.</li>
          <li>Pilih menu Integrations, lalu Webhooks.</li>
          <li>Buat webhook baru, klik Copy Webhook URL, tempel di bawah.</li>
        </ol>
      </div>

      {data.connected && (
        <div className="p-4 border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-black text-slate-700 dark:text-slate-200">Webhook tersimpan</p>
              <p className="text-[11px] font-mono text-slate-400 break-all">{data.maskedUrl}</p>
            </div>
            <label className="flex items-center gap-2 text-xs font-black text-slate-600 dark:text-slate-300 cursor-pointer">
              <input type="checkbox" className="w-4 h-4" checked={data.enabled} disabled={busy}
                onChange={(e) => save.mutate({ enabled: e.target.checked })} />
              Aktif
            </label>
          </div>

          {data.lastError ? (
            <p className="flex items-center gap-2 text-xs font-bold text-red-500"><AlertCircle size={14} /> {data.lastError}</p>
          ) : data.lastSentAt && (
            <p className="flex items-center gap-2 text-xs font-bold text-green-600 dark:text-green-400">
              <CheckCircle2 size={14} /> Terakhir terkirim {new Date(data.lastSentAt).toLocaleString('id-ID')}
            </p>
          )}

          <div className="flex gap-2 flex-wrap">
            <button onClick={() => test.mutate()} disabled={busy} className={`${button} bg-indigo-600 text-white hover:bg-indigo-700`}>
              {test.isPending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />} Kirim Tes
            </button>
            <button onClick={() => window.confirm('Putuskan integrasi Discord?') && remove.mutate()} disabled={busy}
              className={`${button} border border-red-300 text-red-500`}>
              <Trash2 size={14} /> Putuskan
            </button>
          </div>
        </div>
      )}

      <form className="flex flex-col md:flex-row gap-2"
        onSubmit={(e) => { e.preventDefault(); save.mutate({ webhookUrl: url.trim() }); }}>
        <input type="password" autoComplete="off" value={url} onChange={(e) => setUrl(e.target.value)}
          aria-label="URL webhook Discord"
          placeholder={data.connected ? 'Tempel URL baru untuk mengganti' : 'https://discord.com/api/webhooks/...'}
          className="flex-1 p-3 bg-slate-100 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 focus:border-blue-500 outline-none text-sm font-bold text-slate-900 dark:text-slate-100" />
        <button type="submit" disabled={busy || !url.trim()} className={`${button} bg-blue-600 text-white hover:bg-blue-700`}>
          {save.isPending ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Simpan
        </button>
      </form>

      <p className="text-[11px] font-medium text-slate-400">Jangan bagikan URL webhook. Siapa pun yang punya URL itu bisa mengirim pesan ke channel kamu.</p>
    </div>
  );
};

export default IntegrationPage;