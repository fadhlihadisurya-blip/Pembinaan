import React, { useEffect, useState } from 'react';
import {
  CheckSquare,
  Edit3,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  ListChecks,
  Plus,
  Square,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ActionItem,
  CoachingAssessmentInfo,
  CoachingPost,
  CompetitionBankItem,
  CuratedCompetition,
  PastCompetition,
  PostPhoto,
  Student,
} from '../types';
import { getMonthNameAndYearFromDate } from '../utils/formatters';
import { Avatar } from './Avatar';

function splitProdiAndKampus(raw?: string): { jurusan: string; kampus: string } {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed === '-' || trimmed === 'Belum ditentukan') {
    return { jurusan: '', kampus: '' };
  }
  const match = trimmed.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
  if (match) {
    return { jurusan: match[1].trim(), kampus: match[2].trim() };
  }
  return { jurusan: trimmed, kampus: '' };
}

export const EMPTY_ASPEK_PEMBINAAN: CoachingAssessmentInfo = {
  tingkatStresKelelahan: '',
  rinduRumah: '',
  moodDominan: '',
  hubunganTemanSekamar: '',
  kenyamananBerinteraksi: '',
  hubunganPembinaMusyrif: '',
  kendalaBelajarMandiri: '',
  keseimbanganIstirahatBelajar: '',
  targetMotivasiBelajar: '',
  kualitasDurasiTidur: '',
  polaMakanKesehatan: '',
  kebutuhanLogistikPribadi: '',
};

type AspekCategoryTab = 1 | 2 | 3 | 4 | 'all';
type ExtraPanel = 'aksi' | 'jurusan' | 'foto' | null;

interface InlineCoachingFormProps {
  mode: 'create' | 'edit';
  initialPost?: CoachingPost | null;
  defaultStudentId?: string | null;
  students: Student[];
  competitionBank?: CompetitionBankItem[];
  advisorAvatar: string;
  advisorName: string;
  onCancel?: () => void;
  onSave: (
    postData: Omit<CoachingPost, 'id' | 'createdAt' | 'komentar'>,
    existingId?: string
  ) => void;
}

export const InlineCoachingForm: React.FC<InlineCoachingFormProps> = ({
  mode,
  initialPost,
  defaultStudentId,
  students,
  advisorAvatar,
  advisorName,
  onCancel,
  onSave,
}) => {
  const [studentId, setStudentId] = useState('');
  const [tanggalSesi, setTanggalSesi] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [progresBelajar, setProgresBelajar] = useState('');
  const [kendalaSolusi, setKendalaSolusi] = useState('');
  const [aspek, setAspek] = useState<CoachingAssessmentInfo>(EMPTY_ASPEK_PEMBINAAN);

  const [activeCategory, setActiveCategory] = useState<AspekCategoryTab>(1);
  const [activePanel, setActivePanel] = useState<ExtraPanel>(null);

  const [rencanaAksi, setRencanaAksi] = useState<ActionItem[]>([]);
  const [newActionText, setNewActionText] = useState('');

  const [lombaDiikuti, setLombaDiikuti] = useState<PastCompetition[]>([]);
  const [kurasiLomba, setKurasiLomba] = useState<CuratedCompetition[]>([]);

  const [pilihan1Jurusan, setPilihan1Jurusan] = useState('');
  const [pilihan1Kampus, setPilihan1Kampus] = useState('');
  const [pilihan2Jurusan, setPilihan2Jurusan] = useState('');
  const [pilihan2Kampus, setPilihan2Kampus] = useState('');
  const [evaluasiPeluang, setEvaluasiPeluang] = useState('');

  const [fotos, setFotos] = useState<PostPhoto[]>([]);
  const [fotoUrlInput, setFotoUrlInput] = useState('');
  const [fotoCaptionInput, setFotoCaptionInput] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const resetForCreate = (targetId: string) => {
    const chosenStudent = students.find((s) => s.id === targetId);
    setStudentId(targetId);
    setTanggalSesi(new Date().toISOString().slice(0, 10));
    setProgresBelajar('');
    setKendalaSolusi('');
    setAspek(EMPTY_ASPEK_PEMBINAAN);
    setRencanaAksi([]);
    setNewActionText('');
    setLombaDiikuti([]);
    setKurasiLomba([]);
    const p1Raw =
      chosenStudent?.details?.rencanaStudiProdi1 ||
      chosenStudent?.targetUtama?.split('·')[0] ||
      '';
    const p2Raw =
      chosenStudent?.details?.rencanaStudiProdi2 ||
      chosenStudent?.targetUtama?.split('·')[1] ||
      '';
    const p1 = splitProdiAndKampus(p1Raw);
    const p2 = splitProdiAndKampus(p2Raw);
    setPilihan1Jurusan(p1.jurusan);
    setPilihan1Kampus(p1.kampus);
    setPilihan2Jurusan(p2.jurusan);
    setPilihan2Kampus(p2.kampus);
    setEvaluasiPeluang('');
    setFotos([]);
    setFotoUrlInput('');
    setFotoCaptionInput('');
    setActivePanel(null);
  };

  useEffect(() => {
    setErrorMsg('');
    if (mode === 'edit' && initialPost) {
      setStudentId(initialPost.studentId);
      setTanggalSesi(initialPost.tanggalSesi);
      setProgresBelajar(initialPost.progresBelajar);
      setKendalaSolusi(initialPost.kendalaSolusi);
      setAspek({
        ...EMPTY_ASPEK_PEMBINAAN,
        ...(initialPost.aspekPembinaan || {}),
      });
      setRencanaAksi(initialPost.rencanaAksi);
      setLombaDiikuti(initialPost.lombaDiikuti);
      setKurasiLomba(initialPost.kurasiLomba);
      setPilihan1Jurusan(
        initialPost.pemetaanJurusan.pilihan1Jurusan === 'Belum ditentukan'
          ? ''
          : initialPost.pemetaanJurusan.pilihan1Jurusan
      );
      setPilihan1Kampus(
        initialPost.pemetaanJurusan.pilihan1Kampus === '-'
          ? ''
          : initialPost.pemetaanJurusan.pilihan1Kampus
      );
      setPilihan2Jurusan(
        initialPost.pemetaanJurusan.pilihan2Jurusan === 'Belum ditentukan'
          ? ''
          : initialPost.pemetaanJurusan.pilihan2Jurusan
      );
      setPilihan2Kampus(
        initialPost.pemetaanJurusan.pilihan2Kampus === '-'
          ? ''
          : initialPost.pemetaanJurusan.pilihan2Kampus
      );
      setEvaluasiPeluang(initialPost.pemetaanJurusan.evaluasiPeluang);
      setFotos(initialPost.fotos || []);
      setFotoUrlInput('');
      setFotoCaptionInput('');
      setActiveCategory('all');
    } else {
      const targetId = defaultStudentId || students[0]?.id || '';
      resetForCreate(targetId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, initialPost?.id, defaultStudentId]);

  const activeStudent = students.find((s) => s.id === studentId) || students[0];

  const updateAspekField = <K extends keyof CoachingAssessmentInfo>(
    key: K,
    value: string
  ) => {
    setAspek((prev) => ({ ...prev, [key]: value }));
  };

  const countFilled = (keys: (keyof CoachingAssessmentInfo)[]) =>
    keys.filter((k) => aspek[k].trim().length > 0).length;

  const handleAddAction = () => {
    const trimmed = newActionText.trim();
    if (!trimmed) return;
    setRencanaAksi((prev) => [
      ...prev,
      {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        text: trimmed,
        completed: false,
      },
    ]);
    setNewActionText('');
  };

  const handleAddPhotoFromUrl = () => {
    const trimmedUrl = fotoUrlInput.trim();
    if (!trimmedUrl) return;
    setFotos((prev) => [
      ...prev,
      {
        id: `pf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        url: trimmedUrl,
        caption: fotoCaptionInput.trim() || undefined,
      },
    ]);
    setFotoUrlInput('');
    setFotoCaptionInput('');
  };

  const handleUploadPhotoFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setFotos((prev) => [
            ...prev,
            {
              id: `pf-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              url: reader.result as string,
              caption: fotoCaptionInput.trim() || file.name.replace(/\.[^/.]+$/, ''),
            },
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentId) {
      setErrorMsg('Pilih murid terlebih dahulu.');
      return;
    }

    const hasAspekValue = Object.values(aspek).some((v) => v.trim().length > 0);
    if (!progresBelajar.trim() && !kendalaSolusi.trim() && !hasAspekValue) {
      setErrorMsg(
        'Isi minimal ringkasan catatan pembinaan atau salah satu poin kondisi murid sebelum memposting.'
      );
      return;
    }

    const cleanAspek: CoachingAssessmentInfo = {
      tingkatStresKelelahan: aspek.tingkatStresKelelahan.trim(),
      rinduRumah: aspek.rinduRumah.trim(),
      moodDominan: aspek.moodDominan.trim(),
      hubunganTemanSekamar: aspek.hubunganTemanSekamar.trim(),
      kenyamananBerinteraksi: aspek.kenyamananBerinteraksi.trim(),
      hubunganPembinaMusyrif: aspek.hubunganPembinaMusyrif.trim(),
      kendalaBelajarMandiri: aspek.kendalaBelajarMandiri.trim(),
      keseimbanganIstirahatBelajar: aspek.keseimbanganIstirahatBelajar.trim(),
      targetMotivasiBelajar: aspek.targetMotivasiBelajar.trim(),
      kualitasDurasiTidur: aspek.kualitasDurasiTidur.trim(),
      polaMakanKesehatan: aspek.polaMakanKesehatan.trim(),
      kebutuhanLogistikPribadi: aspek.kebutuhanLogistikPribadi.trim(),
    };

    const { bulan: derivedBulan, tahun: derivedTahun } =
      getMonthNameAndYearFromDate(tanggalSesi);

    onSave(
      {
        studentId,
        bulan: derivedBulan,
        tahun: derivedTahun,
        tanggalSesi,
        progresBelajar: progresBelajar.trim(),
        kendalaSolusi: kendalaSolusi.trim(),
        aspekPembinaan: hasAspekValue ? cleanAspek : undefined,
        rencanaAksi,
        lombaDiikuti,
        kurasiLomba,
        pemetaanJurusan: {
          pilihan1Jurusan: pilihan1Jurusan.trim() || 'Belum ditentukan',
          pilihan1Kampus: pilihan1Kampus.trim() || '-',
          pilihan2Jurusan: pilihan2Jurusan.trim() || 'Belum ditentukan',
          pilihan2Kampus: pilihan2Kampus.trim() || '-',
          evaluasiPeluang:
            evaluasiPeluang.trim() || 'Akan dievaluasi pada sesi berikutnya.',
        },
        fotos: fotos.length > 0 ? fotos : undefined,
      },
      initialPost?.id
    );

    if (mode === 'create') {
      resetForCreate(studentId);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    }
  };

  const togglePanel = (panel: Exclude<ExtraPanel, null>) => {
    setActivePanel((prev) => (prev === panel ? null : panel));
  };

  const categories = [
    {
      id: 1 as const,
      shortLabel: '1. Emosional & Mental',
      title: '1. Kondisi Emosional dan Kesehatan Mental',
      filled: countFilled(['tingkatStresKelelahan', 'rinduRumah', 'moodDominan']),
    },
    {
      id: 2 as const,
      shortLabel: '2. Sosial & Asrama',
      title: '2. Dinamika Sosial dan Lingkungan Asrama',
      filled: countFilled([
        'hubunganTemanSekamar',
        'kenyamananBerinteraksi',
        'hubunganPembinaMusyrif',
      ]),
    },
    {
      id: 3 as const,
      shortLabel: '3. Akademik & Waktu',
      title: '3. Perkembangan Akademik dan Manajemen Waktu',
      filled: countFilled([
        'kendalaBelajarMandiri',
        'keseimbanganIstirahatBelajar',
        'targetMotivasiBelajar',
      ]),
    },
    {
      id: 4 as const,
      shortLabel: '4. Fisik & Kebutuhan',
      title: '4. Kesehatan Fisik dan Kebutuhan Dasar',
      filled: countFilled([
        'kualitasDurasiTidur',
        'polaMakanKesehatan',
        'kebutuhanLogistikPribadi',
      ]),
    },
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[3px] border border-[#DDDFE2] overflow-hidden"
    >
      {/* Classic Facebook Header Bar */}
      <div className="px-3.5 py-2 bg-[#F6F7F9] border-b border-[#E5E5E5] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D2129]">
          <Edit3 className="w-3.5 h-3.5 text-[#4267B2]" />
          <span>
            {mode === 'edit'
              ? 'Edit Catatan Pembinaan'
              : 'Buat Catatan Pembinaan Langsung'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {mode === 'edit' && (
            <select
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              aria-label="Pilih murid"
              className="h-7 px-2 rounded-[2px] border border-[#DDDFE2] bg-white text-xs text-[#1D2129]"
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.statusBulanIni === 'sudah_dibina'
                    ? '🟢'
                    : s.statusBulanIni === 'terjadwal'
                    ? '🟡'
                    : '🔴'}{' '}
                  {s.name} ({s.kelas})
                </option>
              ))}
            </select>
          )}
          <input
            type="date"
            value={tanggalSesi}
            onChange={(e) => setTanggalSesi(e.target.value)}
            aria-label="Tanggal sesi"
            className="h-7 px-2 rounded-[2px] border border-[#DDDFE2] bg-white text-xs font-mono-num text-[#1D2129]"
          />
        </div>
      </div>

      {/* Inline Direct Typing Body */}
      <div className="p-3.5 space-y-3">
        {errorMsg && (
          <div className="p-2.5 rounded-[2px] bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#B91C1C]">
            {errorMsg}
          </div>
        )}

        {savedNotice && (
          <div className="p-2.5 rounded-[2px] bg-[#DCFCE7] border border-[#86EFAC] text-xs font-medium text-[#166534]">
            Catatan pembinaan berhasil diposting ke Timeline.
          </div>
        )}

        {/* Top Direct Input Row (Classic Facebook Composer) */}
        <div className="flex items-start gap-2.5">
          <Avatar
            src={activeStudent ? activeStudent.avatarUrl : advisorAvatar}
            name={activeStudent ? activeStudent.name : advisorName}
            size="md"
            shape="square"
          />
          <div className="flex-1 min-w-0 space-y-2">
            <textarea
              rows={2}
              value={progresBelajar}
              onChange={(e) => setProgresBelajar(e.target.value)}
              placeholder={`Ketik langsung catatan pembinaan atau progres ${
                activeStudent ? activeStudent.name : 'murid'
              } di sini...`}
              className="w-full p-2.5 rounded-[2px] border border-[#DDDFE2] text-sm text-[#1D2129] placeholder:text-[#90949C] focus:border-[#3B5998] focus:outline-none resize-y"
            />
            <input
              type="text"
              value={kendalaSolusi}
              onChange={(e) => setKendalaSolusi(e.target.value)}
              placeholder="Ringkasan kendala & solusi disepakati (opsional)..."
              className="w-full h-8 px-2.5 rounded-[2px] border border-[#DDDFE2] text-xs text-[#1D2129] placeholder:text-[#90949C] focus:border-[#3B5998] focus:outline-none"
            />
          </div>
        </div>

        {/* 4 Structured Info Pembinaan Murid Sections (Inline, No Popup) */}
        <div className="border border-[#DDDFE2] rounded-[3px] bg-[#FAFBFD] overflow-hidden">
          <div className="px-3 py-2 bg-[#F6F7F9] border-b border-[#E5E5E5] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#365899]">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Info Kondisi &amp; Pembinaan Murid</span>
            </div>

            <div className="flex flex-wrap items-center gap-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-2 py-1 rounded-[2px] text-[11px] font-semibold transition-colors whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-[#3B5998] text-white'
                      : 'bg-white border border-[#DDDFE2] text-[#365899] hover:bg-[#EBEDF0]'
                  }`}
                >
                  {cat.shortLabel}
                  {cat.filled > 0 ? ` (${cat.filled}/3)` : ''}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-2 py-1 rounded-[2px] text-[11px] font-semibold transition-colors whitespace-nowrap ${
                  activeCategory === 'all'
                    ? 'bg-[#1D2129] text-white'
                    : 'bg-white border border-[#DDDFE2] text-[#4B4F56] hover:bg-[#EBEDF0]'
                }`}
              >
                Semua
              </button>
            </div>
          </div>

          <div className="p-3 space-y-4">
            {(activeCategory === 1 || activeCategory === 'all') && (
              <div className="space-y-2.5">
                <h4 className="font-display font-bold text-xs text-[#365899]">
                  1. Kondisi Emosional dan Kesehatan Mental
                </h4>
                <AssessmentField
                  label="Tingkat stres dan kelelahan"
                  hint="Tanyakan apakah mereka merasa terbebani dengan padatnya jadwal asrama atau tugas sekolah."
                  value={aspek.tingkatStresKelelahan}
                  onChange={(v) => updateAspekField('tingkatStresKelelahan', v)}
                />
                <AssessmentField
                  label="Perasaan rindu rumah (homesickness)"
                  hint="Gali apakah rasa rindu keluarga masih wajar atau sudah mulai mengganggu aktivitas harian dan fokus belajar mereka."
                  value={aspek.rinduRumah}
                  onChange={(v) => updateAspekField('rinduRumah', v)}
                />
                <AssessmentField
                  label="Suasana hati (mood) dominan"
                  hint="Cari tahu apa hal yang paling membuat mereka senang dan apa yang paling membuat mereka cemas dalam sebulan terakhir."
                  value={aspek.moodDominan}
                  onChange={(v) => updateAspekField('moodDominan', v)}
                />
              </div>
            )}

            {(activeCategory === 2 || activeCategory === 'all') && (
              <div
                className={`space-y-2.5 ${
                  activeCategory === 'all' ? 'pt-3 border-t border-[#E5E5E5]' : ''
                }`}
              >
                <h4 className="font-display font-bold text-xs text-[#365899]">
                  2. Dinamika Sosial dan Lingkungan Asrama
                </h4>
                <AssessmentField
                  label="Hubungan dengan teman sekamar"
                  hint="Pastikan tidak ada konflik terpendam, ketidaksesuaian kebiasaan, atau perundungan (bullying) di dalam kamar maupun lingkungan asrama."
                  value={aspek.hubunganTemanSekamar}
                  onChange={(v) => updateAspekField('hubunganTemanSekamar', v)}
                />
                <AssessmentField
                  label="Kenyamanan berinteraksi"
                  hint="Tanyakan apakah mereka memiliki teman dekat untuk bercerita dan merasa diterima di lingkungan pergaulan asrama."
                  value={aspek.kenyamananBerinteraksi}
                  onChange={(v) => updateAspekField('kenyamananBerinteraksi', v)}
                />
                <AssessmentField
                  label="Hubungan dengan pembina atau musyrif"
                  hint="Evaluasi apakah mereka merasa nyaman dan aman untuk meminta bantuan kepada pengurus asrama saat menghadapi masalah."
                  value={aspek.hubunganPembinaMusyrif}
                  onChange={(v) => updateAspekField('hubunganPembinaMusyrif', v)}
                />
              </div>
            )}

            {(activeCategory === 3 || activeCategory === 'all') && (
              <div
                className={`space-y-2.5 ${
                  activeCategory === 'all' ? 'pt-3 border-t border-[#E5E5E5]' : ''
                }`}
              >
                <h4 className="font-display font-bold text-xs text-[#365899]">
                  3. Perkembangan Akademik dan Manajemen Waktu
                </h4>
                <AssessmentField
                  label="Kendala belajar mandiri"
                  hint="Identifikasi mata pelajaran yang dirasa sulit dan apakah jam belajar malam di asrama sudah berjalan efektif."
                  value={aspek.kendalaBelajarMandiri}
                  onChange={(v) => updateAspekField('kendalaBelajarMandiri', v)}
                />
                <AssessmentField
                  label="Keseimbangan waktu istirahat dan belajar"
                  hint="Tanyakan apakah mereka kesulitan membagi waktu antara tugas sekolah, kegiatan wajib asrama, dan waktu luang."
                  value={aspek.keseimbanganIstirahatBelajar}
                  onChange={(v) => updateAspekField('keseimbanganIstirahatBelajar', v)}
                />
                <AssessmentField
                  label="Target dan motivasi belajar"
                  hint="Gali apakah motivasi belajar mereka masih terjaga atau sedang mengalami penurunan (burnout)."
                  value={aspek.targetMotivasiBelajar}
                  onChange={(v) => updateAspekField('targetMotivasiBelajar', v)}
                />
              </div>
            )}

            {(activeCategory === 4 || activeCategory === 'all') && (
              <div
                className={`space-y-2.5 ${
                  activeCategory === 'all' ? 'pt-3 border-t border-[#E5E5E5]' : ''
                }`}
              >
                <h4 className="font-display font-bold text-xs text-[#365899]">
                  4. Kesehatan Fisik dan Kebutuhan Dasar
                </h4>
                <AssessmentField
                  label="Kualitas dan durasi tidur"
                  hint="Pastikan mereka mendapatkan waktu tidur yang cukup serta tidak sering begadang karena tugas atau bermain gawai."
                  value={aspek.kualitasDurasiTidur}
                  onChange={(v) => updateAspekField('kualitasDurasiTidur', v)}
                />
                <AssessmentField
                  label="Pola makan dan kondisi kesehatan"
                  hint="Tanyakan apakah mereka cocok dengan menu makanan asrama, memiliki nafsu makan yang baik, atau mengalami keluhan fisik ringan yang sering berulang."
                  value={aspek.polaMakanKesehatan}
                  onChange={(v) => updateAspekField('polaMakanKesehatan', v)}
                />
                <AssessmentField
                  label="Kebutuhan logistik pribadi"
                  hint="Cek apakah perlengkapan harian, seragam, atau kebutuhan mendasar lainnya masih mencukupi agar mereka bisa beraktivitas dengan nyaman."
                  value={aspek.kebutuhanLogistikPribadi}
                  onChange={(v) => updateAspekField('kebutuhanLogistikPribadi', v)}
                />
              </div>
            )}
          </div>
        </div>

        {/* Inline Expandable Sub-Panels (Rencana Aksi, Jurusan, Foto) */}
        {activePanel === 'aksi' && (
          <div className="p-3 rounded-[3px] border border-[#DDDFE2] bg-[#FAFBFD] space-y-2.5">
            <h4 className="font-display font-bold text-xs text-[#365899]">
              Rencana Aksi Bulan Depan (Checklist)
            </h4>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newActionText}
                onChange={(e) => setNewActionText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddAction();
                  }
                }}
                placeholder="Contoh: Selesaikan 4 paket latihan Penalaran Kuantitatif..."
                className="flex-1 h-8 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-xs focus:border-[#3B5998] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddAction}
                className="h-8 px-3 rounded-[2px] bg-[#E7F3FF] text-[#365899] hover:bg-[#D8EBFF] text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah</span>
              </button>
            </div>
            {rencanaAksi.length > 0 && (
              <ul className="space-y-1">
                {rencanaAksi.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 text-xs bg-white px-2.5 py-1.5 rounded-[2px] border border-[#E5E5E5]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setRencanaAksi((prev) =>
                          prev.map((a) =>
                            a.id === item.id ? { ...a, completed: !a.completed } : a
                          )
                        )
                      }
                      className="flex items-center gap-2 text-left min-w-0"
                    >
                      {item.completed ? (
                        <CheckSquare className="w-3.5 h-3.5 text-[#365899] shrink-0" />
                      ) : (
                        <Square className="w-3.5 h-3.5 text-[#606770] shrink-0" />
                      )}
                      <span className="truncate text-[#1D2129]">{item.text}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRencanaAksi((prev) => prev.filter((a) => a.id !== item.id))
                      }
                      className="text-[#606770] hover:text-[#DC2626] shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {activePanel === 'jurusan' && (
          <div className="p-3 rounded-[3px] border border-[#BBF7D0] bg-[#F0FDF4] space-y-2.5">
            <h4 className="font-display font-bold text-xs text-[#166534]">
              Pemetaan Jurusan Kuliah (Pilihan 1 &amp; 2)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="space-y-1.5">
                <input
                  type="text"
                  value={pilihan1Jurusan}
                  onChange={(e) => setPilihan1Jurusan(e.target.value)}
                  placeholder="Jurusan Pilihan 1"
                  className="w-full h-8 px-2.5 rounded-[2px] border border-[#BBF7D0] bg-white text-xs"
                />
                <input
                  type="text"
                  value={pilihan1Kampus}
                  onChange={(e) => setPilihan1Kampus(e.target.value)}
                  placeholder="Kampus Pilihan 1 (mis: ITB)"
                  className="w-full h-8 px-2.5 rounded-[2px] border border-[#BBF7D0] bg-white text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <input
                  type="text"
                  value={pilihan2Jurusan}
                  onChange={(e) => setPilihan2Jurusan(e.target.value)}
                  placeholder="Jurusan Pilihan 2"
                  className="w-full h-8 px-2.5 rounded-[2px] border border-[#BBF7D0] bg-white text-xs"
                />
                <input
                  type="text"
                  value={pilihan2Kampus}
                  onChange={(e) => setPilihan2Kampus(e.target.value)}
                  placeholder="Kampus Pilihan 2 (mis: UI)"
                  className="w-full h-8 px-2.5 rounded-[2px] border border-[#BBF7D0] bg-white text-xs"
                />
              </div>
            </div>
            <textarea
              rows={2}
              value={evaluasiPeluang}
              onChange={(e) => setEvaluasiPeluang(e.target.value)}
              placeholder="Evaluasi peluang SNBP / SNBT / portofolio..."
              className="w-full p-2 rounded-[2px] border border-[#BBF7D0] bg-white text-xs"
            />
          </div>
        )}

        {activePanel === 'foto' && (
          <div className="p-3 rounded-[3px] border border-[#DDDFE2] bg-[#FAFBFD] space-y-2.5">
            <h4 className="font-display font-bold text-xs text-[#365899]">
              Lampiran Foto Sesi (Upload atau Link Foto)
            </h4>
            <input
              type="text"
              value={fotoCaptionInput}
              onChange={(e) => setFotoCaptionInput(e.target.value)}
              placeholder="Keterangan foto (opsional)..."
              className="w-full h-8 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-xs"
            />
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="h-8 px-3 rounded-[2px] bg-[#E7F3FF] text-[#365899] hover:bg-[#D8EBFF] text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap">
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Gambar</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUploadPhotoFiles}
                  className="hidden"
                />
              </label>
              <input
                type="url"
                value={fotoUrlInput}
                onChange={(e) => setFotoUrlInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddPhotoFromUrl();
                  }
                }}
                placeholder="Atau tempel link / URL foto (https://...)"
                className="flex-1 h-8 px-2.5 rounded-[2px] border border-[#DDDFE2] bg-white text-xs"
              />
              <button
                type="button"
                onClick={handleAddPhotoFromUrl}
                disabled={!fotoUrlInput.trim()}
                className="h-8 px-3 rounded-[2px] bg-white border border-[#DDDFE2] hover:bg-[#F5F6F7] disabled:opacity-50 text-xs font-semibold text-[#1D2129] inline-flex items-center justify-center gap-1 shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Link</span>
              </button>
            </div>
            {fotos.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {fotos.map((foto) => (
                  <div
                    key={foto.id}
                    className="relative rounded-[2px] border border-[#DDDFE2] overflow-hidden bg-white"
                  >
                    <img
                      src={foto.url}
                      alt={foto.caption || 'Lampiran foto pembinaan'}
                      referrerPolicy="no-referrer"
                      className="w-full h-20 object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setFotos((prev) => prev.filter((item) => item.id !== foto.id))
                      }
                      aria-label="Hapus foto"
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/65 hover:bg-[#DC2626] text-white flex items-center justify-center"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                    {foto.caption && (
                      <p className="px-1.5 py-1 text-[10px] text-[#4B4F56] truncate">
                        {foto.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Classic Facebook Footer Action Toolbar */}
      <div className="px-3.5 py-2 bg-[#F6F7F9] border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => togglePanel('aksi')}
            className={`px-2 py-1 rounded-[2px] text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
              activePanel === 'aksi' || rencanaAksi.length > 0
                ? 'bg-[#E7F3FF] text-[#365899] border border-[#BFDBFE]'
                : 'text-[#4B4F56] hover:bg-[#EBEDF0]'
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            <span>Rencana Aksi{rencanaAksi.length ? ` (${rencanaAksi.length})` : ''}</span>
          </button>

          <button
            type="button"
            onClick={() => togglePanel('jurusan')}
            className={`px-2 py-1 rounded-[2px] text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
              activePanel === 'jurusan'
                ? 'bg-[#F0FDF4] text-[#166534] border border-[#BBF7D0]'
                : 'text-[#4B4F56] hover:bg-[#EBEDF0]'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Jurusan</span>
          </button>

          <button
            type="button"
            onClick={() => togglePanel('foto')}
            className={`px-2 py-1 rounded-[2px] text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
              activePanel === 'foto' || fotos.length > 0
                ? 'bg-[#E7F3FF] text-[#365899] border border-[#BFDBFE]'
                : 'text-[#4B4F56] hover:bg-[#EBEDF0]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Foto{fotos.length ? ` (${fotos.length})` : ''}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0 ml-auto">
          {mode === 'edit' && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1 rounded-[2px] bg-white hover:bg-[#EBEDF0] border border-[#DDDFE2] text-xs font-semibold text-[#4B4F56]"
            >
              Batal
            </button>
          )}
          <button
            type="submit"
            className="px-4 py-1 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] text-white border border-[#29487D] text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{mode === 'edit' ? 'Simpan Perubahan' : 'Posting'}</span>
          </button>
        </div>
      </div>
    </form>
  );
};

interface AssessmentFieldProps {
  label: string;
  hint: string;
  value: string;
  onChange: (value: string) => void;
}

const AssessmentField: React.FC<AssessmentFieldProps> = ({
  label,
  hint,
  value,
  onChange,
}) => (
  <div className="bg-white p-2.5 rounded-[2px] border border-[#E5E5E5] space-y-1">
    <label className="block text-xs font-bold text-[#1D2129]">{label}</label>
    <p className="text-[11px] text-[#606770] leading-snug">{hint}</p>
    <textarea
      rows={2}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={`Catat hasil tanya jawab ${label.toLowerCase()}...`}
      className="w-full p-2 rounded-[2px] border border-[#DDDFE2] text-xs text-[#1D2129] placeholder:text-[#90949C] focus:border-[#3B5998] focus:outline-none resize-y"
    />
  </div>
);
