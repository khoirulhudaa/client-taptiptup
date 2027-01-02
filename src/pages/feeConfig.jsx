// feeConfigPage.jsx
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { BadgeDollarSignIcon, Users, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '../lib/axiosInstance';
import SaveToast from '../components/saveToast';

const fetchFeeConfig = async () => (await api.get('/api/overlay/settings')).data;
const saveFeeConfig  = async (d) => (await api.put('/api/overlay/settings', d)).data;

const FEE_PERCENT = 0.035; // 3.5%
const ADMIN_FEE   = 3500;  // Rp 1.500 tetap ditanggung streamer

const formatRupiah = (num) =>
  new Intl.NumberFormat('id-ID').format(Math.round(num));

const InputField = ({ label, ...props }) => (
  <div className="w-full flex pl-[3px] items-center bg-slate-100 dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-[16px] overflow-hidden focus-within:border-blue-500 dark:focus-within:border-blue-500 transition-all shadow-sm">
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

// ─── Simulator ────────────────────────────────────────────────────────────────
const FeeSimulator = ({ feeBearer }) => {
  const [nominal, setNominal] = useState(100000);
  const amt = parseFloat(nominal) || 0;

  const percentFee = Math.round(amt * FEE_PERCENT);

  // Donor membayar
  const donorPays = feeBearer === 'donor' 
    ? amt + percentFee 
    : amt;

  // Streamer menerima (setelah potongan 3.5%)
  const streamerGets = feeBearer === 'donor' 
    ? amt 
    : amt - percentFee;

  const PRESETS = [20000, 50000, 100000, 500000];

  return (
    <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 rounded-[16px] p-5 space-y-4">
      <p className="text-[10px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">
        SIMULASI KALKULASI FEE
      </p>

      {/* Preset buttons */}
      <div className="w-full grid grid-cols-4 md:grid-cols-4 gap-3.5">
        {PRESETS.map(v => (
          <button
            key={v}
            onClick={() => setNominal(v)}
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
              px-3 py-3 rounded-[16px] text-xs font-black transition-all border-2 cursor-pointer active:scale-[0.97] ${
              nominal === v
                ? 'bg-indigo-600 border-indigo-600 !text-black'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-300 text-slate-400 hover:border-indigo-300'
            }`}
          >
            {v >= 1000000 ? `${v / 1000000}jt` : `${v / 1000}K`}
          </button>
        ))}
      </div>

      {/* Input nominal */}
      <InputField
        label="Rupiah"
        type="number"
        value={nominal}
        onChange={val => setNominal(Number(val))}
      />

      {/* Breakdown */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="font-medium text-slate-400 dark:text-slate-400">Nominal donasi</span>
          <span className="font-medium">Rp {formatRupiah(amt)}</span>
        </div>

        <div className="flex justify-between text-red-300">
          <span className='font-medium'>Biaya admin 3.5%</span>
          <span className='font-medium'>- Rp {formatRupiah(percentFee)}</span>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-700 pt-3 mt-2">
          {feeBearer === 'donor' && (
            <div className="flex justify-between text-amber-600 dark:text-amber-400 font-bold">
              <span className='font-medium'>Donor membayar total</span>
              <span className='font-medium'>Rp {formatRupiah(donorPays)}</span>
            </div>
          )}
          <div className="flex justify-between pb-1 text-emerald-600 dark:text-emerald-400 font-bold">
            <span>Streamer menerima</span>
            <span>Rp {formatRupiah(streamerGets)}</span>
          </div>
        </div>  

        <p className="text-[10px] text-slate-400 pt-3 border-t border-slate-200 dark:border-slate-700 ">
          Biaya Rp 4.000 saat penarikan tetap ditanggung streamer
        </p>
      </div>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export const FeeConfigPage = () => {
  const queryClient = useQueryClient();
  const [feeBearer, setFeeBearer] = useState('streamer');
  const [saved, setSaved] = useState(false);

  const { data: profileData, isLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: fetchFeeConfig,
  });

  useEffect(() => {
    if (profileData) {
      const s = profileData.settings || profileData.overlaySetting || {};
      setFeeBearer(s.feeBearer || 'streamer');
    }
  }, [profileData]);

  const saveMutation = useMutation({
    // kirim field yang berubah saja, supaya setting lain tidak tertimpa data lama
    mutationFn: (bearer) => saveFeeConfig({ feeBearer: bearer }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      setSaved(true);
      // setTimeout(() => setSaved(false), 2500);
    },
    onError: (err) => {
      const s = profileData?.settings || profileData?.overlaySetting || {};
      setFeeBearer(s.feeBearer || 'streamer'); // kembalikan ke nilai tersimpan
      alert(err.response?.data?.message || 'Gagal menyimpan konfigurasi');
    },
  });

  const handleSelect = (id) => {
    if (id === feeBearer || saveMutation.isPending) return;
    setSaved(false);
    setFeeBearer(id);
    saveMutation.mutate(id);
  };

  const OPTIONS = [
    {
      id: 'streamer',
      icon: <Wallet size={19} />,
      title: 'Streamer Menanggung',
      subtitle: '3.5% dipotong dari saldo streamer',
      desc: 'Donor hanya membayar sesuai nominal yang diketik. Biaya 3.5% akan dipotong otomatis dari saldo kamu saat donasi masuk. Biaya tetap Rp4.000 dibebankan saat penarikan.',
      badge: 'Ramah Donor',
      badgeColor: 'bg-emerald-100 dark:bg-white text-black',
      borderActive: 'border-emerald-500',
      bgActive: 'bg-emerald-50 dark:bg-emerald-950/30',
      iconColor: 'bg-emerald-500',
    },
    {
      id: 'donor',
      icon: <Users size={19} />,
      title: 'Donatur Menanggung',
      subtitle: '3.5% ditambahkan ke nominal donasi',
      desc: 'Donor akan membayar nominal + 3.5%. Streamer menerima persis sesuai nominal yang diinput donor. Biaya tetap Rp4.000 tetap ditanggung streamer saat penarikan.',
      badge: 'Saldo Penuh',
      badgeColor: 'bg-emerald-100 dark:bg-white text-black',
      borderActive: 'border-emerald-500',
      bgActive: 'bg-emerald-50 dark:bg-emerald-950/30',
      iconColor: 'bg-emerald-500',
    },
  ];

  return (
    <motion.div className="w-full space-y-5 pb-10" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-5 bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-[16px] p-4 md:p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%)' }} />
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-3 rounded-[16px] text-white shadow-lg">
                  <BadgeDollarSignIcon size={20} />
              </div>
              <div>
                  <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                      Biaya layanan
                  </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="md:bg-white/30 md:dark:bg-slate-900/60 rounded-[16px] p-4 md:p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-5">
        {isLoading ? (
          <div className="py-12 text-center text-slate-400">Memuat konfigurasi...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {OPTIONS.map(opt => (
              <button
                key={opt.id}
                onClick={() => handleSelect(opt.id)}
                disabled={saveMutation.isPending}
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
                  cursor-pointer active:scale-[0.98] text-left p-6 rounded-[16px] border-2 transition-all space-y-4 ${
                  feeBearer === opt.id
                    ? `${opt.borderActive} ${opt.bgActive} shadow-lg`
                    : 'border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className={`${opt.iconColor} p-3 rounded-[16px] text-white shadow-md`}>
                    {opt.icon}
                  </div>
                  <div className={`px-3 py-1 rounded-[16px] text-[10px] font-bold ${opt.badgeColor}`}>
                    {opt.badge}
                  </div>
                </div>

                <div>
                  <p className="font-black text-base">{opt.title}</p>
                  <p className="text-[11px] text-slate-400 font-bold">{opt.subtitle}</p>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed border-t pt-3">
                  {opt.desc}
                </p>
              </button>
            ))}
          </div>
        )}

        <FeeSimulator feeBearer={feeBearer} />

        {/* Ringkasan */}
        <div className={`p-5 rounded-[16px] border ${feeBearer === 'streamer' 
          ? 'bg-indigo-50 border-indigo-200 dark:bg-indigo-950/30' 
          : 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/30'}`}>
          <p className="font-black text-sm mb-1">
            {feeBearer === 'streamer' 
              ? 'Mode Aktif: Streamer Menanggung 3.5%' 
              : 'Mode Aktif: Donor Menanggung 3.5%'}
          </p>
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            {feeBearer === 'streamer' 
              ? 'Donor bayar Rp100.000 → Streamer terima Rp96.500' 
              : 'Donor bayar Rp103.500 → Streamer terima Rp100.000'}
          </p>
          {/* <p className="text-[10px] text-slate-400 mt-2">* Rp4.000 selalu dipotong saat penarikan dana</p> */}
        </div>

        <button
          onClick={() => saveMutation.mutate(feeBearer)}
          disabled={saveMutation.isPending}
          className="
            !text-slate-900 
          bg-slate-100 dark:bg-white/20
          -translate-y-[3px] translate-x-[-3px]
          [box-shadow:4px_6px_0_#f1f5f9]
          dark:[box-shadow:4px_4px_0_#99a3b1]
          hover:translate-y-0 hover:translate-x-0
          hover:brightness-80
          border border-slate-300
          hover:[box-shadow:0_0_0_#f1f5f9]
          dark:hover:[box-shadow:0_0_0_#94a3b8]
          active:translate-y-[2px] active:translate-x-[2px]
          active:[box-shadow:none]
          active:bg-slate-300 dark:active:bg-slate-800
          cursor-pointer active:scale-[0.98] w-full py-4 bg-indigo-600 hover:bg-indigo-700 font-black md-text-md text-sm rounded-[16px] transition-all active:scale-[0.98] disabled:opacity-60"
        >
          {saveMutation.isPending ? 'Menyimpan...' : 'Simpan Konfigurasi Fee'}
        </button>
      </div>

      <SaveToast
        open={saved}
        onClose={() => setSaved(false)}
        title="Tersimpan!"
        message="Pengaturan biaya layanan sudah disimpan."
      />

    </motion.div>
  );
};