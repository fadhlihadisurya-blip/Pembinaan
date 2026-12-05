import React from 'react';
import { Printer, X } from 'lucide-react';
import { CoachingPost, Student } from '../types';
import { formatTanggalIndonesia } from '../utils/formatters';

interface PrintReportModalProps {
  post: CoachingPost | null;
  student: Student | null;
  advisorName: string;
  onClose: () => void;
}

export const PrintReportModal: React.FC<PrintReportModalProps> = ({
  post,
  student,
  advisorName,
  onClose,
}) => {
  if (!post || !student) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl border border-[#E4E6EB] shadow-2xl w-full max-w-3xl overflow-hidden print:border-0 print:shadow-none print:rounded-none print:max-w-none">
        {/* Top Action Bar (Hidden when printing) */}
        <div className="px-5 py-3.5 border-b border-[#E4E6EB] flex items-center justify-between bg-[#FAFBFD] no-print">
          <h2 className="font-display font-bold text-base text-[#1E3A5F]">
            Pratinjau Laporan PDF Pembinaan
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-1.5 rounded-lg bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-semibold flex items-center gap-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau"
              className="w-8 h-8 rounded-full bg-[#F0F2F5] hover:bg-[#E4E6EB] flex items-center justify-center text-[#65676B]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Content */}
        <div className="p-6 sm:p-8 space-y-5 text-[#0F172A]">
          <div className="border-b-2 border-[#1E3A5F] pb-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#1877F2]">
                BUKU PERKEMBANGAN &amp; PEMBINAAN MURID
              </p>
              <h1 className="font-display font-bold text-xl text-[#1E3A5F] mt-0.5">
                Laporan Hasil Pembinaan Akademik Bulanan
              </h1>
            </div>
            <div className="text-right text-xs text-[#475569]">
              <p className="font-semibold text-[#0F172A]">
                Periode: {post.bulan} {post.tahun}
              </p>
              <p className="font-mono-num">
                Tanggal Sesi: {formatTanggalIndonesia(post.tanggalSesi)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0]">
            <div>
              <p className="text-xs text-[#64748B]">Nama Murid</p>
              <p className="font-semibold">{student.name}</p>
              <p className="text-xs text-[#475569] mt-0.5">
                Kelas: {student.kelas} · Minat: {student.minatBidang}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#64748B]">Guru Pembina Akademik</p>
              <p className="font-semibold">{advisorName}</p>
              <p className="text-xs text-[#475569] mt-0.5">
                Target Utama: {student.targetUtama}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm leading-relaxed">
            {post.progresBelajar && (
              <div>
                <h3 className="font-display font-bold text-sm text-[#1E3A5F] mb-1">
                  1. Catatan Pembinaan &amp; Progres Belajar
                </h3>
                <p>{post.progresBelajar}</p>
              </div>
            )}

            {post.kendalaSolusi && (
              <div>
                <h3 className="font-display font-bold text-sm text-[#1E3A5F] mb-1">
                  2. Kendala &amp; Solusi Disepakati
                </h3>
                <p>{post.kendalaSolusi}</p>
              </div>
            )}

            {post.aspekPembinaan && (
              <div className="p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2.5">
                <h3 className="font-display font-bold text-sm text-[#1E3A5F]">
                  Catatan Kondisi &amp; Pembinaan Murid
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <p className="font-bold text-[#1E3A5F] mb-1">
                      1. Kondisi Emosional &amp; Kesehatan Mental
                    </p>
                    <p>
                      <strong>Stres &amp; kelelahan:</strong>{' '}
                      {post.aspekPembinaan.tingkatStresKelelahan || '-'}
                    </p>
                    <p>
                      <strong>Rindu rumah:</strong> {post.aspekPembinaan.rinduRumah || '-'}
                    </p>
                    <p>
                      <strong>Mood dominan:</strong>{' '}
                      {post.aspekPembinaan.moodDominan || '-'}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1E3A5F] mb-1">
                      2. Dinamika Sosial &amp; Lingkungan Asrama
                    </p>
                    <p>
                      <strong>Teman sekamar:</strong>{' '}
                      {post.aspekPembinaan.hubunganTemanSekamar || '-'}
                    </p>
                    <p>
                      <strong>Kenyamanan berinteraksi:</strong>{' '}
                      {post.aspekPembinaan.kenyamananBerinteraksi || '-'}
                    </p>
                    <p>
                      <strong>Pembina / musyrif:</strong>{' '}
                      {post.aspekPembinaan.hubunganPembinaMusyrif || '-'}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1E3A5F] mb-1">
                      3. Perkembangan Akademik &amp; Manajemen Waktu
                    </p>
                    <p>
                      <strong>Kendala belajar mandiri:</strong>{' '}
                      {post.aspekPembinaan.kendalaBelajarMandiri || '-'}
                    </p>
                    <p>
                      <strong>Istirahat &amp; belajar:</strong>{' '}
                      {post.aspekPembinaan.keseimbanganIstirahatBelajar || '-'}
                    </p>
                    <p>
                      <strong>Target &amp; motivasi:</strong>{' '}
                      {post.aspekPembinaan.targetMotivasiBelajar || '-'}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#1E3A5F] mb-1">
                      4. Kesehatan Fisik &amp; Kebutuhan Dasar
                    </p>
                    <p>
                      <strong>Kualitas &amp; durasi tidur:</strong>{' '}
                      {post.aspekPembinaan.kualitasDurasiTidur || '-'}
                    </p>
                    <p>
                      <strong>Pola makan &amp; kesehatan:</strong>{' '}
                      {post.aspekPembinaan.polaMakanKesehatan || '-'}
                    </p>
                    <p>
                      <strong>Logistik pribadi:</strong>{' '}
                      {post.aspekPembinaan.kebutuhanLogistikPribadi || '-'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div>
              <h3 className="font-display font-bold text-sm text-[#1E3A5F] mb-1">
                3. Saran &amp; Rencana Aksi Bulan Depan
              </h3>
              {post.rencanaAksi.length === 0 ? (
                <p className="text-[#64748B]">-</p>
              ) : (
                <ul className="space-y-1">
                  {post.rencanaAksi.map((item) => (
                    <li key={item.id}>
                      [{item.completed ? 'Selesai' : 'Target'}] {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl border border-[#E2E8F0]">
                <h3 className="font-display font-bold text-xs text-[#1E3A5F] mb-1.5">
                  4. Lomba yang Diikuti Bulan Ini
                </h3>
                {post.lombaDiikuti.length === 0 ? (
                  <p className="text-xs text-[#64748B]">Belum ada data lomba bulan ini.</p>
                ) : (
                  <ul className="space-y-1.5 text-xs">
                    {post.lombaDiikuti.map((c) => (
                      <li key={c.id}>
                        <span className="font-semibold">{c.nama}</span> ({c.bidang}) —{' '}
                        {c.hasil}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="p-3.5 rounded-xl border border-[#E2E8F0]">
                <h3 className="font-display font-bold text-xs text-[#1E3A5F] mb-1.5">
                  5. Kurasi Lomba Mendatang
                </h3>
                {post.kurasiLomba.length === 0 ? (
                  <p className="text-xs text-[#64748B]">Belum ada kurasi lomba baru.</p>
                ) : (
                  <ul className="space-y-1.5 text-xs">
                    {post.kurasiLomba.map((c) => (
                      <li key={c.id}>
                        <span className="font-semibold">{c.nama}</span> · Tingkat:{' '}
                        {c.tingkat} · Bidang: {c.bidang} · Penyelenggara:{' '}
                        {c.penyelenggara} ({c.status}) · Deadline{' '}
                        {formatTanggalIndonesia(c.deadline)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
              <h3 className="font-display font-bold text-sm text-[#1E3A5F] mb-2">
                6. Pemetaan Jurusan Kuliah
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs mb-2">
                <div>
                  <span className="text-[#64748B]">Pilihan 1:</span>{' '}
                  <strong>{post.pemetaanJurusan.pilihan1Jurusan}</strong> —{' '}
                  {post.pemetaanJurusan.pilihan1Kampus}
                </div>
                <div>
                  <span className="text-[#64748B]">Pilihan 2:</span>{' '}
                  <strong>{post.pemetaanJurusan.pilihan2Jurusan}</strong> —{' '}
                  {post.pemetaanJurusan.pilihan2Kampus}
                </div>
              </div>
              <p className="text-xs">
                <strong>Evaluasi Peluang:</strong> {post.pemetaanJurusan.evaluasiPeluang}
              </p>
            </div>

            {post.fotos && post.fotos.length > 0 && (
              <div className="p-4 rounded-xl border border-[#E2E8F0]">
                <h3 className="font-display font-bold text-sm text-[#1E3A5F] mb-2.5">
                  7. Lampiran Foto Sesi Pembinaan
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {post.fotos.map((foto) => (
                    <div
                      key={foto.id}
                      className="rounded-lg border border-[#E2E8F0] overflow-hidden bg-[#F8FAFC]"
                    >
                      <img
                        src={foto.url}
                        alt={foto.caption || `Foto pembinaan ${student.name}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-36 object-cover"
                      />
                      {foto.caption && (
                        <p className="px-2.5 py-1.5 text-[11px] text-[#475569] bg-white border-t border-[#E2E8F0]">
                          {foto.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-6 flex justify-end text-xs text-center">
            <div>
              <p>Mengetahui, Guru Pembina Akademik</p>
              <div className="h-12" />
              <p className="font-bold underline">{advisorName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
