import React, { useState } from 'react';
import { Calendar, Image as ImageIcon, Plus, Trash2, Upload, X } from 'lucide-react';
import { ActivityPhoto, Student } from '../../types';
import { formatTanggalIndonesia } from '../../utils/formatters';

interface FotoTabProps {
  canEdit: boolean;
  focusedStudent: Student | null;
  students: Student[];
  photos: ActivityPhoto[];
  searchQuery: string;
  onAddPhoto: (item: Omit<ActivityPhoto, 'id'>) => void;
  onDeletePhoto: (id: string) => void;
}

export const FotoTab: React.FC<FotoTabProps> = ({
  canEdit,
  focusedStudent,
  students,
  photos,
  searchQuery,
  onAddPhoto,
  onDeletePhoto,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<ActivityPhoto | null>(null);

  const [studentId, setStudentId] = useState(focusedStudent?.id || students[0]?.id || '');
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [tanggal, setTanggal] = useState('2026-11-30');
  const [kategori, setKategori] = useState('Sesi Pembinaan');

  const studentsById = new Map(students.map((s) => [s.id, s]));
  const q = searchQuery.trim().toLowerCase();

  const filteredPhotos = [...photos]
    .filter((p) => (!focusedStudent ? true : p.studentId === focusedStudent.id))
    .filter((p) => {
      if (!q) return true;
      const std = studentsById.get(p.studentId);
      return `${p.caption} ${p.kategori} ${std?.name || ''}`
        .toLowerCase()
        .includes(q);
    })
    .sort((a, b) => b.tanggal.localeCompare(a.tanggal));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim() || !caption.trim() || !studentId) return;

    onAddPhoto({
      studentId,
      imageUrl: imageUrl.trim(),
      caption: caption.trim(),
      tanggal,
      kategori: kategori.trim() || 'Dokumentasi',
    });
    setImageUrl('');
    setCaption('');
    setShowForm(false);
  };

  return (
    <div className="space-y-3.5">
      {/* Header Card */}
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden">
        <div className="px-4 py-3 bg-[#F6F7F9] border-b border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#4267B2]" />
              <h2 className="font-display font-bold text-base text-[#1D2129]">
                Foto Dokumentasi ({filteredPhotos.length})
              </h2>
            </div>
            <p className="text-xs text-[#606770] mt-0.5">
              Album dokumentasi sesi pembinaan, penyerahan prestasi lomba, dan kegiatan organisasi.
            </p>
          </div>

          {canEdit && (
            <button
              type="button"
              onClick={() => {
                setStudentId(focusedStudent?.id || students[0]?.id || '');
                setShowForm((prev) => !prev);
              }}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] border border-[#29487D] text-white text-xs font-semibold flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Foto</span>
            </button>
          )}
        </div>
      </div>

      {/* Add Photo Form (Guru only) */}
      {canEdit && showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[3px] border border-[#BFDBFE] p-4 space-y-3"
        >
          <div className="flex items-center justify-between border-b border-[#E9EAED] pb-2">
            <h3 className="font-display font-bold text-sm text-[#1D2129]">
              Unggah Foto Kegiatan Baru
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1 text-[#606770] hover:text-[#1D2129]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Murid Terkait
              </label>
              <select
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-sm"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Kategori Kegiatan
              </label>
              <input
                type="text"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                placeholder="Sesi Pembinaan / Lomba"
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#606770] mb-1">
                Tanggal Foto
              </label>
              <input
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm font-mono-num"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#606770]">
              Pilih File Gambar atau Masukkan URL Foto
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="px-3 py-2 rounded-[2px] bg-[#F5F6F7] border border-[#DDDFE2] hover:bg-[#EBEDF0] text-xs font-semibold text-[#1D2129] inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5 text-[#365899]" />
                <span>Pilih dari Perangkat</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                required
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Atau tempel URL / path gambar..."
                className="flex-1 h-9 px-2.5 rounded-[2px] border border-[#DDDFE2] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#606770] mb-1">
              Keterangan Foto
            </label>
            <textarea
              rows={2}
              required
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Tuliskan deskripsi singkat momen atau pencapaian pada foto..."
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
              Simpan Foto
            </button>
          </div>
        </form>
      )}

      {/* Classic Facebook Photo Grid */}
      {filteredPhotos.length === 0 ? (
        <div className="bg-white rounded-[3px] border border-[#DDDFE2] p-8 text-center">
          <p className="font-display font-semibold text-base text-[#1D2129]">
            Belum ada foto dokumentasi
          </p>
          <p className="text-sm text-[#606770] mt-1">
            {canEdit
              ? 'Tambahkan foto kegiatan pembinaan atau prestasi murid.'
              : 'Belum ada foto kegiatan yang diunggah untuk profil ini.'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-[3px] border border-[#DDDFE2] p-3">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {filteredPhotos.map((photo) => {
              const std = studentsById.get(photo.studentId);
              return (
                <div
                  key={photo.id}
                  className="group relative border border-[#DDDFE2] rounded-[2px] overflow-hidden bg-[#F5F6F7]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="block w-full aspect-[4/3] overflow-hidden text-left"
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  </button>

                  {canEdit && (
                    <button
                      type="button"
                      onClick={() => onDeletePhoto(photo.id)}
                      title="Hapus foto"
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-[2px] bg-black/65 hover:bg-[#DC2626] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}

                  <div className="p-2 bg-white border-t border-[#E9EAED]">
                    <p className="text-xs font-semibold text-[#1D2129] line-clamp-2 leading-snug">
                      {photo.caption}
                    </p>
                    <p className="text-[11px] text-[#606770] mt-1 truncate">
                      {!focusedStudent && std ? `${std.name} · ` : ''}
                      {photo.kategori} · {formatTanggalIndonesia(photo.tanggal)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="bg-white rounded-[3px] border border-[#DDDFE2] max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={lightboxPhoto.imageUrl}
                alt={lightboxPhoto.caption}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#1D2129]">
                  {lightboxPhoto.caption}
                </p>
                <p className="text-xs text-[#606770] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {studentsById.get(lightboxPhoto.studentId)?.name} ·{' '}
                    {lightboxPhoto.kategori} ·{' '}
                    {formatTanggalIndonesia(lightboxPhoto.tanggal)}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Tutup pratinjau foto"
                className="p-1.5 rounded-[2px] bg-[#F5F6F7] hover:bg-[#EBEDF0] text-[#1D2129]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
