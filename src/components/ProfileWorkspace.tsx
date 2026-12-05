import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Edit3,
  Globe,
  Image as ImageIcon,
  Medal,
  Settings,
  ShieldAlert,
  Trophy,
  Users,
} from 'lucide-react';
import {
  AchievementTier,
  ActivityPhoto,
  AppDataState,
  CoachingPost,
  CompetitionBankItem,
  ProfileTab,
  QuickFilter,
  StandaloneAchievement,
  Student,
  StudentOrganization,
  StudentViolation,
} from '../types';
import {
  formatTanggalIndonesia,
  getStatusDotClass,
  getStatusLabel,
  getStatusTextClass,
  parsePeriodeToIsoDate,
} from '../utils/formatters';
import { getResolvedStudentDetails } from '../utils/studentDetails';
import { Avatar } from './Avatar';
import { PostComposerBox } from './PostComposerBox';
import { TimelineCard } from './TimelineCard';
import { FotoTab } from './tabs/FotoTab';
import { KurasiTab } from './tabs/KurasiTab';
import { OrganisasiTab } from './tabs/OrganisasiTab';
import { PelanggaranTab } from './tabs/PelanggaranTab';
import { PrestasiTab } from './tabs/PrestasiTab';

interface ProfileWorkspaceProps {
  canEdit: boolean;
  appData: AppDataState;
  focusedStudent: Student;
  activeTab: ProfileTab;
  searchQuery: string;
  quickFilter: QuickFilter;
  filteredPosts: CoachingPost[];
  onTabChange: (tab: ProfileTab) => void;
  onSelectStudent: (studentId: string) => void;
  onResetFilters: () => void;
  onOpenSettings: () => void;
  onOpenStudentInfoEdit: () => void;
  onOpenImageEdit: (type: 'avatar' | 'cover') => void;
  onToggleActionItem: (postId: string, actionId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onDeleteComment: (postId: string, commentId: string) => void;
  onSavePost: (
    postData: Omit<CoachingPost, 'id' | 'createdAt' | 'komentar'>,
    existingId?: string
  ) => void;
  onDeletePost: (postId: string) => void;
  onPrintPost: (post: CoachingPost) => void;
  onAddAchievement: (item: Omit<StandaloneAchievement, 'id'>) => void;
  onUpdateAchievement: (item: StandaloneAchievement) => void;
  onDeleteAchievement: (id: string) => void;
  onTogglePostCompetitionCurated: (postId: string, compId: string) => void;
  onAddBankCompetition: (item: Omit<CompetitionBankItem, 'id'>) => void;
  onUpdateBankCompetition: (item: CompetitionBankItem) => void;
  onDeleteBankCompetition: (id: string) => void;
  onTogglePostKurasiCurated: (postId: string, curId: string) => void;
  onAddOrganization: (item: Omit<StudentOrganization, 'id'>) => void;
  onUpdateOrganization: (item: StudentOrganization) => void;
  onDeleteOrganization: (id: string) => void;
  onAddViolation: (item: Omit<StudentViolation, 'id'>) => void;
  onUpdateViolation: (item: StudentViolation) => void;
  onDeleteViolation: (id: string) => void;
  onAddPhoto: (item: Omit<ActivityPhoto, 'id'>) => void;
  onDeletePhoto: (id: string) => void;
}

type TimelineFeedItem =
  | {
      kind: 'post';
      id: string;
      sortDate: string;
      sortCreatedAt: string;
      post: CoachingPost;
    }
  | {
      kind: 'achievement';
      id: string;
      sortDate: string;
      sortCreatedAt: string;
      achievement: StandaloneAchievement;
    }
  | {
      kind: 'violation';
      id: string;
      sortDate: string;
      sortCreatedAt: string;
      violation: StudentViolation;
    };

function getAchievementTierIcon(tier: AchievementTier) {
  switch (tier) {
    case 'emas':
      return <Trophy className="w-4 h-4 text-[#D97706] shrink-0" />;
    case 'perak':
      return <Medal className="w-4 h-4 text-[#64748B] shrink-0" />;
    case 'perunggu':
      return <Medal className="w-4 h-4 text-[#B45309] shrink-0" />;
    case 'finalis':
      return <Award className="w-4 h-4 text-[#365899] shrink-0" />;
    default:
      return <Award className="w-4 h-4 text-[#606770] shrink-0" />;
  }
}

export const ProfileWorkspace: React.FC<ProfileWorkspaceProps> = ({
  canEdit,
  appData,
  focusedStudent,
  activeTab,
  searchQuery,
  quickFilter,
  filteredPosts,
  onTabChange,
  onSelectStudent,
  onResetFilters,
  onOpenSettings,
  onOpenStudentInfoEdit,
  onOpenImageEdit,
  onToggleActionItem,
  onAddComment,
  onDeleteComment,
  onSavePost,
  onDeletePost,
  onPrintPost,
  onAddAchievement,
  onUpdateAchievement,
  onDeleteAchievement,
  onTogglePostCompetitionCurated,
  onAddBankCompetition,
  onUpdateBankCompetition,
  onDeleteBankCompetition,
  onTogglePostKurasiCurated,
  onAddOrganization,
  onUpdateOrganization,
  onDeleteOrganization,
  onAddViolation,
  onUpdateViolation,
  onDeleteViolation,
  onAddPhoto,
  onDeletePhoto,
}) => {
  const [coverError, setCoverError] = useState(false);
  const [expandedSections, setExpandedSections] = useState<number[]>([
    1, 2, 3, 4, 5, 6, 7,
  ]);

  const studentDetails = getResolvedStudentDetails(focusedStudent);

  const toggleSection = (sectionId: number) => {
    setExpandedSections((prev) =>
      prev.includes(sectionId)
        ? prev.filter((id) => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const infoSections = [
    {
      id: 1,
      title: '1. Identitas & Administrasi Dasar',
      items: [
        { label: 'Nama lengkap & panggilan', value: studentDetails.namaLengkapPanggilan },
        { label: 'NIS dan NISN', value: studentDetails.nisNisn },
        { label: 'Tempat, tanggal lahir, & usia', value: studentDetails.ttlUsia },
        { label: 'Alamat domisili saat ini', value: studentDetails.alamatDomisili },
        { label: 'Moda transportasi ke sekolah', value: studentDetails.modaTransportasi },
        { label: 'Asal sekolah sebelumnya', value: studentDetails.asalSekolah },
      ],
    },
    {
      id: 2,
      title: '2. Data Keluarga & Kontak Darurat',
      items: [
        { label: 'Nama ayah, ibu, atau wali', value: studentDetails.namaOrtuWali },
        {
          label: 'Pekerjaan & pendidikan orang tua/wali',
          value: studentDetails.pekerjaanPendidikanOrtu,
        },
        {
          label: 'Nomor WhatsApp/telepon aktif orang tua/wali',
          value: studentDetails.whatsappOrtuWali,
        },
        { label: 'Kontak darurat cadangan', value: studentDetails.kontakDarurat },
        { label: 'Status tempat tinggal murid', value: studentDetails.statusTempatTinggal },
        { label: 'Kondisi ekonomi/bantuan', value: studentDetails.kondisiEkonomiBantuan },
      ],
    },
    {
      id: 3,
      title: '3. Kesehatan & Kondisi Khusus',
      items: [
        { label: 'Golongan darah', value: studentDetails.golonganDarah },
        { label: 'Riwayat penyakit kronis', value: studentDetails.riwayatPenyakitKronis },
        { label: 'Alergi', value: studentDetails.alergi },
        { label: 'Kebutuhan khusus', value: studentDetails.kebutuhanKhusus },
      ],
    },
    {
      id: 4,
      title: '4. Kehadiran & Kedisiplinan',
      items: [
        { label: 'Rekap kehadiran harian', value: studentDetails.rekapKehadiran },
        { label: 'Catatan keterlambatan', value: studentDetails.catatanKeterlambatan },
        { label: 'Kepatuhan tata tertib', value: studentDetails.kepatuhanTataTertib },
      ],
    },
    {
      id: 5,
      title: '5. Akademik & Gaya Belajar',
      items: [
        { label: 'Rekap nilai mata pelajaran', value: studentDetails.rekapNilaiMapel },
        { label: 'Mata pelajaran paling dikuasai', value: studentDetails.mapelDikuasai },
        { label: 'Mata pelajaran yang dirasa sulit', value: studentDetails.mapelSulit },
        { label: 'Gaya belajar dominan', value: studentDetails.gayaBelajar },
        { label: 'Fasilitas belajar di rumah', value: studentDetails.fasilitasBelajarRumah },
      ],
    },
    {
      id: 6,
      title: '6. Minat, Bakat, & Aktivitas',
      items: [
        { label: 'Hobi dan kegemaran', value: studentDetails.hobiKegemaran },
        { label: 'Rencana Studi : Prodi 1', value: studentDetails.rencanaStudiProdi1 },
        { label: 'Rencana Studi : Prodi 2', value: studentDetails.rencanaStudiProdi2 },
        { label: 'Ekstrakurikuler yang diikuti', value: studentDetails.ekstrakurikuler },
        { label: 'Keaktifan organisasi', value: studentDetails.keaktifanOrganisasi },
        { label: 'Riwayat prestasi akademik & non-akademik', value: studentDetails.riwayatPrestasi },
      ],
    },
    {
      id: 7,
      title: '7. Sosial-Emosional & Karakter',
      items: [
        { label: 'Interaksi dengan teman sebaya', value: studentDetails.interaksiTemanSebaya },
        { label: 'Sikap terhadap guru dan staf sekolah', value: studentDetails.sikapTerhadapGuru },
        {
          label: 'Kestabilan emosi & kepercayaan diri',
          value: studentDetails.kestabilanEmosiPercayaDiri,
        },
        {
          label: 'Catatan masalah pribadi/keluarga',
          value: studentDetails.catatanMasalahPribadi,
        },
      ],
    },
  ]
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => {
        const val = (item.value || '').trim();
        return val !== '' && val !== '-' && val !== 'Belum ditentukan';
      }),
    }))
    .filter((section) => section.items.length > 0);

  const displayName = focusedStudent.name;
  const displaySubtitle = `${focusedStudent.kelas} · ${focusedStudent.minatBidang}`;
  const displayAvatar = focusedStudent.avatarUrl;
  const displayCover =
    focusedStudent.coverUrl ||
    '/src/assets/images/cover_academic_campus_1795793499129.jpg';

  useEffect(() => {
    setCoverError(false);
  }, [displayCover]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const timelineAchievements = appData.extraAchievements.filter((ach) => {
    if (ach.studentId !== focusedStudent.id) return false;
    if (!normalizedQuery) return true;
    const formattedDate = formatTanggalIndonesia(
      ach.tanggal || parsePeriodeToIsoDate(ach.periode)
    );
    return `${focusedStudent.name} ${focusedStudent.kelas} ${ach.nama} ${ach.tingkat} ${ach.bidang} ${ach.penyelenggara} ${ach.hasil} ${ach.periode} ${formattedDate} prestasi`
      .toLowerCase()
      .includes(normalizedQuery);
  });

  const timelineViolations = appData.violations.filter((vio) => {
    if (vio.studentId !== focusedStudent.id) return false;
    if (!normalizedQuery) return true;
    const formattedDate = formatTanggalIndonesia(vio.tanggal);
    return `${focusedStudent.name} ${focusedStudent.kelas} ${vio.judul} ${vio.kategori} ${vio.tingkat} ${vio.tindakLanjut} ${vio.status} ${formattedDate} pelanggaran`
      .toLowerCase()
      .includes(normalizedQuery);
  });

  const timelineFeed: TimelineFeedItem[] = [
    ...filteredPosts.map((post) => ({
      kind: 'post' as const,
      id: post.id,
      sortDate: post.tanggalSesi || '',
      sortCreatedAt: post.createdAt || '',
      post,
    })),
    ...timelineAchievements.map((ach) => ({
      kind: 'achievement' as const,
      id: ach.id,
      sortDate: ach.tanggal || parsePeriodeToIsoDate(ach.periode),
      sortCreatedAt: ach.createdAt || '',
      achievement: ach,
    })),
    ...timelineViolations.map((vio) => ({
      kind: 'violation' as const,
      id: vio.id,
      sortDate: vio.tanggal || '',
      sortCreatedAt: vio.createdAt || '',
      violation: vio,
    })),
  ].sort((a, b) => {
    const dateDiff = b.sortDate.localeCompare(a.sortDate);
    if (dateDiff !== 0) return dateDiff;
    return b.sortCreatedAt.localeCompare(a.sortCreatedAt);
  });

  // Counts for the tabs
  const visiblePostsCount = timelineFeed.length;
  const visibleAchievementsCount =
    appData.extraAchievements.filter((a) => a.studentId === focusedStudent.id)
      .length +
    appData.posts
      .filter((p) => p.studentId === focusedStudent.id)
      .reduce((sum, p) => sum + p.lombaDiikuti.length, 0);

  const visibleKurasiCount =
    appData.extraAchievements.filter(
      (a) => a.studentId === focusedStudent.id && Boolean(a.sudahDikurasi)
    ).length +
    appData.posts
      .filter((p) => p.studentId === focusedStudent.id)
      .reduce(
        (sum, p) =>
          sum + p.lombaDiikuti.filter((c) => Boolean(c.sudahDikurasi)).length,
        0
      );

  const visibleOrgsCount = appData.organizations.filter(
    (o) => o.studentId === focusedStudent.id
  ).length;

  const visibleViolationsCount = appData.violations.filter(
    (v) => v.studentId === focusedStudent.id
  ).length;

  const visiblePhotosCount = appData.photos.filter(
    (p) => p.studentId === focusedStudent.id
  ).length;

  return (
    <div className="max-w-[1060px] mx-auto space-y-4">
      {/* Classic Facebook Profile Cover + Overlapping Square Avatar + 5-Tab Bar */}
      <section className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
        {/* Cover Banner */}
        <div className="relative h-48 sm:h-64 bg-gradient-to-br from-[#29487D] via-[#3B5998] to-[#1D2F57]">
          {!coverError && displayCover && (
            <img
              src={displayCover}
              alt={`Foto sampul ${displayName}`}
              referrerPolicy="no-referrer"
              onError={() => setCoverError(true)}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15" />

          {/* Role indicator top-left for Murid read-only mode */}
          {!canEdit && (
            <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[2px] bg-black/55 text-white text-[11px] font-semibold">
              Tampilan Murid · Mode Baca Saja
            </div>
          )}

          {/* Small Edit Cover Photo Icon (Guru only) */}
          {canEdit && (
            <button
              type="button"
              onClick={() => onOpenImageEdit('cover')}
              title="Edit Foto Latar"
              aria-label="Edit foto latar"
              className="absolute top-3 right-3 z-10 w-7 h-7 rounded-[2px] bg-black/55 hover:bg-black/80 text-white border border-white/25 flex items-center justify-center shadow-sm transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Name & Subtitle positioned on bottom of cover right of square avatar */}
          <div className="absolute bottom-3 left-36 sm:left-48 right-3 sm:right-52 text-white">
            <h1 className="font-display font-bold text-xl sm:text-2xl leading-tight drop-shadow-sm truncate">
              {displayName}
            </h1>
            <p className="text-xs sm:text-sm text-white/90 drop-shadow-sm truncate">
              {displaySubtitle}
            </p>
          </div>

          {/* Cover Action Button: ONLY Settings for Guru (canEdit) */}
          {canEdit && (
            <div className="hidden sm:flex items-center gap-2 absolute bottom-3.5 right-4">
              <button
                type="button"
                onClick={onOpenSettings}
                className="px-3.5 py-1.5 rounded-[2px] bg-[#F5F6F7] hover:bg-[#EBEDF0] text-[#1D2129] border border-black/25 text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors whitespace-nowrap"
              >
                <Settings className="w-3.5 h-3.5 text-[#4B4F56]" />
                <span>Settings</span>
              </button>
            </div>
          )}
        </div>

        {/* Classic White Tab Strip with Overlapping Square Avatar */}
        <div className="relative bg-white border-t border-[#DDDFE2]">
          {/* Overlapping Square Framed Portrait + Small Edit Profile Icon */}
          <div className="absolute -top-20 sm:-top-28 left-4 sm:left-5 z-10 p-1 bg-white border border-[#CCC] rounded-[3px] shadow-sm">
            <Avatar src={displayAvatar} name={displayName} size="xl" shape="square" />
            {canEdit && (
              <button
                type="button"
                onClick={() => onOpenImageEdit('avatar')}
                title="Edit Foto Profil"
                aria-label="Edit foto profil"
                className="absolute bottom-1.5 right-1.5 z-20 w-6 h-6 rounded-[2px] bg-black/65 hover:bg-black/85 text-white border border-white/30 flex items-center justify-center shadow-sm transition-colors"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* 5 Divided Classic Tabs: Timeline, Prestasi, Kurasi, Organisasi, Foto */}
          <div className="pl-36 sm:pl-48 pr-2 flex items-center justify-between overflow-x-auto">
            <nav aria-label="Menu profil" className="flex items-center">
              <button
                type="button"
                onClick={() => onTabChange('timeline')}
                className={`px-3 sm:px-4 py-3 text-xs sm:text-[13px] font-bold border-r border-[#E9EAED] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'timeline'
                    ? 'text-[#1D2129] border-b-[3px] border-b-[#3B5998]'
                    : 'text-[#365899] hover:bg-[#F5F6F7]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 hidden sm:inline" />
                <span>Timeline</span>
                <span className="font-mono-num text-[11px] text-[#606770] font-normal">
                  {visiblePostsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('prestasi')}
                className={`px-3 sm:px-4 py-3 text-xs sm:text-[13px] font-bold border-r border-[#E9EAED] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'prestasi'
                    ? 'text-[#1D2129] border-b-[3px] border-b-[#3B5998]'
                    : 'text-[#365899] hover:bg-[#F5F6F7]'
                }`}
              >
                <Trophy className="w-3.5 h-3.5 hidden sm:inline" />
                <span>Prestasi</span>
                <span className="font-mono-num text-[11px] text-[#606770] font-normal">
                  {visibleAchievementsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('kurasi')}
                className={`px-3 sm:px-4 py-3 text-xs sm:text-[13px] font-bold border-r border-[#E9EAED] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'kurasi'
                    ? 'text-[#1D2129] border-b-[3px] border-b-[#3B5998]'
                    : 'text-[#365899] hover:bg-[#F5F6F7]'
                }`}
              >
                <Compass className="w-3.5 h-3.5 hidden sm:inline" />
                <span>Kurasi</span>
                <span className="font-mono-num text-[11px] text-[#606770] font-normal">
                  {visibleKurasiCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('organisasi')}
                className={`px-3 sm:px-4 py-3 text-xs sm:text-[13px] font-bold border-r border-[#E9EAED] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'organisasi'
                    ? 'text-[#1D2129] border-b-[3px] border-b-[#3B5998]'
                    : 'text-[#365899] hover:bg-[#F5F6F7]'
                }`}
              >
                <Users className="w-3.5 h-3.5 hidden sm:inline" />
                <span>Organisasi</span>
                <span className="font-mono-num text-[11px] text-[#606770] font-normal">
                  {visibleOrgsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('pelanggaran')}
                className={`px-3 sm:px-4 py-3 text-xs sm:text-[13px] font-bold border-r border-[#E9EAED] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'pelanggaran'
                    ? 'text-[#1D2129] border-b-[3px] border-b-[#3B5998]'
                    : 'text-[#365899] hover:bg-[#F5F6F7]'
                }`}
              >
                <ShieldAlert className="w-3.5 h-3.5 hidden sm:inline" />
                <span>Pelanggaran</span>
                <span className="font-mono-num text-[11px] text-[#606770] font-normal">
                  {visibleViolationsCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onTabChange('foto')}
                className={`px-3 sm:px-4 py-3 text-xs sm:text-[13px] font-bold border-r border-[#E9EAED] flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === 'foto'
                    ? 'text-[#1D2129] border-b-[3px] border-b-[#3B5998]'
                    : 'text-[#365899] hover:bg-[#F5F6F7]'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 hidden sm:inline" />
                <span>Foto</span>
                <span className="font-mono-num text-[11px] text-[#606770] font-normal">
                  {visiblePhotosCount}
                </span>
              </button>
            </nav>

            {canEdit && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="sm:hidden px-2.5 py-1 my-1.5 rounded-[2px] bg-[#F5F6F7] hover:bg-[#EBEDF0] border border-[#CCD0D5] text-[#1D2129] text-xs font-semibold flex items-center gap-1 shrink-0 whitespace-nowrap"
              >
                <Settings className="w-3.5 h-3.5 text-[#4B4F56]" />
                <span>Settings</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Identical 2-Column Classic Facebook Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left Profile Column (4 cols) */}
        <aside className="lg:col-span-4 space-y-3">
          {/* Box 1: Info Murid */}
          <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
            <div className="px-3.5 py-2.5 bg-[#F6F7F9] border-b border-[#E5E5E5] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-5 h-5 rounded-full bg-[#4267B2] text-white flex items-center justify-center shrink-0">
                  <Globe className="w-3 h-3" />
                </div>
                <h2 className="font-display font-bold text-[13px] text-[#1D2129] truncate">
                  Info Murid
                </h2>
              </div>

              {canEdit && (
                <button
                  type="button"
                  onClick={onOpenStudentInfoEdit}
                  className="text-xs font-semibold text-[#365899] hover:underline flex items-center gap-1 shrink-0"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              )}
            </div>

            <div className="divide-y divide-[#E9EAED] text-xs text-[#1D2129]">
              {/* Status Pembinaan Bulan Ini */}
              <div className="p-3 bg-[#FAFBFD]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#606770]">Status Bulan Ini</span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] font-semibold ${
                      focusedStudent.statusBulanIni === 'sudah_dibina'
                        ? 'bg-[#DCFCE7] border border-[#86EFAC] text-[#15803D]'
                        : focusedStudent.statusBulanIni === 'terjadwal'
                        ? 'bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309]'
                        : 'bg-[#FEE2E2] border border-[#FECACA] text-[#B91C1C]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${getStatusDotClass(
                        focusedStudent.statusBulanIni
                      )}`}
                    />
                    <span className={getStatusTextClass(focusedStudent.statusBulanIni)}>
                      {getStatusLabel(focusedStudent.statusBulanIni)}
                    </span>
                  </span>
                </div>
              </div>

              {/* 7 Kategori Info Murid (hanya tampil jika ada info yang diketikkan) */}
              {infoSections.length === 0 ? (
                <div className="p-3.5 text-xs text-[#606770]">
                  Belum ada info murid yang diisi.
                </div>
              ) : (
                infoSections.map((section) => {
                  const isOpen = expandedSections.includes(section.id);
                  return (
                    <div key={section.id} className="bg-white">
                      <button
                        type="button"
                        onClick={() => toggleSection(section.id)}
                        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#F5F6F7] transition-colors"
                      >
                        <span className="font-display font-bold text-xs text-[#365899]">
                          {section.title}
                        </span>
                        {isOpen ? (
                          <ChevronDown className="w-3.5 h-3.5 text-[#606770] shrink-0" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 text-[#606770] shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <ul className="px-3.5 pb-3 space-y-2">
                          {section.items.map((item) => (
                            <li key={item.label} className="leading-snug">
                              <p className="text-[11px] font-medium text-[#606770]">
                                {item.label}
                              </p>
                              <p className="text-xs font-semibold text-[#1D2129] mt-0.5">
                                {item.value}
                              </p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </aside>

        {/* Right Wall Column (8 cols) */}
        <div className="lg:col-span-8 space-y-3.5 min-w-0">
          {activeTab === 'timeline' && (
            <>
              {canEdit && (
                <PostComposerBox
                  advisorAvatar={appData.advisorAvatar}
                  advisorName={appData.advisorName}
                  targetStudent={focusedStudent || undefined}
                  students={appData.students}
                  competitionBank={appData.competitionBank}
                  onSavePost={onSavePost}
                />
              )}

              {(quickFilter === 'belum_dibina' || searchQuery.trim() !== '') && (
                <div className="bg-white rounded-[3px] border border-[#DDDFE2] px-3.5 py-2 flex items-center justify-between gap-3 text-xs">
                  <div className="text-[#606770]">
                    Menampilkan{' '}
                    <span className="font-mono-num font-bold text-[#1D2129]">
                      {timelineFeed.length}
                    </span>{' '}
                    catatan
                    {quickFilter === 'belum_dibina' &&
                      ' · Filter: Murid Belum Dibina Bulan Ini'}
                    {searchQuery.trim() && ` · Kata kunci: "${searchQuery.trim()}"`}
                  </div>
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="font-semibold text-[#365899] hover:underline whitespace-nowrap shrink-0"
                  >
                    Reset Filter
                  </button>
                </div>
              )}

              {timelineFeed.length === 0 ? (
                <div className="bg-white rounded-[3px] border border-[#DDDFE2] p-8 text-center space-y-2.5">
                  <p className="font-display font-bold text-base text-[#1D2129]">
                    Belum ada catatan yang sesuai
                  </p>
                  <p className="text-sm text-[#606770]">
                    {canEdit
                      ? 'Ketik langsung catatan pembinaan baru pada kolom di atas, atau tambahkan prestasi maupun catatan pelanggaran.'
                      : 'Belum ada catatan pembinaan, prestasi, atau pelanggaran yang dipublikasikan.'}
                  </p>
                </div>
              ) : (
                timelineFeed.map((item) => {
                  if (item.kind === 'post') {
                    const post = item.post;
                    const std = appData.students.find((s) => s.id === post.studentId);
                    if (!std) return null;
                    return (
                      <TimelineCard
                        key={`post-${post.id}`}
                        post={post}
                        student={std}
                        students={appData.students}
                        competitionBank={appData.competitionBank}
                        advisorName={appData.advisorName}
                        advisorAvatar={appData.advisorAvatar}
                        canEdit={canEdit}
                        onSelectStudent={(id) => onSelectStudent(id)}
                        onToggleActionItem={onToggleActionItem}
                        onAddComment={onAddComment}
                        onDeleteComment={onDeleteComment}
                        onSavePost={onSavePost}
                        onDeletePost={onDeletePost}
                        onPrintPost={onPrintPost}
                      />
                    );
                  }

                  if (item.kind === 'achievement') {
                    const ach = item.achievement;
                    const std =
                      appData.students.find((s) => s.id === ach.studentId) ||
                      focusedStudent;
                    const isCurated = Boolean(ach.sudahDikurasi);
                    return (
                      <article
                        key={`ach-${ach.id}`}
                        className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden"
                      >
                        <div className="p-3.5 pb-2.5 flex items-start justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Avatar
                              src={std.avatarUrl}
                              name={std.name}
                              size="md"
                              shape="square"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="font-display font-bold text-[14px] text-[#365899]">
                                  {std.name}
                                </span>
                                <span className="text-xs text-[#90949C]" aria-hidden="true">
                                  ·
                                </span>
                                <span className="text-xs font-medium text-[#4B4F56]">
                                  {std.kelas}
                                </span>
                              </div>
                              <p className="text-xs text-[#616770] mt-0.5 font-mono-num">
                                Prestasi · {formatTanggalIndonesia(item.sortDate)}
                              </p>
                            </div>
                          </div>

                          {canEdit ? (
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateAchievement({
                                  ...ach,
                                  sudahDikurasi: !isCurated,
                                })
                              }
                              className={`px-2 py-0.5 rounded-[2px] border text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 transition-colors ${
                                isCurated
                                  ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
                                  : 'bg-[#F5F6F7] border-[#CCD0D5] text-[#606770] hover:bg-[#EBEDF0]'
                              }`}
                            >
                              {isCurated && <Check className="w-3 h-3" />}
                              <span>
                                {isCurated ? 'Sudah dikurasi' : 'Belum dikurasi'}
                              </span>
                            </button>
                          ) : (
                            <span
                              className={`px-2 py-0.5 rounded-[2px] border text-[11px] font-semibold shrink-0 ${
                                isCurated
                                  ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
                                  : 'bg-[#F5F6F7] border-[#CCD0D5] text-[#606770]'
                              }`}
                            >
                              {isCurated ? 'Sudah dikurasi' : 'Belum dikurasi'}
                            </span>
                          )}
                        </div>

                        <div className="px-3.5 pb-3.5">
                          <div className="rounded-[2px] border border-[#E5E5E5] bg-[#FAFBFD] p-3 flex items-start gap-2.5">
                            <div className="w-8 h-8 rounded-[2px] bg-white border border-[#DDDFE2] flex items-center justify-center shrink-0 mt-0.5">
                              {getAchievementTierIcon(ach.tier)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-display font-bold text-[13px] text-[#1D2129]">
                                {ach.nama}
                              </p>
                              <p className="text-xs font-semibold text-[#365899] mt-0.5">
                                {ach.hasil}
                              </p>
                              <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#606770]">
                                <span>
                                  Tingkat:{' '}
                                  <strong className="text-[#1D2129] font-semibold">
                                    {ach.tingkat || '-'}
                                  </strong>
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  Bidang:{' '}
                                  <strong className="text-[#1D2129] font-semibold">
                                    {ach.bidang || '-'}
                                  </strong>
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  Penyelenggara:{' '}
                                  <strong className="text-[#1D2129] font-semibold">
                                    {ach.penyelenggara || '-'}
                                  </strong>
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  }

                  const vio = item.violation;
                  const std =
                    appData.students.find((s) => s.id === vio.studentId) ||
                    focusedStudent;
                  const isResolved = vio.status === 'Selesai';
                  return (
                    <article
                      key={`vio-${vio.id}`}
                      className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden"
                    >
                      <div className="p-3.5 pb-2.5 flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <Avatar
                            src={std.avatarUrl}
                            name={std.name}
                            size="md"
                            shape="square"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-display font-bold text-[14px] text-[#365899]">
                                {std.name}
                              </span>
                              <span className="text-xs text-[#90949C]" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-xs font-medium text-[#4B4F56]">
                                {std.kelas}
                              </span>
                            </div>
                            <p className="text-xs text-[#616770] mt-0.5 font-mono-num">
                              Pelanggaran · {formatTanggalIndonesia(vio.tanggal)}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`px-2 py-0.5 rounded-[2px] border text-[11px] font-semibold shrink-0 ${
                            isResolved
                              ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
                              : 'bg-[#FEE2E2] border-[#FECACA] text-[#B91C1C]'
                          }`}
                        >
                          {vio.status}
                        </span>
                      </div>

                      <div className="px-3.5 pb-3.5">
                        <div
                          className={`rounded-[2px] border p-3 flex items-start gap-2.5 ${
                            isResolved
                              ? 'border-[#BBF7D0] bg-[#F0FDF4]/60'
                              : 'border-[#FECACA] bg-[#FEF2F2]/60'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-[2px] border flex items-center justify-center shrink-0 mt-0.5 ${
                              isResolved
                                ? 'bg-white border-[#BBF7D0] text-[#15803D]'
                                : 'bg-white border-[#FECACA] text-[#DC2626]'
                            }`}
                          >
                            {isResolved ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <ShieldAlert className="w-4 h-4" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-display font-bold text-[13px] text-[#1D2129]">
                              {vio.judul}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-[#606770]">
                              <span>{vio.kategori}</span>
                              <span aria-hidden="true">·</span>
                              <span
                                className={`font-semibold ${
                                  vio.tingkat === 'Berat'
                                    ? 'text-[#DC2626]'
                                    : vio.tingkat === 'Sedang'
                                    ? 'text-[#D97706]'
                                    : 'text-[#4B4F56]'
                                }`}
                              >
                                Tingkat {vio.tingkat}
                              </span>
                            </div>
                            {vio.tindakLanjut && (
                              <div className="mt-2 px-2.5 py-2 rounded-[2px] bg-white border border-[#E5E5E5] text-xs text-[#1D2129]">
                                <span className="font-semibold text-[#4B4F56]">
                                  Tindak Lanjut Pembinaan:{' '}
                                </span>
                                {vio.tindakLanjut}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </>
          )}

          {activeTab === 'prestasi' && (
            <PrestasiTab
              canEdit={canEdit}
              focusedStudent={focusedStudent}
              students={appData.students}
              posts={appData.posts}
              extraAchievements={appData.extraAchievements}
              searchQuery={searchQuery}
              onAddAchievement={onAddAchievement}
              onUpdateAchievement={onUpdateAchievement}
              onDeleteAchievement={onDeleteAchievement}
              onTogglePostCompetitionCurated={onTogglePostCompetitionCurated}
            />
          )}

          {activeTab === 'kurasi' && (
            <KurasiTab
              canEdit={canEdit}
              focusedStudent={focusedStudent}
              students={appData.students}
              posts={appData.posts}
              extraAchievements={appData.extraAchievements}
              searchQuery={searchQuery}
              onUpdateAchievement={onUpdateAchievement}
              onTogglePostCompetitionCurated={onTogglePostCompetitionCurated}
            />
          )}

          {activeTab === 'organisasi' && (
            <OrganisasiTab
              canEdit={canEdit}
              focusedStudent={focusedStudent}
              students={appData.students}
              organizations={appData.organizations}
              searchQuery={searchQuery}
              onAddOrganization={onAddOrganization}
              onUpdateOrganization={onUpdateOrganization}
              onDeleteOrganization={onDeleteOrganization}
            />
          )}

          {activeTab === 'pelanggaran' && (
            <PelanggaranTab
              canEdit={canEdit}
              focusedStudent={focusedStudent}
              students={appData.students}
              violations={appData.violations}
              searchQuery={searchQuery}
              onAddViolation={onAddViolation}
              onUpdateViolation={onUpdateViolation}
              onDeleteViolation={onDeleteViolation}
            />
          )}

          {activeTab === 'foto' && (
            <FotoTab
              canEdit={canEdit}
              focusedStudent={focusedStudent}
              students={appData.students}
              photos={appData.photos}
              searchQuery={searchQuery}
              onAddPhoto={onAddPhoto}
              onDeletePhoto={onDeletePhoto}
            />
          )}
        </div>
      </div>
    </div>
  );
};
