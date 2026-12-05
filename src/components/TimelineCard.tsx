import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  CheckSquare,
  Compass,
  Copy,
  Edit3,
  ExternalLink,
  GraduationCap,
  Medal,
  MessageSquare,
  MoreHorizontal,
  Printer,
  Send,
  Square,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import {
  AchievementTier,
  CoachingPost,
  CompetitionBankItem,
  PostPhoto,
  Student,
} from '../types';
import {
  formatPostHeaderTime,
  formatTanggalIndonesia,
  formatTanggalWaktuIndonesia,
  generateWhatsAppReport,
} from '../utils/formatters';
import { Avatar } from './Avatar';
import { InlineCoachingForm } from './InlineCoachingForm';

interface TimelineCardProps {
  post: CoachingPost;
  student: Student;
  students: Student[];
  competitionBank: CompetitionBankItem[];
  advisorName: string;
  advisorAvatar: string;
  canEdit: boolean;
  onSelectStudent: (studentId: string) => void;
  onToggleActionItem: (postId: string, actionId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onDeleteComment: (postId: string, commentId: string) => void;
  onSavePost: (
    postData: Omit<CoachingPost, 'id' | 'createdAt' | 'komentar'>,
    existingId?: string
  ) => void;
  onDeletePost: (postId: string) => void;
  onPrintPost: (post: CoachingPost) => void;
}

function getTierIcon(tier: AchievementTier) {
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

export const TimelineCard: React.FC<TimelineCardProps> = ({
  post,
  student,
  students,
  competitionBank,
  advisorName,
  advisorAvatar,
  canEdit,
  onSelectStudent,
  onToggleActionItem,
  onAddComment,
  onDeleteComment,
  onSavePost,
  onDeletePost,
  onPrintPost,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [copiedWA, setCopiedWA] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<PostPhoto | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
        setConfirmDelete(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const handleCopyWhatsApp = async () => {
    const report = generateWhatsAppReport(post, student, advisorName);
    try {
      await navigator.clipboard.writeText(report);
      setCopiedWA(true);
      setTimeout(() => setCopiedWA(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = report;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedWA(true);
      setTimeout(() => setCopiedWA(false), 2500);
    }
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEdit) return;
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentInput('');
  };

  const completedTasks = post.rencanaAksi.filter((a) => a.completed).length;

  if (canEdit && isEditing) {
    return (
      <InlineCoachingForm
        mode="edit"
        initialPost={post}
        students={students}
        competitionBank={competitionBank}
        advisorAvatar={advisorAvatar}
        advisorName={advisorName}
        onCancel={() => setIsEditing(false)}
        onSave={(postData, existingId) => {
          onSavePost(postData, existingId);
          setIsEditing(false);
        }}
      />
    );
  }

  const ap = post.aspekPembinaan;
  const aspekGroups = ap
    ? [
        {
          title: '1. Kondisi Emosional dan Kesehatan Mental',
          items: [
            { label: 'Tingkat stres & kelelahan', value: ap.tingkatStresKelelahan },
            { label: 'Perasaan rindu rumah (homesickness)', value: ap.rinduRumah },
            { label: 'Suasana hati (mood) dominan', value: ap.moodDominan },
          ].filter((item) => item.value?.trim()),
        },
        {
          title: '2. Dinamika Sosial dan Lingkungan Asrama',
          items: [
            { label: 'Hubungan dengan teman sekamar', value: ap.hubunganTemanSekamar },
            { label: 'Kenyamanan berinteraksi', value: ap.kenyamananBerinteraksi },
            { label: 'Hubungan dengan pembina / musyrif', value: ap.hubunganPembinaMusyrif },
          ].filter((item) => item.value?.trim()),
        },
        {
          title: '3. Perkembangan Akademik dan Manajemen Waktu',
          items: [
            { label: 'Kendala belajar mandiri', value: ap.kendalaBelajarMandiri },
            {
              label: 'Keseimbangan waktu istirahat & belajar',
              value: ap.keseimbanganIstirahatBelajar,
            },
            { label: 'Target & motivasi belajar', value: ap.targetMotivasiBelajar },
          ].filter((item) => item.value?.trim()),
        },
        {
          title: '4. Kesehatan Fisik dan Kebutuhan Dasar',
          items: [
            { label: 'Kualitas & durasi tidur', value: ap.kualitasDurasiTidur },
            { label: 'Pola makan & kondisi kesehatan', value: ap.polaMakanKesehatan },
            { label: 'Kebutuhan logistik pribadi', value: ap.kebutuhanLogistikPribadi },
          ].filter((item) => item.value?.trim()),
        },
      ].filter((g) => g.items.length > 0)
    : [];

  return (
    <article className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
      {/* Classic Header Kartu */}
      <div className="p-3.5 pb-2.5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => canEdit && onSelectStudent(student.id)}
            className={`shrink-0 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5998] ${
              canEdit ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <Avatar src={student.avatarUrl} name={student.name} size="md" shape="square" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => canEdit && onSelectStudent(student.id)}
                className={`font-display font-bold text-[14px] text-[#365899] text-left ${
                  canEdit ? 'hover:underline cursor-pointer' : 'cursor-default'
                }`}
              >
                {student.name}
              </button>
              <span className="text-xs text-[#90949C]" aria-hidden="true">
                ·
              </span>
              <span className="text-xs font-medium text-[#4B4F56]">
                {student.kelas}
              </span>
            </div>
            <p className="text-xs text-[#616770] mt-0.5">
              {formatPostHeaderTime(post)}
            </p>
          </div>
        </div>

        {/* Menu Titik Tiga: Edit & Hapus hanya tampil untuk Guru */}
        {canEdit && (
          <div className="relative shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setConfirmDelete(false);
              }}
              aria-label="Menu opsi postingan"
              className="w-7 h-7 rounded-[2px] flex items-center justify-center text-[#606770] hover:bg-[#F2F3F5] hover:text-[#1D2129] transition-colors"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-[3px] border border-[#DDDFE2] shadow-lg py-1 z-20">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setIsEditing(true);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1D2129] hover:bg-[#3B5998] hover:text-white flex items-center gap-2.5"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Catatan</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onPrintPost(post);
                  }}
                  className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#1D2129] hover:bg-[#3B5998] hover:text-white flex items-center gap-2.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Cetak PDF</span>
                </button>
                <div className="my-1 border-t border-[#E9EAED]" />
                {!confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2] flex items-center gap-2.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Hapus Catatan</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onDeletePost(post.id);
                    }}
                    className="w-full px-3.5 py-2 text-left text-xs font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] flex items-center gap-2.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Konfirmasi Hapus</span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Body Kartu */}
      <div className="px-3.5 pb-3.5 space-y-3.5">
        {(post.progresBelajar || post.kendalaSolusi) && (
          <div className="space-y-2.5">
            {post.progresBelajar && (
              <div>
                <h4 className="font-display font-bold text-xs text-[#365899] mb-0.5">
                  Catatan Pembinaan &amp; Progres Belajar
                </h4>
                <p className="text-[14px] leading-relaxed text-[#1D2129]">
                  {post.progresBelajar}
                </p>
              </div>
            )}

            {post.kendalaSolusi && (
              <div
                className={
                  post.progresBelajar ? 'pt-2.5 border-t border-[#E9EAED]' : ''
                }
              >
                <h4 className="font-display font-bold text-xs text-[#365899] mb-0.5">
                  Kendala &amp; Solusi Disepakati
                </h4>
                <p className="text-[14px] leading-relaxed text-[#1D2129]">
                  {post.kendalaSolusi}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 4 Aspek Info Pembinaan Murid */}
        {aspekGroups.length > 0 && (
          <div className="rounded-[3px] border border-[#DDDFE2] bg-[#FAFBFD] p-3 space-y-3">
            <h4 className="font-display font-bold text-xs text-[#365899]">
              Catatan Kondisi &amp; Pembinaan Murid
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {aspekGroups.map((group) => (
                <div
                  key={group.title}
                  className="bg-white rounded-[2px] border border-[#E5E5E5] p-2.5 space-y-1.5"
                >
                  <p className="font-display font-bold text-[11.5px] text-[#365899]">
                    {group.title}
                  </p>
                  <ul className="space-y-1.5">
                    {group.items.map((item) => (
                      <li key={item.label} className="text-xs leading-snug">
                        <span className="font-semibold text-[#4B4F56]">
                          {item.label}:
                        </span>{' '}
                        <span className="text-[#1D2129]">{item.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Checklist Saran & Rencana Aksi (read-only for Murid) */}
        {post.rencanaAksi.length > 0 && (
          <div className="pt-2.5 border-t border-[#E9EAED]">
            <div className="flex items-center justify-between mb-1.5">
              <h4 className="font-display font-bold text-xs text-[#365899]">
                Saran &amp; Rencana Aksi Bulan Depan
              </h4>
              <span className="font-mono-num text-xs text-[#606770]">
                {completedTasks}/{post.rencanaAksi.length} tercapai
              </span>
            </div>
            <ul className="space-y-1">
              {post.rencanaAksi.map((item) => (
                <li key={item.id}>
                  {canEdit ? (
                    <button
                      type="button"
                      onClick={() => onToggleActionItem(post.id, item.id)}
                      className="w-full flex items-start gap-2 text-left py-1 px-1.5 -mx-1.5 rounded-[2px] hover:bg-[#F5F6F7] transition-colors group"
                    >
                      {item.completed ? (
                        <CheckSquare className="w-4 h-4 text-[#4267B2] mt-0.5 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-[#606770] group-hover:text-[#4267B2] mt-0.5 shrink-0" />
                      )}
                      <span
                        className={`text-[13.5px] leading-snug ${
                          item.completed
                            ? 'line-through text-[#8D949E]'
                            : 'text-[#1D2129]'
                        }`}
                      >
                        {item.text}
                      </span>
                    </button>
                  ) : (
                    <div className="w-full flex items-start gap-2 text-left py-1 px-1.5 -mx-1.5">
                      {item.completed ? (
                        <CheckSquare className="w-4 h-4 text-[#4267B2] mt-0.5 shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-[#8D949E] mt-0.5 shrink-0" />
                      )}
                      <span
                        className={`text-[13.5px] leading-snug ${
                          item.completed
                            ? 'line-through text-[#8D949E]'
                            : 'text-[#1D2129]'
                        }`}
                      >
                        {item.text}
                      </span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Kotak Sorotan Berwarna Lembut */}
        <div className="space-y-2 pt-0.5">
          {post.lombaDiikuti.length > 0 && (
            <div className="rounded-[3px] bg-[#FFFBEB] border border-[#FDE68A] p-3">
              <div className="flex items-center gap-2 mb-1.5">
                <Trophy className="w-4 h-4 text-[#B45309]" />
                <h4 className="font-display font-bold text-xs text-[#92400E]">
                  Lomba yang Diikuti Bulan Ini
                </h4>
              </div>
              <ul className="space-y-1.5">
                {post.lombaDiikuti.map((comp) => (
                  <li key={comp.id} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5">{getTierIcon(comp.tier)}</span>
                    <div className="min-w-0">
                      <p className="font-semibold text-[13.5px] text-[#1D2129]">
                        <span className="text-xs font-medium text-[#78350F] mr-1">
                          Nama Ajang:
                        </span>
                        {comp.nama}
                      </p>
                      <p className="text-xs text-[#78350F]">
                        <span className="font-semibold">Tingkat:</span>{' '}
                        {comp.tingkat || 'Nasional'} ·{' '}
                        <span className="font-semibold">Bidang:</span> {comp.bidang} ·{' '}
                        <span className="font-semibold">Penyelenggara:</span>{' '}
                        {comp.penyelenggara || '-'}
                      </p>
                      <p className="text-xs text-[#78350F] mt-0.5">
                        <span className="font-semibold">{comp.hasil}</span> ·{' '}
                        <span
                          className={`font-semibold ${
                            comp.sudahDikurasi ? 'text-[#15803D]' : 'text-[#606770]'
                          }`}
                        >
                          {comp.sudahDikurasi ? 'Sudah dikurasi' : 'Belum dikurasi'}
                        </span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {post.kurasiLomba.length > 0 && (
            <div className="rounded-[3px] bg-[#EFF6FF] border border-[#BFDBFE] p-3">
              <div className="flex items-center gap-2 mb-1.5">
                <Compass className="w-4 h-4 text-[#365899]" />
                <h4 className="font-display font-bold text-xs text-[#29487D]">
                  Kurasi Lomba Mendatang
                </h4>
              </div>
              <ul className="space-y-1.5">
                {post.kurasiLomba.map((cur) => (
                  <li
                    key={cur.id}
                    className="flex items-start justify-between gap-2 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[13.5px] text-[#1D2129]">
                        <span className="text-xs font-medium text-[#606770] mr-1">
                          Nama Ajang:
                        </span>
                        {cur.nama}
                      </p>
                      <p className="text-xs text-[#4B4F56] mt-0.5">
                        <span className="font-semibold text-[#1D2129]">Tingkat:</span>{' '}
                        {cur.tingkat} <span aria-hidden="true">·</span>{' '}
                        <span className="font-semibold text-[#1D2129]">Bidang:</span>{' '}
                        {cur.bidang} <span aria-hidden="true">·</span>{' '}
                        <span className="font-semibold text-[#1D2129]">Penyelenggara:</span>{' '}
                        {cur.penyelenggara}
                      </p>
                      <p className="text-xs text-[#29487D] mt-0.5">
                        Status: <span className="font-semibold">{cur.status}</span> ·{' '}
                        <span
                          className={`font-semibold ${
                            (cur.sudahDikurasi ?? true)
                              ? 'text-[#15803D]'
                              : 'text-[#606770]'
                          }`}
                        >
                          {(cur.sudahDikurasi ?? true)
                            ? 'Sudah dikurasi'
                            : 'Belum dikurasi'}
                        </span>{' '}
                        ·{' '}
                        <span className="font-mono-num">
                          Deadline {formatTanggalIndonesia(cur.deadline)}
                        </span>
                      </p>
                    </div>
                    {cur.linkInfo && (
                      <a
                        href={cur.linkInfo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#365899] hover:underline flex items-center gap-1 shrink-0 whitespace-nowrap mt-0.5"
                      >
                        <span>Info</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-[3px] bg-[#F0FDF4] border border-[#BBF7D0] p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <GraduationCap className="w-4 h-4 text-[#15803D]" />
              <h4 className="font-display font-bold text-xs text-[#166534]">
                Target Jurusan Kuliah &amp; Evaluasi Peluang
              </h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-[11px] font-semibold text-[#166534]">Pilihan 1</p>
                <p className="font-semibold text-[13.5px] text-[#1D2129] leading-snug">
                  {post.pemetaanJurusan.pilihan1Jurusan}
                </p>
                <p className="text-xs text-[#4B5563]">
                  {post.pemetaanJurusan.pilihan1Kampus}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#166534]">Pilihan 2</p>
                <p className="font-semibold text-[13.5px] text-[#1D2129] leading-snug">
                  {post.pemetaanJurusan.pilihan2Jurusan}
                </p>
                <p className="text-xs text-[#4B5563]">
                  {post.pemetaanJurusan.pilihan2Kampus}
                </p>
              </div>
            </div>
            {post.pemetaanJurusan.evaluasiPeluang && (
              <p className="mt-2 pt-2 border-t border-[#DCFCE7] text-xs leading-relaxed text-[#14532D]">
                <span className="font-semibold">Evaluasi Peluang:</span>{' '}
                {post.pemetaanJurusan.evaluasiPeluang}
              </p>
            )}
          </div>
        </div>

        {/* Lampiran Foto Catatan Pembinaan */}
        {post.fotos && post.fotos.length > 0 && (
          <div className="pt-1">
            {post.fotos.length === 1 ? (
              <button
                type="button"
                onClick={() => setLightboxPhoto(post.fotos![0])}
                className="w-full block text-left rounded-[3px] border border-[#DDDFE2] overflow-hidden bg-[#F5F6F7] group"
              >
                <img
                  src={post.fotos[0].url}
                  alt={post.fotos[0].caption || `Lampiran foto pembinaan ${student.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-96 object-cover group-hover:opacity-95 transition-opacity"
                />
                {post.fotos[0].caption && (
                  <p className="px-2.5 py-1.5 text-xs text-[#4B4F56] bg-[#F6F7F9] border-t border-[#E5E5E5]">
                    {post.fotos[0].caption}
                  </p>
                )}
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-1.5">
                {post.fotos.map((foto) => (
                  <button
                    key={foto.id}
                    type="button"
                    onClick={() => setLightboxPhoto(foto)}
                    className="w-full block text-left rounded-[3px] border border-[#DDDFE2] overflow-hidden bg-[#F5F6F7] group"
                  >
                    <img
                      src={foto.url}
                      alt={foto.caption || `Lampiran foto pembinaan ${student.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-44 sm:h-52 object-cover group-hover:opacity-95 transition-opacity"
                    />
                    {foto.caption && (
                      <p className="px-2 py-1 text-[11px] text-[#4B4F56] bg-[#F6F7F9] border-t border-[#E5E5E5] truncate">
                        {foto.caption}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Classic Facebook Action Bar & Inline Comment Thread */}
      <div className="border-t border-[#E5E5E5] bg-[#F6F7F9]">
        <div className="px-3.5 py-1.5 flex items-center justify-between gap-2 border-b border-[#E5E5E5]">
          <div className="flex items-center gap-1.5 text-xs text-[#606770] font-medium">
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="font-mono-num">{post.komentar.length}</span>
            <span>Tindak Lanjut Singkat</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onPrintPost(post)}
              className="px-2.5 py-1 rounded-[2px] text-xs font-semibold text-[#4B4F56] hover:bg-[#EBEDF0] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cetak PDF</span>
            </button>

            <button
              type="button"
              onClick={handleCopyWhatsApp}
              className={`px-2.5 py-1 rounded-[2px] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 border ${
                copiedWA
                  ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                  : 'bg-white text-[#365899] border-[#DDDFE2] hover:bg-[#EBEDF0]'
              }`}
            >
              {copiedWA ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Tersalin untuk WA</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Laporan WA</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Classic Inline Comments */}
        {(post.komentar.length > 0 || canEdit) && (
          <div className="p-3 space-y-2.5">
            {post.komentar.length > 0 && (
              <ul className="space-y-2">
                {post.komentar.map((comment) => (
                  <li key={comment.id} className="flex items-start gap-2 group">
                    <Avatar
                      src={advisorAvatar}
                      name={comment.authorName}
                      size="xs"
                      shape="square"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-[12.5px] leading-snug text-[#1D2129]">
                          <span className="font-bold text-[#365899] mr-1.5">
                            {comment.authorName}
                          </span>
                          {comment.text}
                        </p>
                        {canEdit && (
                          <button
                            type="button"
                            onClick={() => onDeleteComment(post.id, comment.id)}
                            title="Hapus komentar"
                            className="text-[#606770] hover:text-[#DC2626] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-[#90949C] font-mono-num mt-0.5">
                        {formatTanggalWaktuIndonesia(comment.createdAt)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {canEdit && (
              <form onSubmit={handleSubmitComment} className="flex items-center gap-2">
                <Avatar src={advisorAvatar} name={advisorName} size="xs" shape="square" />
                <div className="flex-1 flex items-center bg-white border border-[#DDDFE2] rounded-[2px] px-2.5 py-1 focus-within:border-[#3B5998]">
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Tulis catatan tindak lanjut..."
                    className="flex-1 bg-transparent text-xs sm:text-[13px] text-[#1D2129] placeholder:text-[#90949C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={!commentInput.trim()}
                    aria-label="Kirim tindak lanjut"
                    className="text-[#365899] hover:text-[#29487D] disabled:opacity-35 p-0.5 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Lightbox Pratinjau Foto */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Tutup foto"
              className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightboxPhoto.url}
              alt={lightboxPhoto.caption || `Lampiran foto pembinaan ${student.name}`}
              referrerPolicy="no-referrer"
              className="w-full max-h-[78vh] object-contain bg-[#111827]"
            />
            {lightboxPhoto.caption && (
              <div className="px-4 py-2.5 bg-white border-t border-[#DDDFE2]">
                <p className="text-xs sm:text-sm text-[#1D2129] font-medium">
                  {lightboxPhoto.caption}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
};
