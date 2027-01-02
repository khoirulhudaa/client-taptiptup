// Menu gabungan untuk tampilan streamer / user biasa.
// id tab TIDAK diubah, jadi halaman, ?tab=... dan setActiveTab lama tetap jalan.
export const STREAMER_MENU = [
  { label: 'Overlay', tabs: [{ id: 'settings', label: 'Overlay' }] },
  { label: 'Alert', tabs: [
    { id: 'alertSettings', label: 'Alert' },
    { id: 'voiceSettings', label: 'Voice' },
  ] },
  { label: 'Media', tabs: [
    { id: 'mediaSettings', label: 'Mediashare' },
    { id: 'songSettings',  label: 'Req-Song' },
  ] },
  { label: 'Widget', tabs: [
    { id: 'marquee',     label: 'Running Text' },
    { id: 'qrConfig',    label: 'QR Code' },
    { id: 'milestones',  label: 'Target' },
    { id: 'leaderboard', label: 'Peringkat' },
  ] },
  { label: 'Interaksi', tabs: [
    { id: 'poll',     label: 'Polling' },
    { id: 'wheel',    label: 'Wheel' },
    { id: 'subathon', label: 'Subathon' },
  ] },
  { label: 'Donasi', tabs: [
    { id: 'donatePageConfig', label: 'Halaman Donasi' },
    { id: 'store',            label: 'Produk' },
    { id: 'feeConfig',        label: 'Biaya' },
  ] },
  { label: 'Keuangan', tabs: [
    { id: 'wallet',  label: 'Pencairan' },
    { id: 'history', label: 'Riwayat' },
  ] },
  { label: 'Pesan', tabs: [{ id: 'inbox', label: 'Pesan' }] },
  { label: 'Lainnya', tabs: [
    { id: 'integration', label: 'DC Donasi' },
    { id: 'discordAnnouncement', label: 'DC Pengumuman' },
    { id: 'ipBlacklist', label: 'IP Blokir' },
  ] },
];