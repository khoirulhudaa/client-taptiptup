    // pages/VoiceSettings.jsx
    // Tab baru di sidebar — activeTab = 'voiceSettings'
    // Fitur: test kirim voice note (rekam langsung), pengaturan durasi, URL overlay

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import {
    CheckCircle2,
    Plus,
    RefreshCw,
    Save,
    Timer,
    Zap
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { VoiceRecorder } from '../components/voiceOver';
import api from '../lib/axiosInstance';

    // ─── Helpers ──────────────────────────────────────────────────────────────────

    const APP_URL = window.location.origin;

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

    // ─── VoiceDurationSettings ────────────────────────────────────────────────────

    const VoiceDurationSettings = ({ settings, onChange, saveSettingsMutation }) => {
    const base    = Number(settings.voiceBaseDuration)     || 10;
    const perAmt  = Number(settings.voiceExtraPerAmount)   || 10000;
    const extraDur= Number(settings.voiceExtraDuration)    || 5;

    const previewDurations = [
        { label: 'Rp 10.000', amount: 10000 },
        { label: 'Rp 50.000', amount: 50000 },
        // { label: 'Rp 100.000', amount: 100000 },
        // { label: 'Rp 500.000', amount: 500000 },
        // { label: 'Rp 1.000.000', amount: 1000000 },
    ].map(({ label, amount }) => ({
        label,
        seconds: base + Math.floor(amount / (perAmt || 1)) * extraDur,
    }));

    return (
        <div className="bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm rounded-none p-4 md:p-6 shadow-xs border border-slate-100 dark:border-slate-800">
         <div className="!mb-6 flex items-center gap-4">
            <div className="bg-purple-500 p-3 rounded-none text-white shadow-lg">
                <Timer size={20} />
            </div>
            <div>
                <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                    Durasi Rekam
                </h3>
            </div>
        </div>

        <div className="space-y-5">
            {/* Durasi Dasar */}
            <div>
            <label className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-2">
                Durasi Dasar (detik)
            </label>
            <InputField
                label="Detik"
                type="number"
                min={1}
                value={settings.voiceBaseDuration ?? 10}
                onChange={v => onChange('voiceBaseDuration', v === '' ? '' : Number(v))}
                inputClassName="text-center"
            />
            </div>

            {/* Tambahan per nominal */}
            <div>
            <label className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest block mb-2">
                Tambahan Durasi
            </label>
            <div className="md:flex items-center gap-3 space-y-3 md:space-y-0">
                <div className="flex-1">
                {/* <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">
                    Setiap Rp
                </label> */}
                <InputField
                    label="Setiap Rp"
                    type="number"
                    min={1000}
                    value={settings.voiceExtraPerAmount ?? 10000}
                    onChange={v => onChange('voiceExtraPerAmount', v === '' ? '' : Number(v))}
                    inputClassName="text-center"
                />
                </div>
                <div className="hidden md:flex items-center text-slate-400 dark:text-slate-500 font-black mt-4">
                <Plus size={18} className='relative top-[-6px]' />
                </div>
                <div>
                {/* <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">
                    Detik Tambah
                </label> */}
                <InputField
                    label="+ Detik"
                    type="number"
                    min={0}
                    value={settings.voiceExtraDuration ?? 5}
                    onChange={v => onChange('voiceExtraDuration', v === '' ? '' : Number(v))}
                    inputClassName="text-center"
                    />
                </div>
            </div>
            </div>
        </div>

        {/* Preview kalkulasi */}
        <div className="mt-3 md:bg-slate-50 md:dark:bg-slate-800/70 md:p-3 md:rounded-none md:border border-dashed border-slate-200 dark:border-slate-700">
            <p className="font-black text-xs text-slate-400 dark:text-slate-500 mb-4 uppercase tracking-widest">
            Simulasi Durasi
            </p>
            <div className="grid grid-cols-2 mb-2 md:grid-cols-2 gap-3 md:justify-between">
            {previewDurations.map(({ label, seconds }, index) => (
                <div 
                    key={label} 
                    className={`w-full rounded-lg py-3 border border-slate-100/20 py-1 px-3 flex md:justify-between gap-1.5 md:gap-4 items-center`}
                >
                    <span className="text-sm text-slate-600 dark:text-slate-300">{label} - </span>
                    <span className="font-black text-slate-900 dark:text-white text-sm">
                    {seconds} detik
                    </span>
                </div>
                ))}
            </div>
        </div>

        <button
            onClick={() => saveSettingsMutation.mutate(settings)}
            disabled={saveSettingsMutation.isPending}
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
            cursor-pointer active:scale-[0.97] hover:brightness-90 w-full bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-none font-black text-sm transition-all disabled:opacity-70 flex items-center justify-center gap-2 mt-3"
        >
            <Save size={20} />
            {saveSettingsMutation.isPending ? 'Menyimpan...' : 'Simpan Durasi Voice'}
        </button>
        </div>
    );
    };

    // ─── InstantTestVoice ─────────────────────────────────────────────────────────

    const InstantTestVoice = ({ user, localSettings }) => {
        const [isSending, setIsSending]         = useState(false);
        const [lastSent, setLastSent]           = useState(null);
        const [voiceUrl, setVoiceUrl]           = useState('');
        const [customName, setCustomName]       = useState('Seseorang');
        const [customAmount, setCustomAmount]   = useState(50000);
        const [customMsg, setCustomMsg]         = useState('');

        // Perhitungan Durasi
        const base   = Number(localSettings?.voiceBaseDuration)     || 10;
        const perAmt = Number(localSettings?.voiceExtraPerAmount)   || 10000;
        const extra  = Number(localSettings?.voiceExtraDuration)    || 5;

        const extraSeconds = perAmt > 0 
            ? Math.floor(customAmount / perAmt) * extra 
            : 0;

        const actualDuration = base + extraSeconds;
        const maxRecordSeconds = actualDuration;   // ← Diubah jadi sama persis

        const sendTest = async () => {
            if (!user?.overlayToken || !voiceUrl) return;
            setIsSending(true);
            try {
                await api.post('/api/test-alert/send', {
                    targetUsername: user.username,
                    donorName:      customName,
                    amount:         Number(customAmount),
                    message:        customMsg || null,
                    mediaUrl:       null,
                    mediaType:      null,
                    voiceUrl:       voiceUrl,
                });
                setLastSent(new Date());
                toast.success('✅ Voice test terkirim ke OBS!');
            } catch (err) {
                toast.error(err.response?.data?.message || 'Gagal mengirim test');
            } finally {
                setIsSending(false);
            }
        };

        return (
            <div className="bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm rounded-none p-4 md:p-6 shadow-xs border border-slate-100 dark:border-slate-800 space-y-3">
                <div className="flex items-center gap-4">
                    <div className="bg-rose-500 p-3 rounded-none text-white shadow-lg">
                        <Zap size={20} />
                    </div>
                    <div>
                        <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                            Testing Rekam
                        </h3>
                    </div>
                </div>

                {/* VoiceRecorder */}
                <div className="space-y-2 mt-6">
                    <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                        <span className="text-white font-medium">
                            Maksimal {maxRecordSeconds} detik 
                        </span>
                    </label>

                    <VoiceRecorder
                        onVoiceReady={(url) => setVoiceUrl(url || '')}
                        maxSeconds={maxRecordSeconds}
                        disabled={false}
                    />
                </div>

                {/* Tombol kirim */}
                <button
                    onClick={sendTest}
                    disabled={isSending || !voiceUrl || !user?.overlayToken}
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
                    cursor-pointer active:scale-[0.97] hover:brightness-90 w-full py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-none font-black text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 shadow-lg shadow-rose-200 dark:shadow-rose-900/30"
                >
                    {isSending ? (
                        <><RefreshCw size={18} className="animate-spin" /> Mengirim...</>
                    ) : (
                        <><Zap size={18} /> Kirim Voice Test ke OBS</>
                    )}
                </button>

                {/* Last sent notification */}
                <AnimatePresence>
                    {lastSent && (
                        <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 rounded-none px-4 py-3 border border-emerald-100 dark:border-emerald-900"
                        >
                            <CheckCircle2 size={14} />
                            Voice test terakhir dikirim: {lastSent.toLocaleTimeString('id-ID')}
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-950/30 p-4 rounded-none border border-blue-200 dark:border-blue-800">
                    <div className='w-[85%]'>
                    <p className="text-[11px] font-black text-blue-400 dark:text-white uppercase tracking-widest mb-1">
                        Link OBS Voice
                    </p>
                    <input
                        readOnly
                        value={`${window.location.origin}/overlay/${user.overlayToken}/voice`}
                        className="flex-1 w-full bg-transparent font-mono text-xs text-blue-600 dark:text-blue-300 font-bold outline-none truncate max-w-[86%]"
                        />
                    </div>
                    <div className="flex gap-3">
                    <button
                        onClick={() => copyToClipboard(`${window.location.origin}/overlay/${user.overlayToken}/mediashare`, 'URL OBS Alert')}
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
                        cursor-pointer active:scale-[0.99] cursor-pointer active:scale-[0.98] px-3 py-3 rounded-none text-xs font-black transition-all flex items-center gap-3.5 bg-blue-600 hover:bg-blue-700 text-white`}>
                        Salin
                    </button>
                    </div>
                </div>
            </div>
        );
    };

    const fetchProfile  = async () => (await api.get('/api/overlay/settings')).data;
    const saveSettings  = async (s) => {
    const clean = JSON.parse(JSON.stringify(s, (key, val) => {
        if (val instanceof HTMLElement || val instanceof Element) return undefined;
        return val;
    }));
    return (await api.put('/api/overlay/settings', clean)).data;
    };

    export const VoiceSettingsPage = ({ user, onCopyUrl }) => {
    const queryClient = useQueryClient();
    const [localSettings, setLocalSettings] = useState(null);
    const [showToast, setShowToast]         = useState(false);

    const { data: profileData } = useQuery({
        queryKey: ['profile'],
        queryFn: fetchProfile,
        refetchInterval: 60000,
    });

    useEffect(() => {
        if (profileData) {
            const s = profileData.settings || profileData.overlaySetting || {};
            setLocalSettings({
                voiceBaseDuration:   s.voiceBaseDuration   ?? 10,
                voiceExtraPerAmount: s.voiceExtraPerAmount ?? 10000,
                voiceExtraDuration:  s.voiceExtraDuration  ?? 5,
                ...s,                    // ini tetap dipertahankan
            });
        }
    }, [profileData]); // hapus kondisi !localSettings

    const saveSettingsMutation = useMutation({
        mutationFn: saveSettings,
        onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['profile'] });
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
        toast.success('✅ Pengaturan voice tersimpan!');
        },
        onError: (err) => toast.error(err.response?.data?.message || 'Gagal menyimpan'),
    });

    const upd = useCallback((key, val) => {
        setLocalSettings(prev => ({ ...prev, [key]: val }));
    }, []);

    const handleCopy = (url, label) => {
        navigator.clipboard.writeText(url);
        toast.success(`✅ URL ${label} tersalin!`);
        if (onCopyUrl) onCopyUrl(url, label);
    };

    if(!localSettings) return (
        <div className="space-y-6 pb-6 w-full animate-pulse">
            {/* Info card */}
            <div className="bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 space-y-5">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-none flex-shrink-0" />
                <div className="h-5 w-36 bg-slate-200 dark:bg-slate-700 rounded-none" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-none">
                    <div className="w-6 h-6 bg-slate-200 dark:bg-slate-600 rounded-none flex-shrink-0" />
                    <div className="flex-1 space-y-1.5">
                    <div className="h-3 bg-slate-200 dark:bg-slate-600 rounded-none w-3/4" />
                    <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-none w-full" />
                    <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-none w-5/6" />
                    </div>
                </div>
                ))}
            </div>
            </div>

            {/* URL Overlay */}
            <div className="bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 space-y-5">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-none flex-shrink-0" />
                <div className="h-5 w-28 bg-slate-200 dark:bg-slate-700 rounded-none" />
            </div>
            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-none" />
            <div className="h-2.5 w-4/5 bg-slate-100 dark:bg-slate-800 rounded-none" />
            <div className="bg-slate-100 dark:bg-slate-800 p-5 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-none space-y-2">
                <div className="h-2.5 w-20 bg-slate-200 dark:bg-slate-600 rounded-none" />
                <div className="h-2.5 w-48 bg-slate-100 dark:bg-slate-700 rounded-none" />
                <div className="h-3 w-72 bg-slate-200 dark:bg-slate-600 rounded-none mt-2" />
            </div>
            </div>

            {/* Durasi settings */}
            <div className="bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 space-y-6">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-none flex-shrink-0" />
                <div className="h-5 w-24 bg-slate-200 dark:bg-slate-700 rounded-none" />
            </div>
            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-800 rounded-none" />
            <div className="h-2.5 w-3/4 bg-slate-100 dark:bg-slate-800 rounded-none" />
            <div className="space-y-5">
                <div className="h-2.5 w-32 bg-slate-200 dark:bg-slate-700 rounded-none" />
                <div className="h-12 w-full bg-slate-100 dark:bg-slate-800 rounded-none" />
                <div className="h-2.5 w-28 bg-slate-200 dark:bg-slate-700 rounded-none" />
                <div className="flex gap-3">
                <div className="flex-1 h-12 bg-slate-100 dark:bg-slate-800 rounded-none" />
                <div className="w-24 h-12 bg-slate-100 dark:bg-slate-800 rounded-none" />
                </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/70 p-5 border border-dashed border-slate-200 dark:border-slate-700 rounded-none">
                <div className="h-2.5 w-28 bg-slate-200 dark:bg-slate-600 rounded-none mb-4" />
                <div className="flex flex-wrap gap-2">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-8 w-28 bg-slate-200 dark:bg-slate-700 rounded-none" />
                ))}
                </div>
            </div>
            <div className="h-12 w-full bg-slate-200 dark:bg-slate-700 rounded-none" />
            </div>

            {/* Test voice */}
            <div className="bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-none p-4 md:p-6 space-y-5">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-none flex-shrink-0" />
                <div className="space-y-1.5">
                <div className="h-4 w-24 bg-slate-200 dark:bg-slate-700 rounded-none" />
                <div className="h-2.5 w-48 bg-slate-100 dark:bg-slate-800 rounded-none" />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(3)].map((_, i) => (
                <div key={i} className={`space-y-1.5 ${i === 2 ? 'md:col-span-2' : ''}`}>
                    <div className="h-2.5 w-20 bg-slate-200 dark:bg-slate-700 rounded-none" />
                    <div className="h-11 w-full bg-slate-100 dark:bg-slate-800 rounded-none" />
                </div>
                ))}
            </div>
            <div className="flex flex-wrap gap-2">
                {[...Array(6)].map((_, i) => (
                <div key={i} className="h-8 w-14 bg-slate-100 dark:bg-slate-800 rounded-none" />
                ))}
            </div>
            <div className="h-24 w-full bg-slate-100 dark:bg-slate-800 rounded-none" />
            <div className="h-12 w-full bg-slate-200 dark:bg-slate-700 rounded-none" />
            </div>
        </div>
        );

    return (
        <div className="space-y-5 pb-0 w-full">
        {/* ── Save Toast ── */}
        <AnimatePresence>
            {showToast && (
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 20, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                className="fixed top-0 left-1/2 -translate-x-1/2 z-[100] bg-slate-900/70 text-white px-8 py-4 rounded-none shadow-2xl flex items-center gap-3 font-bold border border-white/10 backdrop-blur-md"
            >
                <CheckCircle2 size={18} className="text-green-500" /> Pengaturan Voice Tersimpan!
            </motion.div>
            )}
        </AnimatePresence>

        {/* Instant Test */}
        <InstantTestVoice user={user} localSettings={localSettings} />
        
        {/* Durasi */}
        <VoiceDurationSettings
            settings={localSettings}
            onChange={upd}
            saveSettingsMutation={saveSettingsMutation}
        />
        
        </div>
    );
    };

    export default VoiceSettingsPage;