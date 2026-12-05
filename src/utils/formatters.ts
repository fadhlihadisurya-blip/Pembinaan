import { CoachingPost, CoachingStatus, Student } from '../types';

const BULAN_SHORT: Record<string, string> = {
  Januari: 'Jan',
  Februari: 'Feb',
  Maret: 'Mar',
  April: 'Apr',
  Mei: 'Mei',
  Juni: 'Jun',
  Juli: 'Jul',
  Agustus: 'Agu',
  September: 'Sep',
  Oktober: 'Okt',
  November: 'Nov',
  Desember: 'Des',
};

export const BULAN_OPTIONS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const TINGKAT_LOMBA_OPTIONS = [
  'Internasional',
  'Nasional',
  'Provinsi',
  'Kabupaten/Kota',
  'Sekolah',
];

export function formatTanggalIndonesia(dateStr: string): string {
  if (!dateStr) return '-';
  const isoMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
  }
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

export function formatTanggalWaktuIndonesia(dateTimeStr: string): string {
  if (!dateTimeStr) return '-';
  const date = new Date(dateTimeStr);
  if (Number.isNaN(date.getTime())) return dateTimeStr;

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} · ${hours}:${mins} WIB`;
}

export function formatPostHeaderTime(post: CoachingPost): string {
  const formattedDate = formatTanggalIndonesia(post.tanggalSesi);
  return `Pembinaan · ${formattedDate}`;
}

export function getMonthNameAndYearFromDate(dateStr: string): {
  bulan: string;
  tahun: number;
} {
  const isoMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const year = Number(isoMatch[1]) || 2026;
    const monthIndex = Math.max(0, Math.min(11, Number(isoMatch[2]) - 1));
    return {
      bulan: BULAN_OPTIONS[monthIndex] || 'November',
      tahun: year,
    };
  }
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return {
      bulan: BULAN_OPTIONS[parsed.getMonth()] || 'November',
      tahun: parsed.getFullYear(),
    };
  }
  return { bulan: 'November', tahun: 2026 };
}

export function parsePeriodeToIsoDate(periode?: string): string {
  if (!periode) return '2026-11-01';
  if (/^\d{4}-\d{2}-\d{2}$/.test(periode.trim())) {
    return periode.trim();
  }
  const ddmmyyyy = periode.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (ddmmyyyy) {
    return `${ddmmyyyy[3]}-${ddmmyyyy[2]}-${ddmmyyyy[1]}`;
  }
  const lower = periode.toLowerCase();
  const monthIdx = BULAN_OPTIONS.findIndex((b) =>
    lower.includes(b.toLowerCase())
  );
  const yearMatch = periode.match(/\b(20\d{2})\b/);
  const year = yearMatch ? yearMatch[1] : '2026';
  const month =
    monthIdx >= 0 ? String(monthIdx + 1).padStart(2, '0') : '01';
  return `${year}-${month}-01`;
}

export function getStatusLabel(status: CoachingStatus): string {
  switch (status) {
    case 'sudah_dibina':
      return 'Sudah Dibina';
    case 'terjadwal':
      return 'Terjadwal';
    case 'belum_dibina':
      return 'Belum Dibina';
  }
}

export function getStatusDotClass(status: CoachingStatus): string {
  switch (status) {
    case 'sudah_dibina':
      return 'bg-[#16A34A]';
    case 'terjadwal':
      return 'bg-[#D97706]';
    case 'belum_dibina':
      return 'bg-[#DC2626]';
  }
}

export function getStatusTextClass(status: CoachingStatus): string {
  switch (status) {
    case 'sudah_dibina':
      return 'text-[#15803D]';
    case 'terjadwal':
      return 'text-[#B45309]';
    case 'belum_dibina':
      return 'text-[#B91C1C]';
  }
}

export function getDaysUntil(dateStr: string): number {
  const target = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T23:59:59`);
  const now = new Date('2026-11-27T07:30:00');
  const diffMs = target.getTime() - now.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function generateWhatsAppReport(post: CoachingPost, student: Student, advisorName: string): string {
  const actionLines = post.rencanaAksi.length
    ? post.rencanaAksi
        .map((item) => `${item.completed ? '[x]' : '[ ]'} ${item.text}`)
        .join('\n')
    : '- Belum ada target tambahan';

  const pastCompLines = post.lombaDiikuti.length
    ? post.lombaDiikuti
        .map((c) => `- ${c.nama} (${c.bidang}): *${c.hasil}*`)
        .join('\n')
    : '- Belum ada lomba yang diikuti bulan ini';

  const curatedLines = post.kurasiLomba.length
    ? post.kurasiLomba
        .map(
          (c) =>
            `- ${c.nama} (Tingkat: ${c.tingkat}, Bidang: ${c.bidang}, Penyelenggara: ${c.penyelenggara}) [${c.status}] · Deadline ${formatTanggalIndonesia(c.deadline)}${
              c.linkInfo ? ` (${c.linkInfo})` : ''
            }`
        )
        .join('\n')
    : '- Belum ada kurasi lomba baru';

  const monthShort = BULAN_SHORT[post.bulan] || post.bulan;
  const ap = post.aspekPembinaan;
  const aspekSection = ap
    ? `
*Catatan Kondisi & Pembinaan Murid:*
_1. Kondisi Emosional & Kesehatan Mental_
- Stres & Kelelahan: ${ap.tingkatStresKelelahan || '-'}
- Rindu Rumah (Homesickness): ${ap.rinduRumah || '-'}
- Suasana Hati (Mood) Dominan: ${ap.moodDominan || '-'}

_2. Dinamika Sosial & Lingkungan Asrama_
- Teman Sekamar: ${ap.hubunganTemanSekamar || '-'}
- Kenyamanan Berinteraksi: ${ap.kenyamananBerinteraksi || '-'}
- Hubungan Pembina/Musyrif: ${ap.hubunganPembinaMusyrif || '-'}

_3. Perkembangan Akademik & Manajemen Waktu_
- Kendala Belajar Mandiri: ${ap.kendalaBelajarMandiri || '-'}
- Keseimbangan Istirahat & Belajar: ${ap.keseimbanganIstirahatBelajar || '-'}
- Target & Motivasi Belajar: ${ap.targetMotivasiBelajar || '-'}

_4. Kesehatan Fisik & Kebutuhan Dasar_
- Kualitas & Durasi Tidur: ${ap.kualitasDurasiTidur || '-'}
- Pola Makan & Kesehatan: ${ap.polaMakanKesehatan || '-'}
- Kebutuhan Logistik Pribadi: ${ap.kebutuhanLogistikPribadi || '-'}
`
    : '';

  return `*LAPORAN PEMBINAAN AKADEMIK BULANAN*
*Periode:* ${post.bulan} ${post.tahun} (Sesi ${formatTanggalIndonesia(post.tanggalSesi)})
*Nama Murid:* ${student.name} (${student.kelas})
*Pembina:* ${advisorName}

*1. Progres Belajar*
${post.progresBelajar}

*2. Kendala & Solusi*
${post.kendalaSolusi}
${aspekSection}
*3. Rencana Aksi Bulan Berikutnya*
${actionLines}

*4. Lomba yang Diikuti (${monthShort} ${post.tahun})*
${pastCompLines}

*5. Rekomendasi / Kurasi Lomba Mendatang*
${curatedLines}

*6. Pemetaan Jurusan Kuliah*
- Pilihan 1: ${post.pemetaanJurusan.pilihan1Jurusan} - ${post.pemetaanJurusan.pilihan1Kampus}
- Pilihan 2: ${post.pemetaanJurusan.pilihan2Jurusan} - ${post.pemetaanJurusan.pilihan2Kampus}
- Evaluasi Peluang: ${post.pemetaanJurusan.evaluasiPeluang}

Terima kasih atas perhatian dan kerja sama Ayah/Bunda dalam mendampingi ananda.`;
}
