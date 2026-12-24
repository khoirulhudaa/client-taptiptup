// hooks/useAutoTranslate.js
// Menerjemahkan teks dashboard saat bahasa = 'en'. Tambah teks baru cukup di kamus EN.
import { useEffect } from 'react';

const EN = {
  // ── Sidebar & menu
  'Editor Overlay': 'Overlay Editor', 'Riwayat Donasi': 'Donation History', 'Penarikan Dana': 'Withdrawals',
  'Penarikan': 'Withdrawals', 'Dompet': 'Wallet', 'Pengaturan': 'Settings', 'Riwayat': 'History',
  'Riwayat Dukungan': 'Support History', 'Riwayat Berdukungan': 'My Support History', 'Log Dukungan': 'Support Log',
  'Halaman Dukungan': 'Support Page', 'Halaman Donasi': 'Donation Page', 'Halaman donasi': 'Donation page',
  'Komunitas': 'Community', 'Bantuan': 'Help', 'Bantuan & Kontak': 'Help & Contact', 'Notif Hantu': 'Ghost Alert',
  'Masukan Streamer': 'Streamer Feedback', 'Permintaan Penarikan': 'Withdrawal Requests', 'Toko OBS': 'OBS Store',
  'Konfigurasi Fee': 'Fee Settings', 'Profil': 'Profile', 'Profil saya': 'My profile', 'Keluar': 'Log out',
  'Beranda': 'Home', 'Masukan': 'Feedback',

  // ── Umum
  'Simpan Sekarang': 'Save Now', 'Simpan': 'Save', 'Batal': 'Cancel', 'Tutup': 'Close', '✕ Tutup': '✕ Close',
  'Salin': 'Copy', 'Salin URL': 'Copy URL', 'Tambah': 'Add', 'Hapus': 'Delete', 'hapus': 'delete',
  'Lihat': 'View', 'Semua': 'All', '📋 Semua': '📋 All', 'Jumlah': 'Amount', 'Waktu': 'Time', 'Detik': 'Seconds',
  'detik': 'seconds', 'Teks': 'Text', 'Pesan': 'Message', 'dari': 'of', 'Halaman': 'Page', 'Belum ada': 'None yet',
  'Kamu': 'You', 'AKTIF': 'ACTIVE', 'TIDAK AKTIF': 'INACTIVE', 'untuk lanjut': 'to continue',

  // ── Nominal & dukungan
  'Quick Nominal': 'Quick Amounts', 'Nominal': 'Amount', '+ Tambah Nominal': '+ Add Amount',
  'Minimal Dukungan': 'Minimum Support', 'Nominal Alert': 'Alert Amount', 'Nominal Req. Song': 'Song Req. Amount',
  'Nominal Medser': 'Media Share Amount', 'Nominal Maksimal': 'Maximum Amount', 'NOMINAL (Rp)': 'AMOUNT (Rp)',
  'x dukungan': 'x supports', 'dukungan': 'supports', 'total dukungan)': 'total supports)',
  'Total Semua Waktu': 'All-Time Total', 'Bulan Ini': 'This Month', 'Hari Ini': 'Today', 'Semua waktu': 'All time',
  '⏳ Semua Waktu': '⏳ All Time', '📅 Hari Ini': '📅 Today',
  'Dukungan Masuk!': 'New Support!', 'Belum ada dukungan masuk': 'No support received yet',
  'Belum ada dukungan terkirim': 'No support sent yet', 'Memuat riwayat...': 'Loading history...',
  'Memuat dukungan terkirim...': 'Loading sent support...', 'Lihat item': 'View item', 'Lihat nominal': 'View amount',

  // ── Tes & alert
  'Kirim Test ke Overlay': 'Send Test to Overlay', 'Kirim Test ke OBS Sekarang': 'Send Test to OBS Now',
  'Ini test dukungan dari dashboard! 🎉': 'This is a test from the dashboard! 🎉',
  'Test alert berhasil dikirim!': 'Test alert sent!', 'Gagal mengirim test alert': 'Failed to send test alert',
  '✅ Test lagu terkirim ke overlay!': '✅ Test song sent to overlay!', 'Gagal mengirim test lagu': 'Failed to send test song',
  'Gagal mencari lagu': 'Failed to search songs', 'Judul lagu atau nama artis...': 'Song title or artist name...',
  'Gagal mengirim': 'Failed to send', 'MediaShare berhasil dikirim:': 'Media Share sent:',
  'Simulasi Dukungan': 'Simulate Support', 'Simulasi Donasi': 'Simulate Donation', 'Gagal replay': 'Replay failed',
  '✅ Replay berhasil:': '✅ Replayed:', 'Alert tidak muncul di OBS': 'Alert will not show in OBS',

  // ── Kata terlarang
  'Tolak Pesan': 'Reject Message', 'Dukungan dengan kata terlarang langsung ditolak.': 'Support with banned words is rejected.',
  'Kata diganti dengan bintang (***). Dukungan tetap masuk.': 'Words are replaced with stars (***). Support still arrives.',
  'Ganti Teks': 'Replace Text', 'Kata diganti dengan teks pilihanmu.': 'Words are replaced with your own text.',
  'Ganti dengan': 'Replace with', 'Belum ada kata terlarang': 'No banned words yet',

  // ── Milestones & leaderboard
  'Tampilkan progress target dukungan di halaman publik kamu.': 'Show support goal progress on your public page.',
  'Belum ada milestone': 'No milestones yet', 'contoh: Beli mic baru!': 'e.g. Buy a new mic!',
  'Tambah Milestone': 'Add Milestone', 'Simpan Milestones': 'Save Milestones', 'Simpan Milestone': 'Save Milestone',
  'Tambah target dukungan untuk ditampilkan ke donor': 'Add support goals to show your donors',
  'Jumlah donatur: Top': 'Supporters shown: Top', 'Tampilkan nominal dukungan': 'Show support amounts',
  'Simpan Pengaturan Leaderboard': 'Save Leaderboard Settings', 'Preset Warna': 'Color Presets',

  // ── Suara & upload
  'Pilih Suara': 'Choose Sound', '❌ Hanya file audio yang diizinkan': '❌ Audio files only',
  '❌ Maksimal 10MB': '❌ Maximum 10MB', 'Maksimal 10MB': 'Maximum 10MB', '✅ Suara berhasil diupload': '✅ Sound uploaded',
  '✅ Suara berhasil diupload!': '✅ Sound uploaded!', 'Upload gagal:': 'Upload failed:', '❌ Upload gagal:': '❌ Upload failed:',
  'Tanpa Suara': 'No Sound', 'Klik untuk upload MP3': 'Click to upload MP3', 'Klik untuk upload gambar': 'Click to upload image',
  'Tier Suara': 'Sound Tiers', 'Tambah Suara per Nominal': 'Add Sound per Amount', 'Simpan Audio': 'Save Audio',
  'URL tidak ditemukan dari response': 'No URL in the response', 'Pengaturan Suara Alert': 'Alert Sound Settings',
  '📢 Suara Default (Semua Dukungan)': '📢 Default Sound (All Support)', 'Pilih suara default': 'Choose default sound',
  'Simpan Soundboard': 'Save Soundboard', 'Gagal memutar TTS': 'Failed to play TTS',
  'Otomatis membaca: Nama + Nominal + Pesan dukungan': 'Reads automatically: Name + Amount + Message',
  'Simpan Pengaturan TTS': 'Save TTS Settings',

  // ── Durasi & media
  'Durasi Medshare': 'Media Share Duration', 'Durasi Alert': 'Alert Duration', 'Pengaturan Durasi': 'Duration Settings',
  'Durasi Default Alert (detik)': 'Default Alert Duration (seconds)',
  'Jika TTS lebih lama, akan mengikuti TTS': 'If TTS is longer, its length is used', 'Simpan Durasi': 'Save Duration',
  'Belum ada ketentuan media': 'No media rules yet', 'Tambah Ketentuan Media Alert': 'Add Media Alert Rule',
  'Simpan Izin Media': 'Save Media Permissions', 'Izinkan Donor Kirim Media': 'Allow Donors to Send Media',
  'Donor bisa request lagu': 'Donors can request songs', 'Lewati lagu yang sedang diputar': 'Skip the current song',
  '⏭ Lagu di-skip!': '⏭ Song skipped!', 'Gagal skip lagu': 'Failed to skip song',

  // ── Tampilan overlay
  'Tema visual': 'Visual theme', 'Animasi Masuk': 'Entrance Animation', 'Pilih animasi masuk overlay': 'Choose the overlay entrance animation',
  'Warna Border': 'Border Color', 'Warna Waktu': 'Time Color', 'Warna Background': 'Background Color', 'Warna Teks': 'Text Color',
  'Preset Warna Siap Pakai': 'Ready-Made Color Presets', 'Klik untuk pilih warna': 'Click to pick a color',
  'Pilih Icon': 'Choose Icon', 'Waktu Dukungan': 'Support Time', 'Waktu kapan dukungan diterima': 'When the support was received',

  // ── Link, QR, token
  'Tampilkan QR ini di stream / sosmed. Scan langsung ke halaman dukungan kamu.': 'Show this QR on stream or social media. Scanning it opens your support page.',
  'URL halaman dukungan': 'Support page URL', 'Link Halaman Dukungan': 'Support Page Link', 'Intro Halaman Donate': 'Donation Page Intro',
  'Token Aktif': 'Active Token', 'Token Berhasil Diganti!': 'Token Changed!', 'Token Baru': 'New Token',
  'Perbarui semua Browser Source di OBS sekarang.': 'Update every Browser Source in OBS now.',
  'Semua URL overlay lama akan': 'All old overlay URLs will', 'langsung tidak aktif': 'stop working immediately',
  'Gagal mengganti token': 'Failed to change token', 'Berhasil Disalin!': 'Copied!', 'sudah disalin ke clipboard.': 'has been copied to the clipboard.',

  // ── Profil, PIN, akun
  'Salin Link Profile': 'Copy Profile Link',
  'Creator ini belum menuliskan bio. Mari beri dukungan agar terus berkarya! 🚀': 'This creator has no bio yet. Support them so they keep creating! 🚀',
  'Berhasil Follow!': 'Followed!', 'Berhasil Unfollow': 'Unfollowed', 'tidak lagi mengikuti': 'no longer following',
  'Gagal mengubah follow': 'Failed to update follow', 'Belum ada streamer': 'No streamers yet', 'Gagal memuat profil': 'Failed to load profile',
  'Simpan Semua Perubahan': 'Save All Changes', 'Ubah PIN Keamanan': 'Change Security PIN', 'PIN Berhasil Diubah!': 'PIN Changed!',
  'Gunakan PIN baru untuk konfirmasi transfer berikutnya.': 'Use the new PIN to confirm your next transfer.',
  'PIN Saat Ini': 'Current PIN', 'PIN Baru': 'New PIN', 'Konfirmasi PIN Baru': 'Confirm New PIN', 'Simpan PIN terbaru': 'Save New PIN',
  'Semua PIN harus 4 digit': 'Every PIN must be 4 digits', 'PIN baru dan konfirmasi tidak cocok': 'New PIN and confirmation do not match',
  'PIN baru tidak boleh sama dengan PIN lama': 'New PIN must differ from the old one',
  '✅ PIN berhasil diubah!': '✅ PIN changed!', 'Gagal mengubah PIN': 'Failed to change PIN',
  'Ukuran file maksimal 3MB': 'Maximum file size is 3MB', '✅ Foto profil berhasil diupload!': '✅ Profile photo uploaded!',
  'Upload foto gagal': 'Photo upload failed',
  'Hapus Akun': 'Delete Account', 'Semua data dan saldo terhapus permanent': 'All data and balance are permanently deleted',
  'Ketik persis: HAPUS AKUN SAYA': 'Type exactly: HAPUS AKUN SAYA', 'Lanjut ke Verifikasi PIN': 'Continue to PIN Verification',
  'Konfirmasi dengan PIN Keamanan': 'Confirm with Security PIN',
  'Masukkan PIN 4-digit yang kamu gunakan untuk konfirmasi transfer.': 'Enter the 4-digit PIN you use to confirm transfers.',
  'Gagal menghapus akun': 'Failed to delete account', 'Hapus Selamanya': 'Delete Forever', 'Menghapus akun...': 'Deleting account...',
  'Mohon tunggu, jangan tutup halaman ini.': 'Please wait and keep this page open.', 'Akun Berhasil Dihapus': 'Account Deleted',
  'Kamu akan dialihkan ke halaman login...': 'Redirecting you to the login page...',

  // ── Penarikan & admin
  'Gagal update status': 'Failed to update status', 'Apakah Anda yakin sudah mentransfer dana ke streamer ini?': 'Have you really transferred the funds to this streamer?',
  'Ya, Sudah Transfer': 'Yes, Transferred', 'Contoh: Rekening tidak valid...': 'e.g. Invalid bank account...',
  'Semua Request': 'All Requests', 'Tidak ada request': 'No requests', 'Penarikan Berhasil!': 'Withdrawal Successful!',
  'Penarikan Gagal': 'Withdrawal Failed', 'Fitur penarikan sementara tidak tersedia. Saldo kamu aman dan tidak terpengaruh.': 'Withdrawals are temporarily unavailable. Your balance is safe.',
  'Kami sedang melakukan pembaruan. Semua data kamu aman dan akan kembali seperti semula.': 'We are updating. Your data is safe and will be back as before.',
  'Gagal Menyimpan': 'Save Failed', 'Gagal menyimpan pengaturan. Coba lagi.': 'Failed to save settings. Try again.',
  'Gagal update profil. Coba lagi.': 'Failed to update profile. Try again.', 'Halaman ini hanya untuk Super Admin': 'This page is for Super Admins only',
  'Akun superStreamer': 'superStreamer Account', 'Memiliki akses penuh untuk mengelola semua akun streamer taptiptup.': 'Has full access to manage all taptiptup streamer accounts.',
  'Mode Admin Aktif': 'Admin Mode On', 'Mode Streamer Aktif': 'Streamer Mode On',
  'Kamu sekarang dalam mode pengelola.': 'You are now in admin mode.', 'Kamu kembali ke mode streamer.': 'You are back in streamer mode.',

  // ── Poll & subathon
  'Gagal membuat poll': 'Failed to create poll', 'Gagal mengubah status poll': 'Failed to change poll status',
  'Minimal 2 opsi!': 'At least 2 options!', 'Poll Aktif': 'Active Poll',
  'Tampil di halaman donasi dan widget OBS': 'Shown on the donation page and OBS widget',
  'Tidak ada poll aktif': 'No active poll', 'Buat poll baru, atau hidupkan poll dari riwayat di bawah': 'Create a poll, or reactivate one from the history below',
  'Buat Poll Baru': 'Create New Poll', '⚠️ Membuat poll baru akan menonaktifkan poll yang sedang aktif secara otomatis.': '⚠️ Creating a new poll turns off the active one.',
  'Contoh: Mau main game apa malam ini?': 'e.g. Which game should we play tonight?', 'Tambah Opsi': 'Add Option',
  'Tampilkan Hasil di OBS': 'Show Results in OBS', 'Persentase vote terlihat live di widget OBS': 'Vote percentages show live in the OBS widget',
  'Widget URL untuk OBS (420×300px)': 'OBS Widget URL (420×300px)', 'Link Vote untuk Donor': 'Voting Link for Donors',
  'Riwayat Poll (': 'Poll History (', 'Simpan Konfigurasi': 'Save Settings', 'Gagal simpan': 'Save failed',
  'Gagal memproses timer': 'Failed to process timer', 'Nominal tier tidak boleh sama': 'Tier amounts must be different',
  'Tambah Waktu Manual': 'Add Time Manually', '30 detik': '30 seconds', 'Waktu berkurang': 'Time counts down', 'Waktu bertambah': 'Time counts up',
  'Durasi (dtk)': 'Duration (sec)', 'Tambah Waktu per Dukungan': 'Add Time per Support', 'Waktu otomatis bertambah': 'Time is added automatically',
  'Timer akan berhenti dan kembali ke': 'The timer will stop and return to', '. Waktu yang sudah terkumpul akan hilang.': '. Accumulated time will be lost.',
  'Timer akan berhenti, dan dukungan yang masuk selama pause tidak menambah waktu.': 'The timer stops, and support received while paused adds no time.',
  'Tier Durasi': 'Duration Tiers', 'Hapus tier': 'Delete tier', 'Tambah Tier': 'Add Tier',

  // ── Pratinjau
  '🎄 Natal': '🎄 Christmas', '🎆 Tahun Baru': '🎆 New Year', '🌙 Idul Fitri': '🌙 Eid al-Fitr',
};

const ATTRS = ['placeholder', 'title', 'aria-label'];
const SKIP = 'script,style,textarea,[data-no-translate]';

export const useAutoTranslate = (lang) => {
  useEffect(() => {
    if (lang !== 'en') return;
    const texts = new Map(); // node -> { src, out }
    const attrs = new Map(); // element -> { nama: { src, out } }

    const translate = (raw) => {
      const key = raw.replace(/\s+/g, ' ').trim();
      if (!Object.hasOwn(EN, key)) return null;
      return raw.match(/^\s*/)[0] + EN[key] + raw.match(/\s*$/)[0];
    };

    const textNode = (node) => {
      if (node.parentElement?.closest(SKIP) || texts.get(node)?.out === node.nodeValue) return;
      const out = translate(node.nodeValue);
      if (out === null) return;
      texts.set(node, { src: node.nodeValue, out });
      node.nodeValue = out;
    };

    const element = (el) => {
      ATTRS.forEach((name) => {
        const value = el.getAttribute(name);
        if (!value || attrs.get(el)?.[name]?.out === value) return;
        const out = translate(value);
        if (out === null) return;
        attrs.set(el, { ...attrs.get(el), [name]: { src: value, out } });
        el.setAttribute(name, out);
      });
    };

    const visit = (node) => {
      if (node.nodeType === Node.TEXT_NODE) return textNode(node);
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      element(node);
      node.childNodes.forEach(visit);
    };

    visit(document.body);
    const observer = new MutationObserver((list) => {
      list.forEach((m) => {
        if (m.type === 'characterData') textNode(m.target);
        else if (m.type === 'attributes') element(m.target);
        else m.addedNodes.forEach(visit);
      });
      // buang catatan untuk elemen yang sudah dilepas
      texts.forEach((_, node) => { if (!node.isConnected) texts.delete(node); });
      attrs.forEach((_, el) => { if (!el.isConnected) attrs.delete(el); });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

    // kembali ke Bahasa Indonesia
    return () => {
      observer.disconnect();
      texts.forEach(({ src, out }, node) => { if (node.nodeValue === out) node.nodeValue = src; });
      attrs.forEach((saved, el) => {
        Object.entries(saved).forEach(([name, { src, out }]) => { if (el.getAttribute(name) === out) el.setAttribute(name, src); });
      });
    };
  }, [lang]);
};