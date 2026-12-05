import { Student, StudentProfileDetails } from '../types';

const EMPTY_STUDENT_DETAILS: StudentProfileDetails = {
  namaLengkapPanggilan: '',
  nisNisn: '',
  ttlUsia: '',
  alamatDomisili: '',
  modaTransportasi: '',
  asalSekolah: '',
  namaOrtuWali: '',
  pekerjaanPendidikanOrtu: '',
  whatsappOrtuWali: '',
  kontakDarurat: '',
  statusTempatTinggal: '',
  kondisiEkonomiBantuan: '',
  golonganDarah: '',
  riwayatPenyakitKronis: '',
  alergi: '',
  kebutuhanKhusus: '',
  rekapKehadiran: '',
  catatanKeterlambatan: '',
  kepatuhanTataTertib: '',
  rekapNilaiMapel: '',
  mapelDikuasai: '',
  mapelSulit: '',
  gayaBelajar: '',
  fasilitasBelajarRumah: '',
  hobiKegemaran: '',
  rencanaStudiProdi1: '',
  rencanaStudiProdi2: '',
  ekstrakurikuler: '',
  keaktifanOrganisasi: '',
  riwayatPrestasi: '',
  interaksiTemanSebaya: '',
  sikapTerhadapGuru: '',
  kestabilanEmosiPercayaDiri: '',
  catatanMasalahPribadi: '',
};

export function createDefaultStudentDetails(
  student?: Partial<Pick<Student, 'name' | 'minatBidang' | 'targetUtama'>>
): StudentProfileDetails {
  const targetParts = (student?.targetUtama || '')
    .split(/[·,]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && s !== '-' && s !== 'Belum ditentukan');

  const cleanMinat =
    student?.minatBidang &&
    student.minatBidang !== 'Akademik Umum' &&
    student.minatBidang !== '-'
      ? student.minatBidang
      : '';

  return {
    ...EMPTY_STUDENT_DETAILS,
    namaLengkapPanggilan: student?.name || '',
    mapelDikuasai: cleanMinat,
    rencanaStudiProdi1: targetParts[0] || '',
    rencanaStudiProdi2: targetParts[1] || '',
  };
}

export function getResolvedStudentDetails(student: Student): StudentProfileDetails {
  if (student.details) {
    return {
      ...EMPTY_STUDENT_DETAILS,
      ...student.details,
    };
  }
  return createDefaultStudentDetails(student);
}
