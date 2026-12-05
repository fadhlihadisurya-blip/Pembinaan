import React, { useEffect, useState } from 'react';
import { UserCheck, X } from 'lucide-react';
import { Student, StudentProfileDetails } from '../types';
import { getResolvedStudentDetails } from '../utils/studentDetails';

interface StudentInfoModalProps {
  isOpen: boolean;
  student: Student | null;
  onClose: () => void;
  onSave: (
    studentId: string,
    updates: {
      name: string;
      minatBidang: string;
      targetUtama: string;
      details: StudentProfileDetails;
    }
  ) => void;
}

export const StudentInfoModal: React.FC<StudentInfoModalProps> = ({
  isOpen,
  student,
  onClose,
  onSave,
}) => {
  const [form, setForm] = useState<StudentProfileDetails | null>(null);
  const [activeSection, setActiveSection] = useState<number>(1);

  useEffect(() => {
    if (!isOpen || !student) return;
    setForm(getResolvedStudentDetails(student));
    setActiveSection(1);
  }, [isOpen, student]);

  if (!isOpen || !student || !form) return null;

  const updateField = <K extends keyof StudentProfileDetails>(
    key: K,
    value: StudentProfileDetails[K]
  ) => {
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prodi1 = form.rencanaStudiProdi1.trim();
    const prodi2 = form.rencanaStudiProdi2.trim();
    const nextTargetUtama =
      [prodi1, prodi2]
        .filter((v) => v && v !== '-' && v !== 'Belum ditentukan')
        .join(' · ') || student.targetUtama;

    onSave(student.id, {
      name: student.name,
      minatBidang:
        form.mapelDikuasai && form.mapelDikuasai !== '-'
          ? form.mapelDikuasai
          : student.minatBidang,
      targetUtama: nextTargetUtama,
      details: form,
    });
    onClose();
  };

  const sections = [
    { id: 1, label: '1. Identitas' },
    { id: 2, label: '2. Keluarga' },
    { id: 3, label: '3. Kesehatan' },
    { id: 4, label: '4. Kehadiran' },
    { id: 5, label: '5. Akademik' },
    { id: 6, label: '6. Minat & Bakat' },
    { id: 7, label: '7. Sosial-Emosional' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-5 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-info-modal-title"
    >
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 py-3 bg-[#3B5998] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <UserCheck className="w-4 h-4 shrink-0" />
            <h2
              id="student-info-modal-title"
              className="font-display font-bold text-sm sm:text-base truncate"
            >
              Edit Info Murid · {student.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup edit info murid"
            className="w-7 h-7 rounded-[2px] bg-[#29487D] hover:bg-[#1D3560] flex items-center justify-center text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 7 Section Tabs */}
        <div className="bg-[#F6F7F9] border-b border-[#DDDFE2] px-3 py-1.5 flex items-center gap-1 overflow-x-auto shrink-0">
          {sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setActiveSection(sec.id)}
              className={`px-2.5 py-1.5 rounded-[2px] text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors ${
                activeSection === sec.id
                  ? 'bg-[#3B5998] text-white'
                  : 'text-[#365899] hover:bg-[#EBEDF0]'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {activeSection === 1 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-[#1D2129]">
                1. Identitas &amp; Administrasi Dasar
              </h3>
              <FieldInput
                label="Nama lengkap & panggilan"
                value={form.namaLengkapPanggilan}
                onChange={(v) => updateField('namaLengkapPanggilan', v)}
              />
              <FieldInput
                label="NIS dan NISN"
                value={form.nisNisn}
                onChange={(v) => updateField('nisNisn', v)}
              />
              <FieldInput
                label="Tempat, tanggal lahir, & usia"
                value={form.ttlUsia}
                onChange={(v) => updateField('ttlUsia', v)}
              />
              <FieldInput
                label="Alamat domisili saat ini"
                value={form.alamatDomisili}
                onChange={(v) => updateField('alamatDomisili', v)}
              />
              <FieldInput
                label="Moda transportasi ke sekolah (jalan kaki, diantar, kendaraan umum, atau bawa motor)"
                value={form.modaTransportasi}
                onChange={(v) => updateField('modaTransportasi', v)}
              />
              <FieldInput
                label="Asal sekolah sebelumnya"
                value={form.asalSekolah}
                onChange={(v) => updateField('asalSekolah', v)}
              />
            </div>
          )}

          {activeSection === 2 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-[#1D2129]">
                2. Data Keluarga &amp; Kontak Darurat
              </h3>
              <FieldInput
                label="Nama ayah, ibu, atau wali"
                value={form.namaOrtuWali}
                onChange={(v) => updateField('namaOrtuWali', v)}
              />
              <FieldInput
                label="Pekerjaan dan pendidikan orang tua/wali"
                value={form.pekerjaanPendidikanOrtu}
                onChange={(v) => updateField('pekerjaanPendidikanOrtu', v)}
              />
              <FieldInput
                label="Nomor WhatsApp/telepon aktif orang tua/wali"
                value={form.whatsappOrtuWali}
                onChange={(v) => updateField('whatsappOrtuWali', v)}
              />
              <FieldInput
                label="Kontak darurat cadangan (keluarga terdekat yang tinggal serumah/dekat)"
                value={form.kontakDarurat}
                onChange={(v) => updateField('kontakDarurat', v)}
              />
              <FieldInput
                label="Status tempat tinggal murid (tinggal dengan orang tua kandung, wali, atau kos)"
                value={form.statusTempatTinggal}
                onChange={(v) => updateField('statusTempatTinggal', v)}
              />
              <FieldInput
                label="Kondisi ekonomi/bantuan (penerima KIP, PKH, atau beasiswa tertentu)"
                value={form.kondisiEkonomiBantuan}
                onChange={(v) => updateField('kondisiEkonomiBantuan', v)}
              />
            </div>
          )}

          {activeSection === 3 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-[#1D2129]">
                3. Kesehatan &amp; Kondisi Khusus
              </h3>
              <FieldInput
                label="Golongan darah"
                value={form.golonganDarah}
                onChange={(v) => updateField('golonganDarah', v)}
              />
              <FieldInput
                label="Riwayat penyakit kronis (misalnya asma, maag, atau epilepsi)"
                value={form.riwayatPenyakitKronis}
                onChange={(v) => updateField('riwayatPenyakitKronis', v)}
              />
              <FieldInput
                label="Alergi (makanan, obat-obatan, atau debu)"
                value={form.alergi}
                onChange={(v) => updateField('alergi', v)}
              />
              <FieldInput
                label="Kebutuhan khusus (gangguan penglihatan/berkacamata, pendengaran, atau pendampingan belajar)"
                value={form.kebutuhanKhusus}
                onChange={(v) => updateField('kebutuhanKhusus', v)}
              />
            </div>
          )}

          {activeSection === 4 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-[#1D2129]">
                4. Kehadiran &amp; Kedisiplinan
              </h3>
              <FieldInput
                label="Rekap kehadiran harian (sakit, izin, dan tanpa keterangan/alpa)"
                value={form.rekapKehadiran}
                onChange={(v) => updateField('rekapKehadiran', v)}
              />
              <FieldInput
                label="Catatan keterlambatan"
                value={form.catatanKeterlambatan}
                onChange={(v) => updateField('catatanKeterlambatan', v)}
              />
              <FieldInput
                label="Kepatuhan tata tertib (seragam, atribut, dan aturan kelas)"
                value={form.kepatuhanTataTertib}
                onChange={(v) => updateField('kepatuhanTataTertib', v)}
              />
            </div>
          )}

          {activeSection === 5 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-[#1D2129]">
                5. Akademik &amp; Gaya Belajar
              </h3>
              <FieldInput
                label="Rekap nilai mata pelajaran (tugas, ulangan, hingga rapor)"
                value={form.rekapNilaiMapel}
                onChange={(v) => updateField('rekapNilaiMapel', v)}
              />
              <FieldInput
                label="Mata pelajaran yang paling dikuasai"
                value={form.mapelDikuasai}
                onChange={(v) => updateField('mapelDikuasai', v)}
              />
              <FieldInput
                label="Mata pelajaran yang dirasa sulit"
                value={form.mapelSulit}
                onChange={(v) => updateField('mapelSulit', v)}
              />
              <FieldInput
                label="Gaya belajar dominan (visual, auditori, atau kinestetik)"
                value={form.gayaBelajar}
                onChange={(v) => updateField('gayaBelajar', v)}
              />
              <FieldInput
                label="Fasilitas belajar di rumah (ketersediaan gawai dan internet untuk tugas)"
                value={form.fasilitasBelajarRumah}
                onChange={(v) => updateField('fasilitasBelajarRumah', v)}
              />
            </div>
          )}

          {activeSection === 6 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-[#1D2129]">
                6. Minat, Bakat, &amp; Aktivitas
              </h3>
              <FieldInput
                label="Hobi dan kegemaran"
                value={form.hobiKegemaran}
                onChange={(v) => updateField('hobiKegemaran', v)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <FieldInput
                  label="Rencana Studi : Prodi 1"
                  value={form.rencanaStudiProdi1}
                  onChange={(v) => updateField('rencanaStudiProdi1', v)}
                />
                <FieldInput
                  label="Rencana Studi : Prodi 2"
                  value={form.rencanaStudiProdi2}
                  onChange={(v) => updateField('rencanaStudiProdi2', v)}
                />
              </div>
              <FieldInput
                label="Ekstrakurikuler yang diikuti"
                value={form.ekstrakurikuler}
                onChange={(v) => updateField('ekstrakurikuler', v)}
              />
              <FieldInput
                label="Keaktifan organisasi (OSIS, MPK, Pramuka, atau pengurus kelas)"
                value={form.keaktifanOrganisasi}
                onChange={(v) => updateField('keaktifanOrganisasi', v)}
              />
              <FieldInput
                label="Riwayat prestasi akademik dan non-akademik"
                value={form.riwayatPrestasi}
                onChange={(v) => updateField('riwayatPrestasi', v)}
              />
            </div>
          )}

          {activeSection === 7 && (
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm text-[#1D2129]">
                7. Sosial-Emosional &amp; Karakter
              </h3>
              <FieldInput
                label="Interaksi dengan teman sebaya (mudah bergaul, pendiam, atau cenderung menyendiri)"
                value={form.interaksiTemanSebaya}
                onChange={(v) => updateField('interaksiTemanSebaya', v)}
              />
              <FieldInput
                label="Sikap terhadap guru dan staf sekolah"
                value={form.sikapTerhadapGuru}
                onChange={(v) => updateField('sikapTerhadapGuru', v)}
              />
              <FieldInput
                label="Kestabilan emosi dan tingkat kepercayaan diri"
                value={form.kestabilanEmosiPercayaDiri}
                onChange={(v) => updateField('kestabilanEmosiPercayaDiri', v)}
              />
              <FieldInput
                label="Catatan masalah pribadi/keluarga yang berpotensi memengaruhi fokus belajar"
                value={form.catatanMasalahPribadi}
                onChange={(v) => updateField('catatanMasalahPribadi', v)}
              />
            </div>
          )}

          {/* Footer */}
          <div className="pt-3 border-t border-[#E5E5E5] flex items-center justify-end gap-2 bg-white sticky bottom-0">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#F5F6F7] hover:bg-[#EBEDF0] border border-[#CCD0D5] text-xs font-semibold text-[#4B4F56]"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] border border-[#29487D] text-white text-xs font-semibold"
            >
              Simpan Info Murid
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface FieldInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const FieldInput: React.FC<FieldInputProps> = ({ label, value, onChange }) => (
  <div>
    <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
      {label}
    </label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-9 px-3 rounded-[2px] border border-[#CCD0D5] text-xs sm:text-sm text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
    />
  </div>
);
