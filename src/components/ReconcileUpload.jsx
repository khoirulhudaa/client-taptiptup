// components/ReconcileUpload.jsx
import { Upload } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';
import * as XLSX from 'xlsx';
import api from '../lib/axiosInstance';

const FIELDS = [
  ['orderId', 'Order ID', /order.?id|invoice/i],
  ['gross', 'Gross', /gross|amount/i],
  ['mdr', 'Potongan (MDR)', /mdr|fee/i],
  ['tax', 'PPN potongan (jika terpisah)', /vat|ppn|tax/i],
];

// Menerima 4440, "4.440", "4,440.00", "Rp 4.440,50"
const num = (v) => {
  if (typeof v === 'number') return Math.abs(v);
  let s = String(v ?? '').replace(/[^\d.,]/g, '');
  if (!s) return NaN;
  const dec = s.match(/[.,](\d{1,2})$/);
  if (dec) s = s.slice(0, dec.index);
  return Number(s.replace(/[.,]/g, '') + (dec ? `.${dec[1]}` : ''));
};

export default function ReconcileUpload() {
  const [rows, setRows] = useState([]);
  const [map, setMap] = useState({});
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const headers = rows.length ? Object.keys(rows[0]) : [];
  const box = 'w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700';

  const read = async (file) => {
    if (!file) return;
    setResult(null);
    try {
      const isCsv = /\.csv$/i.test(file.name);
      const wb = XLSX.read(isCsv ? await file.text() : await file.arrayBuffer(), {
        type: isCsv ? 'string' : 'array', raw: true,
      });
      const data = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: '' });
      if (!data.length) return toast.error('File kosong');
      const cols = Object.keys(data[0]);
      setRows(data);
      setMap(Object.fromEntries(FIELDS.map(([k, , re]) => [k, cols.find((c) => re.test(c)) || ''])));
    } catch {
      toast.error('File tidak bisa dibaca');
    }
  };

  const send = async (apply) => {
    setBusy(true);
    const clean = rows
      .map((r) => ({
        // Ekspor CSV kadang menambahkan tanda petik di depan ID
        orderId: String(r[map.orderId]).trim().replace(/^'/, ''),
        gross: num(r[map.gross]),
        mdr: num(r[map.mdr]) + (map.tax ? num(r[map.tax]) || 0 : 0),
      }))
      .filter((r) => r.orderId);
    const total = { cocok: 0, masalah: [], applied: apply };
    try {
      for (let i = 0; i < clean.length; i += 300) {
        const { data } = await api.post('/api/reports/reconcile', { rows: clean.slice(i, i + 300), apply });
        total.cocok += data.cocok;
        total.masalah.push(...data.masalah);
      }
      setResult(total);
      if (apply) toast.success(`MDR ${total.cocok} transaksi disimpan`);
    } catch {
      toast.error(apply ? 'Sebagian mungkin sudah tersimpan. Ulangi, aman dijalankan lagi.' : 'Pengecekan gagal');
    } finally {
      setBusy(false);
    }
  };

  const ready = map.orderId && map.gross && map.mdr;
  const btn = 'flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-black cursor-pointer';

  return (
    <section className="h-full flex flex-col gap-3">
      <h3 className="font-black">Cocokkan laporan payment gateway</h3>
      <p className="text-sm text-slate-500">Unggah file CSV atau Excel transaksi yang sudah dibayar.</p>

      {headers.length > 0 && (
        <div className="grid sm:grid-cols-2 gap-3">
          {FIELDS.map(([key, label]) => (
            <label key={key} className="text-sm font-bold">
              {label}
              <select value={map[key]} disabled={busy} className={box}
                onChange={(e) => { setMap({ ...map, [key]: e.target.value }); setResult(null); }}>
                <option value="">Tidak ada</option>
                {headers.map((h, i) => <option key={i} value={h}>{h}</option>)}
              </select>
            </label>
          ))}
        </div>
      )}

      {result && (
        <div className="text-sm space-y-2">
          <p><b>{result.cocok}</b> cocok, <b>{result.masalah.length}</b> perlu dicek.</p>
          <ul className="max-h-64 overflow-auto divide-y divide-slate-200 dark:divide-slate-800">
            {result.masalah.map((m, i) => (
              <li key={i} className="py-2 break-all">{m.orderId}: {m.alasan}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-3">
        <label className={`${btn} bg-blue-600 rounded-[16px] hover:bg-blue-700 text-white focus-within:ring-2 focus-within:ring-blue-300 ${busy ? 'opacity-50 pointer-events-none' : ''}`}>
          <Upload size={16} /> {headers.length ? 'Ganti file' : 'Pilih file'}
          <input type="file" accept=".csv,.xlsx,.xls" disabled={busy} className="sr-only"
            onChange={(e) => { read(e.target.files[0]); e.target.value = ''; }} />
        </label>
        {headers.length > 0 && (
          <>
            <button disabled={!ready || busy} onClick={() => send(false)}
              className={`${btn} border border-blue-600 disabled:opacity-50`}>
              Periksa {rows.length} baris
            </button>
            <button disabled={!result?.cocok || result.applied || busy} onClick={() => send(true)}
              className={`${btn} bg-blue-600 text-white disabled:opacity-50`}>
              Simpan MDR
            </button>
          </>
        )}
      </div>
    </section>
  );
}