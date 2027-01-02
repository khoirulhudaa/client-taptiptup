// pages/reportPage.jsx
import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { downloadWord } from '../utils/wordReport';
import ReconcileUpload from '../components/ReconcileUpload';
import api from '../lib/axiosInstance';

const rp = (n) => `Rp ${Number(n || 0).toLocaleString('id-ID')}`;
const lastMonth = () => {
  const d = new Date();
  d.setDate(0);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

export default function ReportPage() {
  const [month, setMonth] = useState(lastMonth);
  const [busy, setBusy] = useState('');
  const [y, m] = month.split('-').map(Number);
  const params = { from: `${month}-01`, to: `${month}-${new Date(y, m, 0).getDate()}` };

  const { data, isError } = useQuery({
    queryKey: ['report', month],
    queryFn: async () => (await api.get('/api/reports/summary', { params })).data,
    enabled: !!month,
  });

  const download = async (path, name) => {
    setBusy(path);
    try {
      const res = await api.get(`/api/reports/${path}`, { params, responseType: 'blob', timeout: 0 });
      const url = URL.createObjectURL(res.data);
      Object.assign(document.createElement('a'), { href: url, download: name }).click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error('Unduhan gagal, coba lagi');
    } finally {
      setBusy('');
    }
  };

  const rows = data && [
    ['Donasi dibayar (gross)', rp(data.gross), `${data.jumlahDonasi} transaksi`],
    ['Fee platform (pendapatan PT, sebelum MDR)', rp(data.feePlatform)],
    ['Hak kreator', rp(data.hakKreator)],
    ['Ditransfer ke kreator', rp(data.ditransfer), `${data.jumlahPayout} payout`],
    ['Biaya admin penarikan (pendapatan PT)', rp(data.biayaTarik)],
    ['Dana titipan kreator di akhir bulan', rp(data.danaTitipan)],
  ];
  const files = [
    ['donations.csv', `donasi_${month}.csv`, 'Donasi masuk'],
    ['payouts.csv', `payout_${month}.csv`, 'Penarikan dana'],
    ['balances.csv', `saldo_${month}.csv`, 'Saldo kreator'],
    ['backup.json', `backup_${new Date().toISOString().slice(0, 10)}.json`, 'Backup semua data'],
  ];
  const card = 'rounded-[16px] p-4 md:p-5 !bg-white/30 dark:!bg-slate-900/60 border border-slate-200 dark:border-slate-800';

  return (
    <div className="w-full space-y-4 relative z-10 !bg-white/30 dark:!bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-[16px] p-8 text-center shadow-2xl text-slate-900 dark:text-slate-100">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black">Laporan keuangan</h2>
          <p className="text-sm text-slate-500">PT TAPTIPTUP DIGITAL NUSANTARA</p>
        </div>
        <label className="flex items-center gap-3 text-sm font-bold">
          Bulan
          <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)}
            className="px-3 py-2 bg-white rounded-[12px] dark:bg-slate-800 border border-slate-300 dark:border-slate-700" />
        </label>
      </header>

      {isError && <p className="text-sm text-red-500">Ringkasan gagal dimuat. Muat ulang halaman.</p>}
      {!rows && !isError && <p className="text-sm text-slate-500">Memuat ringkasan…</p>}

      {rows && (
        <dl className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {rows.map(([label, value, sub]) => (
            <div key={label} className={`${card} flex flex-col`}>
              <dt className="text-sm text-slate-500">{label}</dt>
              <dd className="mt-auto pt-2 text-2xl font-black tabular-nums">{value}</dd>
              <dd className="h-4 text-xs text-slate-500">{sub}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="grid lg:grid-cols-2 gap-4">
        <section className={`${card} space-y-3`}>
          <h3 className="font-black">Unduh laporan</h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {files.map(([path, name, label]) => (
              <button key={path} disabled={!!busy} onClick={() => download(path, name)}
                className="flex items-center justify-center rounded-[16px] gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-black cursor-pointer disabled:opacity-50">
                <Download size={16} /> {busy === path ? 'Mengunduh…' : label}
              </button>
            ))}
          </div>
          <button disabled={!data || !!busy} onClick={() => downloadWord(data, month).catch(() => toast.error('Gagal membuat Word'))}
            className="w-full flex items-center justify-center rounded-[16px] gap-2 py-3 bg-indigo-600 hover:bg-indigo-700 text-black text-sm font-black cursor-pointer disabled:opacity-50">
            <Download size={16} /> Laporan Word
          </button>
        </section>
        <div className={`${card} min-w-0`}>
          <ReconcileUpload />
        </div>
      </div>
    </div>
  );
}