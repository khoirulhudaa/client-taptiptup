import {
  Bell, ChartBar, Disc3, Heart, History, Lightbulb, Mail, Megaphone, Mic, Music, Plug,
  QrCode, ReceiptText, Shield, ShieldAlert, ShoppingBag, Terminal, Timer, TrendingUp,
  Trophy, Type, Users, Video, Vote, Wallet, Zap
} from 'lucide-react';
import { getAdminMenu } from './adminMenuConfig';
import { STREAMER_MENU } from './menuConfig';

const TAB_ICONS = {
  alertSettings: Zap, voiceSettings: Mic,
  mediaSettings: Video, songSettings: Music,
  marquee: Type, qrConfig: QrCode, milestones: TrendingUp, leaderboard: Trophy,
  poll: Vote, wheel: Disc3, subathon: Timer,
  donatePageConfig: Heart, store: ShoppingBag, feeConfig: ReceiptText,
  wallet: Wallet, history: History,
  integration: Plug, discordAnnouncement: Megaphone, ipBlacklist: Shield,
  // admin
  settings: ChartBar, admin: ShieldAlert, terminal: Terminal, report: ReceiptText,
  streamerManager: Users, announcements: Megaphone, ghostAlert: Bell,
  inbox: Mail, suggestions: Lightbulb,
};

// Garis pembatas antar menu. Inline supaya tidak diredupkan CSS tema.
const LINE = '1px solid rgba(148, 163, 184, .2)';

const SubTabs = ({ activeTab, setActiveTab, isAdmin = false, isSuperAdmin = false }) => {
  const source = isAdmin ? getAdminMenu(isSuperAdmin) : STREAMER_MENU;
  const menu = source.find((m) => m.tabs.some((t) => t.id === activeTab));

  if (!menu || menu.tabs.length < 2) return null;

  const count = menu.tabs.length;

  return (
    <nav aria-label={menu.label} className="isolate px-4 md:px-0 mb-5">
      <div
        className="flex w-full overflow-hidden rounded-[16px] border border-slate-300 dark:border-white/10 bg-slate-100 dark:bg-slate-900 shadow-sm"
      >
        {menu.tabs.map((tab, index) => {
          const Icon = TAB_ICONS[tab.id];
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => setActiveTab(tab.id)}
              /* tiap tab menindih tab di kanannya, jadi pembatasnya melengkung */
              style={{ zIndex: count - index, borderRight: index < count - 1 ? LINE : 'none' }}
              className={`relative flex-1 min-w-0 min-h-[56px] md:min-h-[50px] rounded-r-[16px] cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-5px] focus-visible:outline-blue-400 ${
                index > 0 ? '-ml-7 pl-7' : ''
              } ${
                index < count - 1 ? 'shadow-[6px_0_12px_-6px_rgba(0,0,0,0.35)]' : ''
              } ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <span className="flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 px-1 md:px-3 py-2 text-[11px] md:text-sm leading-tight text-center font-black">
                {Icon && <Icon size={17} className="shrink-0" />}
                <span className="max-w-full break-words">{tab.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default SubTabs;