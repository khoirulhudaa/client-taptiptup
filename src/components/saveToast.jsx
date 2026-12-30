import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Check, X } from 'lucide-react';
import { createPortal } from 'react-dom';

const THEME = {
  success: {
    Icon: Check,
    glow: 'bg-emerald-300/30',
    icon: 'from-emerald-400 to-emerald-600 shadow-emerald-500/30',
    bar: 'from-emerald-400 to-cyan-400',
  },
  error: {
    Icon: AlertTriangle,
    glow: 'bg-red-300/30',
    icon: 'from-red-400 to-red-600 shadow-red-500/30',
    bar: 'from-red-400 to-orange-400',
  },
};

const SaveToast = ({
  open,
  onClose,
  type = 'success',
  title = 'Tersimpan',
  message = 'Pengaturan diperbarui',
  duration = 3.5,
}) => {
  const { Icon, glow, icon, bar } = THEME[type] || THEME.success;

  return createPortal(
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[99999] flex justify-center px-4 sm:inset-x-auto sm:right-5 sm:px-0">
      <AnimatePresence>
        {open && (
          <motion.div
            role={type === 'error' ? 'alert' : 'status'}
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96, transition: { duration: 0.18 } }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="pointer-events-auto relative w-full max-w-sm overflow-hidden rounded-2xl border pb-3.5 pt-1 !border-white/50 bg-white shadow-[0_18px_50px_-12px_rgba(15,23,42,.25)] sm:w-[340px]"
          >
            {/* cahaya halus di belakang ikon */}
            <div className={`pointer-events-none absolute -left-8 -top-10 h-28 w-28 rounded-full blur-2xl ${glow}`} />

            <div className="relative flex items-center gap-3.5 p-3">
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.08 }}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg ring-1 ring-inset ring-white/30 ${icon}`}
              >
                <Icon size={22} strokeWidth={3} />
              </motion.div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-black text-slate-800">{title}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-500">{message}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup notifikasi"
                className="cursor-pointer self-start rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={16} />
              </button>
            </div>

            {/* bar hitung mundur: selesai = toast tertutup */}
            <motion.div
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration, ease: 'linear' }}
              onAnimationComplete={onClose}
              style={{ originX: 0 }}
              className={`h-[3px] w-[92.5%] mx-auto bg-gradient-to-r ${bar}`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
};

export default SaveToast;