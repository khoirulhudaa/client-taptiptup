// utils/wordReport.js
import {
  AlignmentType, Document, Footer, HeadingLevel, Packer, PageNumber, Paragraph,
  ShadingType, Table, TableCell, TableRow, TextRun, WidthType,
} from 'docx';

const PT = 'PT TAPTIPTUP DIGITAL NUSANTARA';
const BLANK = 'Rp ……………';
const W = 9026; // lebar isi A4, margin 1 inci

const P = (text, opts = {}) => new Paragraph({ spacing: { after: 100 }, ...opts, children: [new TextRun(text)] });
const H = (text) => new Paragraph({ heading: HeadingLevel.HEADING_1, text });

const table = (head, rows, widths = [6026, 3000]) => new Table({
  columnWidths: widths,
  width: { size: W, type: WidthType.DXA },
  rows: [head, ...rows].map((cells, r) => new TableRow({
    tableHeader: r === 0,
    cantSplit: true,
    children: cells.map((text, c) => new TableCell({
      width: { size: widths[c], type: WidthType.DXA },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      shading: r === 0 ? { fill: '1F3864', type: ShadingType.CLEAR, color: 'auto' } : undefined,
      children: [new Paragraph({
        alignment: c === widths.length - 1 ? AlignmentType.RIGHT : AlignmentType.LEFT,
        children: [new TextRun({ text, bold: r === 0, color: r === 0 ? 'FFFFFF' : '000000' })],
      })],
    })),
  })),
});

// data = hasil /api/reports/summary; kosongkan untuk template isian manual
export function buildReport(data, month) {
  const rp = (n) => (n === undefined || n === null ? BLANK : `Rp ${Number(n).toLocaleString('id-ID')}`);
  const d = data || {};
  const periode = month
    ? new Date(`${month}-01T00:00:00`).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    : '……………';
  const omzet = data ? Number(d.feePlatform || 0) + Number(d.biayaTarik || 0) : undefined;

  return new Document({
    styles: {
      default: {
        document: { run: { font: 'Calibri', size: 22 } },
        heading1: {
          run: { font: 'Calibri', size: 26, bold: true, color: '1F3864' },
          paragraph: { spacing: { before: 280, after: 140 }, keepNext: true },
        },
      },
    },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 } } },
      footers: {
        default: new Footer({ children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ children: [`${PT} | Halaman `, PageNumber.CURRENT], size: 16, color: '666666' })],
        })] }),
      },
      children: [
        new Paragraph({ children: [new TextRun({ text: PT, bold: true, size: 32, color: '1F3864' })] }),
        new Paragraph({ children: [new TextRun({ text: 'Laporan Keuangan Bulanan', size: 28 })] }),
        P(`Periode: ${periode}. Mata uang: Rupiah.`, {
          border: { bottom: { style: 'single', size: 12, color: '1F3864', space: 8 } },
          spacing: { after: 200 },
        }),

        H('1. Ringkasan transaksi'),
        table(['Uraian', 'Jumlah'], [
          ['Donasi dibayar (gross)', rp(d.gross)],
          ['Jumlah transaksi donasi', String(d.jumlahDonasi ?? '……')],
          ['Fee platform (sebelum MDR)', rp(d.feePlatform)],
          ['Hak kreator', rp(d.hakKreator)],
          ['Ditransfer ke kreator', rp(d.ditransfer)],
          ['Jumlah payout', String(d.jumlahPayout ?? '……')],
          ['Biaya admin penarikan', rp(d.biayaTarik)],
          ['Dana titipan kreator di akhir bulan', rp(d.danaTitipan)],
        ]),

        H('2. Laporan laba rugi'),
        table(['Akun', 'Jumlah'], [
          ['Pendapatan fee platform', rp(d.feePlatform)],
          ['Pendapatan biaya admin penarikan', rp(d.biayaTarik)],
          ['Total pendapatan', rp(omzet)],
          ['Beban MDR payment gateway', BLANK],
          ['Beban transfer dana', BLANK],
          ['Beban server dan layanan (hosting, Ably, database)', BLANK],
          ['Beban gaji dan jasa', BLANK],
          ['Beban lain-lain', BLANK],
          ['Total beban', BLANK],
          ['Laba (rugi) sebelum pajak', BLANK],
          ['Beban pajak penghasilan', BLANK],
          ['Laba (rugi) bersih', BLANK],
        ]),

        H('3. Laporan posisi keuangan'),
        table(['Akun', 'Jumlah'], [
          ['Kas dan bank', BLANK],
          ['Saldo di payment gateway', BLANK],
          ['Piutang', BLANK],
          ['Aset tetap, setelah penyusutan', BLANK],
          ['Total aset', BLANK],
          ['Utang: dana titipan kreator', rp(d.danaTitipan)],
          ['Utang pajak', BLANK],
          ['Utang lain', BLANK],
          ['Modal disetor', BLANK],
          ['Saldo laba (rugi)', BLANK],
          ['Total liabilitas dan ekuitas', BLANK],
        ]),

        H('4. Perhitungan PPh final'),
        table(['Uraian', 'Jumlah'], [
          ['Peredaran bruto (fee platform + biaya admin)', rp(omzet)],
          ['PPh final 0,5%', rp(omzet === undefined ? undefined : Math.round(omzet * 0.005))],
          ['Tanggal setor dan NTPN', '……………'],
        ]),
        P('Dasar pengenaan di atas adalah asumsi bahwa hak kreator merupakan dana titipan. Konfirmasikan ke konsultan pajak.'),

        H('5. Rekonsiliasi'),
        table(['Pemeriksaan', 'Menurut web', 'Menurut bukti', 'Selisih'], [
          ['Donasi vs laporan gateway', rp(d.gross), BLANK, BLANK],
          ['Payout vs mutasi bank', rp(d.ditransfer), BLANK, BLANK],
          ['Dana titipan vs saldo tersedia', rp(d.danaTitipan), BLANK, BLANK],
        ], [2726, 2100, 2100, 2100]),

        H('6. Catatan atas laporan keuangan'),
        P('a. Entitas. PT perorangan yang mengelola platform dukungan untuk kreator. Alamat: ……………  NPWP: ……………'),
        P('b. Dasar penyusunan. Basis ……………, standar ……………, tahun buku 1 Januari sampai 31 Desember.'),
        P('c. Pengakuan pendapatan. Fee platform diakui saat donasi berstatus dibayar; biaya admin diakui saat penarikan selesai.'),
        P('d. Dana titipan. Hak kreator dicatat sebagai utang sampai ditransfer.'),
        P('e. Kejadian penting periode ini: ……………'),

        H('7. Pengesahan'),
        P('……………, tanggal ……………', { keepNext: true }),
        P('Direktur,', { keepNext: true, spacing: { after: 1100 } }),
        P('( ……………………………… )'),
      ],
    }],
  });
}

export async function downloadWord(data, month) {
  const blob = await Packer.toBlob(buildReport(data, month));
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement('a'), { href: url, download: `laporan_${month}.docx` }).click();
  URL.revokeObjectURL(url);
}