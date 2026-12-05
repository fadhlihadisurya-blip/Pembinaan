import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Plus,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';
import { Student, StudentViolation, ViolationSeverity } from '../../types';
import { formatTanggalIndonesia } from '../../utils/formatters';

interface PelanggaranTabProps {
  canEdit: boolean;
  focusedStudent: Student | null;
  students: Student[];
  violations: StudentViolation[];
  searchQuery: string;
  onAddViolation: (item: Omit<StudentViolation, 'id'>) => void;
  onUpdateViolation: (item: StudentViolation) => void;
  onDeleteViolation: (id: string) => void;
}

const KATEGORI_PELANGGARAN = [
  'Kedisiplinan Asrama',
  'Tata Tertib Sekolah',
  'Keterlambatan',
  'Ibadah & Kegiatan Wajib',
  'Kerapian & Kebersihan',
  'Lainnya',
];

export const PelanggaranTab: React.FC<PelanggaranTabProps> = ({
  canEdit,
  focusedStudent,
  students,
  violations,
  searchQuery,
  onAddViolation,
  onUpdateViolation,
  onDeleteViolation,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<StudentViolation | null>(null);

  const [studentId, setStudentId] = useState(
    focusedStudent?.id || students[0]?.id || ''
  );
  const [judul, setJudul] = useState('');
  const [kategori, setKategori] = useState('Kedisiplinan Asrama');
  const [tingkat, setTingkat] = useState<ViolationSeverity>('Ringan');
  const [tanggal, setTanggal] = useState('2026-12-05');
  const [status, setStatus] = useState<'Dalam Pembinaan' | 'Selesai'>(
    'Dalam Pembinaan'
  );
  const [tindakLanjut, setTindakLanjut] = useState('');

  const studentsById = new Map(students.map((s) => [s.id, s]));
  const q = searchQuery.trim().toLowerCase();

  const openCreate = () => {
    setEditingItem(null);
    setStudentId(focusedStudent?.id || students[0]?.id || '');
    setJudul('');
    setKategori('Kedisiplinan Asrama');
    setTingkat('Ringan');
    setTanggal('2026-12-05');
    setStatus('Dalam Pembinaan');
    setTindakLanjut('');
    setShowForm(true);
  };

  const openEdit = (item: StudentViolation) => {
    setEditingItem(item);
    setStudentId(item.studentId);
    setJudul(item.judul);
    setKategori(item.kategori);
    setTingkat(item.tingkat);
    setTanggal(item.tanggal);
    setStatus(item.status);
    setTindakLanjut(item.tindakLanjut);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetStudentId = editingItem
      ? editingItem.studentId
      : focusedStudent?.id || studentId || students[0]?.id || '';
    if (!judul.trim() || !targetStudentId) return;

    if (editingItem) {
      onUpdateViolation({
        id: editingItem.id,
        studentId: targetStudentId,
        judul: judul.trim(),
        kategori,
        tingkat,
        tanggal: tanggal || '2026-12-05',
        tindakLanjut: tindakLanjut.trim(),
        status,
      });
    } else {
      onAddViolation({
        studentId: targetStudentId,
        judul: judul.trim(),
        kategori,
        tingkat,
        tanggal: tanggal || '2026-12-05',
        tindakLanjut: tindakLanjut.trim(),
        status,
      });
    }
    setShowForm(false);
  };

  const filteredViolations = [...violations]
    .filter((v) => {
      if (focusedStudent && v.studentId !== focusedStudent.id) return false;
      if (!q) return true;
      const std = studentsById.get(v.studentId);
      return `${v.judul} ${v.kategori} ${v.tingkat} ${v.tindakLanjut} ${v.status} ${
        std?.name || ''
      }`
        .toLowerCase()
        .includes(q);
    })
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  return (
    <div className="space-y-3.5">
      {/* Header Card */}
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
        <div className="px-4 py-3 bg-[#F6F7F9] border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#DC2626]" />
              <h2 className="font-display font-bold text-base text-[#1D2129]">
                Pelanggaran &amp; Pembinaan Kedisiplinan ({filteredViolations.length})
              </h2>
            </div>
            <p className="text-xs text-[#606770] mt-0.5">
              {focusedStudent
                ? `Catatan pelanggaran tata tertib dan tindak lanjut pembinaan ${focusedStudent.name}.`
                : 'Rekap catatan kedisiplinan dan pembinaan seluruh murid bimbingan.'}
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={openCreate}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] border border-[#29487D] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Catat Pelanggaran</span>
            </button>
          )}
        </div>
      </div>

      {/* Add / Edit Form (Guru only) */}
      {canEdit && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[3px] border border-[#FECACA] p-4 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-[#E9EAED] pb-2">
            <h3 className="font-display font-bold text-sm text-[#1D2129]">
              {editingItem
                ? 'Edit Catatan Pelanggaran'
                : 'Catat Pelanggaran & Pembinaan Baru'}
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
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Kategori Pelanggaran
              </label>
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-sm"
              >
                {KATEGORI_PELANGGARAN.map((kat) => (
                  <option key={kat} value={kat}>
                    {kat}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Uraian Pelanggaran
              </label>
              <input
                type="text"
                required
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder="Mis: Terlambat mengikuti apel pagi asrama / tidak piket kamar"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Tingkat Pelanggaran
              </label>
              <select
                value={tingkat}
                onChange={(e) => setTingkat(e.target.value as ViolationSeverity)}
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-sm"
              >
                <option value="Ringan">Ringan</option>
                <option value="Sedang">Sedang</option>
                <option value="Berat">Berat</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold text-[#606770] mb-1">
                  Tanggal
                </label>
                <input
                  type="date"
                  required
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full h-9 px-2 rounded-[2px] border border-[#DDDFE2] text-xs font-mono-num"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#606770] mb-1">
                  Status Penanganan
                </label>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as 'Dalam Pembinaan' | 'Selesai')
                  }
                  className="w-full h-9 px-2 rounded-[2px] border border-[#DDDFE2] bg-white text-xs"
                >
                  <option value="Dalam Pembinaan">Dalam Pembinaan</option>
                  <option value="Selesai">Selesai</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#606770] mb-1">
              Tindak Lanjut &amp; Pembinaan Edukatif
            </label>
            <textarea
              rows={2}
              value={tindakLanjut}
              onChange={(e) => setTindakLanjut(e.target.value)}
              placeholder="Catat nasihat pembina, kesepakatan perbaikan, atau sanksi edukatif..."
              className="w-full p-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
            />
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
              Simpan Catatan
            </button>
          </div>
        </form>
      )}

      {/* List */}
      {filteredViolations.length === 0 ? (
        <div className="bg-white rounded-[3px] border border-[#DDDFE2] p-8 text-center">
          <p className="font-display font-semibold text-base text-[#1D2129]">
            Tidak ada catatan pelanggaran
          </p>
          <p className="text-sm text-[#606770] mt-1">
            {canEdit
              ? 'Murid dalam kondisi tertib. Gunakan tombol di atas bila ada catatan pembinaan kedisiplinan.'
              : 'Belum ada catatan pelanggaran kedisiplinan pada profil ini.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredViolations.map((vio) => {
            const std = studentsById.get(vio.studentId);
            const isResolved = vio.status === 'Selesai';
            return (
              <div
                key={vio.id}
                className="bg-white rounded-[3px] border border-[#DDDFE2] p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-[2px] border flex items-center justify-center shrink-0 mt-0.5 ${
                      isResolved
                        ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
                        : 'bg-[#FEF2F2] border-[#FECACA] text-[#DC2626]'
                    }`}
                  >
                    {isResolved ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <ShieldAlert className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm text-[#1D2129]">
                      {vio.judul}
                    </h3>
                    <p className="text-xs text-[#606770] mt-0.5">
                      {!focusedStudent && std ? (
                        <>
                          <span className="font-semibold text-[#365899]">
                            {std.name}
                          </span>{' '}
                          ·{' '}
                        </>
                      ) : null}
                      <span>{vio.kategori}</span> ·{' '}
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
                      </span>{' '}
                      ·{' '}
                      <span className="font-mono-num">
                        {formatTanggalIndonesia(vio.tanggal)}
                      </span>{' '}
                      ·{' '}
                      <span
                        className={`font-semibold ${
                          isResolved ? 'text-[#15803D]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {vio.status}
                      </span>
                    </p>
                    {vio.tindakLanjut && (
                      <p className="text-xs sm:text-[13.5px] text-[#4B4F56] mt-1.5 leading-relaxed">
                        <span className="font-semibold text-[#1D2129]">
                          Tindak Lanjut:
                        </span>{' '}
                        {vio.tindakLanjut}
                      </p>
                    )}
                  </div>
                </div>

                {canEdit && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(vio)}
                      title="Edit pelanggaran"
                      className="p-1.5 rounded-[2px] text-[#606770] hover:bg-[#F5F6F7] hover:text-[#1D2129]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteViolation(vio.id)}
                      title="Hapus catatan"
                      className="p-1.5 rounded-[2px] text-[#606770] hover:bg-[#FEF2F2] hover:text-[#DC2626]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
