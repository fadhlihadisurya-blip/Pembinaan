export type CoachingStatus = 'sudah_dibina' | 'terjadwal' | 'belum_dibina';

export type AuthRole = 'guru' | 'murid';

export type ProfileTab =
  | 'timeline'
  | 'prestasi'
  | 'kurasi'
  | 'organisasi'
  | 'pelanggaran'
  | 'foto';

export type QuickFilter = 'semua' | 'belum_dibina';

export type AchievementTier = 'emas' | 'perak' | 'perunggu' | 'finalis' | 'peserta';

export type CuratedStatus = 'Direkomendasikan' | 'Didaftarkan';

export type ViolationSeverity = 'Ringan' | 'Sedang' | 'Berat';

export interface AuthSession {
  role: AuthRole;
  studentId: string | null; // non-null when role === 'murid'
}

export interface StudentProfileDetails {
  // 1. Identitas & Administrasi Dasar
  namaLengkapPanggilan: string;
  nisNisn: string;
  ttlUsia: string;
  alamatDomisili: string;
  modaTransportasi: string;
  asalSekolah: string;

  // 2. Data Keluarga & Kontak Darurat
  namaOrtuWali: string;
  pekerjaanPendidikanOrtu: string;
  whatsappOrtuWali: string;
  kontakDarurat: string;
  statusTempatTinggal: string;
  kondisiEkonomiBantuan: string;

  // 3. Kesehatan & Kondisi Khusus
  golonganDarah: string;
  riwayatPenyakitKronis: string;
  alergi: string;
  kebutuhanKhusus: string;

  // 4. Kehadiran & Kedisiplinan
  rekapKehadiran: string;
  catatanKeterlambatan: string;
  kepatuhanTataTertib: string;

  // 5. Akademik & Gaya Belajar
  rekapNilaiMapel: string;
  mapelDikuasai: string;
  mapelSulit: string;
  gayaBelajar: string;
  fasilitasBelajarRumah: string;

  // 6. Minat, Bakat, & Aktivitas
  hobiKegemaran: string;
  rencanaStudiProdi1: string;
  rencanaStudiProdi2: string;
  ekstrakurikuler: string;
  keaktifanOrganisasi: string;
  riwayatPrestasi: string;

  // 7. Sosial-Emosional & Karakter
  interaksiTemanSebaya: string;
  sikapTerhadapGuru: string;
  kestabilanEmosiPercayaDiri: string;
  catatanMasalahPribadi: string;
}

export interface Student {
  id: string;
  name: string;
  kelas: string;
  avatarUrl: string;
  coverUrl: string;
  minatBidang: string;
  targetUtama: string;
  statusBulanIni: CoachingStatus;
  jadwalTerdekat?: string; // ISO date string e.g. '2026-11-29T10:00'
  jadwalCatatan?: string;
  details?: StudentProfileDetails;
}

export interface ActionItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface PastCompetition {
  id: string;
  nama: string;
  tingkat?: string;
  bidang: string;
  penyelenggara?: string;
  hasil: string;
  tier: AchievementTier;
  sudahDikurasi?: boolean;
}

export interface CuratedCompetition {
  id: string;
  bankId?: string;
  nama: string;
  tingkat: string;
  bidang: string;
  penyelenggara: string;
  deadline: string; // YYYY-MM-DD
  linkInfo: string;
  status: CuratedStatus;
  sudahDikurasi?: boolean;
}

export interface MajorMapping {
  pilihan1Jurusan: string;
  pilihan1Kampus: string;
  pilihan2Jurusan: string;
  pilihan2Kampus: string;
  evaluasiPeluang: string;
}

export interface FollowUpComment {
  id: string;
  authorName: string;
  createdAt: string; // ISO string
  text: string;
}

export interface PostPhoto {
  id: string;
  url: string;
  caption?: string;
}

export interface CoachingAssessmentInfo {
  // 1. Kondisi Emosional dan Kesehatan Mental
  tingkatStresKelelahan: string;
  rinduRumah: string;
  moodDominan: string;

  // 2. Dinamika Sosial dan Lingkungan Asrama
  hubunganTemanSekamar: string;
  kenyamananBerinteraksi: string;
  hubunganPembinaMusyrif: string;

  // 3. Perkembangan Akademik dan Manajemen Waktu
  kendalaBelajarMandiri: string;
  keseimbanganIstirahatBelajar: string;
  targetMotivasiBelajar: string;

  // 4. Kesehatan Fisik dan Kebutuhan Dasar
  kualitasDurasiTidur: string;
  polaMakanKesehatan: string;
  kebutuhanLogistikPribadi: string;
}

export interface CoachingPost {
  id: string;
  studentId: string;
  bulan: string; // e.g. 'November'
  tahun: number; // e.g. 2026
  tanggalSesi: string; // YYYY-MM-DD
  createdAt: string; // ISO timestamp for chronological sorting
  progresBelajar: string;
  kendalaSolusi: string;
  aspekPembinaan?: CoachingAssessmentInfo;
  rencanaAksi: ActionItem[];
  lombaDiikuti: PastCompetition[];
  kurasiLomba: CuratedCompetition[];
  pemetaanJurusan: MajorMapping;
  fotos?: PostPhoto[];
  komentar: FollowUpComment[];
}

export interface CompetitionBankItem {
  id: string;
  nama: string;
  tingkat: string;
  bidang: string;
  penyelenggara: string;
  deadline: string; // YYYY-MM-DD
  linkInfo: string;
  catatan: string;
  sudahDikurasi?: boolean;
}

export interface StandaloneAchievement {
  id: string;
  studentId: string;
  nama: string;
  tingkat: string;
  bidang: string;
  penyelenggara: string;
  tanggal?: string; // YYYY-MM-DD
  periode: string;
  hasil: string;
  tier: AchievementTier;
  sudahDikurasi: boolean;
  createdAt?: string;
}

export interface StudentOrganization {
  id: string;
  studentId: string;
  namaOrganisasi: string;
  jabatan: string;
  periode: string;
  kategori: 'Organisasi' | 'Ekstrakurikuler' | 'Kepanitiaan';
  catatan: string;
}

export interface StudentViolation {
  id: string;
  studentId: string;
  judul: string;
  kategori: string;
  tingkat: ViolationSeverity;
  tanggal: string; // YYYY-MM-DD
  tindakLanjut: string;
  status: 'Dalam Pembinaan' | 'Selesai';
  createdAt?: string;
}

export interface ActivityPhoto {
  id: string;
  studentId: string;
  imageUrl: string;
  caption: string;
  tanggal: string; // YYYY-MM-DD
  kategori: string;
}

export interface AppDataState {
  advisorName: string;
  advisorTitle: string;
  advisorClass: string;
  advisorBio: string;
  advisorAvatar: string;
  advisorCover: string;
  activePeriodLabel: string; // e.g. 'November 2026'
  classes: string[];
  students: Student[];
  posts: CoachingPost[];
  competitionBank: CompetitionBankItem[];
  extraAchievements: StandaloneAchievement[];
  organizations: StudentOrganization[];
  violations: StudentViolation[];
  photos: ActivityPhoto[];
}
