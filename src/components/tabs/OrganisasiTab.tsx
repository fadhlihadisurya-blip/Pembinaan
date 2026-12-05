import React, { useState } from 'react';
import { Briefcase, Edit3, Plus, Trash2, Users, X } from 'lucide-react';
import { Student, StudentOrganization } from '../../types';

interface OrganisasiTabProps {
  canEdit: boolean;
  focusedStudent: Student | null;
  students: Student[];
  organizations: StudentOrganization[];
  searchQuery: string;
  onAddOrganization: (item: Omit<StudentOrganization, 'id'>) => void;
  onUpdateOrganization: (item: StudentOrganization) => void;
  onDeleteOrganization: (id: string) => void;
}

export const OrganisasiTab: React.FC<OrganisasiTabProps> = ({
  canEdit,
  focusedStudent,
  students,
  organizations,
  searchQuery,
  onAddOrganization,
  onUpdateOrganization,
  onDeleteOrganization,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<StudentOrganization | null>(null);

  const [studentId, setStudentId] = useState(focusedStudent?.id || students[0]?.id || '');
  const [namaOrganisasi, setNamaOrganisasi] = useState('');
  const [jabatan, setJabatan] = useState('');
  const [periode, setPeriode] = useState('2025 – 2026');
  const [kategori, setKategori] = useState<StudentOrganization['kategori']>('Organisasi');
  const [catatan, setCatatan] = useState('');

  const studentsById = new Map(students.map((s) => [s.id, s]));
  const q = searchQuery.trim().toLowerCase();

  const openCreate = () => {
    setEditingItem(null);
    setStudentId(focusedStudent?.id || students[0]?.id || '');
    setNamaOrganisasi('');
    setJabatan('');
    setPeriode('2025 – 2026');
    setKategori('Organisasi');
    setCatatan('');
    setShowForm(true);
  };

  const openEdit = (item: StudentOrganization) => {
    setEditingItem(item);
    setStudentId(item.studentId);
    setNamaOrganisasi(item.namaOrganisasi);
    setJabatan(item.jabatan);
    setPeriode(item.periode);
    setKategori(item.kategori);
    setCatatan(item.catatan);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetStudentId = editingItem
      ? editingItem.studentId
      : focusedStudent?.id || studentId || students[0]?.id || '';
    if (!namaOrganisasi.trim() || !jabatan.trim() || !targetStudentId) return;

    if (editingItem) {
      onUpdateOrganization({
        id: editingItem.id,
        studentId: targetStudentId,
        namaOrganisasi: namaOrganisasi.trim(),
        jabatan: jabatan.trim(),
        periode: periode.trim() || '2025 – 2026',
        kategori,
        catatan: catatan.trim(),
      });
    } else {
      onAddOrganization({
        studentId: targetStudentId,
        namaOrganisasi: namaOrganisasi.trim(),
        jabatan: jabatan.trim(),
        periode: periode.trim() || '2025 – 2026',
        kategori,
        catatan: catatan.trim(),
      });
    }
    setShowForm(false);
  };

  const filteredOrgs = organizations.filter((o) => {
    if (focusedStudent && o.studentId !== focusedStudent.id) return false;
    if (!q) return true;
    const std = studentsById.get(o.studentId);
    return `${o.namaOrganisasi} ${o.jabatan} ${o.kategori} ${o.catatan} ${std?.name || ''}`
      .toLowerCase()
      .includes(q);
  });

  return (
    <div className="space-y-3.5">
      {/* Header Card */}
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
        <div className="px-4 py-3 bg-[#F6F7F9] border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#4267B2]" />
              <h2 className="font-display font-bold text-base text-[#1D2129]">
                Organisasi &amp; Ekstrakurikuler ({filteredOrgs.length})
              </h2>
            </div>
            <p className="text-xs text-[#606770] mt-0.5">
              {focusedStudent
                ? `Keaktifan organisasi, ekstrakurikuler, dan kepanitiaan ${focusedStudent.name}.`
                : 'Pemantauan keaktifan organisasi dan kepemimpinan seluruh murid bimbingan.'}
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={openCreate}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] border border-[#29487D] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Organisasi</span>
            </button>
          )}
        </div>
      </div>

      {/* Add / Edit Form (Guru only) */}
      {canEdit && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[3px] border border-[#BFDBFE] p-4 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-[#E9EAED] pb-2">
            <h3 className="font-display font-bold text-sm text-[#1D2129]">
              {editingItem ? 'Edit Data Organisasi' : 'Tambah Aktivitas Organisasi'}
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
                Kategori
              </label>
              <select
                value={kategori}
                onChange={(e) =>
                  setKategori(e.target.value as StudentOrganization['kategori'])
                }
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-sm"
              >
                <option value="Organisasi">Organisasi</option>
                <option value="Ekstrakurikuler">Ekstrakurikuler</option>
                <option value="Kepanitiaan">Kepanitiaan</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Nama Organisasi / Ekskul
              </label>
              <input
                type="text"
                required
                value={namaOrganisasi}
                onChange={(e) => setNamaOrganisasi(e.target.value)}
                placeholder="Mis: OSIS / Palang Merah Remaja"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Jabatan / Peran
              </label>
              <input
                type="text"
                required
                value={jabatan}
                onChange={(e) => setJabatan(e.target.value)}
                placeholder="Mis: Ketua Divisi / Sekretaris"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#606770] mb-1">
              Periode Aktif
            </label>
            <input
              type="text"
              value={periode}
              onChange={(e) => setPeriode(e.target.value)}
              placeholder="2025 – 2026"
              className="w-full sm:w-56 h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#606770] mb-1">
              Catatan Kontribusi &amp; Keseimbangan Akademik
            </label>
            <textarea
              rows={2}
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Deskripsi peran, pencapaian program kerja, atau evaluasi beban waktu..."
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
              Simpan
            </button>
          </div>
        </form>
      )}

      {/* List */}
      {filteredOrgs.length === 0 ? (
        <div className="bg-white rounded-[3px] border border-[#DDDFE2] p-8 text-center">
          <p className="font-display font-semibold text-base text-[#1D2129]">
            Belum ada catatan organisasi
          </p>
          <p className="text-sm text-[#606770] mt-1">
            {canEdit
              ? 'Tambahkan riwayat organisasi atau ekstrakurikuler murid.'
              : 'Belum ada data keaktifan organisasi yang tercatat.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredOrgs.map((org) => {
            const std = studentsById.get(org.studentId);
            return (
              <div
                key={org.id}
                className="bg-white rounded-[3px] border border-[#DDDFE2] p-4 flex items-start justify-between gap-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[2px] bg-[#E7F3FF] border border-[#BFDBFE] text-[#365899] flex items-center justify-center shrink-0 mt-0.5">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-bold text-sm text-[#1D2129]">
                      {org.namaOrganisasi}
                    </h3>
                    <p className="text-xs font-semibold text-[#365899] mt-0.5">
                      {org.jabatan}
                    </p>
                    <p className="text-xs text-[#606770] mt-0.5">
                      {!focusedStudent && std ? (
                        <>
                          <span className="font-semibold text-[#1D2129]">
                            {std.name}
                          </span>{' '}
                          ·{' '}
                        </>
                      ) : null}
                      {org.kategori} · Periode {org.periode}
                    </p>
                    {org.catatan && (
                      <p className="text-xs sm:text-[13.5px] text-[#4B4F56] mt-1.5 leading-relaxed">
                        {org.catatan}
                      </p>
                    )}
                  </div>
                </div>

                {canEdit && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(org)}
                      title="Edit organisasi"
                      className="p-1.5 rounded-[2px] text-[#606770] hover:bg-[#F5F6F7] hover:text-[#1D2129]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteOrganization(org.id)}
                      title="Hapus organisasi"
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
