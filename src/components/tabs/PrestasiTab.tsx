import React, { useState } from 'react';
import { Award, Edit3, Medal, Plus, Trash2, Trophy, X } from 'lucide-react';
import {
  AchievementTier,
  CoachingPost,
  StandaloneAchievement,
  Student,
} from '../../types';
import {
  formatTanggalIndonesia,
  parsePeriodeToIsoDate,
  TINGKAT_LOMBA_OPTIONS,
} from '../../utils/formatters';

interface PrestasiTabProps {
  canEdit: boolean;
  focusedStudent: Student | null;
  students: Student[];
  posts: CoachingPost[];
  extraAchievements: StandaloneAchievement[];
  searchQuery: string;
  onAddAchievement: (item: Omit<StandaloneAchievement, 'id'>) => void;
  onUpdateAchievement: (item: StandaloneAchievement) => void;
  onDeleteAchievement: (id: string) => void;
  onTogglePostCompetitionCurated: (postId: string, compId: string) => void;
}

type CurationFilter = 'semua' | 'sudah' | 'belum';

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

interface CurationToggleProps {
  checked: boolean;
  canEdit: boolean;
  onToggle?: () => void;
}

const CurationToggle: React.FC<CurationToggleProps> = ({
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

export const PrestasiTab: React.FC<PrestasiTabProps> = ({
  canEdit,
  focusedStudent,
  students,
  posts,
  extraAchievements,
  searchQuery,
  onAddAchievement,
  onUpdateAchievement,
  onDeleteAchievement,
  onTogglePostCompetitionCurated,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<StandaloneAchievement | null>(null);
  const [curationFilter, setCurationFilter] = useState<CurationFilter>('semua');

  const [studentId, setStudentId] = useState(focusedStudent?.id || students[0]?.id || '');
  const [nama, setNama] = useState('');
  const [tingkat, setTingkat] = useState('Nasional');
  const [bidang, setBidang] = useState('');
  const [penyelenggara, setPenyelenggara] = useState('');
  const [tanggal, setTanggal] = useState(() => new Date().toISOString().slice(0, 10));
  const [hasil, setHasil] = useState('');
  const [tier, setTier] = useState<AchievementTier>('emas');
  const [sudahDikurasi, setSudahDikurasi] = useState(false);

  const studentsById = new Map(students.map((s) => [s.id, s]));
  const q = searchQuery.trim().toLowerCase();

  const openCreate = () => {
    setEditingItem(null);
    setStudentId(focusedStudent?.id || students[0]?.id || '');
    setNama('');
    setTingkat('Nasional');
    setBidang('');
    setPenyelenggara('');
    setTanggal(new Date().toISOString().slice(0, 10));
    setHasil('');
    setTier('emas');
    setSudahDikurasi(false);
    setShowForm(true);
  };

  const openEdit = (item: StandaloneAchievement) => {
    setEditingItem(item);
    setStudentId(item.studentId);
    setNama(item.nama);
    setTingkat(item.tingkat || 'Nasional');
    setBidang(item.bidang);
    setPenyelenggara(item.penyelenggara);
    setTanggal(item.tanggal || parsePeriodeToIsoDate(item.periode));
    setHasil(item.hasil);
    setTier(item.tier);
    setSudahDikurasi(Boolean(item.sudahDikurasi));
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetStudentId = editingItem
      ? editingItem.studentId
      : focusedStudent?.id || studentId || students[0]?.id || '';
    if (!nama.trim() || !hasil.trim() || !targetStudentId || !tanggal) return;

    const formattedTanggal = formatTanggalIndonesia(tanggal);

    if (editingItem) {
      onUpdateAchievement({
        id: editingItem.id,
        studentId: targetStudentId,
        nama: nama.trim(),
        tingkat: tingkat || 'Nasional',
        bidang: bidang.trim() || 'Akademik',
        penyelenggara: penyelenggara.trim() || '-',
        tanggal,
        periode: formattedTanggal,
        hasil: hasil.trim(),
        tier,
        sudahDikurasi,
        createdAt: editingItem.createdAt,
      });
    } else {
      onAddAchievement({
        studentId: targetStudentId,
        nama: nama.trim(),
        tingkat: tingkat || 'Nasional',
        bidang: bidang.trim() || 'Akademik',
        penyelenggara: penyelenggara.trim() || '-',
        tanggal,
        periode: formattedTanggal,
        hasil: hasil.trim(),
        tier,
        sudahDikurasi,
        createdAt: new Date().toISOString(),
      });
    }
    setShowForm(false);
  };

  const matchesCurationFilter = (val: boolean) => {
    if (curationFilter === 'sudah') return val;
    if (curationFilter === 'belum') return !val;
    return true;
  };

  // Standalone achievements (newest first)
  const filteredStandalone = extraAchievements
    .filter((a) => {
      if (focusedStudent && a.studentId !== focusedStudent.id) return false;
      if (!matchesCurationFilter(Boolean(a.sudahDikurasi))) return false;
      if (!q) return true;
      const std = studentsById.get(a.studentId);
      const tglText = formatTanggalIndonesia(
        a.tanggal || parsePeriodeToIsoDate(a.periode)
      );
      return `${a.nama} ${a.tingkat} ${a.bidang} ${a.penyelenggara} ${a.hasil} ${tglText} ${
        a.sudahDikurasi ? 'sudah dikurasi' : 'belum dikurasi'
      } ${std?.name || ''}`
        .toLowerCase()
        .includes(q);
    })
    .sort((a, b) => {
      const dateA = a.tanggal || parsePeriodeToIsoDate(a.periode);
      const dateB = b.tanggal || parsePeriodeToIsoDate(b.periode);
      const diff = dateB.localeCompare(dateA);
      if (diff !== 0) return diff;
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });

  // Achievements recorded inside coaching timeline posts
  const postCompetitions = posts
    .filter((p) => (!focusedStudent ? true : p.studentId === focusedStudent.id))
    .flatMap((p) =>
      p.lombaDiikuti.map((c) => ({
        ...c,
        postId: p.id,
        studentId: p.studentId,
        tanggalDisplay: formatTanggalIndonesia(p.tanggalSesi),
        tingkat: c.tingkat || 'Nasional',
        penyelenggara: c.penyelenggara || '-',
        sudahDikurasi: Boolean(c.sudahDikurasi),
      }))
    )
    .filter((c) => {
      if (!matchesCurationFilter(c.sudahDikurasi)) return false;
      if (!q) return true;
      const std = studentsById.get(c.studentId);
      return `${c.nama} ${c.tingkat} ${c.bidang} ${c.penyelenggara} ${c.hasil} ${
        c.tanggalDisplay
      } ${c.sudahDikurasi ? 'sudah dikurasi' : 'belum dikurasi'} ${std?.name || ''}`
        .toLowerCase()
        .includes(q);
    });

  const totalCount = filteredStandalone.length + postCompetitions.length;

  return (
    <div className="space-y-3.5">
      {/* Header Box */}
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
        <div className="px-4 py-3 bg-[#F6F7F9] border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#D97706]" />
              <h2 className="font-display font-bold text-base text-[#1D2129]">
                Prestasi &amp; Riwayat Lomba ({totalCount})
              </h2>
            </div>
            <p className="text-xs text-[#606770] mt-0.5">
              {focusedStudent
                ? `Rekam jejak medali, penghargaan, dan status kurasi kompetisi ${focusedStudent.name}.`
                : 'Rekap seluruh prestasi lomba dan penghargaan murid bimbingan.'}
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={openCreate}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] border border-[#29487D] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Prestasi</span>
            </button>
          )}
        </div>

        {/* Classic Filter Bar for Sudah dikurasi / Belum dikurasi */}
        <div className="px-4 py-2 bg-white flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#606770] font-semibold">Status Kurasi:</span>
          <button
            type="button"
            onClick={() => setCurationFilter('semua')}
            className={`px-2.5 py-1 rounded-[2px] font-semibold ${
              curationFilter === 'semua'
                ? 'bg-[#3B5998] text-white'
                : 'bg-[#F5F6F7] text-[#365899] hover:bg-[#EBEDF0]'
            }`}
          >
            Semua
          </button>
          <button
            type="button"
            onClick={() => setCurationFilter('sudah')}
            className={`px-2.5 py-1 rounded-[2px] font-semibold ${
              curationFilter === 'sudah'
                ? 'bg-[#16A34A] text-white'
                : 'bg-[#F5F6F7] text-[#15803D] hover:bg-[#EBEDF0]'
            }`}
          >
            Sudah dikurasi
          </button>
          <button
            type="button"
            onClick={() => setCurationFilter('belum')}
            className={`px-2.5 py-1 rounded-[2px] font-semibold ${
              curationFilter === 'belum'
                ? 'bg-[#4B4F56] text-white'
                : 'bg-[#F5F6F7] text-[#4B4F56] hover:bg-[#EBEDF0]'
            }`}
          >
            Belum dikurasi
          </button>
        </div>
      </div>

      {/* Guru Create/Edit Form */}
      {canEdit && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[3px] border border-[#BFDBFE] p-4 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-[#E9EAED] pb-2">
            <h3 className="font-display font-bold text-sm text-[#1D2129]">
              {editingItem ? 'Edit Catatan Prestasi' : 'Tambah Prestasi Baru'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1 text-[#606770] hover:text-[#1D2129]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Nama Ajang
              </label>
              <input
                type="text"
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Mis: OSN-P Informatika 2026"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Tingkat
              </label>
              <select
                value={tingkat}
                onChange={(e) => setTingkat(e.target.value)}
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-sm"
              >
                {TINGKAT_LOMBA_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Bidang
              </label>
              <input
                type="text"
                value={bidang}
                onChange={(e) => setBidang(e.target.value)}
                placeholder="Mis: Informatika / Biologi"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Penyelenggara
              </label>
              <input
                type="text"
                value={penyelenggara}
                onChange={(e) => setPenyelenggara(e.target.value)}
                placeholder="Mis: Puspresnas / Universitas"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Hasil / Pencapaian
              </label>
              <input
                type="text"
                required
                value={hasil}
                onChange={(e) => setHasil(e.target.value)}
                placeholder="Mis: Juara 1 / Medali Emas"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-[#606770] mb-1">
                  Capaian Medali
                </label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value as AchievementTier)}
                  className="w-full h-9 px-2 rounded-[2px] border border-[#DDDFE2] bg-white text-xs"
                >
                  <option value="emas">Emas / Juara 1</option>
                  <option value="perak">Perak / Juara 2</option>
                  <option value="perunggu">Perunggu / Juara 3</option>
                  <option value="finalis">Finalis</option>
                  <option value="peserta">Peserta</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#606770] mb-1">
                  Tanggal
                </label>
                <input
                  type="date"
                  required
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-xs font-mono-num"
                />
              </div>
            </div>
            <div className="flex items-end pb-1.5">
              <CurationToggle
                checked={sudahDikurasi}
                canEdit={true}
                onToggle={() => setSudahDikurasi((prev) => !prev)}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-3.5 py-1.5 rounded-[2px] text-xs font-semibold text-[#4B4F56] bg-[#F5F6F7] border border-[#DDDFE2]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-[2px] text-xs font-semibold text-white bg-[#4267B2] hover:bg-[#365899] border border-[#29487D]"
            >
              Simpan Prestasi
            </button>
          </div>
        </form>
      )}

      {/* Achievements Lists */}
      {totalCount === 0 ? (
        <div className="bg-white rounded-[3px] border border-[#DDDFE2] p-8 text-center">
          <p className="font-display font-semibold text-base text-[#1D2129]">
            Belum ada catatan prestasi ditemukan
          </p>
          <p className="text-sm text-[#606770] mt-1">
            {canEdit
              ? 'Tambahkan prestasi baru atau ubah filter status kurasi di atas.'
              : 'Belum ada data prestasi yang tercatat pada profil ini.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredStandalone.length > 0 && (
            <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#F6F7F9] border-b border-[#E5E5E5]">
                <h3 className="font-display font-bold text-xs text-[#1D2129]">
                  Portofolio Penghargaan &amp; Olimpiade ({filteredStandalone.length})
                </h3>
              </div>
              <div className="divide-y divide-[#E9EAED]">
                {filteredStandalone.map((ach) => {
                  const std = studentsById.get(ach.studentId);
                  return (
                    <div
                      key={ach.id}
                      className="p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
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

                      <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                        <CurationToggle
                          checked={Boolean(ach.sudahDikurasi)}
                          canEdit={canEdit}
                          onToggle={() =>
                            onUpdateAchievement({
                              ...ach,
                              sudahDikurasi: !ach.sudahDikurasi,
                            })
                          }
                        />
                        {canEdit && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEdit(ach)}
                              title="Edit prestasi"
                              className="p-1.5 rounded-[2px] text-[#606770] hover:bg-[#F5F6F7] hover:text-[#1D2129]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteAchievement(ach.id)}
                              title="Hapus prestasi"
                              className="p-1.5 rounded-[2px] text-[#606770] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {postCompetitions.length > 0 && (
            <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#F6F7F9] border-b border-[#E5E5E5]">
                <h3 className="font-display font-bold text-xs text-[#1D2129]">
                  Tercatat di Sesi Pembinaan Bulanan ({postCompetitions.length})
                </h3>
              </div>
              <div className="divide-y divide-[#E9EAED]">
                {postCompetitions.map((comp) => {
                  const std = studentsById.get(comp.studentId);
                  return (
                    <div
                      key={comp.id}
                      className="p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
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
                            Tanggal {comp.tanggalDisplay}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 self-end sm:self-start">
                        <CurationToggle
                          checked={comp.sudahDikurasi}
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
            </div>
          )}
        </div>
      )}
    </div>
  );
};
