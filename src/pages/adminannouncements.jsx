// pages/AdminAnnouncements.jsx
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Calendar,
  Clock,
  Eye,
  ImageIcon,
  Info,
  Loader2,
  Megaphone,
  PenLine,
  Send,
  Plus,
  Star,
  Trash2,
  Wrench,
  X,
  Zap
} from 'lucide-react';
import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../lib/axiosInstance';
import { Bold, Italic } from 'lucide-react';
import FormattedText from '../components/FormattedText';

// ─── Helpers ─────────────────────────────────────────────────────────────────

const TYPE_CONFIG = {
  info:        { label: 'Info',        icon: <Info size={13} />,         color: 'bg-blue-500',   text: 'text-blue-600',   badge: 'bg-blue-100 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-900' },
  warning:     { label: 'Peringatan',  icon: <AlertTriangle size={13} />, color: 'bg-amber-500',  text: 'text-amber-600',  badge: 'bg-amber-100 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-900' },
  update:      { label: 'Update',      icon: <Zap size={13} />,           color: 'bg-emerald-500',text: 'text-emerald-600',badge: 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900' },
  promo:       { label: 'Promo',       icon: <Star size={13} />,          color: 'bg-pink-500',   text: 'text-pink-600',   badge: 'bg-pink-100 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400 border-pink-200 dark:border-pink-900' },
  maintenance: { label: 'Maintenance', icon: <Wrench size={13} />,        color: 'bg-slate-500',  text: 'text-slate-600',  badge: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700' },
};

const fmtDate = (d) => d ? new Date(d).toLocaleString('id-ID', { day:'2-digit', month:'short', year:'numeric', hour:'2-digit', minute:'2-digit' }) : '-';

const isExpired = (d) => d && new Date(d) < new Date();

const MAX_TITLE = 50;
const MAX_DESCRIPTION = 500;

const htmlToMarkers = (html) => {
  const runs = [];
  const push = (text, b = false, i = false) => {
    const last = runs[runs.length - 1];
    if (last && last.b === b && last.i === i) last.text += text;
    else runs.push({ text, b, i });
  };

  const walk = (node, b, i) => {
    if (node.nodeType === Node.TEXT_NODE) return push(node.textContent.replace(/\s+/g, ' '), b, i);
    if (node.nodeType !== Node.ELEMENT_NODE) return;

    const tag = node.tagName;
    if (tag === 'STYLE' || tag === 'SCRIPT') return;
    if (tag === 'BR') return push('\n');

    // Google Docs membungkus semuanya dengan <b style="font-weight:normal">
    const { fontWeight: w, fontStyle: s } = node.style;
    const bold = w ? w === 'bold' || Number(w) >= 600 : b || /^(B|STRONG|H[1-6])$/.test(tag);
    const italic = s ? s === 'italic' : i || tag === 'I' || tag === 'EM';
    const block = /^(P|DIV|LI|UL|OL|TR|H[1-6])$/.test(tag);

    if (block) push('\n');
    if (tag === 'LI') push('• ');
    node.childNodes.forEach((child) => walk(child, bold, italic));
    if (block) push('\n');
  };

  walk(new DOMParser().parseFromString(html, 'text/html').body, false, false);

  return runs
    .map(({ text, b, i }) => {
      const mark = (b ? '**' : '') + (i ? '*' : '');
      if (!mark) return text;
      // penanda dipasang per baris, spasi tetap di luar
      return text.replace(/[^\n]+/g, (line) =>
        line.replace(/^(\s*)(.*?\S)(\s*)$/, `$1${mark}$2${mark}$3`));
    })
    .join('')
    .replace(/[ \t]*\n[ \t]*/g, '\n')
    .replace(/•\s+/g, '• ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

// ─── API ─────────────────────────────────────────────────────────────────────

const fetchAnnouncements = async (params = {}) => {
  const q = new URLSearchParams(params);
  return (await api.get(`/api/announcements/admin?${q}`)).data;
};

// ─── AnnouncementForm ─────────────────────────────────────────────────────────

const AnnouncementForm = ({ initial, onClose, onSuccess }) => {
  const isEdit = !!initial?._id;
  const [form, setForm] = useState({
    title: initial?.title || '',
    description: initial?.description || '',
    type: initial?.type || 'info',
    expiresAt: initial?.expiresAt ? new Date(initial.expiresAt).toISOString().slice(0,16) : '',
    isActive: initial?.isActive !== false,
    removeImage: false,
    sendDiscord: true,
    isUrgent: false,
    onlySelected: false,
    userIds: [],
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(initial?.imageUrl || null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef();
  const descRef = useRef(null);

  const { data: accounts = [] } = useQuery({
    queryKey: ['announcementWebhookAccounts'],
    queryFn: async () => (await api.get('/api/announcements/admin/webhooks')).data,
    enabled: !isEdit,
  });

  const handlePaste = (e) => {
  const html = e.clipboardData.getData('text/html');
  const plain = e.clipboardData.getData('text/plain').replace(/\r\n/g, '\n');
  const text = (html && htmlToMarkers(html)) || plain;
  if (!text) return;
  e.preventDefault();

  const { selectionStart: start, selectionEnd: end, value } = e.target;
  const next = value.slice(0, start) + text + value.slice(end);
  if (next.length > MAX_DESCRIPTION) {
    toast.error(`Teks terlalu panjang (${next.length}/${MAX_DESCRIPTION}), akan terpotong`);
  }
  upd('description', next.slice(0, MAX_DESCRIPTION));
};

  const format = (mark) => {
    const el = descRef.current;
    const { selectionStart: start, selectionEnd: end, value } = el;
    const selected = value.slice(start, end) || 'teks';
    const next = value.slice(0, start) + mark + selected + mark + value.slice(end);
    if (next.length > MAX_DESCRIPTION) return toast.error('Melebihi batas karakter');

    upd('description', next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + mark.length, start + mark.length + selected.length);
    });
  };

  const handleKeyDown = (e) => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const mark = { b: '**', i: '*' }[e.key.toLowerCase()];
    if (!mark) return;
    e.preventDefault();
    format(mark);
  };

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    upd('removeImage', false);
  };

  const removeImg = () => {
    setImage(null);
    setPreview(null);
    upd('removeImage', true);
  };

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.description.trim()) {
      toast.error('Judul dan deskripsi wajib diisi');
      return;
    }
    // Pengumuman lama bisa lebih panjang dari batas baru
    if (form.title.length > MAX_TITLE || form.description.length > MAX_DESCRIPTION) {
      toast.error(`Judul maks ${MAX_TITLE} dan deskripsi maks ${MAX_DESCRIPTION} karakter`);
      return;
    }
    const targeted = !isEdit && form.isActive && form.sendDiscord && form.onlySelected;
    if (targeted && !form.userIds.length) return toast.error('Pilih minimal satu akun');
    
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('type', form.type);
      fd.append('isActive', form.isActive);
      fd.append('removeImage', form.removeImage);
      if (!isEdit) {
        fd.append('sendDiscord', form.sendDiscord);
        fd.append('isUrgent', form.isUrgent);
        if (targeted) fd.append('userIds', JSON.stringify(form.userIds));
      }
      if (form.expiresAt) fd.append('expiresAt', new Date(form.expiresAt).toISOString());
      if (image) fd.append('image', image);

      if (isEdit) {
        await api.put(`/api/announcements/admin/${initial._id}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('✅ Pengumuman diperbarui!');
      } else {
        await api.post('/api/announcements/admin', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        toast.success('✅ Pengumuman dibuat!');
      }
      onSuccess?.();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal menyimpan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-0">
      {/* Title */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <label>Judul *</label>
          <span className={`tabular-nums mr-[0px] ${form.title.length > MAX_TITLE ? 'text-red-500' : ''}`}>{form.title.length}/{MAX_TITLE} karakter</span>
        </div>
        <input
          value={form.title}
          onChange={e => upd('title', e.target.value)}
          placeholder="Judul pengumuman..."
          maxLength={MAX_TITLE}
          className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-[16px] font-bold text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-blue-500 transition-all"
        />
      </div>

      {/* Description */}
      <div className="my-4">
        <div className="flex items-center justify-between gap-3 mb-1.5 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <label>Deskripsi *</label>
          <span className={`tabular-nums mr-[0px] ${form.description.length > MAX_DESCRIPTION ? 'text-red-500' : ''}`}>{form.description.length}/{MAX_DESCRIPTION} karakter</span>
        </div>
        <div className="flex gap-1.5 mb-1.5">
          <button type="button" onClick={() => format('**')} title="Tebal (Ctrl+B)"
            className="cursor-pointer p-2 rounded-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <Bold size={14} />
          </button>
          <button type="button" onClick={() => format('*')} title="Miring (Ctrl+I)"
            className="cursor-pointer p-2 rounded-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            <Italic size={14} />
          </button>
        </div>
        <textarea
          ref={descRef}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          value={form.description}
          onChange={e => upd('description', e.target.value)}
          placeholder="Isi pengumuman secara detail..."
          rows={5}
          maxLength={MAX_DESCRIPTION}
          className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-[16px] font-medium text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-blue-500 transition-all resize-y"
        />
        <div className="flex mt-2.5 items-center justify-between gap-3 mb-2 text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
          <label>Preview</label>
        </div>
        {form.description && (
          <FormattedText
            text={form.description}
            className="mt-2 px-4 py-3 rounded-[16px] border border-dashed border-slate-300 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300"
          />
        )}
      </div>

      {/* Type & Active row */}
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">Jenis Info</label>
          <div className="grid grid-cols-3 gap-1.5">
            {Object.entries(TYPE_CONFIG).map(([key, cfg]) => (
              <button
                key={key}
                onClick={() => upd('type', key)}
                className={`flex items-center gap-2 px-3 py-3 rounded-[10px] border-2 text-xs font-black transition-all cursor-pointer active:scale-[0.98] ${
                  form.type === key
                    ? `border-current ${cfg.badge}`
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-400'
                }`}
              >
                <span className={form.type === key ? '' : 'opacity-50'}>{cfg.icon}</span>
                {cfg.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {/* Active toggle */}
          <div>
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">Status</label>
            <button
              onClick={() => upd('isActive', !form.isActive)}
              className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-[12px] border-2 font-black text-sm transition-all cursor-pointer active:scale-[0.97] ${
                form.isActive
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 text-slate-400 bg-slate-50 dark:bg-slate-800'
              }`}
            >
              <span>{form.isActive ? 'Aktif' : 'Non-aktif'}</span>
              <div className={`w-10 h-5 rounded-[10px] relative ${form.isActive ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-[16px] shadow transition-all ${form.isActive ? 'left-5' : 'left-0.5'}`} />
              </div>
            </button>
          </div>

          {/* Discord toggle */}
          {!isEdit && (
            <div>
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">Kirim ke Discord streamer</label>
              <button
                type="button"
                role="switch"
                aria-checked={form.isActive && form.sendDiscord}
                disabled={!form.isActive}
                onClick={() => upd('sendDiscord', !form.sendDiscord)}
                className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-[12px] border-2 font-black text-sm transition-all cursor-pointer active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed ${
                  form.isActive && form.sendDiscord
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-400 bg-slate-50 dark:bg-slate-800'
                }`}
              >
                <span>{form.isActive && form.sendDiscord ? 'Kirim' : 'Jangan kirim'}</span>
                <div className={`w-10 h-5 rounded-[10px] relative ${form.isActive && form.sendDiscord ? 'bg-indigo-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-[16px] shadow transition-all ${form.isActive && form.sendDiscord ? 'left-5' : 'left-0.5'}`} />
                </div>
              </button>
            </div>
          )}

          {/* Target toggle */}
          {!isEdit && form.isActive && form.sendDiscord && (
            <div>
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">Penerima Discord</label>
              <button
                type="button"
                role="switch"
                aria-checked={form.onlySelected}
                onClick={() => upd('onlySelected', !form.onlySelected)}
                className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-[12px] border-2 font-black text-sm transition-all cursor-pointer active:scale-[0.97] ${
                  form.onlySelected
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-400 bg-slate-50 dark:bg-slate-800'
                }`}
              >
                <span>{form.onlySelected ? `Akun tertentu (${form.userIds.length})` : 'Semua streamer'}</span>
                <div className={`w-10 h-5 rounded-[10px] relative flex-shrink-0 ${form.onlySelected ? 'bg-blue-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-[16px] shadow transition-all ${form.onlySelected ? 'left-5' : 'left-0.5'}`} />
                </div>
              </button>

              {form.onlySelected && (
                <div className="mt-2 max-h-40 overflow-y-auto flex flex-wrap gap-1.5">
                  {accounts.map(({ _id, username }) => {
                    const active = form.userIds.includes(_id);
                    return (
                      <button
                        key={_id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => upd('userIds', active ? form.userIds.filter(id => id !== _id) : [...form.userIds, _id])}
                        className={`px-3 py-3 rounded-[12px] border-2 text-xs font-black cursor-pointer ${
                          active
                            ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400'
                        }`}
                      >
                        {username}
                      </button>
                    );
                  })}
                  {!accounts.length && <p className="text-xs text-slate-400">Belum ada akun dengan webhook.</p>}
                </div>
              )}
            </div>
          )}

          {/* Urgent toggle */}
          {!isEdit && form.isActive && form.sendDiscord && (
            <div>
              <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-2">Info urgent</label>
              <button
                type="button"
                role="switch"
                aria-checked={form.isUrgent}
                onClick={() => upd('isUrgent', !form.isUrgent)}
                className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-[12px] border-2 font-black text-sm transition-all cursor-pointer active:scale-[0.97] ${
                  form.isUrgent
                    ? 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400'
                    : 'border-slate-200 dark:border-slate-700 text-slate-400 bg-slate-50 dark:bg-slate-800'
                }`}
              >
                <span>{form.isUrgent ? 'Urgent' : 'Tidak urgent'}</span>
                <div className={`w-10 h-5 rounded-[10px] relative flex-shrink-0 ${form.isUrgent ? 'bg-red-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
                  <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-[16px] shadow transition-all ${form.isUrgent ? 'left-5' : 'left-0.5'}`} />
                </div>
              </button>
              {/* <p className="mt-1.5 text-xs font-medium text-slate-400">
                Streamer tanpa webhook pengumuman akan dikirimi lewat webhook integrasinya.
              </p> */}
            </div>
          )}

          {/* Expires at */}
          <div>
            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">
              Masa Berlaku 
              {/* <span className="normal-case font-medium">(opsional)</span> */}
            </label>
            <input
              type="datetime-local"
              value={form.expiresAt}
              onChange={e => upd('expiresAt', e.target.value)}
              className="w-full px-3 py-3.5 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-[16px] text-sm font-bold text-slate-900 dark:text-slate-100 outline-none focus:border-blue-500 transition-all"
            />
            {form.expiresAt && (
              <button onClick={() => upd('expiresAt', '')} className="text-[10px] text-red-400 hover:text-red-600 mt-1 font-bold cursor-pointer">
                ✕ Hapus masa berlaku
              </button>
            )}
          </div>

        </div>
      </div>
      
      {/* Image upload */}
      <div className="my-4">
        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block mb-1.5">Gambar</label>
        {preview ? (
          <div className="relative group">
            <img src={preview} alt="preview" className="w-full h-auto rounded-[16px] border-2 border-slate-200 dark:border-slate-700" />
            <button
              onClick={removeImg}
              className="cursor-pointer absolute top-1.5 right-1.5 w-7 h-7 bg-red-600 text-white rounded-[16px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <X size={14} />
            </button>
          </div>
        ) : (
          <label className="cursor-pointer block border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-[16px] p-4 py-12 text-center hover:border-blue-400 transition-all">
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />
            <ImageIcon size={22} className="mx-auto text-slate-300 dark:text-slate-600 mb-1" />
            <p className="text-xs mt-3 font-bold text-slate-400">Upload gambar</p>
            <p className="text-[12px] text-slate-300 dark:text-slate-500">maks 5MB</p>
          </label>
        )}
        <p className="mt-2 text-[12px] font-medium text-slate-400 leading-relaxed">
          Ukuran disarankan <b>1200 × 675 px</b> (rasio 16:9). Format JPG, PNG, atau WebP, maksimal 5MB. 
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
        <button onClick={onClose} className="cursor-pointer flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-[16px] font-black text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
          Batal
        </button>
        <button onClick={handleSubmit} disabled={loading}
          className="cursor-pointer flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-[16px] font-black text-sm transition-all disabled:opacity-60 flex items-center justify-center gap-2">
          {loading ? <><Loader2 size={15} className="animate-spin" /> Menyimpan...</> : <>{isEdit ? <><PenLine size={15}/> Perbarui</> : <><Plus size={15}/> Buat</>}</>}
        </button>
      </div>
    </div>
  );
};

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────

export const AdminAnnouncementsPage = () => {
  const queryClient = useQueryClient();
  const [typeFilter, setTypeFilter] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [expandedId, setExpandedId] = useState(null);

  const params = {};
  if (typeFilter) params.type = typeFilter;
  if (activeFilter !== '') params.isActive = activeFilter;

  const { data, isLoading } = useQuery({
    queryKey: ['adminAnnouncements', params],
    queryFn: () => fetchAnnouncements(params),
    refetchInterval: 30000,
  });

  const announcements = data?.announcements || [];

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/announcements/admin/${deleteId}`);
      toast.success('Pengumuman dihapus');
      queryClient.invalidateQueries({ queryKey: ['adminAnnouncements'] });
      setDeleteId(null);
    } catch (err) {
      toast.error('Gagal menghapus');
    } finally {
      setDeleting(false);
    }
  };

  const openEdit = (item) => {
    setEditItem(item);
    setShowForm(true);
  };

  const sendToDiscord = async (ann) => {
    if (!window.confirm(`Kirim "${ann.title}" ke semua Discord pengumuman sekarang?`)) return;
    try {
      const { data } = await api.post(`/api/announcements/admin/${ann._id}/send-discord`);
      toast.success(data.message);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Gagal mengirim');
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditItem(null);
  };

  const handleSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ['adminAnnouncements'] });
    closeForm();
  };

  return (
    <div className="space-y-0 pb-8">
      <div className="mb-5 bg-white/30 dark:bg-slate-900/60 backdrop-blur-sm border border-slate-100 dark:border-slate-800 rounded-[16px] p-4 md:p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 80% 20%, #6366f1 0%, transparent 50%)' }} />
          <div className="relative flex items-start justify-between gap-3">
            <div>
                <div className="flex items-center gap-3">
                <div className="bg-blue-600 p-3 rounded-[16px] text-white shadow-lg">
                    <Megaphone size={20} />
                </div>
                <div>
                    <h3 className="md:capitalize text-sm uppercase md:text-xl font-black text-slate-800 dark:text-slate-100 tracking-tight">
                      Kelola pengumuman
                    </h3>
                </div>
                </div>
            </div>
          </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-[16px] p-4 md:p-6 md:p-4 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }} />
        <div className="relative md:flex items-center justify-between gap-3">
          <button
            onClick={() => { setEditItem(null); setShowForm(true); }}
            className="cursor-pointer flex-shrink-0 flex items-center gap-2 px-2 md:pl-2 md:pr-2.5 py-2 bg-white/20 hover:bg-white/30 text-white rounded-[16px] font-black text-sm border border-white/30 backdrop-blur-sm transition-all active:scale-[0.97]"
          >
            <Plus size={16} /> Buat Pengumuman
          </button>
          <div className='md:mt-0 mt-2 md:flex hidden'>
            <p className="relative top-[1.2px] text-white text-sm font-medium">Kirim info, update, & promo ke semua streamer</p>
          </div>
        </div>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-[999] flex items-start justify-end p-0 md:py-0 overflow-y-auto">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeForm}
              className="fixed inset-0 bg-black/70 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.97 }}
              className="relative w-full max-w-2xl min-h-screen bg-white dark:bg-slate-900 rounded-[16px] shadow-2xl border border-slate-100 dark:border-slate-800 z-10"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-black md:text-md text-slate-800 dark:text-slate-100">
                  {editItem ? 'Edit Pengumuman' : 'Buat Pengumuman Baru'}
                </h3>
                <button onClick={closeForm} className="cursor-pointer text-slate-400 hover:text-slate-600 p-1"><X size={20} /></button>
              </div>
              <div className="p-4 md:p-6">
                <AnnouncementForm initial={editItem} onClose={closeForm} onSuccess={handleSuccess} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Modal */}
      <AnimatePresence>
        {deleteId && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setDeleteId(null)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-[16px] p-8 text-center shadow-2xl border border-slate-100 dark:border-slate-800 z-10"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-16 h-16 mx-auto mb-5 bg-red-100 dark:bg-red-950/40 rounded-[16px] flex items-center justify-center">
                <Trash2 size={28} className="text-red-600" />
              </div>
              <h3 className="text-xl font-black text-slate-800 dark:text-slate-100 mb-2">Hapus Pengumuman?</h3>
              <p className="text-slate-500 text-sm font-medium mb-7">Tindakan ini tidak dapat dibatalkan.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="cursor-pointer flex-1 py-3.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-[16px] font-black text-sm">Batal</button>
                <button onClick={handleDelete} disabled={deleting}
                  className="cursor-pointer flex-1 py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-[16px] font-black text-sm transition-all disabled:opacity-60">
                  {deleting ? 'Menghapus...' : 'Hapus'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Filters */}
      <div className="gap-2 px-4 md:px-0 my-5">
        {/* Type filter */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-2">
          <button onClick={() => setTypeFilter('')}
            className={`px-3 py-3 rounded-[12px] text-[11px] border transition-all cursor-pointer ${!typeFilter ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-white border-transparent' : 'bg-white dark:bg-slate-800 !text-white border-slate-200 dark:border-slate-700'}`}>
            Semua Jenis
          </button>
          {Object.entries(TYPE_CONFIG).map(([key, cfg]) => (
            <button key={key} onClick={() => setTypeFilter(k => k === key ? '' : key)}
              className={`flex items-center justify-center gap-1.5 px-3 py-3 rounded-[12px] text-[11px] font-black border transition-all cursor-pointer ${typeFilter === key ? cfg.badge + ' border-current' : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'}`}>
              {cfg.icon} {cfg.label}
            </button>
          ))}
        </div>
        {/* Active filter */}
        {/* <div className='w-full grid gap-2 border-t border-slate-200/20 pt-2 md:border-t-none grid-cols-3'>
          {[{ v: '', l: 'Semua Status' }, { v: 'true', l: '✅ Aktif' }, { v: 'false', l: '○ Non-aktif' }].map(f => (
            <button key={f.v} onClick={() => setActiveFilter(f.v)}
            className={`px-3 py-3 rounded-[12px] text-[11px] font-black border transition-all cursor-pointer ${activeFilter === f.v ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-white border-transparent' : 'bg-white dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'}`}>
              {f.l}
            </button>
          ))}
        </div> */}
      </div>

      {/* List */}
      <div className={`relative space-y-0 w-full md:space-y-3 grid grid-cols-1 ${isLoading || announcements.length === 0 ? 'md:grid-cols-1' : 'md:grid-cols-2'} gap-3`}>
        {isLoading ? (
          <div className={`w-full grid grid-cols-1 md:grid-cols-2 gap-3 animate-pulse`}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="relative !bg-white/30 dark:!bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-[16px] overflow-hidden h-[200px]">
                {/* top accent */}
                <div className="h-[3px] bg-slate-200 dark:bg-slate-700" />
                <div className="p-4 md:p-6 flex items-start gap-3">
                  {/* icon */}
                  <div className="w-9 h-9 flex-shrink-0 bg-slate-200 dark:bg-slate-700 rounded-[16px]" />
                  {/* content */}
                  <div className="flex-1 space-y-2.5">
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-[16px]" style={{ width: `${50 + i * 7}%` }} />
                    <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-[16px] w-full" />
                    <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-[16px]" style={{ width: '75%' }} />
                    {/* meta row */}
                    <div className="flex items-center gap-3 mt-1">
                      <div className="h-2.5 w-24 bg-slate-100 dark:bg-slate-800 rounded-[16px]" />
                      <div className="h-2.5 w-20 bg-slate-100 dark:bg-slate-800 rounded-[16px]" />
                      <div className="h-2.5 w-16 bg-slate-100 dark:bg-slate-800 rounded-[16px]" />
                    </div>
                  </div>
                </div>
                {/* bottom right badges + actions */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2">
                  <div className="h-7 w-14 bg-slate-100 dark:bg-slate-800 rounded-[16px]" />
                  <div className="h-7 w-8 bg-slate-100 dark:bg-slate-800 rounded-[16px]" />
                  <div className="h-7 w-8 bg-slate-100 dark:bg-slate-800 rounded-[16px]" />
                </div>
              </div>
            ))}
          </div>
        ) : announcements.length === 0 ? (
          <div className="py-20 text-center text-slate-400 bg-white/30 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-[16px]">
            <Megaphone size={36} className="mx-auto mb-4 opacity-30" />
            <p className="font-black text-slate-500">Belum ada pengumuman</p>
            <p className="text-sm font-medium mt-1">Buat pengumuman pertama untuk streamer</p>
          </div>
        ) : (
          announcements.map((ann, i) => {
            const cfg = TYPE_CONFIG[ann.type] || TYPE_CONFIG.info;
            const expired = isExpired(ann.expiresAt);
            const isExpanded = expandedId === ann._id;

            return (
              <motion.div
                key={ann._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.04 } }}
                className={`relative !bg-white/30 dark:!bg-slate-900/60 h-[210px] md:h-[200px] dark:bg-slate-900 border rounded-[16px] overflow-hidden shadow-sm transition-all ${
                  !ann.isActive || expired
                    ? 'border-slate-200 dark:border-slate-800 opacity-60'
                    : 'border-slate-200 dark:border-slate-800 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className={`h-[3px] ${cfg.color}`} />
                <div className="p-4 md:p-6">
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className={`relative top-1 w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0 ${cfg.color} text-white`}>
                      {cfg.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h3 className="text-sm md:text-md font-black max-w-[780%] overflow-hidden text-slate-800 dark:text-slate-100 truncate">{ann.title}</h3>
                          </div>
                          <FormattedText
                            text={ann.description}
                            className={`text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium ${isExpanded ? '' : 'line-clamp-1'}`}
                          />
                        </div>

                        {/* Actions */}
                      </div>

                      {/* Preview image */}
                      {isExpanded && ann.imageUrl && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-3">
                          <img src={ann.imageUrl} alt="preview" className="max-h-48 object-cover rounded-[16px] border border-slate-200 dark:border-slate-700" />
                        </motion.div>
                      )}

                      {/* Meta */}
                      <div className="flex items-center gap-3 mt-3 text-[10px] text-slate-400 dark:text-slate-500 font-medium flex-wrap">
                        <span className="flex items-center gap-1">
                          <Calendar size={10} /> {fmtDate(ann.createdAt)}
                        </span>
                        {ann.expiresAt && (
                          <span className={`flex items-center gap-1 ${expired ? 'text-red-400' : ''}`}>
                            <Clock size={10} /> Berlaku hingga {fmtDate(ann.expiresAt)}
                          </span>
                        )}
                        {ann.imageUrl && (
                          <span className="flex items-center gap-1 text-blue-400">
                            <ImageIcon size={10} /> Ada gambar
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Eye size={10} /> {ann.readCount || 0} sudah baca
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 mt-6 flex-shrink-0">
                      <span className={`px-2 py-2.5 rounded-[10px] text-[9px] font-black uppercase tracking-wider border ${cfg.badge}`}>
                        {cfg.label}
                      </span>
                      {!ann.isActive && (
                        <span className="px-2 py-2.5 rounded-[10px] text-[9px] font-black bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">
                          Non-aktif
                        </span>
                      )}
                      {expired && (
                        <span className="px-2 py-2.5 rounded-[10px] text-[9px] font-black bg-red-100 dark:bg-red-950/40 text-red-500 border border-red-200 dark:border-red-900">
                          Kedaluwarsa
                        </span>
                      )}
                      <button onClick={() => openEdit(ann)}
                      className="border border-white/20 active:scale-[0.98] cursor-pointer p-2 text-white hover:text-white/80 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-[10px] transition-all">
                      <PenLine size={16} />
                      </button>
                      {ann.isActive && !expired && (
                        <button onClick={() => sendToDiscord(ann)} title="Kirim ke Discord pengumuman"
                          className="cursor-pointer p-2 border border-white/20 active:scale-[0.98] text-white bg-indigo-600 hover:bg-indigo-700 rounded-[10px]">
                          <Send size={16} />
                        </button>
                      )}
                      <button onClick={() => setDeleteId(ann._id)}
                      className="cursor-pointer p-2 border border-white/20 active:scale-[0.98]  text-white hover:text-white/80 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-[10px] transition-all">
                      <Trash2 size={16} />
                      </button>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AdminAnnouncementsPage;