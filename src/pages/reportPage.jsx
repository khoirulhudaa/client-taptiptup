// pages/reportPage.jsx
import { useQuery } from '@tanstack/react-query';
import { Download } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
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

  return (
    <div className="max-w-3xl space-y-4 p-4 md:p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100">
      <h2 className="text-xl font-black">Laporan keuangan</h2>
      <p className="text-sm text-slate-500">PT TAPTIPTUP DIGITAL NUSANTARA</p>
      <label className="flex items-center gap-3 text-sm font-bold">
        Bulan
        <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)}
          className="px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700" />
      </label>
      {isError && <p className="text-sm text-red-500">Ringkasan gagal dimuat. Muat ulang halaman.</p>}
      <dl className="divide-y divide-slate-200 dark:divide-slate-800">
        {rows ? rows.map(([label, value, sub]) => (
          <div key={label} className="flex justify-between gap-4 py-3">
            <dt className="text-sm">{label}{sub && <span className="block text-xs text-slate-500">{sub}</span>}</dt>
            <dd className="font-black tabular-nums whitespace-nowrap">{value}</dd>
          </div>
        )) : !isError && <p className="py-3 text-sm text-slate-500">Memuat ringkasan…</p>}
      </dl>
      <div className="grid sm:grid-cols-2 gap-3">
        {files.map(([path, name, label]) => (
          <button key={path} disabled={!!busy} onClick={() => download(path, name)}
            className="flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-black cursor-pointer disabled:opacity-50">
            <Download size={16} /> {busy === path ? 'Mengunduh…' : label}
          </button>
        ))}
      </div>
    </div>
  );
}