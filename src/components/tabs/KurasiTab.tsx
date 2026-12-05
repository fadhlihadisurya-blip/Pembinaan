import React from 'react';
import { Award, Medal, Trophy } from 'lucide-react';
import {
  AchievementTier,
  CoachingPost,
  StandaloneAchievement,
  Student,
} from '../../types';
import {
  formatTanggalIndonesia,
  parsePeriodeToIsoDate,
} from '../../utils/formatters';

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

interface KurasiTabProps {
  canEdit: boolean;
  focusedStudent: Student | null;
  students: Student[];
  posts: CoachingPost[];
  extraAchievements: StandaloneAchievement[];
  searchQuery: string;
  onUpdateAchievement: (item: StandaloneAchievement) => void;
  onTogglePostCompetitionCurated: (postId: string, compId: string) => void;
}

interface KurasiToggleProps {
  checked: boolean;
  canEdit: boolean;
  onToggle?: () => void;
}

const KurasiToggle: React.FC<KurasiToggleProps> = ({
  checked,
  canEdit,
  onToggle,
}) => {
  const inner = (
    <div className="inline-flex items-center gap-2 shrink-0">
      <span
        className={`relative inline-flex h-5 w-9 items-center rounded-[2px] border transition-colors ${
          checked
            ? 'bg-[#16A34A] border-[#15803D]'
            : 'bg-[#E4E6EB] border-[#CCD0D5]'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 rounded-[1px] bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </span>
      <span
        className={`text-[11px] font-semibold whitespace-nowrap ${
          checked ? 'text-[#15803D]' : 'text-[#606770]'
        }`}
      >
        {checked ? 'Sudah dikurasi' : 'Belum dikurasi'}
      </span>
    </div>
  );

  if (!canEdit || !onToggle) {
    return <div className="inline-flex items-center">{inner}</div>;
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onToggle}
      title="Ubah status kurasi"
      className="inline-flex items-center hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B5998] rounded-[2px]"
    >
      {inner}
    </button>
  );
};

export const KurasiTab: React.FC<KurasiTabProps> = ({
  canEdit,
  focusedStudent,
  students,
  posts,
  extraAchievements,
  searchQuery,
  onUpdateAchievement,
  onTogglePostCompetitionCurated,
}) => {
  const studentsById = new Map(students.map((s) => [s.id, s]));
  const q = searchQuery.trim().toLowerCase();

  const curatedStandalonePrestasi = extraAchievements.filter((a) => {
    if (focusedStudent && a.studentId !== focusedStudent.id) return false;
    if (!a.sudahDikurasi) return false;
    if (!q) return true;
    const std = studentsById.get(a.studentId);
    return `${a.nama} ${a.tingkat} ${a.bidang} ${a.penyelenggara} ${a.hasil} ${std?.name || ''}`
      .toLowerCase()
      .includes(q);
  });

  const curatedPostPrestasi = posts
    .filter((p) => (!focusedStudent ? true : p.studentId === focusedStudent.id))
    .flatMap((p) =>
      p.lombaDiikuti
        .filter((c) => Boolean(c.sudahDikurasi))
        .map((c) => ({
          ...c,
          postId: p.id,
          studentId: p.studentId,
          tanggalDisplay: formatTanggalIndonesia(p.tanggalSesi),
          tingkat: c.tingkat || 'Nasional',
          penyelenggara: c.penyelenggara || '-',
          sudahDikurasi: true,
        }))
    )
    .filter((c) => {
      if (!q) return true;
      const std = studentsById.get(c.studentId);
      return `${c.nama} ${c.tingkat} ${c.bidang} ${c.penyelenggara} ${c.hasil} ${std?.name || ''}`
        .toLowerCase()
        .includes(q);
    });

  const totalCuratedPrestasi =
    curatedStandalonePrestasi.length + curatedPostPrestasi.length;

  return (
    <div className="space-y-3.5">
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
        <div className="px-4 py-3 bg-[#F6F7F9] border-b border-[#E5E5E5]">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#16A34A]" />
            <h2 className="font-display font-bold text-sm text-[#1D2129]">
              Prestasi Sudah Dikurasi ({totalCuratedPrestasi})
            </h2>
          </div>
          <p className="text-xs text-[#606770] mt-0.5">
            Daftar prestasi dari menu Prestasi yang berstatus Sudah dikurasi.
          </p>
        </div>

        <div className="p-4">
          {totalCuratedPrestasi === 0 ? (
            <p className="text-sm text-[#606770]">
              Belum ada konten prestasi yang dikurasi. Aktifkan toggle{' '}
              <span className="font-semibold text-[#15803D]">Sudah dikurasi</span> pada
              menu Prestasi untuk menampilkannya di sini.
            </p>
          ) : (
            <div className="divide-y divide-[#E9EAED]">
              {curatedStandalonePrestasi.map((ach) => {
                const std = studentsById.get(ach.studentId);
                return (
                  <div
                    key={`ach-${ach.id}`}
                    className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="mt-0.5">{getTierIcon(ach.tier)}</div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#1D2129]">
                          <span className="text-xs font-medium text-[#606770] mr-1">
                            Nama Ajang:
                          </span>
                          {ach.nama}
                        </p>
                        <p className="text-xs text-[#92400E] font-semibold mt-0.5">
                          {ach.hasil}
                        </p>
                        <p className="text-xs text-[#4B4F56] mt-1">
                          <span className="font-semibold text-[#1D2129]">Tingkat:</span>{' '}
                          {ach.tingkat} <span aria-hidden="true">·</span>{' '}
                          <span className="font-semibold text-[#1D2129]">Bidang:</span>{' '}
                          {ach.bidang} <span aria-hidden="true">·</span>{' '}
                          <span className="font-semibold text-[#1D2129]">
                            Penyelenggara:
                          </span>{' '}
                          {ach.penyelenggara}
                        </p>
                        <p className="text-xs text-[#606770] mt-0.5 font-mono-num">
                          {!focusedStudent && std ? (
                            <>
                              <span className="font-sans font-semibold text-[#365899]">
                                {std.name}
                              </span>{' '}
                              ·{' '}
                            </>
                          ) : null}
                          Tanggal{' '}
                          {formatTanggalIndonesia(
                            ach.tanggal || parsePeriodeToIsoDate(ach.periode)
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 self-end sm:self-start">
                      <KurasiToggle
                        checked={true}
                        canEdit={canEdit}
                        onToggle={() =>
                          onUpdateAchievement({
                            ...ach,
                            sudahDikurasi: false,
                          })
                        }
                      />
                    </div>
                  </div>
                );
              })}

              {curatedPostPrestasi.map((comp) => {
                const std = studentsById.get(comp.studentId);
                return (
                  <div
                    key={`post-comp-${comp.postId}-${comp.id}`}
                    className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="mt-0.5">{getTierIcon(comp.tier)}</div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#1D2129]">
                          <span className="text-xs font-medium text-[#606770] mr-1">
                            Nama Ajang:
                          </span>
                          {comp.nama}
                        </p>
                        <p className="text-xs text-[#92400E] font-semibold mt-0.5">
                          {comp.hasil}
                        </p>
                        <p className="text-xs text-[#4B4F56] mt-1">
                          <span className="font-semibold text-[#1D2129]">Tingkat:</span>{' '}
                          {comp.tingkat} <span aria-hidden="true">·</span>{' '}
                          <span className="font-semibold text-[#1D2129]">Bidang:</span>{' '}
                          {comp.bidang} <span aria-hidden="true">·</span>{' '}
                          <span className="font-semibold text-[#1D2129]">
                            Penyelenggara:
                          </span>{' '}
                          {comp.penyelenggara}
                        </p>
                        <p className="text-xs text-[#606770] mt-0.5 font-mono-num">
                          {!focusedStudent && std ? (
                            <>
                              <span className="font-sans font-semibold text-[#365899]">
                                {std.name}
                              </span>{' '}
                              ·{' '}
                            </>
                          ) : null}
                          Tanggal {comp.tanggalDisplay} (Sesi Pembinaan)
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 self-end sm:self-start">
                      <KurasiToggle
                        checked={true}
                        canEdit={canEdit}
                        onToggle={() =>
                          onTogglePostCompetitionCurated(comp.postId, comp.id)
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
