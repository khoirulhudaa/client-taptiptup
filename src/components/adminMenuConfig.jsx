// Menu admin: satu entri = satu tombol sidebar, isinya tampil sebagai SubTabs.
// superOnly = hanya untuk superAdmin (streamerSuper tidak melihatnya).
const ADMIN_MENU = [
  { label: 'Statistik', tabs: [
    { id: 'settings', label: 'Statistik' },
  ] },
  { label: 'Keuangan', tabs: [
    { id: 'admin',    label: 'Penarikan', superOnly: true },
    { id: 'terminal', label: 'Riwayat' },
    { id: 'report',   label: 'Laporan' },
  ] },
  { label: 'Pengguna', tabs: [
    { id: 'streamerManager', label: 'Data User' },
    { id: 'ipBlacklist',     label: 'IP Blokir' },
  ] },
  { label: 'Siaran', tabs: [
    { id: 'announcements', label: 'Informasi' },
    { id: 'ghostAlert',    label: 'Test Notif' },
  ] },
  { label: 'Pesan', tabs: [
    { id: 'inbox',         label: 'Pesan' },
    { id: 'suggestions',   label: 'Saran', superOnly: true },
  ] },
  { label: 'Perbaikan', tabs: [
    { id: 'maintenance', label: 'Perbaikan' },
  ] },
];

export const getAdminMenu = (isSuperAdmin) =>
  ADMIN_MENU.map((menu) => ({
    ...menu,
    tabs: menu.tabs.filter((tab) => isSuperAdmin || !tab.superOnly),
  }));