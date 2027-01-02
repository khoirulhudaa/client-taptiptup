import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle, ChartBar, Heart, Layout, LogOut, Mail, Megaphone, Plug,
  QrCode, ShieldAlert, TrendingUp, Users, Video, Vote, Wallet, ZapIcon
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminMenu } from './adminMenuConfig';
import { STREAMER_MENU } from './menuConfig';

const getTokenPayload = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
};

/* ─── CSS untuk efek tombol melayang ─── */
const btnTransition = {
  style: {
    transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease',
  },
};

const menuContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.24,    // cepat & natural
      delayChildren: 0.1,      // hampir instan
    }
  }
};

const menuItemVariants = {
  hidden: { 
    opacity: 0, 
    y: 25 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,                    // durasi tiap item
      ease: [0.22, 1, 0.36, 1],
    }
  }
};

const getBtnClass = (isActive, extraClass = '', spacing = 'mb-4') => {
  const base = `
    cursor-pointer ${spacing} w-max md:w-full flex rounded-[16px] font-black text-sm select-none
    ${extraClass}
  `;

 if (isActive) {
    return base + `
      bg-blue-600 text-white
      -translate-y-[3px] translate-x-[-3px]
      [box-shadow:4px_4px_0_#93c5fd]
      hover:translate-y-0 hover:translate-x-0
      border border-slate-300
      hover:[box-shadow:0_0_0_#93c5fd]
      active:[box-shadow:none]
    `;
  }

  return base + `
    text-slate-900 dark:text-white bg-slate-100 dark:bg-white/20
    -translate-y-[3px] translate-x-[-3px]
    [box-shadow:4px_6px_0_#f1f5f9]
    dark:[box-shadow:4px_4px_0_#99a3b1]
    hover:translate-y-0 hover:translate-x-0
    hover:bg-slate-200 dark:hover:bg-slate-700
    border border-slate-300
    hover:[box-shadow:0_0_0_#f1f5f9]
    dark:hover:[box-shadow:0_0_0_#94a3b8]
    active:[box-shadow:none]
    active:bg-slate-300 dark:active:bg-slate-800
  `;
};

const Sidebar = ({ activeTab, setActiveTab, isSidebarOpen, setIsSidebarOpen, isCollapsed }) => {
  const navigate = useNavigate();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [superMode, setSuperMode] = useState(() => {
    return localStorage.getItem('adminMode') === 'true';
  });

  const payload = getTokenPayload();
  const isSuperAdmin = payload?.role === 'superAdmin';
  const isStreamerSuper = payload?.role === 'streamerSuper';

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  useEffect(() => {
    const syncAdminMode = () => {
      setSuperMode(localStorage.getItem('adminMode') === 'true');
    };
    syncAdminMode();
    window.addEventListener('storage', syncAdminMode);
    return () => window.removeEventListener('storage', syncAdminMode);
  }, []);

  const handleAdminMode = () => {
    const nextMode = !superMode;
    setSuperMode(nextMode);
    localStorage.setItem('adminMode', String(nextMode));
    window.dispatchEvent(new Event('storage'));
  };

  const isAdminView = isSuperAdmin || (isStreamerSuper && superMode);

  const streamerIcons = {
    Overlay: <Layout size={20} />, Alert: <ZapIcon size={20} />, Media: <Video size={20} />,
    Target: <TrendingUp size={20} />, Widget: <QrCode size={20} />,
    Interaksi: <Vote size={20} />, Donasi: <Heart size={20} />, Keuangan: <Wallet size={20} />,
    Pesan: <Mail size={20} />, Lainnya: <Plug size={20} />,
  };
  const adminIcons = {
    Statistik: <ChartBar size={20} />, Keuangan: <Wallet size={20} />, Pengguna: <Users size={20} />,
    Siaran: <Megaphone size={20} />, Pesan: <Mail size={20} />, Perbaikan: <ShieldAlert size={20} />,
  };

  const menu = isAdminView ? getAdminMenu(isSuperAdmin) : STREAMER_MENU;
  const icons = isAdminView ? adminIcons : streamerIcons;
  const menuItems = menu.map((m) => ({
    id: m.tabs[0].id,
    label: m.label,
    icon: icons[m.label],
    tabIds: m.tabs.map((tab) => tab.id),
  }));

  /* layout kelas per collapse state */
  const itemLayout = isCollapsed
    ? 'md:flex-col items-center justify-center px-3 md:px-1 py-2 gap-1'
    : 'flex-row items-center gap-3 px-4 py-3';

  const btnSpacing = 'mb-[clamp(4px,2.6vh,24px)] md:last:mb-0';

  return (
    <>
      {/* ── MODAL LOGOUT ── */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div className="fixed inset-0 z-[9999999] flex items-center justify-center p-4 md:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full md:max-w-md bg-white dark:bg-slate-900 rounded-[16px] p-5 md:p-10 z-[9999] shadow-2xl text-center overflow-hidden border border-slate-100 dark:border-slate-800"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-red-100 dark:bg-red-950/40 text-red-600 rounded-[16px] flex items-center justify-center">
                <AlertCircle size={40} />
              </div>
              <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mb-2">Konfirmasi Keluar</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm md:text-md font-medium mb-8">
                Apakah kamu yakin ingin ahirir sesi ini?
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleLogout}
                  className="cursor-pointer active:scale-[0.99] hover:brightness-90 w-full py-3 md:py-4 bg-red-600 text-white rounded-[16px] font-black text-md md:text-lg shadow-xl shadow-red-200 dark:shadow-red-900/20 hover:bg-red-700"
                >
                  Ya, Keluar
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="cursor-pointer active:scale-[0.99] hover:brightness-90 w-full py-3 md:py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-[16px] font-black text-md md:text-lg hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Batal
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── SIDEBAR ── */}
      <aside
        id="tour-sidebar-group"
        className={`
          fixed lg:sticky top-0 left-0 h-[100dvh] lg:h-screen overflow-y-auto overflow-x-hidden
          md:bg-white/30 md:dark:bg-slate-900/35 rounded-[16px] backdrop-blur-sm
          border-r border-slate-100 dark:border-slate-800
          py-4 z-[99999] lg:z-[1] flex flex-col
          transition-all duration-300 ease-in-out
          w-full px-2
          ${isCollapsed ? 'lg:w-[130px] 2xl:w-[142px]' : 'lg:w-[200px] 2xl:w-[20vw]'}
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo + Toggle Mode */}
        <div className={`flex items-center justify-between gap-3 mb-8 md:mb-9 mt-[0px] px-2 ${isCollapsed ? 'lg:justify-center lg:px-1' : 'md:px-[8.5px]'}`}>
          {isCollapsed ? (
            <a href="/" className="lg:w-full">
              <div className="w-11 lg:w-full h-11 lg:h-10 overflow-hidden !bg-white !border border-white rounded-[12px] flex items-center justify-center">
                <img src="/ttt.gif" alt="icon" className="bg-cover w-[100%]" />
                {/* <p>TTT</p> */}
              </div>
            </a>
          ) : (
            <a href="/">
              <div className="flex items-center gap-3">
                <div className="mt-[-2px] w-10 h-10 !bg-transparent border border-slate-300 rounded-[16px] flex items-center justify-center">
                  <img src="/tttnews.png" alt="icon" className="w-[88%]" />
                </div>
                <h1 className="text-lg font-black tracking-tight text-slate-800 dark:text-slate-100 whitespace-nowrap">TAPTIPTUP</h1>
              </div>
            </a>
          )}

          {isStreamerSuper && (
            <div className="lg:hidden flex items-center gap-2 flex-shrink-0">
              <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 dark:text-white">
                {superMode ? 'Admin' : 'Streamer'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={superMode}
                aria-label="Ganti mode admin atau streamer"
                onClick={handleAdminMode}
                className={`relative cursor-pointer w-16 h-8 rounded-[16px] transition-colors duration-200 ${superMode ? 'bg-blue-600' : 'bg-amber-600'}`}
              >
                <motion.div
                  className="absolute top-1 w-7 h-6 bg-white rounded-[16px]"
                  animate={{ left: superMode ? '32px' : '4px' }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className={`${isCollapsed ? 'mt-[-14.5px] md:mt-[-33.5px] relative' : 'mt-0'} md:border-0 border-t border-slate-500/30 pt-5 md:flex-1 space-y-1 px-2`}>
          
          <motion.div
            variants={menuContainerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-0"
          >
            <div>
              <div className={`relative text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-white mb-2 ${isCollapsed ? 'text-left leading-tight' : ''}`}>
                {isAdminView ? 'Admin' : 'Menu'}
                {!isCollapsed && <div className='top-1/2 absolute right-0 w-[66%] h-[1px] bg-white/10'></div>}
              </div>

              <div className="space-y-1 flex md:block flex-wrap gap-3 md:gap-0 pt-4">
                {menuItems.map((item) => (
                  <motion.button
                    key={item.label}
                    id={`tour-${item.id}`}
                    onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                    {...btnTransition}
                    variants={menuItemVariants}
                    className={getBtnClass(item.tabIds.includes(activeTab), `relative ${itemLayout}`, btnSpacing)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {/* jangkar untuk OnboardingTour: id lama tetap ada */}
                    {item.tabIds.slice(1).map((tabId) => (
                      <span key={tabId} id={`tour-${tabId}`} className="absolute inset-0 pointer-events-none" />
                    ))}
                    <span className="flex-shrink-0">{item.icon}</span>
                    <span className={isCollapsed ? 'text-[12px] font-bold text-center leading-tight break-words w-full' : 'whitespace-nowrap overflow-hidden'}>
                      {item.label}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 lg:hidden pt-2">
            <button
              type="button"
              onClick={() => setShowLogoutConfirm(true)}
              className="py-2 md:py-3 flex items-center justify-center gap-2 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-black cursor-pointer active:scale-[0.98]"
            >
              <LogOut size={18} /> Keluar
            </button>
            <button
              type="button"
              onClick={() => setIsSidebarOpen(false)}
              className="py-2 md:py-3 rounded-xl border-2 border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-200 text-sm font-black cursor-pointer active:scale-[0.98]"
            >
              Tutup
            </button>
          </div>

        </nav>
      </aside>
    </>
  );
};

export default Sidebar;