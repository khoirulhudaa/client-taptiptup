// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
// import * as Ably from 'ably';
// import axios from 'axios';
// import { AnimatePresence, motion } from 'framer-motion';
// import {
//   Check,
//   CheckCircle2,
//   Medal,
//   Pause,
//   Play,
//   Plus,
//   RotateCcw,
//   Save,
//   Target,
//   Trash,
//   Trash2,
//   Vote
// } from 'lucide-react';
// import { useEffect, useRef, useState } from 'react';
// import { createPortal } from 'react-dom';
// import { useDebouncedSave } from '../hooks/useDebouncedSave';
// import { LEADERBOARD_THEMES, LeaderboardCard } from './leaderboardCard';
// import { Miles1, Miles2 } from './milestoneWidget';
// import { Subath1, Subath2 } from './subathonWidget';

// const BASE_URL = 'https://server-taptiptup.web.id';
// const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });
// const fetchProfile = async () => (await axios.get(`${BASE_URL}/api/overlay/settings`, { headers: authHeader() })).data;
// const saveSettings = async (s) => (await axios.put(`${BASE_URL}/api/overlay/settings`, s, { headers: authHeader() })).data;

// // ─── API Calls ────────────────────────────────────────────────────────────────

// const fetchMyPolls  = async () => (await axios.get(`${BASE_URL}/api/polls`, { headers: authHeader() })).data;
// const createPoll    = async (d) => (await axios.post(`${BASE_URL}/api/polls`, d, { headers: authHeader() })).data;
// // const closePoll     = async (id) => 
// const setPollStatus = async ({ id, status }) => (await axios.patch(`${BASE_URL}/api/polls/${id}/status`, { status }, { headers: authHeader() })).data;
// const deletePoll    = async (id) => (await axios.delete(`${BASE_URL}/api/polls/${id}`, { headers: authHeader() })).data;

// const fetchSubathon   = async () => (await axios.get(`${BASE_URL}/api/subathon`, { headers: authHeader() })).data;
// const updateSubConfig = async (d) => (await axios.put(`${BASE_URL}/api/subathon/config`, d, { headers: authHeader() })).data;
// const startSubathon   = async () => (await axios.post(`${BASE_URL}/api/subathon/start`, {}, { headers: authHeader() })).data;
// const pauseSubathon   = async (data) => (await axios.post(`${BASE_URL}/api/subathon/pause`, data, { headers: authHeader() })).data;
// // const pauseSubathon = async () => {
// //   // Hitung currentSeconds yang akurat saat tombol pause ditekan
// //   let correctedSeconds = localTimer.currentSeconds;

// //   if (localTimer.isRunning && localTimer.startedAt) {
// //     const elapsed = Math.floor(
// //       (Date.now() - new Date(localTimer.startedAt).getTime()) / 1000
// //     );
// //     if (localTimer.mode === 'countdown') {
// //       correctedSeconds = Math.max(0, localTimer.currentSeconds - elapsed);
// //     } else {
// //       correctedSeconds = localTimer.currentSeconds + elapsed;
// //     }
// //   }

// //   await fetch('/api/subathon/pause', {
// //     method: 'POST',
// //     headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
// //     body: JSON.stringify({ currentSeconds: correctedSeconds }), // ← kirim nilai akurat
// //   });
// // };
// const resetSubathon   = async () => (await axios.post(`${BASE_URL}/api/subathon/reset`, {}, { headers: authHeader() })).data;
// const addTimeSubathon = async (s) => (await axios.post(`${BASE_URL}/api/subathon/add-time`, { seconds: s }, { headers: authHeader() })).data;

// const fetchMilestones = async () => (await axios.get(`${BASE_URL}/api/milestones`, { headers: authHeader() })).data;
// const saveMilestones  = async (d) => (await axios.put(`${BASE_URL}/api/milestones`, { milestones: d }, { headers: authHeader() })).data;

// // ─── Helpers ──────────────────────────────────────────────────────────────────

// const formatSeconds = (s) => {
//   if (!s && s !== 0) return '00:00:00';
//   const totalSec = Math.max(0, Math.floor(s));
//   const h = Math.floor(totalSec / 3600);
//   const m = Math.floor((totalSec % 3600) / 60);
//   const sec = totalSec % 60;
//   return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
// };


// const InputField = ({ label, ...props }) => (
//   <div className="w-full flex pl-[3px] items-center bg-slate-100 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-none overflow-hidden focus-within:border-blue-500 dark:focus-within:border-blue-500 transition-all shadow-sm">
//     <div className="w-max px-3 py-3 rounded-lg text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap border-r border-slate-200 dark:border-slate-700 bg-slate-200/50 dark:bg-slate-700/50">
//       {label}
//     </div>
//     <input
//       className="flex-1 bg-transparent p-3 h-11.5 pl-3 outline-none font-bold text-sm text-slate-900 dark:text-slate-100"
//       {...props}
//       onChange={e => props.onChange?.(e.target.value)}
//     />
//   </div>
// );

// const PREVIEW_DONORS = [
//   { name: 'Sultan Ganteng', totalAmount: 500000, count: 12 },
//   { name: 'Budi Gacor', totalAmount: 250000, count: 7 },
//   { name: 'Anonymous', totalAmount: 100000, count: 3 },
// ];

// const PERIODS = [
//   { id: 'alltime', label: '⏳ Semua Waktu' },
//   { id: 'today', label: '📅 Hari Ini' },
// ];

// const BOX = 'bg-white dark:bg-slate-900 rounded-none p-6 md:p-6 border border-slate-100 dark:border-slate-800 space-y-5';
// const LABEL = 'text-[10px] font-black text-slate-400 uppercase tracking-widest';
// const choice = (active) =>
//   `cursor-pointer py-3 px-2 rounded-none border-2 text-xs font-black text-slate-700 dark:text-slate-200 transition-all active:scale-[0.99] ${
//     active ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40' : 'border-slate-300 dark:border-slate-700'
//   }`;

// // ─── PollManager ─────────────────────────────────────────────────────────────

// const PollManagerSkeleton = () => (
//   <div className="space-y-5 animate-pulse">
//     <div className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 py-10 text-center">
//       <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-xl mx-auto mb-3" />
//       <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
//     </div>
//     <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//     <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-xl">
//       <div className="h-3 w-40 bg-slate-200 dark:bg-slate-700 rounded mb-3" />
//       <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//     </div>
//   </div>
// );

// const PollSwitch = ({ checked, onChange, disabled }) => (
//   <button
//     type="button"
//     role="switch"
//     aria-checked={checked}
//     onClick={onChange}
//     disabled={disabled}
//     className={`relative inline-flex h-7 w-14 flex-shrink-0 items-center rounded-xl transition-colors duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
//       checked ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-600'
//     }`}
//   >
//     <span
//       className={`inline-block h-5 w-5 transform rounded-xl bg-white shadow-md transition-transform duration-300 ${
//         checked ? 'translate-x-8' : 'translate-x-1'
//       }`}
//     />
//   </button>
// );

// export const PollManager = ({ overlayToken, username }) => {
//   const queryClient = useQueryClient();
//   const [newQuestion, setNewQuestion] = useState('');
//   const [newOptions, setNewOptions] = useState(['', '']);
//   const [showResults, setShowResults] = useState(true);
//   const [showCreate, setShowCreate] = useState(false);
//   const [livePolls, setLivePolls] = useState({});
//   const [pollCopied, setPollCopied] = useState(false);
//   const [pollCopied2, setPollCopied2] = useState(false);

//   const { data: polls = [], isLoading: pollsLoading } = useQuery({
//     queryKey: ['myPolls'],
//     queryFn: fetchMyPolls,
//     refetchInterval: 10000,
//   });

//   // Realtime lewat Ably (server menerbitkan 'poll-updated' ke channel overlayToken)
//   useEffect(() => {
//     if (!overlayToken) return;

//     const ably = new Ably.Realtime({
//       authUrl: `${BASE_URL}/api/overlay/ably-token?token=${overlayToken}`,
//     });
//     const channel = ably.channels.get(overlayToken);

//     channel.subscribe('poll-updated', (message) => {
//       const poll = message.data;
//       // Payload "ditutup" hanya berisi { _id, status } tanpa opsi — jangan timpa data lengkap
//       if (poll?._id && Array.isArray(poll.options)) {
//         setLivePolls(prev => ({ ...prev, [poll._id]: poll }));
//       }
//       queryClient.invalidateQueries({ queryKey: ['myPolls'] });
//     });

//     return () => {
//       channel.unsubscribe();
//       ably.close();
//     };
//   }, [overlayToken, queryClient]);

//   const createMutation = useMutation({
//     mutationFn: createPoll,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ['myPolls'] });
//       setNewQuestion('');
//       setNewOptions(['', '']);
//       setShowCreate(false);
//     },
//     onError: (e) => alert(e.response?.data?.message || 'Gagal membuat poll'),
//   });

//   // ON/OFF poll: status 'active' atau 'closed'
//   const statusMutation = useMutation({
//     mutationFn: setPollStatus,
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: ['myPolls'] }),
//     onError: (e) => alert(e.response?.data?.message || 'Gagal mengubah status poll'),
//   });

//   const deleteMutation = useMutation({
//     mutationFn: deletePoll,
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: ['myPolls'] }),
//   });

//   const addOption = () => setNewOptions(o => [...o, '']);
//   const removeOption = (i) => setNewOptions(o => o.filter((_, idx) => idx !== i));
//   const updateOption = (i, val) => setNewOptions(o => o.map((x, idx) => idx === i ? val : x));

//   const handleCreate = () => {
//     const validOptions = newOptions.filter(o => o.trim());
//     if (!newQuestion.trim()) return alert('Pertanyaan wajib diisi!');
//     if (validOptions.length < 2) return alert('Minimal 2 opsi!');
//     createMutation.mutate({ question: newQuestion, options: validOptions, showResults });
//   };

//   const activePoll = polls.find(p => p.status === 'active');
//   const closedPolls = polls.filter(p => p.status === 'closed');

//   // Matikan poll yang sedang aktif
//   const handleDeactivate = (poll) => {
//     statusMutation.mutate({ id: poll._id, status: 'closed' });
//   };

//   // Hidupkan poll lama (poll aktif lain otomatis dimatikan oleh server)
//   const handleActivate = (poll) => {
//     if (activePoll && !window.confirm('Poll yang sedang aktif akan dinonaktifkan. Lanjutkan?')) return;
//     statusMutation.mutate({ id: poll._id, status: 'active' });
//   };

//   const getPollData = (poll) => livePolls[poll._id] || poll;
//   const getTotalVotes = (poll) => (getPollData(poll).options || []).reduce((s, o) => s + (o.votes || 0), 0);
//   const getPercent = (votes, total) => total === 0 ? 0 : Math.round((votes / total) * 100);

//   if (pollsLoading) return <PollManagerSkeleton />;

//   return (
//     <div className="space-y-5 px-4 md:px-0">
//       {/* Active Poll */}
//       {activePoll ? (
//         <div className="mt-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
//           <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100 dark:border-slate-800 bg-green-50 dark:bg-green-950/30">
//             <div className="flex items-center gap-3">
//               <PollSwitch
//                 checked
//                 onChange={() => handleDeactivate(activePoll)}
//                 disabled={statusMutation.isPending}
//               />
//               <div>
//                 <p className="font-black text-sm text-green-700 dark:text-green-400">Poll Aktif</p>
//                 <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
//                   Tampil di halaman donasi dan widget OBS
//                 </p>
//               </div>
//             </div>
//             <button
//               onClick={() => { if (window.confirm('Hapus poll ini?')) deleteMutation.mutate(activePoll._id); }}
//               className="cursor-pointer active:scale-[0.99] p-1 text-red-400 hover:bg-red-200 dark:hover:bg-red-950/60 rounded-xl transition-all">
//               <Trash2 size={24} />
//             </button>
//           </div>

//           <div className="p-5 space-y-3">
//             <h3 className="font-black text-slate-800 dark:text-slate-100 text-md md:text-lg">{getPollData(activePoll).question}</h3>
//             <div className="space-y-3">
//               {(getPollData(activePoll).options || []).map((opt, i) => {
//                 const total = getTotalVotes(activePoll);
//                 const pct = getPercent(opt.votes, total);
//                 return (
//                   <div key={opt._id || opt.text || i} className="space-y-1.5">
//                     <div className="flex items-center justify-between text-sm">
//                       <span className="font-bold text-slate-700 dark:text-slate-300">{opt.text}</span>
//                       <span className="font-black text-blue-600 dark:text-blue-400">{pct}% <span className="text-slate-400 dark:text-slate-400 font-medium text-xs">({opt.votes} votes)</span></span>
//                     </div>
//                     <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden">
//                       <motion.div
//                         className="h-full bg-blue-500 rounded-xl"
//                         initial={{ width: 0 }}
//                         animate={{ width: `${pct}%` }}
//                         transition={{ duration: 0.5 }}
//                       />
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//             <p className="text-xs text-slate-400 dark:text-slate-400 font-bold">Total: {getTotalVotes(activePoll)} votes</p>
//           </div>
//         </div>
//       ) : (
//         <div className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 py-8 text-center">
//           <p className="text-3xl mb-2">🗳️</p>
//           <p className="font-black text-slate-500 dark:text-slate-400 text-sm">Tidak ada poll aktif</p>
//           <p className="text-xs text-slate-400 dark:text-slate-400 font-medium mt-1">
//             Buat poll baru, atau hidupkan poll dari riwayat di bawah
//           </p>
//         </div>
//       )}

//       {/* Buat Poll Baru */}
//       <button
//         onClick={() => setShowCreate(!showCreate)}
//         className="
//          text-slate-900 dark:text-white 
//           bg-slate-100 dark:bg-white/20
//           -translate-y-[3px] translate-x-[-3px]
//           [box-shadow:4px_6px_0_#f1f5f9]
//           dark:[box-shadow:4px_4px_0_#99a3b1]
//           hover:translate-y-0 hover:translate-x-0
//           hover:bg-slate-200 dark:hover:bg-slate-700
//           border border-slate-300
//           hover:[box-shadow:0_0_0_#f1f5f9]
//           dark:hover:[box-shadow:0_0_0_#94a3b8]
//           active:translate-y-[2px] active:translate-x-[2px]
//           active:[box-shadow:none]
//         active:bg-slate-300 dark:active:bg-slate-800
//         cursor-pointer active:scale-[0.99] w-full py-3 border-2 border-dashed border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 rounded-xl font-black text-sm hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all flex items-center justify-center gap-3">
//         <Plus size={16} /> {showCreate ? 'Batal' : 'Buat Poll Baru'}
//       </button>

//       <AnimatePresence>
//         {showCreate && (
//           <motion.div
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//             className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700 space-y-5">

//             {activePoll && (
//               <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl text-xs font-bold text-amber-700 dark:text-amber-400">
//                 ⚠️ Membuat poll baru akan menonaktifkan poll yang sedang aktif secara otomatis.
//               </div>
//             )}

//             <div className="space-y-2">
//               <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Pertanyaan</label>
//               <InputField
//                 label="Pertanyaan"
//                 value={newQuestion}
//                 onChange={setNewQuestion}
//                 placeholder="Contoh: Mau main game apa malam ini?"
//               />
//             </div>

//             <div className="space-y-3">
//               <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Pilihan Jawaban</label>
//               {newOptions.map((opt, i) => (
//                 <div key={i} className="flex gap-3">
//                   <InputField
//                     label={`Opsi ${i + 1}`}
//                     value={opt}
//                     onChange={val => updateOption(i, val)}
//                     placeholder={`Opsi ${i + 1}`}
//                   />
//                   {newOptions.length > 2 && (
//                     <button onClick={() => removeOption(i)} className="cursor-pointer p-3 text-red-400 hover:text-red-600 transition-colors">
//                       <Trash2 size={15} />
//                     </button>
//                   )}
//                 </div>
//               ))}
//               <button onClick={addOption}
//                 className="cursor-pointer active:scale-[0.99] text-sm font-black text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors flex items-center gap-3.5">
//                 <Plus size={14} /> Tambah Opsi
//               </button>
//             </div>

//             {/* Toggle show results */}
//             <div className="flex items-center justify-between p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
//               <div>
//                 <p className="font-black text-slate-700 dark:text-slate-200 text-sm">Tampilkan Hasil di OBS</p>
//                 <p className="text-[10px] text-slate-400 dark:text-slate-400 font-medium mt-0.5">Persentase vote terlihat live di widget OBS</p>
//               </div>
//               <button
//                 onClick={() => setShowResults(!showResults)}
//                 className={`relative inline-flex h-7 w-14 items-center rounded-xl transition-colors duration-300 cursor-pointer ${showResults ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
//                 <span className={`inline-block h-5 w-5 transform rounded-xl bg-white shadow-md transition-transform duration-300 ${showResults ? 'translate-x-8' : 'translate-x-1'}`} />
//               </button>
//             </div>

//             <button
//               onClick={handleCreate}
//               disabled={createMutation.isPending}
//               className="cursor-pointer active:scale-[0.99] w-full py-3 md:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-70">
//               <Vote size={16} /> {createMutation.isPending ? 'Membuat...' : 'Mulai Poll Sekarang'}
//             </button>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* OBS Widget URL */}
//       {overlayToken && (
//         <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
//           <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest mb-2">Widget URL untuk OBS (420×300px)</p>
//           <div className="flex gap-3">
//             <input readOnly value={`${window.location.origin}/widget/${overlayToken}/poll`}
//               className="flex-1 bg-transparent font-mono text-xs text-blue-600 dark:text-blue-400 font-bold outline-none truncate" />
//             <button onClick={() => {
//                 navigator.clipboard.writeText(`${window.location.origin}/widget/${overlayToken}/poll`);
//                 setPollCopied(true);
//                 setTimeout(() => setPollCopied(false), 2000);
//               }}
//               className={`
//                text-slate-900 dark:text-white 
//                 -translate-y-[3px] translate-x-[-3px]
//                 [box-shadow:4px_6px_0_#f1f5f9]
//                 dark:[box-shadow:4px_4px_0_#99a3b1]
//                 hover:translate-y-0 hover:translate-x-0
//                 border border-slate-300
//                 hover:[box-shadow:0_0_0_#f1f5f9]
//                 dark:hover:[box-shadow:0_0_0_#94a3b8]
//                 active:translate-y-[2px] active:translate-x-[2px]
//                 active:[box-shadow:none]
//               active:bg-slate-300 dark:active:bg-slate-800
//               cursor-pointer active:scale-[0.99] cursor-pointer active:scale-[0.98] px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-3.5 ${pollCopied ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
//               {pollCopied ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Link vote untuk donor — memakai username dari props (sebelumnya tertulis 'USERNAME') */}
//       {overlayToken && username && (
//         <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-950/30 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
//           <div className="min-w-0">
//             <p className="text-[10px] font-black text-blue-400 dark:text-blue-500 uppercase tracking-widest mb-1">
//               Link Vote untuk Donor
//             </p>
//             <input
//               readOnly
//               value={`${window.location.origin}/poll/${username}`}
//               className="w-full bg-transparent font-mono text-xs text-blue-600 dark:text-blue-400 font-bold outline-none truncate"
//             />
//           </div>
//           <div className="flex gap-3 flex-shrink-0">
//             <button
//               onClick={() => {
//                 navigator.clipboard.writeText(`${window.location.origin}/poll/${username}`);
//                 setPollCopied2(true);
//                 setTimeout(() => setPollCopied2(false), 2000);
//               }}
//               className={`
//                text-slate-900 dark:text-white 
//                 -translate-y-[3px] translate-x-[-3px]
//                 [box-shadow:4px_6px_0_#f1f5f9]
//                 dark:[box-shadow:4px_4px_0_#99a3b1]
//                 hover:translate-y-0 hover:translate-x-0
//                 border border-slate-300
//                 hover:[box-shadow:0_0_0_#f1f5f9]
//                 dark:hover:[box-shadow:0_0_0_#94a3b8]
//                 active:translate-y-[2px] active:translate-x-[2px]
//                 active:[box-shadow:none]
//               active:bg-slate-300 dark:active:bg-slate-800
//               cursor-pointer active:scale-[0.99] cursor-pointer active:scale-[0.98] px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-3.5 ${pollCopied2 ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
//               {pollCopied2 ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Riwayat Poll (poll nonaktif — bisa dihidupkan lagi) */}
//       {closedPolls.length > 0 && (
//         <div className="space-y-3">
//           <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest px-1">Riwayat Poll ({closedPolls.length})</p>
//           {closedPolls.slice(0, 5).map((poll, i) => {
//             const data = getPollData(poll);
//             const total = getTotalVotes(poll);
//             const winner = [...(data.options || [])].sort((a, b) => b.votes - a.votes)[0];
//             return (
//               <div key={poll._id || poll.question || i} className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
//                 <div className="flex-1 min-w-0">
//                   <p className="font-black text-slate-700 dark:text-slate-200 text-sm truncate">{data.question}</p>
//                   {winner && (
//                     <p className="text-xs text-slate-400 dark:text-slate-400 font-medium mt-0.5">
//                       🏆 {winner.text} — {getPercent(winner.votes, total)}% ({total} votes total)
//                     </p>
//                   )}
//                 </div>
//                 <div className="flex items-center gap-3 flex-shrink-0">
//                   <span className="hidden md:inline text-[10px] font-black text-slate-400 dark:text-slate-400">Nonaktif</span>
//                   <PollSwitch
//                     checked={false}
//                     onChange={() => handleActivate(poll)}
//                     disabled={statusMutation.isPending}
//                   />
//                   <button onClick={() => { if (window.confirm('Hapus poll ini?')) deleteMutation.mutate(poll._id); }}
//                     className="cursor-pointer p-3 text-red-400 hover:text-red-600 transition-colors">
//                     <Trash2 size={13} />
//                   </button>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// };

// // ─── SubathonManager ──────────────────────────────────────────────────────────


// const MAX_TIERS = 10;
// const CONFIG_KEYS = ['mode', 'initialSeconds', 'autoAddEnabled', 'maxSeconds', 'title', 'durationTiers'];

// const SaveButton = ({ onClick, saved, loading }) => (
//   <button
//     type="button"
//     onClick={onClick}
//     disabled={loading}
//     className={`cursor-pointer w-full py-3.5 rounded-xl font-black text-sm text-white flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-70 ${
//       saved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'
//     }`}
//   >
//     {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
//     {saved ? 'Tersimpan!' : loading ? 'Menyimpan...' : 'Simpan Konfigurasi'}
//   </button>
// );

// const ConfirmModal = ({ open, title, message, confirmLabel, confirmClass, loading, onConfirm, onCancel }) => {
//   // Tombol Esc untuk batal
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => { if (e.key === 'Escape' && !loading) onCancel(); };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [open, loading, onCancel]);

//   // Portal ke body: parent memakai backdrop-blur, sehingga `fixed` di dalamnya tidak menutupi layar penuh
//   return createPortal(
//     <AnimatePresence>
//       {open && (
//         <motion.div
//           className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           onClick={() => !loading && onCancel()}
//         >
//           <motion.div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="confirm-title"
//             className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 shadow-xl"
//             initial={{ scale: 0.95, y: 10 }}
//             animate={{ scale: 1, y: 0 }}
//             exit={{ scale: 0.95, y: 10 }}
//             onClick={(e) => e.stopPropagation()}
//           >
//             <h3 id="confirm-title" className="text-lg font-black text-slate-800 dark:text-slate-100">{title}</h3>
//             <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">{message}</p>

//             <div className="mt-6 grid grid-cols-2 gap-3">
//               {/* autoFocus di Batal, supaya Enter yang tidak sengaja tidak mengeksekusi aksi */}
//               <button
//                 type="button"
//                 autoFocus
//                 onClick={onCancel}
//                 disabled={loading}
//                 className="cursor-pointer py-3 rounded-xl text-sm font-black bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-60"
//               >
//                 Batal
//               </button>
//               <button
//                 type="button"
//                 onClick={onConfirm}
//                 disabled={loading}
//                 className={`cursor-pointer py-3 rounded-xl text-sm font-black text-white disabled:opacity-60 ${confirmClass}`}
//               >
//                 {loading ? 'Memproses...' : confirmLabel}
//               </button>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </AnimatePresence>,
//     document.body
//   );
// };

// export const SubathonManager = ({ overlayToken }) => {
//   const queryClient = useQueryClient();
//   const [localTimer, setLocalTimer] = useState(null);
//   const [confirmAction, setConfirmAction] = useState(null); // 'pause' | 'reset' | null
//   const [displaySeconds, setDisplaySeconds] = useState(0);
//   const [saved, setSaved] = useState(false);
//   const [subCopied, setSubCopied] = useState(false);
//   const intervalRef = useRef(null);
//   const [subTimerColor, setSubTimerColor] = useState('ffffff');
//   const [subBgColor, setSubBgColor] = useState('0f0f19');
//   const [subLabelColor, setSubLabelColor] = useState('ffffff');
//   const [addHours, setAddHours] = useState('');
//   const [addMinutes, setAddMinutes] = useState('');
//   const [pendingAdd, setPendingAdd] = useState(0); // detik yang menunggu konfirmasi, 0 = modal tertutup
//   const manualAdd = Number(addHours) * 3600 + Number(addMinutes) * 60;

//   const dirtyRef = useRef(false); // true = ada perubahan belum disimpan

//   const { data, isLoading } = useQuery({
//     queryKey: ['subathon'],
//     queryFn: fetchSubathon,
//     refetchInterval: 30000,
//   });

//   useEffect(() => {
//     if (data) syncTimer(data);
//   }, [data]);
  
//   useEffect(() => {
//     if (intervalRef.current) clearInterval(intervalRef.current);
//     if (localTimer?.isRunning) {
//       intervalRef.current = setInterval(() => {
//         setDisplaySeconds(s => {
//           if (localTimer.mode === 'countup') {
//             if (localTimer.maxSeconds && s >= localTimer.maxSeconds) return s;
//             return s + 1;
//           }
//           return Math.max(0, s - 1);
//         });
//       }, 1000);
//     }
//     return () => clearInterval(intervalRef.current);
//   }, [localTimer?.isRunning, localTimer?.mode, localTimer?.maxSeconds]);

//   // Di useEffect yang fetch timer / terima socket update
//    const syncTimer = (timerData) => {
//     let correctedSeconds = timerData.liveSeconds;

//     // cadangan kalau server belum mengirim liveSeconds
//     if (correctedSeconds == null) {
//       correctedSeconds = timerData.currentSeconds || 0;
//       if (timerData.isRunning && timerData.startedAt) {
//         const elapsed = Math.max(0, Math.floor((Date.now() - new Date(timerData.startedAt).getTime()) / 1000));
//         correctedSeconds = timerData.mode === 'countdown'
//           ? Math.max(0, correctedSeconds - elapsed)
//           : correctedSeconds + elapsed;
//       }
//     }

//     setLocalTimer(prev => {
//       const next = { ...timerData, currentSeconds: correctedSeconds };
//       if (dirtyRef.current && prev) CONFIG_KEYS.forEach(k => { next[k] = prev[k]; });
//       return next;
//     });
//     setDisplaySeconds(correctedSeconds);
//   };

//    useEffect(() => {
//     if (!overlayToken) return;
//     const ably = new Ably.Realtime({ authUrl: `${BASE_URL}/api/overlay/ably-token?token=${overlayToken}` });
//     const channel = ably.channels.get(overlayToken);
//     channel.subscribe('subathon-updated', (message) => syncTimer(message.data));
//     return () => {
//       channel.unsubscribe();
//       ably.close();
//     };
//   }, [overlayToken]);

//   const upd = (k, v) => {
//     dirtyRef.current = true;
//     markDirty();
//     setLocalTimer(t => ({ ...t, [k]: v }));
//   };

//   const configMutation = useMutation({
//     mutationFn: updateSubConfig,
//     onSuccess: (d) => {
//       dirtyRef.current = false;
//       queryClient.setQueryData(['subathon'], d);
//       setSaved(true);
//       setTimeout(() => setSaved(false), 2000);
//     },
//     onError: (e) => alert(e.response?.data?.message || 'Gagal simpan'),
//   });

//   const startMutation = useMutation({ mutationFn: startSubathon, onSuccess: syncTimer });
//   const pauseMutation = useMutation({ mutationFn: pauseSubathon, onSuccess: syncTimer });
//   const resetMutation = useMutation({ mutationFn: resetSubathon, onSuccess: syncTimer });
//   const addTimeMutation = useMutation({ mutationFn: addTimeSubathon, onSuccess: syncTimer });
//   const handleConfirm = () => {
//     const options = {
//       onSuccess: () => setConfirmAction(null),
//       onError: (e) => alert(e.response?.data?.message || 'Gagal memproses timer'),
//     };

//     if (confirmAction === 'pause') pauseMutation.mutate({ currentSeconds: displaySeconds }, options);
//     if (confirmAction === 'reset') resetMutation.mutate(undefined, options);
//   };

//   const confirmAdd = () => {
//     addTimeMutation.mutate(pendingAdd, {
//       onSuccess: () => {
//         setPendingAdd(0);
//         setAddHours('');
//         setAddMinutes('');
//       },
//       onError: (e) => alert(e.response?.data?.message || 'Gagal menambah waktu'),
//     });
//   };

//   const save = () => {
//     const durationTiers = (localTimer.durationTiers || [])
//       .filter(t => t.amount > 0)
//       .map(t => ({ ...t, hours: t.hours || 0, minutes: t.minutes || 0, seconds: t.seconds || 0 }))
//       .sort((a, b) => a.amount - b.amount);

//     if (new Set(durationTiers.map(t => t.amount)).size !== durationTiers.length)
//       return alert('Nominal tier tidak boleh sama');

//     const { mode, initialSeconds, autoAddEnabled, maxSeconds, title } = localTimer;
//     configMutation.mutate({ mode, initialSeconds, autoAddEnabled, maxSeconds, title, durationTiers });
//   };

//   const markDirty = useDebouncedSave(localTimer, t => {
//     const tiers = t.durationTiers || [];
//     const lengkap = tiers.every(x => x.amount > 0);
//     const unik = new Set(tiers.map(x => x.amount)).size === tiers.length;
//     if (lengkap && unik && t.initialSeconds > 0) save();
//   });

//   if (isLoading || !localTimer) {
//     return (
//       <div className="space-y-5 bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-xl p-4 md:p-6 animate-pulse">
//         {/* Timer Display */}
//         <div className="rounded-xl px-8 py-10 text-center bg-slate-800 dark:bg-slate-700">
//           <div className="h-4 w-32 bg-slate-600 rounded mx-auto mb-4" />
//           <div className="h-16 w-64 bg-slate-600 rounded mx-auto mb-4" />
//           <div className="h-3 w-24 bg-slate-600 rounded mx-auto" />
//           <div className="mt-5 h-2 bg-slate-600/50 rounded-xl overflow-hidden">
//             <div className="h-full w-1/2 bg-slate-500 rounded-xl" />
//           </div>
//         </div>

//         {/* Kontrol */}
//         <div className="grid grid-cols-3 gap-3">
//           {[...Array(3)].map((_, i) => (
//             <div key={i} className="h-14 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           ))}
//         </div>

//         {/* Slider */}
//         <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700 space-y-3">
//           <div className="flex justify-between">
//             <div className="h-3 w-36 bg-slate-200 dark:bg-slate-700 rounded" />
//             <div className="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded" />
//           </div>
//           <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full" />
//         </div>

//         {/* Konfigurasi */}
//         <div className="space-y-5">
//           <div className="h-3 w-32 bg-slate-200 dark:bg-slate-700 rounded" />
//           <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           <div className="grid grid-cols-2 gap-3">
//             <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//             <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//           </div>
//           <div className="h-14 bg-slate-200 dark:bg-slate-700 rounded-xl" />
//         </div>
//       </div>
//     );
//   }

//   const isRunning = localTimer.isRunning;
//   const progressPct = localTimer.initialSeconds > 0
//     ? Math.min(100, (displaySeconds / localTimer.initialSeconds) * 100) : 0;

//   const progressColor = progressPct > 50 ? 'bg-green-500' : progressPct > 20 ? 'bg-amber-500' : 'bg-red-500';

//   return (
//     <div className="space-y-5 bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-xl p-4 md:p-6">
//       {/* Timer Display */}
//       <div className={`rounded-xl px-8 py-10 text-center relative overflow-hidden ${isRunning ? 'bg-blue-600' : 'bg-slate-800 dark:bg-slate-700'}`}>
//         <div className="relative z-10">
//           <p className="text-white/60 text-xs font-black uppercase tracking-widest mb-3">
//             {localTimer.title || 'Subathon Timer'}
//           </p>
//           <div className={`text-4xl md:text-6xl font-black text-white tracking-tight font-mono transition-all ${!isRunning ? 'opacity-60' : ''}`}>
//             {formatSeconds(displaySeconds)}
//           </div>
//           <p className="text-white/50 text-xs font-medium mt-3">
//             {localTimer.mode === 'countdown' ? 'Count-down' : 'Count-up'} ·
//             {isRunning ? <span className="text-green-300"> Berjalan</span> : <span className="text-slate-300"> Berhenti</span>}
//           </p>
//           {localTimer.mode === 'countdown' && (
//             <div className="mt-5 h-2 bg-white/20 rounded-xl overflow-hidden">
//               <motion.div
//                 className={`h-full rounded-xl ${progressColor}`}
//                 animate={{ width: `${progressPct}%` }}
//                 transition={{ duration: 0.5 }}
//               />
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Kontrol Utama */}
//       <div className="grid grid-cols-2 gap-3">
//         <button
//           onClick={() => isRunning ? setConfirmAction('pause') : startMutation.mutate()}
//           disabled={startMutation.isPending || pauseMutation.isPending}
//           className={`
//               text-slate-900 dark:text-white
//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             hover:translate-y-0 hover:translate-x-0
//             border border-slate-300
//             hover:[box-shadow:0_0_0_#f1f5f9]
//             dark:hover:[box-shadow:0_0_0_#94a3b8]
//             active:translate-y-[2px] active:translate-x-[2px]
//             active:[box-shadow:none]
//             active:bg-slate-300 dark:active:bg-slate-800
//             cursor-pointer active:scale-[0.99] flex justify-center md:flex-col items-center gap-1.5 md:gap-3 py-3 md:py-4 rounded-xl font-black text-sm transition-all disabled:opacity-60 ${
//             isRunning ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-green-500 hover:bg-green-600 text-white'
//           }`}>
//           {isRunning ? <Pause size={20} /> : <Play size={20} />}
//           {isRunning ? 'Pause' : 'Start'}
//         </button>
//         <button
//           onClick={() => setConfirmAction('reset')}
//           disabled={resetMutation.isPending}
//           className="
//             text-slate-900 dark:text-white 

//             -translate-y-[3px] translate-x-[-3px]
//             [box-shadow:4px_6px_0_#f1f5f9]
//             dark:[box-shadow:4px_4px_0_#99a3b1]
//             hover:bg-slate-200 dark:hover:bg-slate-700
//             border border-slate-300
//             hover:[box-shadow:0_0_0_#f1f5f9]
//             dark:hover:[box-shadow:0_0_0_#94a3b8]
//             active:translate-y-[2px] active:translate-x-[2px]
//             active:[box-shadow:none]
//             active:bg-slate-300 dark:active:bg-slate-800
//           cursor-pointer active:scale-[0.99] flex justify-center md:flex-col items-center gap-1.5 md:gap-3 py-3 md:py-4 rounded-xl font-black text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all disabled:opacity-60">
//           <RotateCcw size={20} />
//           Reset
//         </button>
//       </div>

//       {/* Tambah waktu manual */}
//       <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700 space-y-4">
//         <div className="flex items-center justify-between">
//           <span className={LABEL}>Tambah Waktu Manual</span>
//           <span className="font-black text-blue-600 dark:text-blue-400 text-sm font-mono">
//             +{formatSeconds(manualAdd)}
//           </span>
//         </div>

//         <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
//           {[1, 3, 5, 10, 12, 24].map((jam) => (
//             <button
//               key={jam}
//               type="button"
//               onClick={() => setPendingAdd(jam * 3600)}
//               className="cursor-pointer py-3 rounded-xl border-2 text-xs font-black transition-all active:scale-[0.97] border-slate-200 dark:border-slate-700 text-slate-600 dark:text-black hover:border-blue-600 hover:bg-[#A5F3FC] hover:!text-black"
//             >
//               +{jam} jam
//             </button>
//           ))}
//         </div>

//         <div className="grid grid-cols-2 gap-3">
//           {[
//             ['Jam', addHours, setAddHours],
//             ['Menit', addMinutes, setAddMinutes],
//           ].map(([label, value, setValue]) => (
//             <InputField
//               key={label}
//               label={label}
//               type="text"
//               inputMode="numeric"
//               maxLength={3}
//               placeholder="0"
//               value={value}
//               onChange={(v) => setValue(v.replace(/\D/g, ''))}
//             />
//           ))}
//         </div>

//         <button
//           type="button"
//           onClick={() => setPendingAdd(manualAdd)}
//           disabled={manualAdd <= 0 || addTimeMutation.isPending}
//           className="cursor-pointer w-full py-3.5 rounded-xl font-black text-sm text-white bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
//         >
//           <Plus size={16} /> Tambah Waktu
//         </button>

//         {localTimer.maxSeconds ? (
//           <p className="text-[10px] text-slate-400 font-bold">Maksimal total {formatSeconds(localTimer.maxSeconds)}.</p>
//         ) : null}
//       </div>

//       {/* Konfigurasi */}
//       <div className="md:bg-white md:dark:bg-slate-900 rounded-xl md:p-6 md:border border-slate-100 dark:border-slate-800 space-y-5">
//         <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Konfigurasi Timer</p>

//         <div className="space-y-1.5">
//           <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Judul Timer</label>
//           <InputField
//             label="Judul Timer"
//             value={localTimer.title || ''}
//             onChange={(v) => upd('title', v)}
//             placeholder="Subathon Timer"
//           />
//         </div>

//         <div className="space-y-2">
//           <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Mode</label>
//           <div className="grid grid-cols-2 gap-3">
//             {[{ id: 'countdown', label: 'Countdown', desc: 'Waktu berkurang' }, { id: 'countup', label: 'Count Up', desc: 'Waktu bertambah' }].map(m => (
//               <button key={m.id} onClick={() => upd('mode', m.id)}
//                 className={`
//                     text-slate-900 dark:text-white
//                   -translate-y-[3px] translate-x-[-3px]
//                   [box-shadow:4px_6px_0_#f1f5f9]
//                   dark:[box-shadow:4px_4px_0_#99a3b1]
//                   hover:translate-y-0 hover:translate-x-0
//                   border border-slate-300
//                   hover:[box-shadow:0_0_0_#f1f5f9]
//                   dark:hover:[box-shadow:0_0_0_#94a3b8]
//                   active:translate-y-[2px] active:translate-x-[2px]
//                   active:[box-shadow:none]
//                   active:bg-slate-300 dark:active:bg-slate-800
//                   cursor-pointer active:scale-[0.99] p-3 rounded-xl border-2 text-left font-black text-xs transition-all ${
//                   localTimer.mode === m.id
//                     ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
//                     : 'border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
//                 }`}>
//                 {m.label}<br/><span className="font-medium text-[10px] text-slate-400 dark:text-slate-400">{m.desc}</span>
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="grid md:grid-cols-2 gap-3">
//           <div className="space-y-1.5">
//             <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Durasi (dtk)</label>
//             <InputField
//               label="Durasi (dtk)"
//               type="number"
//               value={localTimer.initialSeconds}
//               onChange={val => upd('initialSeconds', Number(val))}
//             />
//             <p className="text-[10px] text-slate-400 dark:text-slate-400">{formatSeconds(localTimer.initialSeconds)}</p>
//           </div>
//           <div className="space-y-1.5">
//             <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Batas Maks (kosong=∞)</label>
//             <InputField
//               label="Batas Maks"
//               type="number"
//               value={localTimer.maxSeconds ?? ''}
//               placeholder="∞"
//               onChange={val => upd('maxSeconds', val === '' ? null : Number(val))}
//             />
//             {localTimer.maxSeconds && <p className="text-[10px] text-slate-400 dark:text-slate-400">{formatSeconds(localTimer.maxSeconds)}</p>}
//           </div>
//         </div>

//         <SaveButton onClick={save} saved={saved} loading={configMutation.isPending} />

//         <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="font-black text-slate-700 dark:text-slate-200 text-sm">Tambah Waktu per Dukungan</p>
//               <p className="text-[11px] text-slate-400 dark:text-slate-400 font-medium mt-0.5">Waktu otomatis bertambah</p>
//             </div>
//             <button
//               onClick={() => upd('autoAddEnabled', !localTimer.autoAddEnabled)}
//               className={`relative inline-flex h-7 w-14 items-center rounded-xl transition-colors duration-300 cursor-pointer ${localTimer.autoAddEnabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
//               <span className={`inline-block h-5 w-5 transform rounded-xl bg-white shadow-md transition-transform duration-300 ${localTimer.autoAddEnabled ? 'translate-x-8' : 'translate-x-1'}`} />
//             </button>
//           </div>

//           {localTimer.autoAddEnabled && (
//             <TierGrid
//               tiers={localTimer.durationTiers || []}
//               onChange={(tiers) => upd('durationTiers', tiers)}
//             />
//           )}

//           <button
//             type="button"
//             onClick={save}
//             disabled={configMutation.isPending}
//             className={`cursor-pointer w-full py-3.5 rounded-xl font-black text-sm text-white flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-70 ${
//               saved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'
//             }`}
//           >
//             {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
//             {saved ? 'Tersimpan!' : configMutation.isPending ? 'Menyimpan...' : 'Simpan Konfigurasi'}
//           </button>
//         </div>

//         {overlayToken && (
//           <div className="md:mt-0 mt-8 rounded-xl space-y-3">
//             <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Widget URL OBS</p>

//             {/* Color pickers */}
//             <div className="grid grid-cols-1 md:flex gap-3 w-full">
//               {[
//                 { label: 'Timer', value: subTimerColor, onChange: setSubTimerColor, default: 'ffffff' },
//                 { label: 'Overlay', value: subBgColor, onChange: setSubBgColor, default: '0f0f19' },
//                 { label: 'Label', value: subLabelColor, onChange: setSubLabelColor, default: 'ffffff' },
//               ].map(({ label, value, onChange, default: def }) => (
//                 <div key={label} className="w-full md:w-max flex items-center md:mb-0 mb-2.5 gap-3 px-3 py-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
//                   <input
//                     type="color"
//                     value={`#${value}`}
//                     onChange={e => onChange(e.target.value.replace('#', ''))}
//                     className="w-7 h-6 rounded cursor-pointer border-0 bg-transparent flex-shrink-0"
//                   />
//                   <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex-1">#{value}</span>
//                   <span className="text-[10px] ml-5 font-black text-slate-400 dark:text-slate-400 uppercase whitespace-nowrap">{label}</span>
//                   {/* <button onClick={() => onChange(def)} className="text-[10px] font-black text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-all flex-shrink-0">↺</button> */}
//                 </div>
//               ))}
//             </div>

//             {/* ─── PREVIEW SUBATHON ─── */}
//             <div className="space-y-2 md:mt-5.5 mt-2">
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//               {[
//                   {
//                     key: 'subath1',
//                     label: 'Subath 1',
//                     Component: Subath1,
//                     scale: 'scale-[1.16] md:scale-[1]',  // ← custom scale
//                     props: {
//                       timer: { ...localTimer, title: localTimer.title || 'Subathon Timer' },
//                       displaySeconds,
//                       timerColor: subTimerColor,
//                       bgColor: subBgColor,
//                       labelColor: subLabelColor
//                     }
//                   },
//                   {
//                     key: 'subath2',
//                     label: 'Subath 2',
//                     Component: Subath2,
//                     scale: 'scale-[0.93] md:scale-[1]',    // ← scale lama
//                     props: {
//                       displaySeconds,
//                       isRunning: localTimer.isRunning,
//                       timerColor: subTimerColor,
//                       bgColor: subBgColor,
//                       labelColor: subLabelColor
//                     }
//                   },
//                 ].map(({ key, label, Component, props, scale }) => (
//                   <div key={key} className="space-y-1">
//                     <p className="text-[10px] mb-2.5 font-black text-slate-400 uppercase tracking-widest text-left">{label}</p>
//                     <div className="bg-slate-500/20 md:min-h-[250px] py-10 rounded-xl overflow-hidden relative flex justify-center items-center">
//                       <div className={`flex justify-center items-center ${scale}`}>
//                         <Component {...props} />
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//             {/* ─── END PREVIEW ─── */}
            
//             <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
//               {['subath1', 'subath2'].map(t => (
//                 <div key={t} className="w-full justify-between flex gap-3 items-center bg-slate-500/20 px-3 p-3 rounded-xl">
//                   <div className='flex items-center w-full'>
//                     <span className="text-[12px] font-black text-slate-400 w-14 flex-shrink-0">{t === 'subath1' ? 'Subath 1' : 'Subath 2'}</span>
//                     <input readOnly
//                       value={`${window.location.origin}/widget/${overlayToken}/subathon?theme=${t}&timercolor=${subTimerColor}&bgcolor=${subBgColor}&labelcolor=${subLabelColor}`}
//                       className="flex-1 max-w-[70%] truncate bg-transparent font-mono text-[12px] text-blue-600 dark:text-blue-400 font-bold outline-none" />
//                   </div>
//                   <button
//                     onClick={() => {
//                       navigator.clipboard.writeText(`${window.location.origin}/widget/${overlayToken}/subathon?theme=${t}&timercolor=${subTimerColor}&bgcolor=${subBgColor}&labelcolor=${subLabelColor}`);
//                       setSubCopied(prev => ({ ...prev, [t]: true }));
//                       setTimeout(() => setSubCopied(prev => ({ ...prev, [t]: false })), 500);
//                     }}
//                     className={`
//                         text-slate-900 dark:text-white
//                         -translate-y-[3px] translate-x-[-3px]
//                         [box-shadow:4px_6px_0_#f1f5f9]
//                         dark:[box-shadow:4px_4px_0_#99a3b1]
//                         hover:translate-y-0 hover:translate-x-0
//                         border border-slate-300
//                         hover:[box-shadow:0_0_0_#f1f5f9]
//                         dark:hover:[box-shadow:0_0_0_#94a3b8]
//                         active:translate-y-[2px] active:translate-x-[2px]
//                         active:[box-shadow:none]
//                         active:bg-slate-300 dark:active:bg-slate-800
//                       cursor-pointer active:scale-[0.98] px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-3.5 flex-shrink-0 ${
//                       subCopied[t] ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
//                     }`}>
//                     {subCopied[t] ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>

//       <ConfirmModal
//         open={confirmAction !== null}
//         title={confirmAction === 'reset' ? 'Reset timer?' : 'Pause timer?'}
//         message={
//           confirmAction === 'reset'
//             ? `Timer akan berhenti dan kembali ke ${formatSeconds(data?.initialSeconds)}. Waktu yang sudah terkumpul akan hilang.`
//             : 'Timer akan berhenti, dan dukungan yang masuk selama pause tidak menambah waktu.'
//         }
//         confirmLabel={confirmAction === 'reset' ? 'Ya, Reset' : 'Ya, Pause'}
//         confirmClass={confirmAction === 'reset' ? 'bg-red-500 hover:bg-red-600' : 'bg-amber-500 hover:bg-amber-600'}
//         loading={pauseMutation.isPending || resetMutation.isPending}
//         onConfirm={handleConfirm}
//         onCancel={() => setConfirmAction(null)}
//       />

//       <ConfirmModal
//         open={pendingAdd > 0}
//         title="Tambah waktu?"
//         message={`Tambah ${formatSeconds(pendingAdd)} ke timer. Perkiraan total menjadi ${formatSeconds(
//           localTimer.maxSeconds
//             ? Math.min(displaySeconds + pendingAdd, localTimer.maxSeconds)
//             : displaySeconds + pendingAdd
//         )}.`}
//         confirmLabel="Ya, Tambah"
//         confirmClass="bg-blue-600 hover:bg-blue-700"
//         loading={addTimeMutation.isPending}
//         onConfirm={confirmAdd}
//         onCancel={() => setPendingAdd(0)}
//       />
//     </div>
//   );
// };

// // ─── LeaderboardSettings ──────────────────────────────────────────────────────

// export const LeaderboardSettings = ({ overlayToken }) => {
//   const queryClient = useQueryClient();
//   const [local, setLocal] = useState(null);
//   // const [lbTheme, setLbTheme] = useState('default');
//   const [saved, setSaved] = useState(false);
//   const [copied, setCopied] = useState(false);

//   const { data, isLoading } = useQuery({ queryKey: ['profile'], queryFn: fetchProfile });

//   useEffect(() => {
//     if (data && !local) {
//       const s = data.settings || data.overlaySetting || {};
//       setLocal({
//         leaderboardShowAmount: s.leaderboardShowAmount !== false,
//         leaderboardLimit: s.leaderboardLimit || 10,
//         leaderboardPeriod: s.leaderboardPeriod || 'alltime',
//         leaderboardTheme: s.leaderboardTheme || 'default',
//         leaderboardTitle: s.leaderboardTitle || '',
//       });
//     }
//   }, [data]);

//   const saveMutation = useMutation({
//     mutationFn: saveSettings,
//     onSuccess: (_, sent) => {
//       queryClient.setQueryData(['profile'], old => old && ({
//         ...old,
//         settings: { ...old.settings, ...sent },
//         overlaySetting: { ...old.overlaySetting, ...sent },
//       }));
//       queryClient.invalidateQueries({ queryKey: ['profile'] });
//       setSaved(true);
//       setTimeout(() => setSaved(false), 2000);
//     },
//     onError: (e) => alert(e.response?.data?.message || 'Gagal simpan'),
//   });

//   const markDirty = useDebouncedSave(local, v => saveMutation.mutate(v));
//   const upd = (k, v) => { markDirty(); setLocal(s => ({ ...s, [k]: v })); };

//   if (isLoading || !local) {
//     return (
//       <div className="space-y-5 animate-pulse">
//         {[20, 64, 48].map((h) => (
//           <div key={h} className="bg-slate-200 dark:bg-slate-800 rounded-none" style={{ height: h * 4 }} />
//         ))}
//       </div>
//     );
//   }

//   const lbUrl = `${window.location.origin}/widget/${overlayToken}/leaderboard`;

//   const copy = () => {
//     navigator.clipboard.writeText(lbUrl);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1500);
//   };

//   return (
//     <div className="space-y-5">

//       <div className="bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden !mb-5">
//         <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%)' }} />
//         <div className="relative flex items-start justify-between gap-3">
//           <div>
//             <div className="flex items-center gap-3">
//               <div className="bg-blue-600 p-3 flex justify-center items-center rounded-none text-white shadow-lg">
//                   <Medal size={20} className='relative left-[0.5px] top-[0.8px]' />
//               </div>
//               <div>
//                   <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
//                       Leaderboard
//                   </h3>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className={BOX}>
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
//           {Object.entries(LEADERBOARD_THEMES).map(([id, t]) => (
//             <button key={id} type="button" onClick={() => upd('leaderboardTheme', id)} className="flex flex-col gap-2 text-left cursor-pointer min-w-0">
//               {/* <span className={LABEL}>{t.label}</span> */}
//                 <div className={`relative flex-1 w-full flex justify-center items-stretch px-0 pt-4 pb-5 ${local.leaderboardTheme === id ? 'border-2 border-[#A5F3FC]' : 'border-2 border-slate-500 dark:border-slate-700'}`}>
//                 {local.leaderboardTheme === id && (
//                   <span className="pointer-events-none absolute right-0 top-0 z-20 flex h-6 w-6 items-center justify-center bg-emerald-500 text-white shadow-md">
//                     <Check size={14} strokeWidth={3} />
//                   </span>
//                 )}
//                 <LeaderboardCard
//                   theme={id}
//                   title={local.leaderboardTitle}
//                   showAmount={local.leaderboardShowAmount}
//                   donors={PREVIEW_DONORS}
//                 />
//               </div>
//             </button>
//           ))}
//         </div>
//       </div>

//       <div className={BOX}>
//         <label className="block space-y-2">
//           <span className={LABEL}>Judul</span>
//           <input
//             value={local.leaderboardTitle}
//             onChange={(e) => upd('leaderboardTitle', e.target.value)}
//             placeholder="Leaderboard Donatur"
//             className="w-full p-3 rounded-none bg-slate-100 dark:bg-slate-800 outline-none font-bold text-sm text-slate-900 dark:text-slate-100"
//           />
//         </label>

//         <div className="space-y-2">
//           <span className={LABEL}>Periode</span>
//           <div className="grid grid-cols-2 gap-3">
//             {PERIODS.map((p) => (
//               <button key={p.id} type="button" onClick={() => upd('leaderboardPeriod', p.id)} className={choice(local.leaderboardPeriod === p.id)}>
//                 {p.label}
//               </button>
//             ))}
//           </div>
//         </div>

//         <label className="block space-y-2">
//           <span className={LABEL}>Jumlah donatur: Top {local.leaderboardLimit}</span>
//           <input
//             type="range" min={3} max={20} value={local.leaderboardLimit}
//             onChange={(e) => upd('leaderboardLimit', Number(e.target.value))}
//             className="w-full accent-blue-600"
//           />
//         </label>

//         <label className="flex items-center justify-between cursor-pointer">
//           <span className="font-black text-sm text-slate-700 dark:text-slate-200">Tampilkan nominal dukungan</span>
//           <input
//             type="checkbox" checked={local.leaderboardShowAmount}
//             onChange={(e) => upd('leaderboardShowAmount', e.target.checked)}
//             className="w-5 h-5 accent-blue-600"
//           />
//         </label>

//         {overlayToken && (
//           <div className="space-y-2">
//             <span className={LABEL}>URL widget OBS</span>
//             <div className="flex gap-3">
//               <input readOnly value={lbUrl} className="flex-1 bg-transparent font-mono text-xs text-blue-600 dark:text-blue-400 font-bold outline-none truncate" />
//               <button type="button" onClick={copy} className={`cursor-pointer px-4 py-3 rounded-none text-xs font-black text-white ${copied ? 'bg-green-500' : 'bg-blue-600'}`}>
//                 {copied ? 'Tersalin!' : 'Salin'}
//               </button>
//             </div>
//           </div>
//         )}

//         <button
//           type="button"
//           onClick={() => saveMutation.mutate(local)}
//           disabled={saveMutation.isPending}
//           className={`cursor-pointer w-full py-3 rounded-none font-black text-sm text-white flex items-center justify-center gap-3 disabled:opacity-70 ${saved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'}`}
//         >
//           {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
//           {saved ? 'Tersimpan!' : saveMutation.isPending ? 'Menyimpan...' : 'Simpan Pengaturan Leaderboard'}
//         </button>
//       </div>
//     </div>
//   );
// };

// const TierGrid = ({ tiers, onChange }) => {
//   const update = (i, key, val) =>
//     onChange(tiers.map((t, idx) => idx === i ? { ...t, [key]: val === '' ? null : Number(val) } : t));
//   const remove = (i) => onChange(tiers.filter((_, idx) => idx !== i));
//   // const add = () => onChange([...tiers, { amount: null, hours: 0, minutes: 1, seconds: 0 }]);
//   const add = () => {
//     if (list.length >= 4) return;
//     markDirty();
//     setLocal([...list, { title: '', targetAmount: 1000000, order: list.length, period: 'alltime' }]);
//   };
//   const input = 'w-full min-w-0 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none focus:border-blue-500';

//   return (
//     <div className="space-y-3">
//       <div className="flex justify-between items-center">
//         <p className="font-black text-sm text-slate-700 dark:text-slate-200">Tier Durasi</p>
//         <span className="text-xs font-black text-slate-400">{tiers.length}/{MAX_TIERS}</span>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//         {tiers.map((t, i) => (
//           <div key={i} className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6 space-y-3 shadow-sm">
//             <div className="flex justify-between items-center">
//               <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tier {i + 1}</span>
//               <button type="button" onClick={() => remove(i)} className="flex items-center cursor-pointer text-red-400 hover:text-red-600" title="Hapus tier">
//                 <span className='text-sm text-red-400 relative top-[-0.5px] mr-1'>hapus</span>
//                 <Trash size={16} className='text-red-400' />
//               </button>
//             </div>

//             <label className="block space-y-1">
//               <span className="text-[10px] font-black text-slate-400">NOMINAL (Rp)</span>
//               <input type="number" min="1" value={t.amount ?? ''} placeholder="5000"
//                 onChange={e => update(i, 'amount', e.target.value)} className={input} />
//             </label>

//             <div className="grid grid-cols-3 gap-2">
//               {[['hours', 'JAM'], ['minutes', 'MNT'], ['seconds', 'DTK']].map(([key, label]) => (
//                 <label key={key} className="block space-y-1 min-w-0">
//                   <span className="text-[10px] font-black text-slate-400">{label}</span>
//                   <input type="number" min="0" value={t[key] ?? ''} placeholder="0"
//                     onChange={e => update(i, key, e.target.value)} className={input} />
//                 </label>
//               ))}
//             </div>

//             <div className="rounded-lg bg-green-100 dark:bg-green-900/40 py-2 text-center font-mono text-sm font-black text-green-700 dark:text-green-300">
//               +{formatSeconds((t.hours || 0) * 3600 + (t.minutes || 0) * 60 + (t.seconds || 0))}
//             </div>
//           </div>
//         ))}

//         {tiers.length < MAX_TIERS && (
//           <button type="button" onClick={add}
//             className="cursor-pointer min-h-40 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center gap-2 text-sm font-black text-slate-400 hover:text-blue-500 hover:border-blue-400">
//             <Plus size={20} /> Tambah Tier
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// // ─── MilestonesManager ────────────────────────────────────────────────────────

// // Tambah konstanta preset di luar komponen
// const COLOR_PRESETS = [
//   { label: 'Default',    color: '6366f1', bgcolor: '0f0f19', textcolor: 'ffffff' },
//   { label: 'Gold',       color: 'f59e0b', bgcolor: '12100a', textcolor: 'fde68a' },
//   { label: 'Cyan Neon',  color: '06b6d4', bgcolor: '020f14', textcolor: '00f5ff' },
//   { label: 'Merah Gelap', color: 'ef4444', bgcolor: '1a0a0a', textcolor: 'ffffff' },
//   { label: 'Hijau',      color: '10b981', bgcolor: '011a10', textcolor: 'a7f3d0' },
//   { label: 'Oranye',     color: 'f97316', bgcolor: '1a0d00', textcolor: 'ffedd5' },
//   { label: 'Pink',       color: 'ec4899', bgcolor: '1a0011', textcolor: 'fce7f3' },
//   { label: 'Putih Bersih', color: 'e2e8f0', bgcolor: 'ffffff', textcolor: '1e293b' },
// ];

// export const MilestonesManager = ({ overlayToken }) => {
//   const queryClient = useQueryClient();
//   const { data: raw, isLoading } = useQuery({ queryKey: ['milestones'], queryFn: fetchMilestones });
//   const [local, setLocal] = useState(null);
//   const [mlCopied, setMlCopied] = useState(false);
//   const [mlTextcolor, setMlTextcolor] = useState('ffffff');
//   const [mlColor, setMlColor] = useState('6366f1'); 
//   const [mlBgcolor, setMlBgcolor] = useState('0f0f19'); 

//   const [previewTotals, setPreviewTotals] = useState({});

//   useEffect(() => {
//     if (raw && !local) {
//       const today = new Date().toISOString().slice(0, 10);
//       const normalized = (Array.isArray(raw) ? raw : []).map(m => {
//         if (!m.period || m.period === '') {
//           return { ...m, period: 'since', periodSince: m.periodSince || today };
//         }
//         return m;
//       });
//       setLocal(normalized);
//     }
//   }, [raw]);

//   const mutation = useMutation({
//     mutationFn: saveMilestones,
//     onSuccess: (saved) => queryClient.setQueryData(['milestones'], saved),
//     onError: (e) => alert(e.response?.data?.message || 'Gagal simpan'),
//   });

//   const list = local || [];
//   const markDirty = useDebouncedSave(local, v => {
//     // tunggu sampai judul dan target terisi
//     if (v.every(m => m.title?.trim() && m.targetAmount > 0)) mutation.mutate(v);
//   });
//   const add = () => { markDirty(); setLocal([...list, { title: '', targetAmount: 1000000, order: list.length, period: 'alltime' }]); };
//   const remove = (i) => { markDirty(); setLocal(list.filter((_, idx) => idx !== i)); };
//   const upd = (i, key, val) => { markDirty(); setLocal(prev => prev.map((m, idx) => idx === i ? { ...m, [key]: val } : m)); };
  
//   const fetchPreviewTotal = async (period, periodSince) => {
//     const key = period === 'since' && periodSince ? `since::${periodSince}` : (period || 'alltime');
//     if (previewTotals[key] !== undefined) return;
//     try {
//       const res = await axios.get(`${BASE_URL}/api/milestones/total`, {
//         headers: authHeader(),
//         params: { period, ...(periodSince ? { periodSince } : {}) }
//       });
//       setPreviewTotals(prev => ({ ...prev, [key]: res.data.total }));
//     } catch {}
//   };

//   useEffect(() => {
//     list.forEach(m => fetchPreviewTotal(m.period || 'alltime', m.periodSince));
//     fetchPreviewTotal('alltime');
//   }, [list]);

//   if (isLoading) return (
//     <div className="space-y-5 animate-pulse">
//       <div className="bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6">
//         <div className="flex items-center gap-3">
//           <div className="w-11 h-11 bg-slate-200 dark:bg-slate-700 rounded-none" />
//           <div className="h-5 w-28 bg-slate-200 dark:bg-slate-700 rounded" />
//         </div>
//       </div>
//       {[...Array(2)].map((_, i) => (
//         <div key={i} className="bg-white dark:bg-slate-900 rounded-none p-5 border border-slate-100 dark:border-slate-800 space-y-3">
//           <div className="flex justify-between">
//             <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
//             <div className="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-none" />
//           </div>
//           <div className="grid grid-cols-2 gap-3">
//             <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-none" />
//             <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-none" />
//           </div>
//           <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-none" />
//         </div>
//       ))}
//       <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-none" />
//     </div>
//   );

//   return (
//     <div className="space-y-5">
//       <div className="space-y-3">
//         {list.length === 0 && (
//           <div className="rounded-none border-2 border-dashed border-slate-200 dark:border-slate-700 py-10 text-center">
//             <p className="text-3xl mb-2">🎯</p>
//             <p className="font-black text-slate-500 dark:text-slate-400 text-sm">Belum ada milestone</p>
//             <p className="text-xs text-slate-400 dark:text-slate-400 font-medium mt-1">Tambah target dukungan untuk ditampilkan ke donor</p>
//           </div>
//         )}

//         <div className="bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden !mb-5">
//           <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%)' }} />
//           <div className="relative flex items-start justify-between gap-3">
//             <div>
//               <div className="flex items-center gap-3">
//                 <div className="bg-blue-600 p-3 flex justify-center items-center rounded-none text-white shadow-lg">
//                     <Target size={20} className='relative left-[0.5px] top-[0.8px]' />
//                 </div>
//                 <div>
//                     <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
//                         Milestone
//                     </h3>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {list.map((m, i) => (
//           <div key={`milestone-${m._id || ''}-${i}`} className="bg-white dark:bg-slate-900 rounded-none p-6 py-2 md:p-5 md:py-5 border border-slate-100 dark:border-slate-800 space-y-3">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//               <div className="space-y-1.5">
//                 <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Judul</label>
//                 <InputField
//                   label="Judul"
//                   value={m.title}
//                   onChange={val => upd(i, 'title', val)}
//                   placeholder="contoh: Beli mic baru!"
//                 />
//               </div>
//               <div className="space-y-1.5">
//                 <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Target (Rp)</label>
//                 <InputField
//                   label="Target (Rp)"
//                   type="number"
//                   value={m.targetAmount}
//                   onChange={val => upd(i, 'targetAmount', Number(val))}
//                 />
//               </div>
//               <div className="space-y-1.5 md:col-span-2">
//                 <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">
//                   Sejak Tanggal
//                 </p>
//                 <div className="flex gap-3 items-center">
//                   <div className="
//                    text-slate-900 dark:text-white 
//                   -translate-y-[3px] translate-x-[-3px]
//                   [box-shadow:4px_6px_0_#f1f5f9]
//                   dark:[box-shadow:4px_4px_0_#99a3b1]
//                   hover:translate-y-0 hover:translate-x-0
//                   border border-slate-300
//                   hover:[box-shadow:0_0_0_#f1f5f9]
//                   dark:hover:[box-shadow:0_0_0_#94a3b8]
//                   active:translate-y-[2px] active:translate-x-[2px]
//                   active:[box-shadow:none]
//                 active:bg-slate-300 dark:active:bg-slate-800
//                   flex-1 flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 h-[44px] rounded-none">
//                     <input
//                       type="date"
//                       value={m.periodSince ? m.periodSince.slice(0, 10) : ''}
//                       max={new Date().toISOString().slice(0, 10)}
//                       onClick={e => e.target.showPicker?.()}
//                       onChange={e => {
//                         upd(i, 'periodSince', e.target.value || null);
//                         upd(i, 'period', 'since');
//                       }}
//                       className="flex-1 bg-transparent font-bold text-sm outline-none text-slate-800 dark:text-slate-100"
//                     />
//                     {m.periodSince && (
//                       <button
//                         type="button"
//                         onClick={() => {
//                           upd(i, 'periodSince', null);
//                           upd(i, 'period', 'alltime');
//                         }}
//                         className="
//                         cursor-pointer flex-shrink-0 text-slate-400 hover:text-red-400 transition-all"
//                       >
//                         <Trash2 size={16} />
//                       </button>
//                     )}
//                   </div>
//                   <button
//                     onClick={() => remove(i)}
//                     className="
//                       text-slate-900 dark:text-white 
//                       -translate-y-[3px] translate-x-[-3px]
//                       [box-shadow:4px_6px_0_#f1f5f9]
//                       dark:[box-shadow:4px_4px_0_#99a3b1]
//                       hover:translate-y-0 hover:translate-x-0
//                       border border-slate-300
//                       hover:[box-shadow:0_0_0_#f1f5f9]
//                       dark:hover:[box-shadow:0_0_0_#94a3b8]
//                       active:translate-y-[2px] active:translate-x-[2px]
//                       active:[box-shadow:none]
//                       active:bg-slate-300 dark:active:bg-slate-800
//                     h-[44px] w-max flex-shrink-0 bg-red-500 flex items-center font-bold gap-2 justify-center text-white cursor-pointer p-3 hover:bg-red-600 rounded-none transition-all">
//                     <Trash2 size={14} />
//                     <p className="text-xs">Hapus</p>
//                   </button>
//                 </div>
//               </div>
//             </div>

//             <div className="space-y-1.5">
//               <div className="flex justify-between text-[10px] font-black text-slate-400 dark:text-slate-400">
//                 <span>
//                   {(() => {
//                     const key = m.period === 'since' && m.periodSince
//                       ? `since::${m.periodSince}`
//                       : (m.period || 'alltime');
//                     const total = previewTotals[key] ?? 0;
//                     const pct = m.targetAmount > 0 ? Math.min(100, Math.round((total / m.targetAmount) * 100)) : 0;
//                     return `Rp ${total.toLocaleString('id-ID')} / Rp ${Number(m.targetAmount || 0).toLocaleString('id-ID')} (${pct}%)`;
//                   })()}
//                 </span>
//               </div>
//               <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-none overflow-hidden">
//                 <div
//                   className="h-full bg-green-400 rounded-none transition-all"
//                   style={{
//                     width: (() => {
//                       const key = m.period === 'since' && m.periodSince
//                         ? `since::${m.periodSince}`
//                         : (m.period || 'alltime');
//                       const total = previewTotals[key] ?? 0;
//                       return m.targetAmount > 0 ? `${Math.min(100, Math.round((total / m.targetAmount) * 100))}%` : '0%';
//                     })()
//                   }}
//                 />
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
      
//       <div className='md:w-full w-[100vw] p-4 md:p-6 mx-auto space-y-3 bg-white dark:bg-slate-900 rounded-none shadow-sm border border-slate-100 dark:border-slate-800'>
//         <button
//           onClick={add}
//           disabled={list.length >= 4}
//           className="
//             text-slate-900 dark:text-white 
//             -translate-y-[3px] translate-x-[-3px]
//             bg-slate-100 dark:bg-white/20
//             [box-shadow:4px_6px_0_#f1f5f9]
//             hover:bg-slate-200 dark:hover:bg-slate-700
//               dark:[box-shadow:4px_4px_0_#99a3b1]
//               hover:translate-y-0 hover:translate-x-00
//               border border-slate-300
//               hover:[box-shadow:0_0_0_#f1f5f9]
//               disabled:opacity-50
//               dark:hover:[box-shadow:0_0_0_#94a3b8]
//               active:translate-y-[2px] active:translate-x-[2px]
//               active:[box-shadow:none]
//               active:bg-slate-300 dark:active:bg-slate-800
//           cursor-pointer active:scale-[0.99] w-full py-3 border-2 border-dashed border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 rounded-none font-black text-sm hover:border-green-400 dark:hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950/30 transition-all flex items-center justify-center gap-3">
//           <Plus size={16} /> {list.length >= 4 ? 'Maksimal 4 Milestone' : 'Tambah Milestone'} Tambah Milestone
//         </button>

//         {list.length > 0 && (
//           <button
//             onClick={() => mutation.mutate(list)}
//             disabled={mutation.isPending}
//             className="
//              text-slate-900 dark:text-white
//               -translate-y-[3px] translate-x-[-3px]
//               [box-shadow:4px_6px_0_#f1f5f9]
//               dark:[box-shadow:4px_4px_0_#99a3b1]
//               hover:translate-y-0 hover:translate-x-0
//               border border-slate-300
//               hover:[box-shadow:0_0_0_#f1f5f9]
//               dark:hover:[box-shadow:0_0_0_#94a3b8]
//               active:translate-y-[2px] active:translate-x-[2px]
//               active:[box-shadow:none]
//               active:bg-slate-300 dark:active:bg-slate-800
//             cursor-pointer active:scale-[0.99] w-full py-3 md:py-4 bg-green-600 hover:bg-green-700 text-white rounded-none font-black text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-70">
//             <Save size={16} /> {mutation.isPending ? 'Menyimpan...' : 'Simpan Milestone'}
//           </button>
//         )}

//         {overlayToken && (
//           <div className="space-y-3">
//             {/* <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Widget URL OBS</p> */}
              
//               {/* ─── PRESET WARNA ─── */}
//               <div className="space-y-3 mt-4">
//                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Preset Warna</p>
//                 <div className="grid grid-cols-4 md:flex md:flex-wrap gap-3.5">
//                   {COLOR_PRESETS.map((preset) => (
//                     <button
//                       key={preset.label}
//                       type="button"
//                       onClick={() => {
//                         setMlColor(preset.color);
//                         setMlBgcolor(preset.bgcolor);
//                         setMlTextcolor(preset.textcolor);
//                       }}
//                       className="
//                        text-slate-900 dark:text-white 
//                       bg-slate-100 dark:bg-white/20
//                       -translate-y-[3px] translate-x-[-3px]
//                       [box-shadow:4px_6px_0_#f1f5f9]
//                       dark:[box-shadow:4px_4px_0_#99a3b1]
//                       hover:translate-y-0 hover:translate-x-0
//                       hover:bg-slate-200 dark:hover:bg-slate-700
//                       border border-slate-300
//                       hover:[box-shadow:0_0_0_#f1f5f9]
//                       dark:hover:[box-shadow:0_0_0_#94a3b8]
//                       active:translate-y-[2px] active:translate-x-[2px]
//                       active:[box-shadow:none]
//                       active:bg-slate-300 dark:active:bg-slate-800
//                       md:w-max w-full cursor-pointer active:scale-[0.97] flex items-center gap-3 px-3 pr-3.5 md:pr-3 py-4 rounded-none border border-slate-200 dark:border-slate-300 bg-slate-50 dark:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-500 transition-all"
//                     >
//                       {/* Swatch mini 3 warna */}
//                       <div className="flex rounded-md overflow-hidden w-full md:w-9 h-4 flex-shrink-0 border border-black/10">
//                         <div style={{ background: `#${preset.bgcolor}`, flex: 1 }} />
//                         <div style={{ background: `#${preset.color}`,  flex: 1 }} />
//                         <div style={{ background: `#${preset.textcolor}`, flex: 1 }} />
//                       </div>
//                       <span className="md:flex hidden text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap">
//                         {preset.label}
//                       </span>
//                     </button>
//                   ))}
//                 </div>
//               </div>
              
//               {/* Color pickers */}
//               <div className="mt-4 md:mt-0 grid grid-cols-2 md:flex gap-3 w-full">
//                 {[
//                   { label: 'Progres', value: mlColor, onChange: setMlColor, default: '6366f1' },
//                   { label: 'Overlay',  value: mlBgcolor, onChange: setMlBgcolor, default: '0f0f19' },
//                   { label: 'Teks', value: mlTextcolor, onChange: setMlTextcolor, default: 'ffffff' },
//                 ].map(({ label, value, onChange, default: def }) => (
//                   <div key={label} className="w-full justify-between md:w-max flex items-center gap-3 px-3 py-3.5 bg-slate-500/20 rounded-none border border-slate-200 dark:border-slate-700">
//                     <input
//                       type="color"
//                       value={`#${value}`}
//                       onChange={e => onChange(e.target.value.replace('#', ''))}
//                       className="w-10 h-full rounded cursor-pointer border-0 bg-transparent flex-shrink-0"
//                     />
//                     <span className="md:flex relative top-[1px] hidden font-mono text-xs text-slate-500 dark:text-slate-400 flex-1">#{value}</span>
//                     <label className="text-[10px] ml-4 relative top-[0px] min-w-max font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest flex-shrink-0">{label}</label>
//                   </div>
//                 ))}
//               </div>

//               {/* ─── PREVIEW MILES ─── */}
//               {list.length > 0 && (
//                 <div className="space-y-2 mt-3">
//                   {/* <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Preview</p> */}
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                     {[
//                       {
//                         key: 'miles1', label: 'Miles 1', Component: Miles1, 
//                         props: { 
//                           displayList: list.slice(0, 4).map(m => {
//                             const key = m.period === 'since' && m.periodSince
//                               ? `since::${m.periodSince}`
//                               : (m.period || 'alltime');
//                             const total = previewTotals[key] ?? m.currentAmount ?? 0;
//                             return { ...m, currentAmount: total, progress: m.targetAmount > 0 ? Math.min(100, Math.round((total / m.targetAmount) * 100)) : 0, reached: total >= m.targetAmount };
//                           }), 
//                           totalDonation: previewTotals['alltime'] ?? 0, 
//                           activeIdx: 0, color: mlColor, bgcolor: mlBgcolor, textcolor: mlTextcolor 
//                         } 
//                       },
//                       { 
//                         key: 'miles2', label: 'Miles 2', Component: Miles2, 
//                         props: { 
//                           displayList: list.slice(0, 4).map(m => {
//                             const key = m.period === 'since' && m.periodSince
//                               ? `since::${m.periodSince}`
//                               : (m.period || 'alltime');
//                             const total = previewTotals[key] ?? m.currentAmount ?? 0;
//                             return { ...m, currentAmount: total, progress: m.targetAmount > 0 ? Math.min(100, Math.round((total / m.targetAmount) * 100)) : 0, reached: total >= m.targetAmount };
//                           }), 
//                           totalDonation: previewTotals['alltime'] ?? 0, 
//                           color: mlColor, bgcolor: mlBgcolor, textcolor: mlTextcolor 
//                         } 
//                       },
//                     ].map(({ key, label, Component, props }) => (
//                       <div key={key} className="space-y-1">
//                         <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">{label}</p>
//                         <div
//                           className="bg-slate-500/20 h-max md:min-h-[300px] md:py-10 rounded-none overflow-hidden relative flex justify-center items-center"
//                         >
//                           <div 
//                             className='flex justify-center items-center scale-[0.55] md:scale-[0.8] 2xl: 2xl:scale-[]scale-[1]'>
//                             <Component {...props} />
//                           </div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}

//             <div className="space-y-3 mt-8">
//               {['miles1', 'miles2'].map(t => (
//                 <div key={t} className="flex gap-3 items-center bg-slate-500/20 px-4 p-3 rounded-none">
//                   <span className="text-[12px] font-black text-slate-400 w-14 flex-shrink-0">{t === 'miles1' ? 'Miles 1' : 'Miles 2'}</span>
//                   <input
//                     readOnly
//                     value={`${window.location.origin}/widget/${overlayToken}/milestones?theme=${t}&color=${mlColor}&bgcolor=${mlBgcolor}&textcolor=${mlTextcolor}`}
//                     className="flex-1 bg-transparent font-mono text-[12px] text-blue-600 dark:text-blue-400 font-bold outline-none truncate"
//                   />
//                  <button
//                     onClick={() => {
//                       navigator.clipboard.writeText(`${window.location.origin}/widget/${overlayToken}/milestones?theme=${t}&color=${mlColor}&bgcolor=${mlBgcolor}&textcolor=${mlTextcolor}`);
//                       setMlCopied(prev => ({ ...prev, [t]: true }));
//                       setTimeout(() => setMlCopied(prev => ({ ...prev, [t]: false })), 500);
//                     }}
//                     className={`cursor-pointer active:scale-[0.98] px-3 py-3 rounded-none text-xs font-black transition-all flex items-center gap-3.5 flex-shrink-0 ${
//                       mlCopied[t] ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
//                     }`}>
//                     {mlCopied[t] ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };


import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import * as Ably from 'ably';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Medal,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Save,
  Target,
  Trash,
  Trash2,
  Vote
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useDebouncedSave } from '../hooks/useDebouncedSave';
import { LEADERBOARD_THEMES, LeaderboardCard } from './leaderboardCard';
import { Miles1, Miles2 } from './milestoneWidget';
import { Subath1, Subath2 } from './subathonWidget';

const BASE_URL = 'https://server-taptiptup.web.id';
const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });
const fetchProfile = async () => (await axios.get(`${BASE_URL}/api/overlay/settings`, { headers: authHeader() })).data;
const saveSettings = async (s) => (await axios.put(`${BASE_URL}/api/overlay/settings`, s, { headers: authHeader() })).data;

// ─── API Calls ────────────────────────────────────────────────────────────────

const fetchMyPolls  = async () => (await axios.get(`${BASE_URL}/api/polls`, { headers: authHeader() })).data;
const createPoll    = async (d) => (await axios.post(`${BASE_URL}/api/polls`, d, { headers: authHeader() })).data;
// const closePoll     = async (id) => 
const setPollStatus = async ({ id, status }) => (await axios.patch(`${BASE_URL}/api/polls/${id}/status`, { status }, { headers: authHeader() })).data;
const deletePoll    = async (id) => (await axios.delete(`${BASE_URL}/api/polls/${id}`, { headers: authHeader() })).data;

const fetchSubathon   = async () => (await axios.get(`${BASE_URL}/api/subathon`, { headers: authHeader() })).data;
const updateSubConfig = async (d) => (await axios.put(`${BASE_URL}/api/subathon/config`, d, { headers: authHeader() })).data;
const startSubathon   = async () => (await axios.post(`${BASE_URL}/api/subathon/start`, {}, { headers: authHeader() })).data;
const pauseSubathon   = async (data) => (await axios.post(`${BASE_URL}/api/subathon/pause`, data, { headers: authHeader() })).data;
// const pauseSubathon = async () => {
//   // Hitung currentSeconds yang akurat saat tombol pause ditekan
//   let correctedSeconds = localTimer.currentSeconds;

//   if (localTimer.isRunning && localTimer.startedAt) {
//     const elapsed = Math.floor(
//       (Date.now() - new Date(localTimer.startedAt).getTime()) / 1000
//     );
//     if (localTimer.mode === 'countdown') {
//       correctedSeconds = Math.max(0, localTimer.currentSeconds - elapsed);
//     } else {
//       correctedSeconds = localTimer.currentSeconds + elapsed;
//     }
//   }

//   await fetch('/api/subathon/pause', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
//     body: JSON.stringify({ currentSeconds: correctedSeconds }), // ← kirim nilai akurat
//   });
// };
const resetSubathon   = async () => (await axios.post(`${BASE_URL}/api/subathon/reset`, {}, { headers: authHeader() })).data;
const addTimeSubathon = async (s) => (await axios.post(`${BASE_URL}/api/subathon/add-time`, { seconds: s }, { headers: authHeader() })).data;

const fetchMilestones = async () => (await axios.get(`${BASE_URL}/api/milestones`, { headers: authHeader() })).data;
const saveMilestones  = async (d) => (await axios.put(`${BASE_URL}/api/milestones`, { milestones: d }, { headers: authHeader() })).data;

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatSeconds = (s) => {
  if (!s && s !== 0) return '00:00:00';
  const totalSec = Math.max(0, Math.floor(s));
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const sec = totalSec % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};


const InputField = ({ label, ...props }) => (
  <div className="w-full flex pl-[3px] items-center bg-slate-100 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-none overflow-hidden focus-within:border-blue-500 dark:focus-within:border-blue-500 transition-all shadow-sm">
    <div className="w-max px-3 py-3 rounded-lg text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap border-r border-slate-200 dark:border-slate-700 bg-slate-200/50 dark:bg-slate-700/50">
      {label}
    </div>
    <input
      className="flex-1 bg-transparent p-3 h-11.5 pl-3 outline-none font-bold text-sm text-slate-900 dark:text-slate-100"
      {...props}
      onChange={e => props.onChange?.(e.target.value)}
    />
  </div>
);

const PREVIEW_DONORS = [
  { name: 'Sultan Ganteng', totalAmount: 500000, count: 12 },
  { name: 'Budi Gacor', totalAmount: 250000, count: 7 },
  { name: 'Anonymous', totalAmount: 100000, count: 3 },
];

const PERIODS = [
  { id: 'alltime', label: '⏳ Semua Waktu' },
  { id: 'today', label: '📅 Hari Ini' },
];

const BOX = 'bg-white dark:bg-slate-900 rounded-none p-6 md:p-6 border border-slate-100 dark:border-slate-800 space-y-5';
const LABEL = 'text-[10px] font-black text-slate-400 uppercase tracking-widest';
const choice = (active) =>
  `cursor-pointer py-3 px-2 rounded-none border-2 text-xs font-black text-slate-700 dark:text-slate-200 transition-all active:scale-[0.99] ${
    active ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40' : 'border-slate-300 dark:border-slate-700'
  }`;

// ─── PollManager ─────────────────────────────────────────────────────────────

const PollManagerSkeleton = () => (
  <div className="space-y-5 animate-pulse">
    <div className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 py-10 text-center">
      <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-xl mx-auto mb-3" />
      <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded mx-auto" />
    </div>
    <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
    <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-xl">
      <div className="h-3 w-40 bg-slate-200 dark:bg-slate-700 rounded mb-3" />
      <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded-xl" />
    </div>
  </div>
);

const PollSwitch = ({ checked, onChange, disabled }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={onChange}
    disabled={disabled}
    className={`relative inline-flex h-7 w-14 flex-shrink-0 items-center rounded-xl transition-colors duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
      checked ? 'bg-green-500' : 'bg-slate-300 dark:bg-slate-600'
    }`}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-xl bg-white shadow-md transition-transform duration-300 ${
        checked ? 'translate-x-8' : 'translate-x-1'
      }`}
    />
  </button>
);

export const PollManager = ({ overlayToken, username }) => {
  const queryClient = useQueryClient();
  const [newQuestion, setNewQuestion] = useState('');
  const [newOptions, setNewOptions] = useState(['', '']);
  const [showResults, setShowResults] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [livePolls, setLivePolls] = useState({});
  const [pollCopied, setPollCopied] = useState(false);
  const [pollCopied2, setPollCopied2] = useState(false);

  const { data: polls = [], isLoading: pollsLoading } = useQuery({
    queryKey: ['myPolls'],
    queryFn: fetchMyPolls,
    refetchInterval: 10000,
  });

  // Realtime lewat Ably (server menerbitkan 'poll-updated' ke channel overlayToken)
  useEffect(() => {
    if (!overlayToken) return;

    const ably = new Ably.Realtime({
      authUrl: `${BASE_URL}/api/overlay/ably-token?token=${overlayToken}`,
    });
    const channel = ably.channels.get(overlayToken);

    channel.subscribe('poll-updated', (message) => {
      const poll = message.data;
      // Payload "ditutup" hanya berisi { _id, status } tanpa opsi — jangan timpa data lengkap
      if (poll?._id && Array.isArray(poll.options)) {
        setLivePolls(prev => ({ ...prev, [poll._id]: poll }));
      }
      queryClient.invalidateQueries({ queryKey: ['myPolls'] });
    });

    return () => {
      channel.unsubscribe();
      ably.close();
    };
  }, [overlayToken, queryClient]);

  const createMutation = useMutation({
    mutationFn: createPoll,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myPolls'] });
      setNewQuestion('');
      setNewOptions(['', '']);
      setShowCreate(false);
    },
    onError: (e) => alert(e.response?.data?.message || 'Gagal membuat poll'),
  });

  // ON/OFF poll: status 'active' atau 'closed'
  const statusMutation = useMutation({
    mutationFn: setPollStatus,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['myPolls'] }),
    onError: (e) => alert(e.response?.data?.message || 'Gagal mengubah status poll'),
  });

  const deleteMutation = useMutation({
    mutationFn: deletePoll,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['myPolls'] }),
  });

  const addOption = () => setNewOptions(o => [...o, '']);
  const removeOption = (i) => setNewOptions(o => o.filter((_, idx) => idx !== i));
  const updateOption = (i, val) => setNewOptions(o => o.map((x, idx) => idx === i ? val : x));

  const handleCreate = () => {
    const validOptions = newOptions.filter(o => o.trim());
    if (!newQuestion.trim()) return alert('Pertanyaan wajib diisi!');
    if (validOptions.length < 2) return alert('Minimal 2 opsi!');
    createMutation.mutate({ question: newQuestion, options: validOptions, showResults });
  };

  const activePoll = polls.find(p => p.status === 'active');
  const closedPolls = polls.filter(p => p.status === 'closed');

  // Matikan poll yang sedang aktif
  const handleDeactivate = (poll) => {
    statusMutation.mutate({ id: poll._id, status: 'closed' });
  };

  // Hidupkan poll lama (poll aktif lain otomatis dimatikan oleh server)
  const handleActivate = (poll) => {
    if (activePoll && !window.confirm('Poll yang sedang aktif akan dinonaktifkan. Lanjutkan?')) return;
    statusMutation.mutate({ id: poll._id, status: 'active' });
  };

  const getPollData = (poll) => livePolls[poll._id] || poll;
  const getTotalVotes = (poll) => (getPollData(poll).options || []).reduce((s, o) => s + (o.votes || 0), 0);
  const getPercent = (votes, total) => total === 0 ? 0 : Math.round((votes / total) * 100);

  if (pollsLoading) return <PollManagerSkeleton />;

  return (
    <div className="space-y-5 px-4 md:px-0">
      {/* Active Poll */}
      {activePoll ? (
        <div className="mt-5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100 dark:border-slate-800 bg-green-50 dark:bg-green-950/30">
            <div className="flex items-center gap-3">
              <PollSwitch
                checked
                onChange={() => handleDeactivate(activePoll)}
                disabled={statusMutation.isPending}
              />
              <div>
                <p className="font-black text-sm text-green-700 dark:text-green-400">Poll Aktif</p>
                <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                  Tampil di halaman donasi dan widget OBS
                </p>
              </div>
            </div>
            <button
              onClick={() => { if (window.confirm('Hapus poll ini?')) deleteMutation.mutate(activePoll._id); }}
              className="cursor-pointer active:scale-[0.99] p-1 text-red-400 hover:bg-red-200 dark:hover:bg-red-950/60 rounded-xl transition-all">
              <Trash2 size={24} />
            </button>
          </div>

          <div className="p-5 space-y-3">
            <h3 className="font-black text-slate-800 dark:text-slate-100 text-md md:text-lg">{getPollData(activePoll).question}</h3>
            <div className="space-y-3">
              {(getPollData(activePoll).options || []).map((opt, i) => {
                const total = getTotalVotes(activePoll);
                const pct = getPercent(opt.votes, total);
                return (
                  <div key={opt._id || opt.text || i} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-700 dark:text-slate-300">{opt.text}</span>
                      <span className="font-black text-blue-600 dark:text-blue-400">{pct}% <span className="text-slate-400 dark:text-slate-400 font-medium text-xs">({opt.votes} votes)</span></span>
                    </div>
                    <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden">
                      <motion.div
                        className="h-full bg-blue-500 rounded-xl"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-400 font-bold">Total: {getTotalVotes(activePoll)} votes</p>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 py-8 text-center">
          <p className="text-3xl mb-2">🗳️</p>
          <p className="font-black text-slate-500 dark:text-slate-400 text-sm">Tidak ada poll aktif</p>
          <p className="text-xs text-slate-400 dark:text-slate-400 font-medium mt-1">
            Buat poll baru, atau hidupkan poll dari riwayat di bawah
          </p>
        </div>
      )}

      {/* Buat Poll Baru */}
      <button
        onClick={() => setShowCreate(!showCreate)}
        className="
         text-slate-900 dark:text-white 
          bg-slate-100 dark:bg-white/20
          -translate-y-[3px] translate-x-[-3px]
          [box-shadow:4px_6px_0_#f1f5f9]
          dark:[box-shadow:4px_4px_0_#99a3b1]
          hover:translate-y-0 hover:translate-x-0
          hover:bg-slate-200 dark:hover:bg-slate-700
          border border-slate-300
          hover:[box-shadow:0_0_0_#f1f5f9]
          dark:hover:[box-shadow:0_0_0_#94a3b8]
          active:translate-y-[2px] active:translate-x-[2px]
          active:[box-shadow:none]
        active:bg-slate-300 dark:active:bg-slate-800
        cursor-pointer active:scale-[0.99] w-full py-3 border-2 border-dashed border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 rounded-xl font-black text-sm hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all flex items-center justify-center gap-3">
        <Plus size={16} /> {showCreate ? 'Batal' : 'Buat Poll Baru'}
      </button>

      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 border border-slate-100 dark:border-slate-700 space-y-5">

            {activePoll && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl text-xs font-bold text-amber-700 dark:text-amber-400">
                ⚠️ Membuat poll baru akan menonaktifkan poll yang sedang aktif secara otomatis.
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Pertanyaan</label>
              <InputField
                label="Pertanyaan"
                value={newQuestion}
                onChange={setNewQuestion}
                placeholder="Contoh: Mau main game apa malam ini?"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Pilihan Jawaban</label>
              {newOptions.map((opt, i) => (
                <div key={i} className="flex gap-3">
                  <InputField
                    label={`Opsi ${i + 1}`}
                    value={opt}
                    onChange={val => updateOption(i, val)}
                    placeholder={`Opsi ${i + 1}`}
                  />
                  {newOptions.length > 2 && (
                    <button onClick={() => removeOption(i)} className="cursor-pointer p-3 text-red-400 hover:text-red-600 transition-colors">
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              ))}
              <button onClick={addOption}
                className="cursor-pointer active:scale-[0.99] text-sm font-black text-blue-500 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors flex items-center gap-3.5">
                <Plus size={14} /> Tambah Opsi
              </button>
            </div>

            {/* Toggle show results */}
            <div className="flex items-center justify-between p-6 bg-white dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
              <div>
                <p className="font-black text-slate-700 dark:text-slate-200 text-sm">Tampilkan Hasil di OBS</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-400 font-medium mt-0.5">Persentase vote terlihat live di widget OBS</p>
              </div>
              <button
                onClick={() => setShowResults(!showResults)}
                className={`relative inline-flex h-7 w-14 items-center rounded-xl transition-colors duration-300 cursor-pointer ${showResults ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
                <span className={`inline-block h-5 w-5 transform rounded-xl bg-white shadow-md transition-transform duration-300 ${showResults ? 'translate-x-8' : 'translate-x-1'}`} />
              </button>
            </div>

            <button
              onClick={handleCreate}
              disabled={createMutation.isPending}
              className="cursor-pointer active:scale-[0.99] w-full py-3 md:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-70">
              <Vote size={16} /> {createMutation.isPending ? 'Membuat...' : 'Mulai Poll Sekarang'}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* OBS Widget URL */}
      {overlayToken && (
        <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
          <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest mb-2">Widget URL untuk OBS (420×300px)</p>
          <div className="flex gap-3">
            <input readOnly value={`${window.location.origin}/widget/${overlayToken}/poll`}
              className="flex-1 bg-transparent font-mono text-xs text-blue-600 dark:text-blue-400 font-bold outline-none truncate" />
            <button onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/widget/${overlayToken}/poll`);
                setPollCopied(true);
                setTimeout(() => setPollCopied(false), 2000);
              }}
              className={`
               text-slate-900 dark:text-white 
                -translate-y-[3px] translate-x-[-3px]
                [box-shadow:4px_6px_0_#f1f5f9]
                dark:[box-shadow:4px_4px_0_#99a3b1]
                hover:translate-y-0 hover:translate-x-0
                border border-slate-300
                hover:[box-shadow:0_0_0_#f1f5f9]
                dark:hover:[box-shadow:0_0_0_#94a3b8]
                active:translate-y-[2px] active:translate-x-[2px]
                active:[box-shadow:none]
              active:bg-slate-300 dark:active:bg-slate-800
              cursor-pointer active:scale-[0.99] cursor-pointer active:scale-[0.98] px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-3.5 ${pollCopied ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
              {pollCopied ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
            </button>
          </div>
        </div>
      )}

      {/* Link vote untuk donor — memakai username dari props (sebelumnya tertulis 'USERNAME') */}
      {overlayToken && username && (
        <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-950/30 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
          <div className="min-w-0">
            <p className="text-[10px] font-black text-blue-400 dark:text-blue-500 uppercase tracking-widest mb-1">
              Link Vote untuk Donor
            </p>
            <input
              readOnly
              value={`${window.location.origin}/poll/${username}`}
              className="w-full bg-transparent font-mono text-xs text-blue-600 dark:text-blue-400 font-bold outline-none truncate"
            />
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/poll/${username}`);
                setPollCopied2(true);
                setTimeout(() => setPollCopied2(false), 2000);
              }}
              className={`
               text-slate-900 dark:text-white 
                -translate-y-[3px] translate-x-[-3px]
                [box-shadow:4px_6px_0_#f1f5f9]
                dark:[box-shadow:4px_4px_0_#99a3b1]
                hover:translate-y-0 hover:translate-x-0
                border border-slate-300
                hover:[box-shadow:0_0_0_#f1f5f9]
                dark:hover:[box-shadow:0_0_0_#94a3b8]
                active:translate-y-[2px] active:translate-x-[2px]
                active:[box-shadow:none]
              active:bg-slate-300 dark:active:bg-slate-800
              cursor-pointer active:scale-[0.99] cursor-pointer active:scale-[0.98] px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-3.5 ${pollCopied2 ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}>
              {pollCopied2 ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
            </button>
          </div>
        </div>
      )}

      {/* Riwayat Poll (poll nonaktif — bisa dihidupkan lagi) */}
      {closedPolls.length > 0 && (
        <div className="space-y-3">
          <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest px-1">Riwayat Poll ({closedPolls.length})</p>
          {closedPolls.slice(0, 5).map((poll, i) => {
            const data = getPollData(poll);
            const total = getTotalVotes(poll);
            const winner = [...(data.options || [])].sort((a, b) => b.votes - a.votes)[0];
            return (
              <div key={poll._id || poll.question || i} className="bg-white dark:bg-slate-900 rounded-xl p-6 border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-black text-slate-700 dark:text-slate-200 text-sm truncate">{data.question}</p>
                  {winner && (
                    <p className="text-xs text-slate-400 dark:text-slate-400 font-medium mt-0.5">
                      🏆 {winner.text} — {getPercent(winner.votes, total)}% ({total} votes total)
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="hidden md:inline text-[10px] font-black text-slate-400 dark:text-slate-400">Nonaktif</span>
                  <PollSwitch
                    checked={false}
                    onChange={() => handleActivate(poll)}
                    disabled={statusMutation.isPending}
                  />
                  <button onClick={() => { if (window.confirm('Hapus poll ini?')) deleteMutation.mutate(poll._id); }}
                    className="cursor-pointer p-3 text-red-400 hover:text-red-600 transition-colors">
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

// ─── SubathonManager ──────────────────────────────────────────────────────────


const MAX_TIERS = 10;
const CONFIG_KEYS = ['mode', 'initialSeconds', 'autoAddEnabled', 'maxSeconds', 'title', 'durationTiers'];

const SaveButton = ({ onClick, saved, loading }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={loading}
    className={`cursor-pointer w-full py-3.5 rounded-xl font-black text-sm text-white flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-70 ${
      saved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'
    }`}
  >
    {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
    {saved ? 'Tersimpan!' : loading ? 'Menyimpan...' : 'Simpan Konfigurasi'}
  </button>
);

const ConfirmModal = ({ open, title, message, confirmLabel, confirmClass, loading, onConfirm, onCancel }) => {
  // Tombol Esc untuk batal
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape' && !loading) onCancel(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, loading, onCancel]);

  // Portal ke body: parent memakai backdrop-blur, sehingga `fixed` di dalamnya tidak menutupi layar penuh
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => !loading && onCancel()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 shadow-xl"
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 id="confirm-title" className="text-lg font-black text-slate-800 dark:text-slate-100">{title}</h3>
            <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">{message}</p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {/* autoFocus di Batal, supaya Enter yang tidak sengaja tidak mengeksekusi aksi */}
              <button
                type="button"
                autoFocus
                onClick={onCancel}
                disabled={loading}
                className="cursor-pointer py-3 rounded-xl text-sm font-black bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-60"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className={`cursor-pointer py-3 rounded-xl text-sm font-black text-white disabled:opacity-60 ${confirmClass}`}
              >
                {loading ? 'Memproses...' : confirmLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export const SubathonManager = ({ overlayToken }) => {
  const queryClient = useQueryClient();
  const [localTimer, setLocalTimer] = useState(null);
  const [confirmAction, setConfirmAction] = useState(null); // 'pause' | 'reset' | null
  const [displaySeconds, setDisplaySeconds] = useState(0);
  const [saved, setSaved] = useState(false);
  const [subCopied, setSubCopied] = useState(false);
  const intervalRef = useRef(null);
  const [subTimerColor, setSubTimerColor] = useState('ffffff');
  const [subBgColor, setSubBgColor] = useState('0f0f19');
  const [subLabelColor, setSubLabelColor] = useState('ffffff');
  const [addHours, setAddHours] = useState('');
  const [addMinutes, setAddMinutes] = useState('');
  const [pendingAdd, setPendingAdd] = useState(0); // detik yang menunggu konfirmasi, 0 = modal tertutup
  const manualAdd = Number(addHours) * 3600 + Number(addMinutes) * 60;

  const dirtyRef = useRef(false); // true = ada perubahan belum disimpan

  const { data, isLoading } = useQuery({
    queryKey: ['subathon'],
    queryFn: fetchSubathon,
    refetchInterval: 30000,
  });

  useEffect(() => {
    if (data) syncTimer(data);
  }, [data]);
  
  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (localTimer?.isRunning) {
      intervalRef.current = setInterval(() => {
        setDisplaySeconds(s => {
          if (localTimer.mode === 'countup') {
            if (localTimer.maxSeconds && s >= localTimer.maxSeconds) return s;
            return s + 1;
          }
          return Math.max(0, s - 1);
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [localTimer?.isRunning, localTimer?.mode, localTimer?.maxSeconds]);

  // Di useEffect yang fetch timer / terima socket update
   const syncTimer = (timerData) => {
    let correctedSeconds = timerData.liveSeconds;

    // cadangan kalau server belum mengirim liveSeconds
    if (correctedSeconds == null) {
      correctedSeconds = timerData.currentSeconds || 0;
      if (timerData.isRunning && timerData.startedAt) {
        const elapsed = Math.max(0, Math.floor((Date.now() - new Date(timerData.startedAt).getTime()) / 1000));
        correctedSeconds = timerData.mode === 'countdown'
          ? Math.max(0, correctedSeconds - elapsed)
          : correctedSeconds + elapsed;
      }
    }

    setLocalTimer(prev => {
      const next = { ...timerData, currentSeconds: correctedSeconds };
      if (dirtyRef.current && prev) CONFIG_KEYS.forEach(k => { next[k] = prev[k]; });
      return next;
    });
    setDisplaySeconds(correctedSeconds);
  };

   useEffect(() => {
    if (!overlayToken) return;
    const ably = new Ably.Realtime({ authUrl: `${BASE_URL}/api/overlay/ably-token?token=${overlayToken}` });
    const channel = ably.channels.get(overlayToken);
    channel.subscribe('subathon-updated', (message) => syncTimer(message.data));
    return () => {
      channel.unsubscribe();
      ably.close();
    };
  }, [overlayToken]);

  const upd = (k, v) => {
    dirtyRef.current = true;
    markDirty();
    setLocalTimer(t => ({ ...t, [k]: v }));
  };

  const configMutation = useMutation({
    mutationFn: updateSubConfig,
    onSuccess: (d) => {
      dirtyRef.current = false;
      queryClient.setQueryData(['subathon'], d);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
    onError: (e) => alert(e.response?.data?.message || 'Gagal simpan'),
  });

  const startMutation = useMutation({ mutationFn: startSubathon, onSuccess: syncTimer });
  const pauseMutation = useMutation({ mutationFn: pauseSubathon, onSuccess: syncTimer });
  const resetMutation = useMutation({ mutationFn: resetSubathon, onSuccess: syncTimer });
  const addTimeMutation = useMutation({ mutationFn: addTimeSubathon, onSuccess: syncTimer });
  const handleConfirm = () => {
    const options = {
      onSuccess: () => setConfirmAction(null),
      onError: (e) => alert(e.response?.data?.message || 'Gagal memproses timer'),
    };

    if (confirmAction === 'pause') pauseMutation.mutate({ currentSeconds: displaySeconds }, options);
    if (confirmAction === 'reset') resetMutation.mutate(undefined, options);
  };

  const confirmAdd = () => {
    addTimeMutation.mutate(pendingAdd, {
      onSuccess: () => {
        setPendingAdd(0);
        setAddHours('');
        setAddMinutes('');
      },
      onError: (e) => alert(e.response?.data?.message || 'Gagal menambah waktu'),
    });
  };

  const save = () => {
    const durationTiers = (localTimer.durationTiers || [])
      .filter(t => t.amount > 0)
      .map(t => ({ ...t, hours: t.hours || 0, minutes: t.minutes || 0, seconds: t.seconds || 0 }))
      .sort((a, b) => a.amount - b.amount);

    if (new Set(durationTiers.map(t => t.amount)).size !== durationTiers.length)
      return alert('Nominal tier tidak boleh sama');

    const { mode, initialSeconds, autoAddEnabled, maxSeconds, title } = localTimer;
    configMutation.mutate({ mode, initialSeconds, autoAddEnabled, maxSeconds, title, durationTiers });
  };

  const markDirty = useDebouncedSave(localTimer, t => {
    const tiers = t.durationTiers || [];
    const lengkap = tiers.every(x => x.amount > 0);
    const unik = new Set(tiers.map(x => x.amount)).size === tiers.length;
    if (lengkap && unik && t.initialSeconds > 0) save();
  });

  if (isLoading || !localTimer) {
    return (
      <div className="space-y-5 bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-xl p-4 md:p-6 animate-pulse">
        {/* Timer Display */}
        <div className="rounded-xl px-8 py-10 text-center bg-slate-800 dark:bg-slate-700">
          <div className="h-4 w-32 bg-slate-600 rounded mx-auto mb-4" />
          <div className="h-16 w-64 bg-slate-600 rounded mx-auto mb-4" />
          <div className="h-3 w-24 bg-slate-600 rounded mx-auto" />
          <div className="mt-5 h-2 bg-slate-600/50 rounded-xl overflow-hidden">
            <div className="h-full w-1/2 bg-slate-500 rounded-xl" />
          </div>
        </div>

        {/* Kontrol */}
        <div className="grid grid-cols-3 gap-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-14 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          ))}
        </div>

        {/* Slider */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700 space-y-3">
          <div className="flex justify-between">
            <div className="h-3 w-36 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded" />
          </div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full" />
        </div>

        {/* Konfigurasi */}
        <div className="space-y-5">
          <div className="h-3 w-32 bg-slate-200 dark:bg-slate-700 rounded" />
          <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-xl" />
          </div>
          <div className="h-14 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>
      </div>
    );
  }

  const isRunning = localTimer.isRunning;
  const progressPct = localTimer.initialSeconds > 0
    ? Math.min(100, (displaySeconds / localTimer.initialSeconds) * 100) : 0;

  const progressColor = progressPct > 50 ? 'bg-green-500' : progressPct > 20 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="space-y-5 bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-xl p-4 md:p-6">
      {/* Timer Display */}
      <div className={`rounded-xl px-8 py-10 text-center relative overflow-hidden ${isRunning ? 'bg-blue-600' : 'bg-slate-800 dark:bg-slate-700'}`}>
        <div className="relative z-10">
          <p className="text-white/60 text-xs font-black uppercase tracking-widest mb-3">
            {localTimer.title || 'Subathon Timer'}
          </p>
          <div className={`text-4xl md:text-6xl font-black text-white tracking-tight font-mono transition-all ${!isRunning ? 'opacity-60' : ''}`}>
            {formatSeconds(displaySeconds)}
          </div>
          <p className="text-white/50 text-xs font-medium mt-3">
            {localTimer.mode === 'countdown' ? 'Count-down' : 'Count-up'} ·
            {isRunning ? <span className="text-green-300"> Berjalan</span> : <span className="text-slate-300"> Berhenti</span>}
          </p>
          {localTimer.mode === 'countdown' && (
            <div className="mt-5 h-2 bg-white/20 rounded-xl overflow-hidden">
              <motion.div
                className={`h-full rounded-xl ${progressColor}`}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Kontrol Utama */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => isRunning ? setConfirmAction('pause') : startMutation.mutate()}
          disabled={startMutation.isPending || pauseMutation.isPending}
          className={`
              text-slate-900 dark:text-white
            -translate-y-[3px] translate-x-[-3px]
            [box-shadow:4px_6px_0_#f1f5f9]
            dark:[box-shadow:4px_4px_0_#99a3b1]
            hover:translate-y-0 hover:translate-x-0
            border border-slate-300
            hover:[box-shadow:0_0_0_#f1f5f9]
            dark:hover:[box-shadow:0_0_0_#94a3b8]
            active:translate-y-[2px] active:translate-x-[2px]
            active:[box-shadow:none]
            active:bg-slate-300 dark:active:bg-slate-800
            cursor-pointer active:scale-[0.99] flex justify-center md:flex-col items-center gap-1.5 md:gap-3 py-3 md:py-4 rounded-xl font-black text-sm transition-all disabled:opacity-60 ${
            isRunning ? 'bg-amber-500 hover:bg-amber-600 text-white' : 'bg-green-500 hover:bg-green-600 text-white'
          }`}>
          {isRunning ? <Pause size={20} /> : <Play size={20} />}
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={() => setConfirmAction('reset')}
          disabled={resetMutation.isPending}
          className="
            text-slate-900 dark:text-white 

            -translate-y-[3px] translate-x-[-3px]
            [box-shadow:4px_6px_0_#f1f5f9]
            dark:[box-shadow:4px_4px_0_#99a3b1]
            hover:bg-slate-200 dark:hover:bg-slate-700
            border border-slate-300
            hover:[box-shadow:0_0_0_#f1f5f9]
            dark:hover:[box-shadow:0_0_0_#94a3b8]
            active:translate-y-[2px] active:translate-x-[2px]
            active:[box-shadow:none]
            active:bg-slate-300 dark:active:bg-slate-800
          cursor-pointer active:scale-[0.99] flex justify-center md:flex-col items-center gap-1.5 md:gap-3 py-3 md:py-4 rounded-xl font-black text-sm bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-all disabled:opacity-60">
          <RotateCcw size={20} />
          Reset
        </button>
      </div>

      {/* Tambah waktu manual */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 border border-slate-100 dark:border-slate-700 space-y-4">
        <div className="flex items-center justify-between">
          <span className={LABEL}>Tambah Waktu Manual</span>
          <span className="font-black text-blue-600 dark:text-blue-400 text-sm font-mono">
            +{formatSeconds(manualAdd)}
          </span>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {[1, 3, 5, 10, 12, 24].map((jam) => (
            <button
              key={jam}
              type="button"
              onClick={() => setPendingAdd(jam * 3600)}
              className="cursor-pointer py-3 rounded-xl border-2 text-xs font-black transition-all active:scale-[0.97] border-slate-200 dark:border-slate-700 text-slate-600 dark:text-black hover:border-blue-600 hover:bg-[#A5F3FC] hover:!text-black"
            >
              +{jam} jam
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            ['Jam', addHours, setAddHours],
            ['Menit', addMinutes, setAddMinutes],
          ].map(([label, value, setValue]) => (
            <InputField
              key={label}
              label={label}
              type="text"
              inputMode="numeric"
              maxLength={3}
              placeholder="0"
              value={value}
              onChange={(v) => setValue(v.replace(/\D/g, ''))}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setPendingAdd(manualAdd)}
          disabled={manualAdd <= 0 || addTimeMutation.isPending}
          className="cursor-pointer w-full py-3.5 rounded-xl font-black text-sm text-white bg-blue-600 hover:bg-blue-700 flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <Plus size={16} /> Tambah Waktu
        </button>

        {localTimer.maxSeconds ? (
          <p className="text-[10px] text-slate-400 font-bold">Maksimal total {formatSeconds(localTimer.maxSeconds)}.</p>
        ) : null}
      </div>

      {/* Konfigurasi */}
      <div className="md:bg-white md:dark:bg-slate-900 rounded-xl md:p-6 md:border border-slate-100 dark:border-slate-800 space-y-5">
        <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Konfigurasi Timer</p>

        <div className="space-y-1.5">
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Judul Timer</label>
          <InputField
            label="Judul Timer"
            value={localTimer.title || ''}
            onChange={(v) => upd('title', v)}
            placeholder="Subathon Timer"
          />
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Mode</label>
          <div className="grid grid-cols-2 gap-3">
            {[{ id: 'countdown', label: 'Countdown', desc: 'Waktu berkurang' }, { id: 'countup', label: 'Count Up', desc: 'Waktu bertambah' }].map(m => (
              <button key={m.id} onClick={() => upd('mode', m.id)}
                className={`
                    text-slate-900 dark:text-white
                  -translate-y-[3px] translate-x-[-3px]
                  [box-shadow:4px_6px_0_#f1f5f9]
                  dark:[box-shadow:4px_4px_0_#99a3b1]
                  hover:translate-y-0 hover:translate-x-0
                  border border-slate-300
                  hover:[box-shadow:0_0_0_#f1f5f9]
                  dark:hover:[box-shadow:0_0_0_#94a3b8]
                  active:translate-y-[2px] active:translate-x-[2px]
                  active:[box-shadow:none]
                  active:bg-slate-300 dark:active:bg-slate-800
                  cursor-pointer active:scale-[0.99] p-3 rounded-xl border-2 text-left font-black text-xs transition-all ${
                  localTimer.mode === m.id
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                    : 'border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600'
                }`}>
                {m.label}<br/><span className="font-medium text-[10px] text-slate-400 dark:text-slate-400">{m.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Durasi (dtk)</label>
            <InputField
              label="Durasi (dtk)"
              type="number"
              value={localTimer.initialSeconds}
              onChange={val => upd('initialSeconds', Number(val))}
            />
            <p className="text-[10px] text-slate-400 dark:text-slate-400">{formatSeconds(localTimer.initialSeconds)}</p>
          </div>
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Batas Maks (kosong=∞)</label>
            <InputField
              label="Batas Maks"
              type="number"
              value={localTimer.maxSeconds ?? ''}
              placeholder="∞"
              onChange={val => upd('maxSeconds', val === '' ? null : Number(val))}
            />
            {localTimer.maxSeconds && <p className="text-[10px] text-slate-400 dark:text-slate-400">{formatSeconds(localTimer.maxSeconds)}</p>}
          </div>
        </div>

        <SaveButton onClick={save} saved={saved} loading={configMutation.isPending} />

        <div className="border-t border-slate-100 dark:border-slate-800 pt-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-black text-slate-700 dark:text-slate-200 text-sm">Tambah Waktu per Dukungan</p>
              <p className="text-[11px] text-slate-400 dark:text-slate-400 font-medium mt-0.5">Waktu otomatis bertambah</p>
            </div>
            <button
              onClick={() => upd('autoAddEnabled', !localTimer.autoAddEnabled)}
              className={`relative inline-flex h-7 w-14 items-center rounded-xl transition-colors duration-300 cursor-pointer ${localTimer.autoAddEnabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'}`}>
              <span className={`inline-block h-5 w-5 transform rounded-xl bg-white shadow-md transition-transform duration-300 ${localTimer.autoAddEnabled ? 'translate-x-8' : 'translate-x-1'}`} />
            </button>
          </div>

          {localTimer.autoAddEnabled && (
            <TierGrid
              tiers={localTimer.durationTiers || []}
              onChange={(tiers) => upd('durationTiers', tiers)}
            />
          )}

          <button
            type="button"
            onClick={save}
            disabled={configMutation.isPending}
            className={`cursor-pointer w-full py-3.5 rounded-xl font-black text-sm text-white flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-70 ${
              saved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
            {saved ? 'Tersimpan!' : configMutation.isPending ? 'Menyimpan...' : 'Simpan Konfigurasi'}
          </button>
        </div>

        {overlayToken && (
          <div className="md:mt-0 mt-8 rounded-xl space-y-3">
            <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Widget URL OBS</p>

            {/* Color pickers */}
            <div className="grid grid-cols-1 md:flex gap-3 w-full">
              {[
                { label: 'Timer', value: subTimerColor, onChange: setSubTimerColor, default: 'ffffff' },
                { label: 'Overlay', value: subBgColor, onChange: setSubBgColor, default: '0f0f19' },
                { label: 'Label', value: subLabelColor, onChange: setSubLabelColor, default: 'ffffff' },
              ].map(({ label, value, onChange, default: def }) => (
                <div key={label} className="w-full md:w-max flex items-center md:mb-0 mb-2.5 gap-3 px-3 py-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                  <input
                    type="color"
                    value={`#${value}`}
                    onChange={e => onChange(e.target.value.replace('#', ''))}
                    className="w-7 h-6 rounded cursor-pointer border-0 bg-transparent flex-shrink-0"
                  />
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex-1">#{value}</span>
                  <span className="text-[10px] ml-5 font-black text-slate-400 dark:text-slate-400 uppercase whitespace-nowrap">{label}</span>
                  {/* <button onClick={() => onChange(def)} className="text-[10px] font-black text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-all flex-shrink-0">↺</button> */}
                </div>
              ))}
            </div>

            {/* ─── PREVIEW SUBATHON ─── */}
            <div className="space-y-2 md:mt-5.5 mt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                  {
                    key: 'subath1',
                    label: 'Subath 1',
                    Component: Subath1,
                    scale: 'scale-[1.16] md:scale-[1]',  // ← custom scale
                    props: {
                      timer: { ...localTimer, title: localTimer.title || 'Subathon Timer' },
                      displaySeconds,
                      timerColor: subTimerColor,
                      bgColor: subBgColor,
                      labelColor: subLabelColor
                    }
                  },
                  {
                    key: 'subath2',
                    label: 'Subath 2',
                    Component: Subath2,
                    scale: 'scale-[0.93] md:scale-[1]',    // ← scale lama
                    props: {
                      displaySeconds,
                      isRunning: localTimer.isRunning,
                      timerColor: subTimerColor,
                      bgColor: subBgColor,
                      labelColor: subLabelColor
                    }
                  },
                ].map(({ key, label, Component, props, scale }) => (
                  <div key={key} className="space-y-1">
                    <p className="text-[10px] mb-2.5 font-black text-slate-400 uppercase tracking-widest text-left">{label}</p>
                    <div className="bg-slate-500/20 md:min-h-[250px] py-10 rounded-xl overflow-hidden relative flex justify-center items-center">
                      <div className={`flex justify-center items-center ${scale}`}>
                        <Component {...props} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* ─── END PREVIEW ─── */}
            
            <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
              {['subath1', 'subath2'].map(t => (
                <div key={t} className="w-full justify-between flex gap-3 items-center bg-slate-500/20 px-3 p-3 rounded-xl">
                  <div className='flex items-center w-full'>
                    <span className="text-[12px] font-black text-slate-400 w-14 flex-shrink-0">{t === 'subath1' ? 'Subath 1' : 'Subath 2'}</span>
                    <input readOnly
                      value={`${window.location.origin}/widget/${overlayToken}/subathon?theme=${t}&timercolor=${subTimerColor}&bgcolor=${subBgColor}&labelcolor=${subLabelColor}`}
                      className="flex-1 max-w-[70%] truncate bg-transparent font-mono text-[12px] text-blue-600 dark:text-blue-400 font-bold outline-none" />
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/widget/${overlayToken}/subathon?theme=${t}&timercolor=${subTimerColor}&bgcolor=${subBgColor}&labelcolor=${subLabelColor}`);
                      setSubCopied(prev => ({ ...prev, [t]: true }));
                      setTimeout(() => setSubCopied(prev => ({ ...prev, [t]: false })), 500);
                    }}
                    className={`
                        text-slate-900 dark:text-white
                        -translate-y-[3px] translate-x-[-3px]
                        [box-shadow:4px_6px_0_#f1f5f9]
                        dark:[box-shadow:4px_4px_0_#99a3b1]
                        hover:translate-y-0 hover:translate-x-0
                        border border-slate-300
                        hover:[box-shadow:0_0_0_#f1f5f9]
                        dark:hover:[box-shadow:0_0_0_#94a3b8]
                        active:translate-y-[2px] active:translate-x-[2px]
                        active:[box-shadow:none]
                        active:bg-slate-300 dark:active:bg-slate-800
                      cursor-pointer active:scale-[0.98] px-3 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-3.5 flex-shrink-0 ${
                      subCopied[t] ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}>
                    {subCopied[t] ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        open={confirmAction !== null}
        title={confirmAction === 'reset' ? 'Reset timer?' : 'Pause timer?'}
        message={
          confirmAction === 'reset'
            ? `Timer akan berhenti dan kembali ke ${formatSeconds(data?.initialSeconds)}. Waktu yang sudah terkumpul akan hilang.`
            : 'Timer akan berhenti, dan dukungan yang masuk selama pause tidak menambah waktu.'
        }
        confirmLabel={confirmAction === 'reset' ? 'Ya, Reset' : 'Ya, Pause'}
        confirmClass={confirmAction === 'reset' ? 'bg-red-500 hover:bg-red-600' : 'bg-amber-500 hover:bg-amber-600'}
        loading={pauseMutation.isPending || resetMutation.isPending}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmAction(null)}
      />

      <ConfirmModal
        open={pendingAdd > 0}
        title="Tambah waktu?"
        message={`Tambah ${formatSeconds(pendingAdd)} ke timer. Perkiraan total menjadi ${formatSeconds(
          localTimer.maxSeconds
            ? Math.min(displaySeconds + pendingAdd, localTimer.maxSeconds)
            : displaySeconds + pendingAdd
        )}.`}
        confirmLabel="Ya, Tambah"
        confirmClass="bg-blue-600 hover:bg-blue-700"
        loading={addTimeMutation.isPending}
        onConfirm={confirmAdd}
        onCancel={() => setPendingAdd(0)}
      />
    </div>
  );
};

// ─── LeaderboardSettings ──────────────────────────────────────────────────────

export const LeaderboardSettings = ({ overlayToken }) => {
  const queryClient = useQueryClient();
  const [local, setLocal] = useState(null);
  // const [lbTheme, setLbTheme] = useState('default');
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const { data, isLoading } = useQuery({ queryKey: ['profile'], queryFn: fetchProfile });

  useEffect(() => {
    if (data && !local) {
      const s = data.settings || data.overlaySetting || {};
      setLocal({
        leaderboardShowAmount: s.leaderboardShowAmount !== false,
        leaderboardLimit: s.leaderboardLimit || 10,
        leaderboardPeriod: s.leaderboardPeriod || 'alltime',
        leaderboardTheme: s.leaderboardTheme || 'default',
        leaderboardTitle: s.leaderboardTitle || '',
      });
    }
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: saveSettings,
    onSuccess: (_, sent) => {
      queryClient.setQueryData(['profile'], old => old && ({
        ...old,
        settings: { ...old.settings, ...sent },
        overlaySetting: { ...old.overlaySetting, ...sent },
      }));
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
    onError: (e) => alert(e.response?.data?.message || 'Gagal simpan'),
  });

  const markDirty = useDebouncedSave(local, v => saveMutation.mutate(v));
  const upd = (k, v) => { markDirty(); setLocal(s => ({ ...s, [k]: v })); };

  if (isLoading || !local) {
    return (
      <div className="space-y-5 animate-pulse">
        {[20, 64, 48].map((h) => (
          <div key={h} className="bg-slate-200 dark:bg-slate-800 rounded-none" style={{ height: h * 4 }} />
        ))}
      </div>
    );
  }

  const lbUrl = `${window.location.origin}/widget/${overlayToken}/leaderboard`;

  const copy = () => {
    navigator.clipboard.writeText(lbUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">

      <div className="bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden !mb-5">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%)' }} />
        <div className="relative flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-3 flex justify-center items-center rounded-none text-white shadow-lg">
                  <Medal size={20} className='relative left-[0.5px] top-[0.8px]' />
              </div>
              <div>
                  <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                      Leaderboard
                  </h3>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={BOX}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {Object.entries(LEADERBOARD_THEMES).map(([id, t]) => (
            <button key={id} type="button" onClick={() => upd('leaderboardTheme', id)} className="flex flex-col gap-2 text-left cursor-pointer min-w-0">
              {/* <span className={LABEL}>{t.label}</span> */}
                <div className={`relative flex-1 w-full flex justify-center items-stretch px-0 pt-4 pb-5 ${local.leaderboardTheme === id ? 'border-2 border-[#A5F3FC]' : 'border-2 border-slate-500 dark:border-slate-700'}`}>
                {local.leaderboardTheme === id && (
                  <span className="pointer-events-none absolute right-0 top-0 z-20 flex h-6 w-6 items-center justify-center bg-emerald-500 text-white shadow-md">
                    <Check size={14} strokeWidth={3} />
                  </span>
                )}
                <LeaderboardCard
                  theme={id}
                  title={local.leaderboardTitle}
                  showAmount={local.leaderboardShowAmount}
                  donors={PREVIEW_DONORS}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className={BOX}>
        <label className="block space-y-2">
          <span className={LABEL}>Judul</span>
          <input
            value={local.leaderboardTitle}
            onChange={(e) => upd('leaderboardTitle', e.target.value)}
            placeholder="Leaderboard Donatur"
            className="w-full p-3 rounded-none bg-slate-100 dark:bg-slate-800 outline-none font-bold text-sm text-slate-900 dark:text-slate-100"
          />
        </label>

        <div className="space-y-2">
          <span className={LABEL}>Periode</span>
          <div className="grid grid-cols-2 gap-3">
            {PERIODS.map((p) => (
              <button key={p.id} type="button" onClick={() => upd('leaderboardPeriod', p.id)} className={choice(local.leaderboardPeriod === p.id)}>
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block space-y-2">
          <span className={LABEL}>Jumlah donatur: Top {local.leaderboardLimit}</span>
          <input
            type="range" min={3} max={20} value={local.leaderboardLimit}
            onChange={(e) => upd('leaderboardLimit', Number(e.target.value))}
            className="w-full accent-blue-600"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <span className="font-black text-sm text-slate-700 dark:text-slate-200">Tampilkan nominal dukungan</span>
          <input
            type="checkbox" checked={local.leaderboardShowAmount}
            onChange={(e) => upd('leaderboardShowAmount', e.target.checked)}
            className="w-5 h-5 accent-blue-600"
          />
        </label>

        {overlayToken && (
          <div className="space-y-2">
            <span className={LABEL}>URL widget OBS</span>
            <div className="flex gap-3">
              <input readOnly value={lbUrl} className="flex-1 bg-transparent font-mono text-xs text-blue-600 dark:text-blue-400 font-bold outline-none truncate" />
              <button type="button" onClick={copy} className={`cursor-pointer px-4 py-3 rounded-none text-xs font-black text-white ${copied ? 'bg-green-500' : 'bg-blue-600'}`}>
                {copied ? 'Tersalin!' : 'Salin'}
              </button>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => saveMutation.mutate(local)}
          disabled={saveMutation.isPending}
          className={`cursor-pointer w-full py-3 rounded-none font-black text-sm text-white flex items-center justify-center gap-3 disabled:opacity-70 ${saved ? 'bg-green-500' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {saved ? <CheckCircle2 size={16} /> : <Save size={16} />}
          {saved ? 'Tersimpan!' : saveMutation.isPending ? 'Menyimpan...' : 'Simpan Pengaturan Leaderboard'}
        </button>
      </div>
    </div>
  );
};

const TierGrid = ({ tiers, onChange }) => {
  const update = (i, key, val) =>
    onChange(tiers.map((t, idx) => idx === i ? { ...t, [key]: val === '' ? null : Number(val) } : t));
  const remove = (i) => onChange(tiers.filter((_, idx) => idx !== i));
  const add = () => {
    if (tiers.length >= MAX_TIERS) return;
    onChange([...tiers, { amount: null, hours: 0, minutes: 1, seconds: 0 }]);
  };
  const input = 'w-full min-w-0 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 text-sm font-bold text-slate-900 dark:text-slate-100 outline-none focus:border-blue-500';

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <p className="font-black text-sm text-slate-700 dark:text-slate-200">Tier Durasi</p>
        <span className="text-xs font-black text-slate-400">{tiers.length}/{MAX_TIERS}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {tiers.map((t, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-6 space-y-3 shadow-sm">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tier {i + 1}</span>
              <button type="button" onClick={() => remove(i)} className="flex items-center cursor-pointer text-red-400 hover:text-red-600" title="Hapus tier">
                <span className='text-sm text-red-400 relative top-[-0.5px] mr-1'>hapus</span>
                <Trash size={16} className='text-red-400' />
              </button>
            </div>

            <label className="block space-y-1">
              <span className="text-[10px] font-black text-slate-400">NOMINAL (Rp)</span>
              <input type="number" min="1" value={t.amount ?? ''} placeholder="5000"
                onChange={e => update(i, 'amount', e.target.value)} className={input} />
            </label>

            <div className="grid grid-cols-3 gap-2">
              {[['hours', 'JAM'], ['minutes', 'MNT'], ['seconds', 'DTK']].map(([key, label]) => (
                <label key={key} className="block space-y-1 min-w-0">
                  <span className="text-[10px] font-black text-slate-400">{label}</span>
                  <input type="number" min="0" value={t[key] ?? ''} placeholder="0"
                    onChange={e => update(i, key, e.target.value)} className={input} />
                </label>
              ))}
            </div>

            <div className="rounded-lg bg-green-100 dark:bg-green-900/40 py-2 text-center font-mono text-sm font-black text-green-700 dark:text-green-300">
              +{formatSeconds((t.hours || 0) * 3600 + (t.minutes || 0) * 60 + (t.seconds || 0))}
            </div>
          </div>
        ))}

        {tiers.length < MAX_TIERS && (
          <button type="button" onClick={add}
            className="cursor-pointer min-h-40 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center gap-2 text-sm font-black text-slate-400 hover:text-blue-500 hover:border-blue-400">
            <Plus size={20} /> Tambah Tier
          </button>
        )}
      </div>
    </div>
  );
};

// ─── MilestonesManager ────────────────────────────────────────────────────────

// Tambah konstanta preset di luar komponen
const COLOR_PRESETS = [
  { label: 'Default',    color: '6366f1', bgcolor: '0f0f19', textcolor: 'ffffff' },
  { label: 'Gold',       color: 'f59e0b', bgcolor: '12100a', textcolor: 'fde68a' },
  { label: 'Cyan Neon',  color: '06b6d4', bgcolor: '020f14', textcolor: '00f5ff' },
  { label: 'Merah Gelap', color: 'ef4444', bgcolor: '1a0a0a', textcolor: 'ffffff' },
  { label: 'Hijau',      color: '10b981', bgcolor: '011a10', textcolor: 'a7f3d0' },
  { label: 'Oranye',     color: 'f97316', bgcolor: '1a0d00', textcolor: 'ffedd5' },
  { label: 'Pink',       color: 'ec4899', bgcolor: '1a0011', textcolor: 'fce7f3' },
  { label: 'Putih Bersih', color: 'e2e8f0', bgcolor: 'ffffff', textcolor: '1e293b' },
];

export const MilestonesManager = ({ overlayToken }) => {
  const queryClient = useQueryClient();
  const { data: raw, isLoading } = useQuery({ queryKey: ['milestones'], queryFn: fetchMilestones });
  const [local, setLocal] = useState(null);
  const [mlCopied, setMlCopied] = useState(false);
  const [mlTextcolor, setMlTextcolor] = useState('ffffff');
  const [mlColor, setMlColor] = useState('6366f1'); 
  const [mlBgcolor, setMlBgcolor] = useState('0f0f19'); 

  const [previewTotals, setPreviewTotals] = useState({});

  useEffect(() => {
    if (raw && !local) {
      const today = new Date().toISOString().slice(0, 10);
      const normalized = (Array.isArray(raw) ? raw : []).map(m => {
        if (!m.period || m.period === '') {
          return { ...m, period: 'since', periodSince: m.periodSince || today };
        }
        return m;
      });
      setLocal(normalized);
    }
  }, [raw]);

  const mutation = useMutation({
    mutationFn: saveMilestones,
    onSuccess: (saved) => queryClient.setQueryData(['milestones'], saved),
    onError: (e) => alert(e.response?.data?.message || 'Gagal simpan'),
  });

  const list = local || [];
  const markDirty = useDebouncedSave(local, v => {
    // tunggu sampai judul dan target terisi
    if (v.every(m => m.title?.trim() && m.targetAmount > 0)) mutation.mutate(v);
  });
  const add = () => { markDirty(); setLocal([...list, { title: '', targetAmount: 1000000, order: list.length, period: 'alltime' }]); };
  const remove = (i) => { markDirty(); setLocal(list.filter((_, idx) => idx !== i)); };
  const upd = (i, key, val) => { markDirty(); setLocal(prev => prev.map((m, idx) => idx === i ? { ...m, [key]: val } : m)); };
  
  const fetchPreviewTotal = async (period, periodSince) => {
    const key = period === 'since' && periodSince ? `since::${periodSince}` : (period || 'alltime');
    if (previewTotals[key] !== undefined) return;
    try {
      const res = await axios.get(`${BASE_URL}/api/milestones/total`, {
        headers: authHeader(),
        params: { period, ...(periodSince ? { periodSince } : {}) }
      });
      setPreviewTotals(prev => ({ ...prev, [key]: res.data.total }));
    } catch {}
  };

  useEffect(() => {
    list.forEach(m => fetchPreviewTotal(m.period || 'alltime', m.periodSince));
    fetchPreviewTotal('alltime');
  }, [list]);

  if (isLoading) return (
    <div className="space-y-5 animate-pulse">
      <div className="bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-slate-200 dark:bg-slate-700 rounded-none" />
          <div className="h-5 w-28 bg-slate-200 dark:bg-slate-700 rounded" />
        </div>
      </div>
      {[...Array(2)].map((_, i) => (
        <div key={i} className="bg-white dark:bg-slate-900 rounded-none p-5 border border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex justify-between">
            <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
            <div className="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-none" />
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-none" />
          </div>
          <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-none" />
        </div>
      ))}
      <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-none" />
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="space-y-3">
        {list.length === 0 && (
          <div className="rounded-none border-2 border-dashed border-slate-200 dark:border-slate-700 py-10 text-center">
            <p className="text-3xl mb-2">🎯</p>
            <p className="font-black text-slate-500 dark:text-slate-400 text-sm">Belum ada milestone</p>
            <p className="text-xs text-slate-400 dark:text-slate-400 font-medium mt-1">Tambah target dukungan untuk ditampilkan ke donor</p>
          </div>
        )}

        <div className="bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 text-white relative overflow-hidden !mb-5">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%)' }} />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-3 flex justify-center items-center rounded-none text-white shadow-lg">
                    <Target size={20} className='relative left-[0.5px] top-[0.8px]' />
                </div>
                <div>
                    <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                        Milestone
                    </h3>
                </div>
              </div>
            </div>
          </div>
        </div>

        {list.map((m, i) => (
          <div key={`milestone-${m._id || ''}-${i}`} className="bg-white dark:bg-slate-900 rounded-none p-6 py-2 md:p-5 md:py-5 border border-slate-100 dark:border-slate-800 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Judul</label>
                <InputField
                  label="Judul"
                  value={m.title}
                  onChange={val => upd(i, 'title', val)}
                  placeholder="contoh: Beli mic baru!"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Target (Rp)</label>
                <InputField
                  label="Target (Rp)"
                  type="number"
                  value={m.targetAmount}
                  onChange={val => upd(i, 'targetAmount', Number(val))}
                />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">
                  Sejak Tanggal
                </p>
                <div className="flex gap-3 items-center">
                  <div className="
                   text-slate-900 dark:text-white 
                  -translate-y-[3px] translate-x-[-3px]
                  [box-shadow:4px_6px_0_#f1f5f9]
                  dark:[box-shadow:4px_4px_0_#99a3b1]
                  hover:translate-y-0 hover:translate-x-0
                  border border-slate-300
                  hover:[box-shadow:0_0_0_#f1f5f9]
                  dark:hover:[box-shadow:0_0_0_#94a3b8]
                  active:translate-y-[2px] active:translate-x-[2px]
                  active:[box-shadow:none]
                active:bg-slate-300 dark:active:bg-slate-800
                  flex-1 flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 h-[44px] rounded-none">
                    <input
                      type="date"
                      value={m.periodSince ? m.periodSince.slice(0, 10) : ''}
                      max={new Date().toISOString().slice(0, 10)}
                      onClick={e => e.target.showPicker?.()}
                      onChange={e => {
                        upd(i, 'periodSince', e.target.value || null);
                        upd(i, 'period', 'since');
                      }}
                      className="flex-1 bg-transparent font-bold text-sm outline-none text-slate-800 dark:text-slate-100"
                    />
                    {m.periodSince && (
                      <button
                        type="button"
                        onClick={() => {
                          upd(i, 'periodSince', null);
                          upd(i, 'period', 'alltime');
                        }}
                        className="
                        cursor-pointer flex-shrink-0 text-slate-400 hover:text-red-400 transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => remove(i)}
                    className="
                      text-slate-900 dark:text-white 
                      -translate-y-[3px] translate-x-[-3px]
                      [box-shadow:4px_6px_0_#f1f5f9]
                      dark:[box-shadow:4px_4px_0_#99a3b1]
                      hover:translate-y-0 hover:translate-x-0
                      border border-slate-300
                      hover:[box-shadow:0_0_0_#f1f5f9]
                      dark:hover:[box-shadow:0_0_0_#94a3b8]
                      active:translate-y-[2px] active:translate-x-[2px]
                      active:[box-shadow:none]
                      active:bg-slate-300 dark:active:bg-slate-800
                    h-[44px] w-max flex-shrink-0 bg-red-500 flex items-center font-bold gap-2 justify-center text-white cursor-pointer p-3 hover:bg-red-600 rounded-none transition-all">
                    <Trash2 size={14} />
                    <p className="text-xs">Hapus</p>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-black text-slate-400 dark:text-slate-400">
                <span>
                  {(() => {
                    const key = m.period === 'since' && m.periodSince
                      ? `since::${m.periodSince}`
                      : (m.period || 'alltime');
                    const total = previewTotals[key] ?? 0;
                    const pct = m.targetAmount > 0 ? Math.min(100, Math.round((total / m.targetAmount) * 100)) : 0;
                    return `Rp ${total.toLocaleString('id-ID')} / Rp ${Number(m.targetAmount || 0).toLocaleString('id-ID')} (${pct}%)`;
                  })()}
                </span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-none overflow-hidden">
                <div
                  className="h-full bg-green-400 rounded-none transition-all"
                  style={{
                    width: (() => {
                      const key = m.period === 'since' && m.periodSince
                        ? `since::${m.periodSince}`
                        : (m.period || 'alltime');
                      const total = previewTotals[key] ?? 0;
                      return m.targetAmount > 0 ? `${Math.min(100, Math.round((total / m.targetAmount) * 100))}%` : '0%';
                    })()
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className='md:w-full w-[100vw] p-4 md:p-6 mx-auto space-y-3 bg-white dark:bg-slate-900 rounded-none shadow-sm border border-slate-100 dark:border-slate-800'>
        <button
          onClick={add}
          disabled={list.length >= 4}
          className="
            text-slate-900 dark:text-white 
            -translate-y-[3px] translate-x-[-3px]
            bg-slate-100 dark:bg-white/20
            [box-shadow:4px_6px_0_#f1f5f9]
            hover:bg-slate-200 dark:hover:bg-slate-700
              dark:[box-shadow:4px_4px_0_#99a3b1]
              hover:translate-y-0 hover:translate-x-00
              border border-slate-300
              hover:[box-shadow:0_0_0_#f1f5f9]
              disabled:opacity-50
              dark:hover:[box-shadow:0_0_0_#94a3b8]
              active:translate-y-[2px] active:translate-x-[2px]
              active:[box-shadow:none]
              active:bg-slate-300 dark:active:bg-slate-800
          cursor-pointer active:scale-[0.99] w-full py-3 border-2 border-dashed border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 rounded-none font-black text-sm hover:border-green-400 dark:hover:border-green-600 hover:bg-green-50 dark:hover:bg-green-950/30 transition-all flex items-center justify-center gap-3">
          <Plus size={16} /> {list.length >= 4 ? 'Maksimal 4 Milestone' : 'Tambah Milestone'} Tambah Milestone
        </button>

        {list.length > 0 && (
          <button
            onClick={() => mutation.mutate(list)}
            disabled={mutation.isPending}
            className="
             text-slate-900 dark:text-white
              -translate-y-[3px] translate-x-[-3px]
              [box-shadow:4px_6px_0_#f1f5f9]
              dark:[box-shadow:4px_4px_0_#99a3b1]
              hover:translate-y-0 hover:translate-x-0
              border border-slate-300
              hover:[box-shadow:0_0_0_#f1f5f9]
              dark:hover:[box-shadow:0_0_0_#94a3b8]
              active:translate-y-[2px] active:translate-x-[2px]
              active:[box-shadow:none]
              active:bg-slate-300 dark:active:bg-slate-800
            cursor-pointer active:scale-[0.99] w-full py-3 md:py-4 bg-green-600 hover:bg-green-700 text-white rounded-none font-black text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-70">
            <Save size={16} /> {mutation.isPending ? 'Menyimpan...' : 'Simpan Milestone'}
          </button>
        )}

        {overlayToken && (
          <div className="space-y-3">
            {/* <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Widget URL OBS</p> */}
              
              {/* ─── PRESET WARNA ─── */}
              <div className="space-y-3 mt-4">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Preset Warna</p>
                <div className="grid grid-cols-4 md:flex md:flex-wrap gap-3.5">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setMlColor(preset.color);
                        setMlBgcolor(preset.bgcolor);
                        setMlTextcolor(preset.textcolor);
                      }}
                      className="
                       text-slate-900 dark:text-white 
                      bg-slate-100 dark:bg-white/20
                      -translate-y-[3px] translate-x-[-3px]
                      [box-shadow:4px_6px_0_#f1f5f9]
                      dark:[box-shadow:4px_4px_0_#99a3b1]
                      hover:translate-y-0 hover:translate-x-0
                      hover:bg-slate-200 dark:hover:bg-slate-700
                      border border-slate-300
                      hover:[box-shadow:0_0_0_#f1f5f9]
                      dark:hover:[box-shadow:0_0_0_#94a3b8]
                      active:translate-y-[2px] active:translate-x-[2px]
                      active:[box-shadow:none]
                      active:bg-slate-300 dark:active:bg-slate-800
                      md:w-max w-full cursor-pointer active:scale-[0.97] flex items-center gap-3 px-3 pr-3.5 md:pr-3 py-4 rounded-none border border-slate-200 dark:border-slate-300 bg-slate-50 dark:bg-slate-800 hover:border-slate-400 dark:hover:border-slate-500 transition-all"
                    >
                      {/* Swatch mini 3 warna */}
                      <div className="flex rounded-md overflow-hidden w-full md:w-9 h-4 flex-shrink-0 border border-black/10">
                        <div style={{ background: `#${preset.bgcolor}`, flex: 1 }} />
                        <div style={{ background: `#${preset.color}`,  flex: 1 }} />
                        <div style={{ background: `#${preset.textcolor}`, flex: 1 }} />
                      </div>
                      <span className="md:flex hidden text-[10px] font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap">
                        {preset.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Color pickers */}
              <div className="mt-4 md:mt-0 grid grid-cols-2 md:flex gap-3 w-full">
                {[
                  { label: 'Progres', value: mlColor, onChange: setMlColor, default: '6366f1' },
                  { label: 'Overlay',  value: mlBgcolor, onChange: setMlBgcolor, default: '0f0f19' },
                  { label: 'Teks', value: mlTextcolor, onChange: setMlTextcolor, default: 'ffffff' },
                ].map(({ label, value, onChange, default: def }) => (
                  <div key={label} className="w-full justify-between md:w-max flex items-center gap-3 px-3 py-3.5 bg-slate-500/20 rounded-none border border-slate-200 dark:border-slate-700">
                    <input
                      type="color"
                      value={`#${value}`}
                      onChange={e => onChange(e.target.value.replace('#', ''))}
                      className="w-10 h-full rounded cursor-pointer border-0 bg-transparent flex-shrink-0"
                    />
                    <span className="md:flex relative top-[1px] hidden font-mono text-xs text-slate-500 dark:text-slate-400 flex-1">#{value}</span>
                    <label className="text-[10px] ml-4 relative top-[0px] min-w-max font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest flex-shrink-0">{label}</label>
                  </div>
                ))}
              </div>

              {/* ─── PREVIEW MILES ─── */}
              {list.length > 0 && (
                <div className="space-y-2 mt-3">
                  {/* <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">Preview</p> */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      {
                        key: 'miles1', label: 'Miles 1', Component: Miles1, 
                        props: { 
                          displayList: list.slice(0, 4).map(m => {
                            const key = m.period === 'since' && m.periodSince
                              ? `since::${m.periodSince}`
                              : (m.period || 'alltime');
                            const total = previewTotals[key] ?? m.currentAmount ?? 0;
                            return { ...m, currentAmount: total, progress: m.targetAmount > 0 ? Math.min(100, Math.round((total / m.targetAmount) * 100)) : 0, reached: total >= m.targetAmount };
                          }), 
                          totalDonation: previewTotals['alltime'] ?? 0, 
                          activeIdx: 0, color: mlColor, bgcolor: mlBgcolor, textcolor: mlTextcolor 
                        } 
                      },
                      { 
                        key: 'miles2', label: 'Miles 2', Component: Miles2, 
                        props: { 
                          displayList: list.slice(0, 4).map(m => {
                            const key = m.period === 'since' && m.periodSince
                              ? `since::${m.periodSince}`
                              : (m.period || 'alltime');
                            const total = previewTotals[key] ?? m.currentAmount ?? 0;
                            return { ...m, currentAmount: total, progress: m.targetAmount > 0 ? Math.min(100, Math.round((total / m.targetAmount) * 100)) : 0, reached: total >= m.targetAmount };
                          }), 
                          totalDonation: previewTotals['alltime'] ?? 0, 
                          color: mlColor, bgcolor: mlBgcolor, textcolor: mlTextcolor 
                        } 
                      },
                    ].map(({ key, label, Component, props }) => (
                      <div key={key} className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest text-left">{label}</p>
                        <div
                          className="bg-slate-500/20 h-max md:min-h-[300px] md:py-10 rounded-none overflow-hidden relative flex justify-center items-center"
                        >
                          <div 
                            className='flex justify-center items-center scale-[0.55] md:scale-[0.8] 2xl: 2xl:scale-[]scale-[1]'>
                            <Component {...props} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            <div className="space-y-3 mt-8">
              {['miles1', 'miles2'].map(t => (
                <div key={t} className="flex gap-3 items-center bg-slate-500/20 px-4 p-3 rounded-none">
                  <span className="text-[12px] font-black text-slate-400 w-14 flex-shrink-0">{t === 'miles1' ? 'Miles 1' : 'Miles 2'}</span>
                  <input
                    readOnly
                    value={`${window.location.origin}/widget/${overlayToken}/milestones?theme=${t}&color=${mlColor}&bgcolor=${mlBgcolor}&textcolor=${mlTextcolor}`}
                    className="flex-1 bg-transparent font-mono text-[12px] text-blue-600 dark:text-blue-400 font-bold outline-none truncate"
                  />
                 <button
                    onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/widget/${overlayToken}/milestones?theme=${t}&color=${mlColor}&bgcolor=${mlBgcolor}&textcolor=${mlTextcolor}`);
                      setMlCopied(prev => ({ ...prev, [t]: true }));
                      setTimeout(() => setMlCopied(prev => ({ ...prev, [t]: false })), 500);
                    }}
                    className={`cursor-pointer active:scale-[0.98] px-3 py-3 rounded-none text-xs font-black transition-all flex items-center gap-3.5 flex-shrink-0 ${
                      mlCopied[t] ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}>
                    {mlCopied[t] ? <><CheckCircle2 size={12} /> Tersalin!</> : 'Salin'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};