// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import { Disc3, Palette, Plus, Trash2, Upload, X } from 'lucide-react';
// import { useRef, useState, useEffect } from 'react';
// import api from '../lib/axiosInstance';
// import SaveToast from './saveToast';
// import { DEFAULT_STYLE, getLampStyle, nextRotation, playWinSound, startSpinSound, WheelFace } from './wheelFace';

// const input = 'w-full h-11 min-w-0 bg-slate-100 dark:bg-slate-800 p-3 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none';
// const btn = 'cursor-pointer px-4 py-3 text-sm font-black text-white disabled:opacity-60 transition-transform active:scale-[0.98] disabled:active:scale-100';
// const errorText = (e) => e.response?.data?.message || 'Gagal memproses';

// const TIME_DEFAULT = [
//   { label: '+30 detik', seconds: 30, weight: 5 },
//   { label: '+1 menit', seconds: 60, weight: 3 },
//   { label: '+10 menit', seconds: 600, weight: 2 },
//   { label: '+1 jam', seconds: 3600, weight: 1 },
// ];
// const BASIC_DEFAULT = [
//   { label: 'Nyanyi', seconds: 0, weight: 1 },
//   { label: 'Push up', seconds: 0, weight: 1 },
//   { label: 'Zonk', seconds: 0, weight: 1 },
// ];

// const split = (s = 0) => ({ h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 });

// const SELECTS = [
//   ['shape', 'BENTUK', [['circle', 'Bulat'], ['hexagon', 'Segi enam'], ['octagon', 'Segi delapan'], ['gear', 'Bergerigi']]],
//   ['frame', 'BINGKAI', [['metal', 'Metalik'], ['solid', 'Polos'], ['neon', 'Neon'], ['none', 'Tanpa bingkai']]],
//   ['pointer', 'JARUM', [['arrow', 'Panah'], ['triangle', 'Segitiga'], ['pin', 'Pin']]],
//   ['animation', 'ANIMASI PUTAR', [['smooth', 'Halus'], ['bounce', 'Memantul'], ['suspense', 'Menegangkan'], ['steady', 'Santai']]],
//   ['tickSound', 'SUARA PUTAR', [['click', 'Klik'], ['wood', 'Kayu'], ['beep', 'Beep'], ['none', 'Mati']]],
//   ['winSound', 'SUARA MENANG', [['fanfare', 'Fanfare'], ['bell', 'Lonceng'], ['none', 'Mati']]],
// ];
// const COLOR_FIELDS = [
//   ['frameColor', 'BINGKAI'], ['lampColor', 'LAMPU'], ['pointerColor', 'JARUM'],
//   ['centerColor', 'TENGAH'], ['centerTextColor', 'TEKS TENGAH'], ['textColor', 'TEKS PILIHAN'],
// ];
// const field = 'block text-[10px] font-black text-slate-400';
// const boxBtn = 'cursor-pointer w-full h-11 flex items-center justify-center gap-2 text-sm font-black text-white disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-[0.98] disabled:active:scale-100';

// // Angka diketik manual: batas atas langsung diterapkan, batas bawah saat keluar dari kotak
// const NumberBox = ({ label, unit, value, min, max, onChange }) => (
//   <label className={field}>
//     <div className='mb-1'>
//       {label}
//     </div>
//     <div className="flex h-11 bg-slate-100 dark:bg-slate-800">
//       <input type="number" min={min} max={max} value={value}
//         className="flex-1 min-w-0 bg-transparent px-3 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none"
//         onChange={e => onChange(e.target.value === '' ? '' : Math.min(max, Number(e.target.value)))}
//         onBlur={() => onChange(Math.max(min, Number(value) || min))} />
//       <span className="flex items-center px-3 text-[10px] font-black border-l border-slate-200 dark:border-slate-700">{unit}</span>
//     </div>
//   </label>
// );

// const AudioPicker = ({ label, url, loading, onPick, onClear }) => (
//   <div className={field}>
//     <div className='mb-1'>
//       {label}
//     </div>
//     <div className="flex gap-2">
//       <label className={`flex-1 min-w-0 h-11 flex items-center justify-center gap-2 border-2 border-dashed cursor-pointer text-xs font-black hover:border-blue-500 transition-transform active:scale-[0.98] ${
//           url ? 'border-green-500 text-green-500' : 'border-slate-300 dark:border-slate-700 text-slate-400'
//         }`}>
//         <Upload size={14} />
//         {loading ? 'Mengupload...' : url ? 'Audio terpasang, klik untuk ganti' : 'Pilih file audio'}
//         <input type="file" accept="audio/*" className="hidden" disabled={loading}
//           onChange={e => { onPick(e.target.files[0]); e.target.value = ''; }} />
//       </label>
//       {url && (
//         <button type="button" aria-label="Hapus audio" onClick={onClear}
//           className="cursor-pointer h-11 w-11 flex-shrink-0 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white transition-transform active:scale-[0.98]">
//           <X size={16} />
//         </button>
//       )}
//     </div>
//   </div>
// );

// const StylePanel = ({ items, style, onChange, notify }) => {
//   const [rotation, setRotation] = useState(0);
//   const [testing, setTesting] = useState(false);
//   const [uploading, setUploading] = useState('');
//   const spinRef = useRef(null);
//   const set = (key, value) => onChange({ ...style, [key]: value });

//   // coba animasi dan suara tanpa menambah waktu atau tampil di OBS
//   const test = () => {
//     const index = Math.floor(Math.random() * items.length);
//     setTesting(true);
//     setRotation(r => nextRotation(r, items, index));
//     const stop = startSpinSound(spinRef, items, style);
//     setTimeout(() => { stop(); playWinSound(style); setTesting(false); }, style.duration * 1000);
//   };

//   const upload = async (key, file) => {
//     if (!file) return;
//     const body = new FormData();
//     body.append('audio', file);
//     setUploading(key);
//     try {
//       const { data } = await api.post('/api/overlay/upload-audio', body, { headers: { 'Content-Type': 'multipart/form-data' } });
//       set(key, data.url);
//       notify('Audio terpasang', 'Klik Simpan agar perubahan tersimpan');
//     } catch (e) {
//       notify('Upload gagal', errorText(e), 'error');
//     } finally {
//       setUploading('');
//     }
//   };

//   return (
//     <div className="grid gap-4 md:grid-cols-2 border-t border-slate-100 dark:border-slate-800 pt-4">
//       <div className="flex flex-col items-center justify-center gap-4">
//         <WheelFace items={items} style={style} rotation={rotation} spinning={testing} spinRef={spinRef} size="min(100%, 520px)" />
//         <button type="button" className={`${boxBtn} max-w-[520px] bg-slate-600 hover:bg-slate-500`} disabled={testing} onClick={test}>Coba Animasi & Suara</button>
//       </div>

//       <div className="space-y-3">
//         <div className="grid grid-cols-2 gap-2">
//           {SELECTS.map(([key, label, options]) => (
//             <label key={key} className={field}>
//               <div className='mb-1'>
//                 {label}
//               </div>
//               <select className={input} value={style[key]} onChange={e => set(key, e.target.value)}>
//                 {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
//               </select>
//             </label>
//           ))}
//         </div>

//         <div className={field}>
//           WARNA PILIHAN
//           <div className="flex flex-wrap gap-2 mt-1">
//             {style.colors.map((c, i) => (
//               <input key={i} type="color" value={c} className="w-9 h-9 cursor-pointer bg-transparent"
//                 onChange={e => set('colors', style.colors.map((x, n) => n === i ? e.target.value : x))} />
//             ))}
//           </div>
//         </div>

//         <div className="grid grid-cols-3 gap-2">
//           {COLOR_FIELDS.map(([key, label]) => (
//             <label key={key} className={field}>
//               <div className='mb-1'>
//                 {label}
//               </div>
//               <input type="color" value={style[key]} className="block w-full h-9 cursor-pointer bg-transparent" onChange={e => set(key, e.target.value)} />
//             </label>
//           ))}
//         </div>

//         <label className={field}>
//           <div className='mb-1'>
//             LAMPU BINGKAI
//           </div>
//           <select className={input} value={getLampStyle(style)} disabled={style.frame === 'none'} onChange={e => set('lampStyle', e.target.value)}>
//             <option value="dots">Titik berkedip</option>
//             <option value="chase">Sambung berputar</option>
//             <option value="none">Tanpa lampu</option>
//           </select>
//         </label>

//         <label className={field}>
//           <div className='mb-1'>
//             TEKS TENGAH (maks. 6 huruf)
//           </div>
//           <input className={input} maxLength={6} value={style.centerText} onChange={e => set('centerText', e.target.value)} />
//         </label>
//         <label className={field}>
//           <div className='mb-1'>
//             GAMBAR TENGAH (URL https, opsional)
//           </div>
//           <input className={input} value={style.centerImage} placeholder="https://..." onChange={e => set('centerImage', e.target.value)} />
//         </label>

//         <div className="grid grid-cols-2 gap-2">
//           <NumberBox label="LAMA PUTARAN (4-15)" unit="DETIK" min={4} max={15} value={style.duration} onChange={v => set('duration', v)} />
//           <NumberBox label="VOLUME (0-100)" unit="%" min={0} max={100} value={style.volume} onChange={v => set('volume', v)} />
//         </div>
        
//         {[['spinSoundUrl', 'MUSIK SAAT BERPUTAR'], ['winSoundUrl', 'SUARA HASIL SENDIRI']].map(([key, label]) => (
//           <AudioPicker key={key} label={label} url={style[key]} loading={uploading === key}
//             onPick={file => upload(key, file)} onClear={() => set(key, '')} />
//         ))}
//       </div>
//     </div>
//   );
// };

// // samakan dengan validasi server, supaya data belum lengkap tidak dikirim
// const getInvalid = ({ name, type, items }) => {
//   if (!name.trim()) return 'Nama wheel wajib diisi';
//   if (items.some(i => !i.label.trim())) return 'Semua label wajib diisi';
//   // if (type === 'time' && items.some(i => !i.seconds)) return 'Waktu tidak boleh 0';
//   return '';
// };  

// const WheelEditor = ({ wheel, token, notify }) => {
//   const queryClient = useQueryClient();
//   const [form, setForm] = useState(() => ({ ...wheel, style: { ...DEFAULT_STYLE, ...wheel.style } }));
//   const [showStyle, setShowStyle] = useState(false);
//   const [spinning, setSpinning] = useState(false);
//   const [result, setResult] = useState('');
//   const obsUrl = `${window.location.origin}/widget/${token}/wheel?wheel=${wheel._id}`;
//   const refresh = () => queryClient.invalidateQueries({ queryKey: ['wheels'] });
//   const copyObsUrl = () => navigator.clipboard.writeText(obsUrl)
//     .then(() => notify('Tersalin', `Link OBS ${wheel.name} disalin`))
//     .catch(() => notify('Gagal menyalin', 'Salin link secara manual', 'error'));
  
//   const [saved, setSaved] = useState(form);
//   const dirty = form !== saved;
//   const invalid = getInvalid(form);

//   const change = setForm;
//   const setItem = (i, patch) => change({ ...form, items: form.items.map((x, n) => n === i ? { ...x, ...patch } : x) });
//   const isMinus = (item) => item.minus ?? item.seconds < 0;

//   const setTime = (i, key, value) => {
//     const item = form.items[i];
//     const t = { ...split(Math.abs(item.seconds)), [key]: Math.max(0, Number(value) || 0) };
//     const total = t.h * 3600 + t.m * 60 + t.s;
//     setItem(i, { minus: isMinus(item), seconds: isMinus(item) ? -total : total });
//   };

//   // perbarui cache supaya pindah tab tidak menampilkan data lama
//   const updateCache = (data) => queryClient.setQueryData(['wheels'],
//     list => list?.map(w => w._id === data._id ? data : w));

//   const save = useMutation({
//     mutationFn: (data) => api.put(`/api/wheels/${wheel._id}`, data),
//     onSuccess: (res, data) => {
//       setSaved(data);
//       updateCache(res.data);
//       notify('Tersimpan', `${data.name} diperbarui`);
//     },
//     onError: (e) => notify('Gagal menyimpan', errorText(e), 'error'),
//   });

//   useEffect(() => {
//     // tunggu request sebelumnya selesai, dan jangan ulangi data yang baru gagal
//     if (!dirty || invalid || save.isPending || (save.isError && save.variables === form)) return;
//     const timer = setTimeout(() => save.mutate(form), 1000);
//     return () => clearTimeout(timer);
//   }, [form, saved, save.isPending]); // eslint-disable-line react-hooks/exhaustive-deps

//   // kalau pindah tab sebelum 1 detik, tetap disimpan
//   const latest = useRef();
//   latest.current = { form, dirty, invalid };
//   useEffect(() => () => {
//     const { form, dirty, invalid } = latest.current;
//     if (dirty && !invalid) api.put(`/api/wheels/${wheel._id}`, form).then(res => updateCache(res.data)).catch(() => {});
//   }, []); // eslint-disable-line react-hooks/exhaustive-deps
//   const remove = useMutation({
//     mutationFn: () => api.delete(`/api/wheels/${wheel._id}`),
//     onSuccess: () => { notify('Terhapus', `${wheel.name} dihapus`); refresh(); },
//     onError: (e) => notify('Gagal menghapus', errorText(e), 'error'),
//   });

//   const spin = async () => {
//     setSpinning(true);
//     setResult('');
//     try {
//       const { data } = await api.post(`/api/wheels/${wheel._id}/spin`);
//       setTimeout(async () => {
//         setResult(data.items[data.index].label);
//         setSpinning(false);
//         notify('Hasil wheel', data.items[data.index].label);
//         // cadangan kalau widget OBS tidak dibuka; server menjamin waktu hanya ditambah sekali
//         if (token) await api.post(`/api/wheels/public/${token}/claim`, { wheelId: data.wheelId, spinId: data.spinId }).catch(() => {});
//         queryClient.invalidateQueries({ queryKey: ['subathon'] });
//       }, data.durationMs + 300);
//     } catch (e) {
//       setSpinning(false);
//       notify('Spin gagal', errorText(e), 'error');
//     }
//   };

//   return (
//     <div className=" space-y-3">
      
//       {/* Header */}
//       <div className="bg-white/30 dark:!bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden">
//         <div className="relative flex items-start justify-between gap-3">
//           <div>
//               <div className="flex items-center gap-3">
//               <div className="bg-blue-600 p-3 rounded-none text-white shadow-lg">
//                   <Disc3 size={20} />
//               </div>
//               <div>
//                   <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
//                       Wheel
//                   </h3>
//               </div>
//           </div>
//           </div>
//         </div>
//       </div>

//       <div className="bg-white/30 dark:!bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden">
//         <label className="block text-[10px] mb-3 font-black uppercase text-slate-400">
//           <div className='!mb-1'>
//             {form.type === 'time' ? 'Wheel Waktu' : 'Wheel Biasa'}
//           </div>
//           <input className={input} value={form.name} maxLength={40} onChange={e => change({ ...form, name: e.target.value })} />
//         </label>

//         {form.items.map((item, i) => (
//           <div key={i} className="flex flex-wrap mb-3 items-end gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
//             <label className="flex-1 min-w-32 text-[10px] font-black text-slate-400">
//               <div className='!mb-1'>
//                 LABEL
//               </div>
//               <input className={input} value={item.label} maxLength={30} onChange={e => setItem(i, { label: e.target.value })} />
//             </label>

//             {form.type === 'time' && (
//               <label className="w-28 text-[10px] font-black text-slate-400">
//                 <div className='mb-1'>JENIS</div>
//                 <select className={input} value={isMinus(item) ? 'minus' : 'plus'}
//                   onChange={e => {
//                     const minus = e.target.value === 'minus';
//                     setItem(i, { minus, seconds: (minus ? -1 : 1) * Math.abs(item.seconds) });
//                   }}>
//                   <option value="plus">Tambah</option>
//                   <option value="minus">Kurang</option>
//                 </select>
//               </label>
//             )}

//             {form.type === 'time' && [['h', 'JAM'], ['m', 'MNT'], ['s', 'DTK']].map(([key, label]) => (
//               <label key={key} className="w-16 text-[10px] font-black text-slate-400">
//                 <div className='mb-1'>
//                   {label}
//                 </div>
//                 <input type="number" min="0" className={input} value={split(Math.abs(item.seconds))[key]} onChange={e => setTime(i, key, e.target.value)} />
//               </label>
//             ))}
//             <label className="w-20 text-[10px] font-black text-slate-400">
//               PELUANG
//               <input type="number" min="1" className={input} value={item.weight} onChange={e => setItem(i, { weight: e.target.value })} />
//             </label>
//             <button type="button" aria-label="Hapus pilihan" disabled={form.items.length <= 2} className="cursor-pointer h-11 w-11 flex-shrink-0 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-transform active:scale-[0.98] disabled:active:scale-100"
//               onClick={() => change({ ...form, items: form.items.filter((_, n) => n !== i) })}>
//               <Trash2 size={16} />
//             </button>
//           </div>
//         ))}

//         <div className="grid grid-cols-2 mt-2 md:grid-cols-3 gap-2.5">
//           <button type="button" disabled={form.items.length >= 16} className={`${boxBtn} bg-blue-600 hover:bg-blue-700`}
//             onClick={() => change({ ...form, items: [...form.items, { label: '', seconds: form.type === 'time' ? 60 : 0, weight: 1 }] })}>
//             <Plus size={16} /> Tambah Pilihan
//           </button>
//           <button type="button" className={`${boxBtn} bg-blue-600 hover:bg-blue-700`} disabled={!dirty || !!invalid || save.isPending} onClick={() => save.mutate(form)}>
//             {save.isPending ? 'Menyimpan...' : dirty ? 'Simpan' : 'Tersimpan'}
//           </button>
//           <button type="button" className={`${boxBtn} col-span-2 md:col-span-1 bg-red-500 hover:bg-red-600`}
//             onClick={() => window.confirm('Hapus wheel ini?') && remove.mutate()}>
//             <Trash2 size={16} /> Hapus
//           </button>
//         </div>
//          <div className="grid grid-cols-2 mt-2 md:grid-cols-2 gap-2.5">
//           <button type="button" className={`${boxBtn} bg-violet-600 hover:bg-violet-700`} onClick={() => setShowStyle(!showStyle)}>
//             <Palette size={16} /> {showStyle ? 'Tutup Pengaturan' : 'Atur Tampilan'}
//           </button>
//           <button type="button" className={`${boxBtn} bg-green-600 hover:bg-green-700`} disabled={dirty || spinning || save.isPending} onClick={spin}>
//             {spinning ? 'Berputar...' : invalid ? 'Lengkapi dulu' : dirty ? 'Menunggu simpan' : 'Spin Sekarang'}
//           </button>
//         </div>

//         {dirty && invalid && <p className="mt-2 text-xs font-bold text-amber-500">Belum tersimpan: {invalid}</p>}

//         {token && (
//           <div className="flex gap-3 items-center mt-3 bg-slate-500/20 p-3">
//             <input readOnly value={obsUrl} className="flex-1 min-w-0 bg-transparent font-mono text-xs font-bold text-blue-500 outline-none" />
//             <button type="button" className={`${btn} bg-blue-600`} onClick={copyObsUrl}>Salin</button>
//           </div>
//         )}
//       </div>


//       {showStyle && <StylePanel items={form.items} style={form.style} onChange={style => change({ ...form, style })} notify={notify} />}
//       {result && <p className="text-center text-sm font-black text-green-500">Hasil: {result}</p>}
//     </div>
//   );
// };

// export const WheelManager = ({ overlayToken: tokenProp }) => {
//   const queryClient = useQueryClient();
//   const [toast, setToast] = useState({ open: false, id: 0 });
//   // id baru setiap notifikasi supaya bar hitung mundur mulai dari awal
//   const notify = (title, message, type = 'success') => setToast({ open: true, id: Date.now(), title, message, type });
//   const { data: profile } = useQuery({
//     queryKey: ['wheelProfile'],
//     queryFn: async () => (await api.get('/api/overlay/settings')).data,
//     enabled: !tokenProp,
//   });
//   const overlayToken = tokenProp || profile?.User?.overlayToken;
//   const { data: wheels = [] } = useQuery({
//     queryKey: ['wheels'],
//     queryFn: async () => (await api.get('/api/wheels')).data,
//   });

//   const create = useMutation({
//     mutationFn: (type) => api.post('/api/wheels', {
//       type,
//       name: type === 'time' ? 'Wheel Waktu' : 'Wheel Tantangan',
//       items: type === 'time' ? TIME_DEFAULT : BASIC_DEFAULT,
//     }),
//     onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['wheels'] }); notify('Berhasil', 'Wheel baru ditambahkan'); },
//     onError: (e) => notify('Gagal menambah wheel', errorText(e), 'error'),
//   });

//   const url = `${window.location.origin}/widget/${overlayToken}/wheel`;

//   const copyUrl = async () => {
//     try {
//       await navigator.clipboard.writeText(url);
//       notify('Tersalin', 'Link overlay wheel disalin');
//     } catch {
//       notify('Gagal menyalin', 'Salin link secara manual', 'error');
//     }
//   };

//   return (
//     <div className="space-y-5">
//       <SaveToast key={toast.id} {...toast} onClose={() => setToast(t => ({ ...t, open: false }))} />
//       {wheels.map(w => <WheelEditor key={w._id} wheel={w} token={overlayToken} notify={notify} />)}
//       <div className="grid grid-cols-2 gap-3 bg-white dark:bg-slate-900 p-4 md:p-6 border border-slate-100 dark:border-slate-800">
//         <button type="button" className={`${btn} bg-blue-600`} disabled={create.isPending} onClick={() => create.mutate('time')}>+ Wheel Waktu</button>
//         <button type="button" className={`${btn} bg-violet-600`} disabled={create.isPending} onClick={() => create.mutate('basic')}>+ Wheel Biasa</button>
//       </div>
//       <div className="bg-white dark:bg-slate-900 p-4 md:p-6 border border-slate-100 dark:border-slate-800 flex gap-3 items-center bg-slate-500/20 p-3">
//         <input readOnly value={url} className="flex-1 bg-transparent font-mono text-xs font-bold text-blue-500 outline-none truncate" />
//         <button type="button" className={`${btn} bg-blue-600`} onClick={copyUrl}>Salin</button>
//       </div>
//       <p className="text-[11px] text-slate-400">Browser Source OBS disarankan 600×700.</p>
//     </div>
//   );
// };

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Disc3, Palette, Plus, Trash2, Upload, X } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import api from '../lib/axiosInstance';
import TriggerEditor from './wheelTriggerEditor';
import TestDonation from './wheelTestDonation';
import SaveToast from './saveToast';
import { DEFAULT_STYLE, getLampStyle, nextRotation, playWinSound, startSpinSound, WheelFace } from './wheelFace';

const input = 'w-full h-11 min-w-0 bg-slate-100 dark:bg-slate-800 p-3 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none';
const btn = 'cursor-pointer px-4 py-3 text-sm font-black text-white disabled:opacity-60 transition-transform active:scale-[0.98] disabled:active:scale-100';
const errorText = (e) => e.response?.data?.message || 'Gagal memproses';

const TIME_DEFAULT = [
  { label: '+30 detik', seconds: 30, weight: 5 },
  { label: '+1 menit', seconds: 60, weight: 3 },
  { label: '+10 menit', seconds: 600, weight: 2 },
  { label: '+1 jam', seconds: 3600, weight: 1 },
];
const BASIC_DEFAULT = [
  { label: 'Nyanyi', seconds: 0, weight: 1 },
  { label: 'Push up', seconds: 0, weight: 1 },
  { label: 'Zonk', seconds: 0, weight: 1 },
];

const split = (s = 0) => ({ h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 });

const SELECTS = [
  ['shape', 'BENTUK', [['circle', 'Bulat'], ['hexagon', 'Segi enam'], ['octagon', 'Segi delapan'], ['gear', 'Bergerigi']]],
  ['frame', 'BINGKAI', [['metal', 'Metalik'], ['solid', 'Polos'], ['neon', 'Neon'], ['none', 'Tanpa bingkai']]],
  ['pointer', 'JARUM', [['arrow', 'Panah'], ['triangle', 'Segitiga'], ['pin', 'Pin']]],
  ['animation', 'ANIMASI PUTAR', [['smooth', 'Halus'], ['bounce', 'Memantul'], ['suspense', 'Menegangkan'], ['steady', 'Santai']]],
  ['tickSound', 'SUARA PUTAR', [['click', 'Klik'], ['wood', 'Kayu'], ['beep', 'Beep'], ['none', 'Mati']]],
  ['winSound', 'SUARA MENANG', [['fanfare', 'Fanfare'], ['bell', 'Lonceng'], ['none', 'Mati']]],
];
const COLOR_FIELDS = [
  ['frameColor', 'BINGKAI'], ['lampColor', 'LAMPU'], ['pointerColor', 'JARUM'],
  ['centerColor', 'TENGAH'], ['centerTextColor', 'TEKS TENGAH'], ['textColor', 'TEKS PILIHAN'],
];
const field = 'block text-[10px] font-black text-slate-400';
const boxBtn = 'cursor-pointer w-full h-11 flex items-center justify-center gap-2 text-sm font-black text-white disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-[0.98] disabled:active:scale-100';

// Angka diketik manual: batas atas langsung diterapkan, batas bawah saat keluar dari kotak
const NumberBox = ({ label, unit, value, min, max, onChange }) => (
  <label className={field}>
    <div className='mb-1'>
      {label}
    </div>
    <div className="flex h-11 bg-slate-100 dark:bg-slate-800">
      <input type="number" min={min} max={max} value={value}
        className="flex-1 min-w-0 bg-transparent px-3 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none"
        onChange={e => onChange(e.target.value === '' ? '' : Math.min(max, Number(e.target.value)))}
        onBlur={() => onChange(Math.max(min, Number(value) || min))} />
      <span className="flex items-center px-3 text-[10px] font-black border-l border-slate-200 dark:border-slate-700">{unit}</span>
    </div>
  </label>
);

const AudioPicker = ({ label, url, loading, onPick, onClear }) => (
  <div className={field}>
    <div className='mb-1'>
      {label}
    </div>
    <div className="flex gap-2">
      <label className={`flex-1 min-w-0 h-11 flex items-center justify-center gap-2 border-2 border-dashed cursor-pointer text-xs font-black hover:border-blue-500 transition-transform active:scale-[0.98] ${
          url ? 'border-green-500 text-green-500' : 'border-slate-300 dark:border-slate-700 text-slate-400'
        }`}>
        <Upload size={14} />
        {loading ? 'Mengupload...' : url ? 'Audio terpasang, klik untuk ganti' : 'Pilih file audio'}
        <input type="file" accept="audio/*" className="hidden" disabled={loading}
          onChange={e => { onPick(e.target.files[0]); e.target.value = ''; }} />
      </label>
      {url && (
        <button type="button" aria-label="Hapus audio" onClick={onClear}
          className="cursor-pointer h-11 w-11 flex-shrink-0 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white transition-transform active:scale-[0.98]">
          <X size={16} />
        </button>
      )}
    </div>
  </div>
);

const StylePanel = ({ items, style, onChange, notify }) => {
  const [rotation, setRotation] = useState(0);
  const [testing, setTesting] = useState(false);
  const [uploading, setUploading] = useState('');
  const spinRef = useRef(null);
  const set = (key, value) => onChange({ ...style, [key]: value });

  // coba animasi dan suara tanpa menambah waktu atau tampil di OBS
  const test = () => {
    const index = Math.floor(Math.random() * items.length);
    setTesting(true);
    setRotation(r => nextRotation(r, items, index));
    const stop = startSpinSound(spinRef, items, style);
    setTimeout(() => { stop(); playWinSound(style); setTesting(false); }, style.duration * 1000);
  };

  const upload = async (key, file) => {
    if (!file) return;
    const body = new FormData();
    body.append('audio', file);
    setUploading(key);
    try {
      const { data } = await api.post('/api/overlay/upload-audio', body, { headers: { 'Content-Type': 'multipart/form-data' } });
      set(key, data.url);
      notify('Audio terpasang', 'Klik Simpan agar perubahan tersimpan');
    } catch (e) {
      notify('Upload gagal', errorText(e), 'error');
    } finally {
      setUploading('');
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 border-t border-slate-100 dark:border-slate-800 pt-4">
      <div className="flex flex-col items-center justify-center gap-4">
        <WheelFace items={items} style={style} rotation={rotation} spinning={testing} spinRef={spinRef} size="min(100%, 520px)" />
        <button type="button" className={`${boxBtn} max-w-[520px] bg-slate-600 hover:bg-slate-500`} disabled={testing} onClick={test}>Coba Animasi & Suara</button>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          {SELECTS.map(([key, label, options]) => (
            <label key={key} className={field}>
              <div className='mb-1'>
                {label}
              </div>
              <select className={input} value={style[key]} onChange={e => set(key, e.target.value)}>
                {options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
              </select>
            </label>
          ))}
        </div>

        <div className={field}>
          WARNA PILIHAN
          <div className="flex flex-wrap gap-2 mt-1">
            {style.colors.map((c, i) => (
              <input key={i} type="color" value={c} className="w-9 h-9 cursor-pointer bg-transparent"
                onChange={e => set('colors', style.colors.map((x, n) => n === i ? e.target.value : x))} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {COLOR_FIELDS.map(([key, label]) => (
            <label key={key} className={field}>
              <div className='mb-1'>
                {label}
              </div>
              <input type="color" value={style[key]} className="block w-full h-9 cursor-pointer bg-transparent" onChange={e => set(key, e.target.value)} />
            </label>
          ))}
        </div>

        <label className={field}>
          <div className='mb-1'>
            LAMPU BINGKAI
          </div>
          <select className={input} value={getLampStyle(style)} disabled={style.frame === 'none'} onChange={e => set('lampStyle', e.target.value)}>
            <option value="dots">Titik berkedip</option>
            <option value="chase">Sambung berputar</option>
            <option value="none">Tanpa lampu</option>
          </select>
        </label>

        <label className={field}>
          <div className='mb-1'>
            TEKS TENGAH (maks. 6 huruf)
          </div>
          <input className={input} maxLength={6} value={style.centerText} onChange={e => set('centerText', e.target.value)} />
        </label>
        <label className={field}>
          <div className='mb-1'>
            GAMBAR TENGAH (URL https, opsional)
          </div>
          <input className={input} value={style.centerImage} placeholder="https://..." onChange={e => set('centerImage', e.target.value)} />
        </label>

        <div className="grid grid-cols-2 gap-2">
          <NumberBox label="LAMA PUTARAN (4-15)" unit="DETIK" min={4} max={15} value={style.duration} onChange={v => set('duration', v)} />
          <NumberBox label="VOLUME (0-100)" unit="%" min={0} max={100} value={style.volume} onChange={v => set('volume', v)} />
        </div>
        
        {[['spinSoundUrl', 'MUSIK SAAT BERPUTAR'], ['winSoundUrl', 'SUARA HASIL SENDIRI']].map(([key, label]) => (
          <AudioPicker key={key} label={label} url={style[key]} loading={uploading === key}
            onPick={file => upload(key, file)} onClear={() => set(key, '')} />
        ))}
      </div>
    </div>
  );
};

// samakan dengan validasi server, supaya data belum lengkap tidak dikirim
const getInvalid = ({ name, type, items, triggers = [] }) => {
  if (!name.trim()) return 'Nama wheel wajib diisi';
  if (items.some(i => !i.label.trim())) return 'Semua label wajib diisi';
  if (triggers.some(t => !(t.amount >= 1000) || !t.spins)) return 'Lengkapi nominal (min. Rp 1.000) dan jumlah spin';
  if (new Set(triggers.map(t => t.amount)).size !== triggers.length) return 'Nominal tidak boleh sama';
  if (type === 'time' && triggers.some(t =>
    (t.mode === 'plus' && !items.some(i => i.seconds > 0)) ||
    (t.mode === 'minus' && !items.some(i => i.seconds < 0))
  )) return 'Belum ada pilihan waktu yang sesuai hasil +/−';
  return '';
};

const WheelEditor = ({ wheel, token, notify }) => {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(() => ({ ...wheel, style: { ...DEFAULT_STYLE, ...wheel.style } }));
  const [showStyle, setShowStyle] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState('');
  const [rotation, setRotation] = useState(0);
  const [animating, setAnimating] = useState(false);
  const wheelRef = useRef(null);
  const obsUrl = `${window.location.origin}/widget/${token}/wheel?wheel=${wheel._id}`;
  const refresh = () => queryClient.invalidateQueries({ queryKey: ['wheels'] });
  const copyObsUrl = () => navigator.clipboard.writeText(obsUrl)
    .then(() => notify('Tersalin', `Link OBS ${wheel.name} disalin`))
    .catch(() => notify('Gagal menyalin', 'Salin link secara manual', 'error'));
  
  const [saved, setSaved] = useState(form);
  const dirty = form !== saved;
  const invalid = getInvalid(form);

  const change = setForm;
  const setItem = (i, patch) => change({ ...form, items: form.items.map((x, n) => n === i ? { ...x, ...patch } : x) });
  const isMinus = (item) => item.minus ?? item.seconds < 0;

  const setTime = (i, key, value) => {
    const item = form.items[i];
    const t = { ...split(Math.abs(item.seconds)), [key]: Math.max(0, Number(value) || 0) };
    const total = t.h * 3600 + t.m * 60 + t.s;
    setItem(i, { minus: isMinus(item), seconds: isMinus(item) ? -total : total });
  };

  // perbarui cache supaya pindah tab tidak menampilkan data lama
  const updateCache = (data) => queryClient.setQueryData(['wheels'],
    list => list?.map(w => w._id === data._id ? data : w));

  const save = useMutation({
    mutationFn: (data) => api.put(`/api/wheels/${wheel._id}`, data),
    onSuccess: (res, data) => {
      setSaved(data);
      updateCache(res.data);
      notify('Tersimpan', `${data.name} diperbarui`);
    },
    onError: (e) => notify('Gagal menyimpan', errorText(e), 'error'),
  });

  useEffect(() => {
    // tunggu request sebelumnya selesai, dan jangan ulangi data yang baru gagal
    if (!dirty || invalid || save.isPending || (save.isError && save.variables === form)) return;
    const timer = setTimeout(() => save.mutate(form), 1000);
    return () => clearTimeout(timer);
  }, [form, saved, save.isPending]); // eslint-disable-line react-hooks/exhaustive-deps

  // kalau pindah tab sebelum 1 detik, tetap disimpan
  const latest = useRef();
  latest.current = { form, dirty, invalid };
  useEffect(() => () => {
    const { form, dirty, invalid } = latest.current;
    if (dirty && !invalid) api.put(`/api/wheels/${wheel._id}`, form).then(res => updateCache(res.data)).catch(() => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const remove = useMutation({
    mutationFn: () => api.delete(`/api/wheels/${wheel._id}`),
    onSuccess: () => { notify('Terhapus', `${wheel.name} dihapus`); refresh(); },
    onError: (e) => notify('Gagal menghapus', errorText(e), 'error'),
  });

  const spin = async () => {
    setSpinning(true);
    setResult('');
    try {
      const { data } = await api.post(`/api/wheels/${wheel._id}/spin`);
      // wheel di dashboard ikut berputar, hasilnya sama dengan yang tampil di OBS
      setRotation(r => nextRotation(r, data.items, data.index));
      setAnimating(true);
      setTimeout(async () => {
        setResult(data.items[data.index].label);
        setSpinning(false);
        setAnimating(false);
        notify('Hasil wheel', data.items[data.index].label);
        // cadangan kalau widget OBS tidak dibuka; server menjamin waktu hanya ditambah sekali
        if (token) await api.post(`/api/wheels/public/${token}/claim`, { wheelId: data.wheelId, spinId: data.spinId }).catch(() => {});
        queryClient.invalidateQueries({ queryKey: ['subathon'] });
      }, data.durationMs + 300);
    } catch (e) {
      setSpinning(false);
      setAnimating(false);
      notify('Spin gagal', errorText(e), 'error');
    }
  };

  const canSpin = !dirty && !invalid && !spinning && !save.isPending;
  const wheelHint = spinning ? 'Berputar...' : invalid ? 'Lengkapi dulu' : dirty || save.isPending ? 'Menunggu simpan' : 'Klik bagian tengah wheel untuk spin';

  return (
    <div className=" space-y-3">
      
      {/* Header */}
      <div className="bg-white/30 dark:!bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden">
        <div className="relative flex items-start justify-between gap-3">
          <div>
              <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-3 rounded-none text-white shadow-lg">
                  <Disc3 size={20} />
              </div>
              <div>
                  <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                      Wheel
                  </h3>
              </div>
          </div>
          </div>
        </div>
      </div>

      <div className="bg-white/30 dark:!bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden">
        <label className="block text-[10px] mb-3 font-black uppercase text-slate-400">
          <div className='!mb-1'>
            {form.type === 'time' ? 'Wheel Waktu' : 'Wheel Biasa'}
          </div>
          <input className={input} value={form.name} maxLength={40} onChange={e => change({ ...form, name: e.target.value })} />
        </label>

        {form.items.map((item, i) => (
          <div key={i} className="flex flex-wrap mb-3 items-end gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <label className="flex-1 min-w-32 text-[10px] font-black text-slate-400">
              <div className='!mb-1'>
                LABEL
              </div>
              <input className={input} value={item.label} maxLength={30} onChange={e => setItem(i, { label: e.target.value })} />
            </label>

            {form.type === 'time' && (
              <label className="w-28 text-[10px] font-black text-slate-400">
                <div className='mb-1'>JENIS</div>
                <select className={input} value={isMinus(item) ? 'minus' : 'plus'}
                  onChange={e => {
                    const minus = e.target.value === 'minus';
                    setItem(i, { minus, seconds: (minus ? -1 : 1) * Math.abs(item.seconds) });
                  }}>
                  <option value="plus">Tambah</option>
                  <option value="minus">Kurang</option>
                </select>
              </label>
            )}

            {form.type === 'time' && [['h', 'JAM'], ['m', 'MNT'], ['s', 'DTK']].map(([key, label]) => (
              <label key={key} className="w-16 text-[10px] font-black text-slate-400">
                <div className='mb-1'>
                  {label}
                </div>
                <input type="number" min="0" className={input} value={split(Math.abs(item.seconds))[key]} onChange={e => setTime(i, key, e.target.value)} />
              </label>
            ))}
            <label className="w-20 text-[10px] font-black text-slate-400">
              PELUANG
              <input type="number" min="1" className={input} value={item.weight} onChange={e => setItem(i, { weight: e.target.value })} />
            </label>
            <button type="button" aria-label="Hapus pilihan" disabled={form.items.length <= 2} className="cursor-pointer h-11 w-11 flex-shrink-0 flex items-center justify-center bg-red-500 hover:bg-red-600 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-transform active:scale-[0.98] disabled:active:scale-100"
              onClick={() => change({ ...form, items: form.items.filter((_, n) => n !== i) })}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}

                <TriggerEditor type={form.type} triggers={form.triggers || []}
          onChange={triggers => change({ ...form, triggers })} />

        <div className="grid grid-cols-3 mt-2 gap-2.5">
          <button type="button" disabled={form.items.length >= 16} className={`${boxBtn} bg-blue-600 hover:bg-blue-700`}
            onClick={() => change({ ...form, items: [...form.items, { label: '', seconds: form.type === 'time' ? 60 : 0, weight: 1 }] })}>
            <Plus size={16} /> Tambah Pilihan
          </button>
          <button type="button" disabled={(form.triggers?.length || 0) >= 10} className={`${boxBtn} bg-amber-500 hover:bg-amber-600`}
            onClick={() => change({ ...form, triggers: [...(form.triggers || []), { amount: '', spins: 1, mode: 'any' }] })}>
            <Plus size={16} /> Tambah Nominal
          </button>
          <button type="button" className={`${boxBtn} bg-slate-600 hover:bg-slate-500`} disabled={!dirty || !!invalid || save.isPending} onClick={() => save.mutate(form)}>
            {save.isPending ? 'Menyimpan...' : dirty ? 'Simpan' : 'Tersimpan'}
          </button>

          <button type="button" className={`${boxBtn} bg-violet-600 hover:bg-violet-700`} onClick={() => setShowStyle(!showStyle)}>
            <Palette size={16} /> {showStyle ? 'Tutup Pengaturan' : 'Atur Tampilan'}
          </button>
          <button type="button" className={`${boxBtn} bg-green-600 hover:bg-green-700`} disabled={dirty || spinning || save.isPending} onClick={spin}>
            {spinning ? 'Berputar...' : invalid ? 'Lengkapi dulu' : dirty ? 'Menunggu simpan' : 'Spin Sekarang'}
          </button>
          <button type="button" className={`${boxBtn} bg-red-500 hover:bg-red-600`}
            onClick={() => window.confirm('Hapus wheel ini?') && remove.mutate()}>
            <Trash2 size={16} /> Hapus
          </button>
        </div>

        {dirty && invalid && <p className="mt-4 text-xs font-bold text-amber-500">Belum tersimpan: {invalid}</p>}

        {token && (
          <div className="flex gap-3 items-center mt-3 bg-slate-500/20 p-3">
            <input readOnly value={obsUrl} className="flex-1 min-w-0 bg-transparent font-mono text-xs font-bold text-blue-500 outline-none" />
            <button type="button" className={`${btn} bg-blue-600`} onClick={copyObsUrl}>Salin</button>
          </div>
        )}
      </div>


      <div className="bg-white/30 dark:!bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 flex flex-col items-center gap-3">
        <div className="relative w-full max-w-[360px]">
          <WheelFace items={form.items} style={form.style} rotation={rotation} spinning={animating} spinRef={wheelRef} size="min(100%, 360px)" />
          <button type="button" aria-label="Spin wheel" title={wheelHint} disabled={!canSpin} onClick={spin}
            className="absolute left-1/2 top-1/2 h-[24%] w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer transition hover:ring-4 hover:ring-white/70 active:scale-95 disabled:cursor-not-allowed disabled:hover:ring-0" />
        </div>
        <p className="text-[11px] font-bold text-slate-400">{wheelHint}</p>
      </div>

      {showStyle && <StylePanel items={form.items} style={form.style} onChange={style => change({ ...form, style })} notify={notify} />}
      {result && <p className="text-center text-sm font-black text-green-500">Hasil: {result}</p>}
    </div>
  );
};

export const WheelManager = ({ overlayToken: tokenProp }) => {
  const queryClient = useQueryClient();
  const [toast, setToast] = useState({ open: false, id: 0 });
  // id baru setiap notifikasi supaya bar hitung mundur mulai dari awal
  const notify = (title, message, type = 'success') => setToast({ open: true, id: Date.now(), title, message, type });
  const { data: profile } = useQuery({
    queryKey: ['wheelProfile'],
    queryFn: async () => (await api.get('/api/overlay/settings')).data,
    enabled: !tokenProp,
  });
  const overlayToken = tokenProp || profile?.User?.overlayToken;
  const { data: wheels = [] } = useQuery({
    queryKey: ['wheels'],
    queryFn: async () => (await api.get('/api/wheels')).data,
  });

  const create = useMutation({
    mutationFn: (type) => api.post('/api/wheels', {
      type,
      name: type === 'time' ? 'Wheel Waktu' : 'Wheel Tantangan',
      items: type === 'time' ? TIME_DEFAULT : BASIC_DEFAULT,
    }),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['wheels'] }); notify('Berhasil', 'Wheel baru ditambahkan'); },
    onError: (e) => notify('Gagal menambah wheel', errorText(e), 'error'),
  });

  const url = `${window.location.origin}/widget/${overlayToken}/wheel`;

  const copyUrl = async () => {
    try {
      await navigator.clipboard.writeText(url);
      notify('Tersalin', 'Link overlay wheel disalin');
    } catch {
      notify('Gagal menyalin', 'Salin link secara manual', 'error');
    }
  };

  return (
    <div className="space-y-5">
      <SaveToast key={toast.id} {...toast} onClose={() => setToast(t => ({ ...t, open: false }))} />
      {wheels.map(w => <WheelEditor key={w._id} wheel={w} token={overlayToken} notify={notify} />)}
      <TestDonation wheels={wheels} notify={notify} />
      <div className="grid grid-cols-2 gap-3 bg-white dark:bg-slate-900 p-4 md:p-6 border border-slate-100 dark:border-slate-800">
        <button type="button" className={`${btn} bg-blue-600`} disabled={create.isPending} onClick={() => create.mutate('time')}>+ Wheel Waktu</button>
        <button type="button" className={`${btn} bg-violet-600`} disabled={create.isPending} onClick={() => create.mutate('basic')}>+ Wheel Biasa</button>
      </div>
      <div className="bg-white dark:bg-slate-900 p-4 md:p-6 border border-slate-100 dark:border-slate-800 flex gap-3 items-center bg-slate-500/20 p-3">
        <input readOnly value={url} className="flex-1 bg-transparent font-mono text-xs font-bold text-blue-500 outline-none truncate" />
        <button type="button" className={`${btn} bg-blue-600`} onClick={copyUrl}>Salin</button>
      </div>
    </div>
  );
};