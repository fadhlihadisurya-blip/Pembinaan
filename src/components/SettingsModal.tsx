import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Edit3,
  FileSpreadsheet,
  Plus,
  Settings,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { CoachingStatus, Student } from '../types';
import { createDefaultStudentDetails } from '../utils/studentDetails';

interface ParsedExcelStudent {
  name: string;
  minatBidang: string;
  targetUtama: string;
}

function parseExcelTableText(rawText: string): ParsedExcelStudent[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length === 0) return [];

  const hasTabs = lines.some((l) => l.includes('\t'));
  const delimiter = hasTabs ? '\t' : lines.some((l) => l.includes(';')) ? ';' : null;

  let rows = lines.map((line) => {
    if (delimiter) {
      return line.split(delimiter).map((cell) => cell.trim());
    }
    return [line];
  });

  // Skip header row if detected
  const firstRow = rows[0];
  if (firstRow) {
    const col0 = (firstRow[0] || '').toLowerCase();
    const col1 = (firstRow[1] || '').toLowerCase();
    const headerPattern = /^(no|no\.|nomor|nama|nama lengkap|nama murid|nama siswa|murid|siswa)$/;
    if (headerPattern.test(col0) || headerPattern.test(col1)) {
      rows = rows.slice(1);
    }
  }

  if (rows.length === 0) return [];

  // Detect if first column is purely row numbering (e.g., 1, 2, 3...)
  const hasLeadingNumberCol =
    rows[0].length >= 2 &&
    rows.every((r) => /^\d+\.?$/.test((r[0] || '').trim()));

  const results: ParsedExcelStudent[] = [];
  for (const row of rows) {
    const offset = hasLeadingNumberCol ? 1 : 0;
    const name = (row[offset] || '').trim();
    if (!name) continue;
    const minatBidang = (row[offset + 1] || '').trim() || 'Akademik Umum';
    const targetUtama = (row[offset + 2] || '').trim() || 'Belum ditentukan';
    results.push({ name, minatBidang, targetUtama });
  }

  return results;
}

export interface SettingsPayload {
  advisorName: string;
  advisorTitle: string;
  advisorClass: string;
  advisorBio: string;
  activePeriodLabel: string;
  classes: string[];
  students: Student[];
}

interface SettingsModalProps {
  isOpen: boolean;
  advisorName: string;
  advisorTitle: string;
  advisorClass: string;
  advisorBio: string;
  activePeriodLabel: string;
  classes: string[];
  students: Student[];
  onClose: () => void;
  onSave: (payload: SettingsPayload) => void;
}

type SettingsTab = 'guru' | 'kelas';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  advisorName,
  advisorTitle,
  advisorClass,
  advisorBio,
  activePeriodLabel,
  classes,
  students,
  onClose,
  onSave,
}) => {
  const [tab, setTab] = useState<SettingsTab>('guru');

  // Guru info state
  const [draftName, setDraftName] = useState(advisorName);
  const [draftTitle, setDraftTitle] = useState(advisorTitle);
  const [draftAdvisorClass, setDraftAdvisorClass] = useState(advisorClass);
  const [draftBio, setDraftBio] = useState(advisorBio);
  const [draftPeriod, setDraftPeriod] = useState(activePeriodLabel);

  // Class & Student management state
  const [draftClasses, setDraftClasses] = useState<string[]>(classes);
  const [draftStudents, setDraftStudents] = useState<Student[]>(students);
  const [newClassName, setNewClassName] = useState('');
  const [editingClassIndex, setEditingClassIndex] = useState<number | null>(null);
  const [editingClassValue, setEditingClassValue] = useState('');
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('SEMUA');

  // Quick add student inside Manajemen Kelas
  const [addStudentMode, setAddStudentMode] = useState<'excel' | 'manual'>('excel');
  const [newStudentClass, setNewStudentClass] = useState(classes[0] || 'XII IPA 1');
  const [excelPasteText, setExcelPasteText] = useState('');
  const [importNotice, setImportNotice] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentMinat, setNewStudentMinat] = useState('');
  const [newStudentTarget, setNewStudentTarget] = useState('');

  const [confirmDeleteClass, setConfirmDeleteClass] = useState<string | null>(null);
  const [confirmDeleteStudentId, setConfirmDeleteStudentId] = useState<string | null>(
    null
  );
  const [errorMsg, setErrorMsg] = useState('');

  const parsedExcelStudents = useMemo(
    () => parseExcelTableText(excelPasteText),
    [excelPasteText]
  );

  useEffect(() => {
    if (!isOpen) return;
    setTab('guru');
    setDraftName(advisorName);
    setDraftTitle(advisorTitle);
    setDraftAdvisorClass(advisorClass);
    setDraftBio(advisorBio);
    setDraftPeriod(activePeriodLabel);

    const uniqueClasses = Array.from(
      new Set([...classes, ...students.map((s) => s.kelas).filter(Boolean)])
    );
    setDraftClasses(uniqueClasses);
    setDraftStudents(students);
    setNewClassName('');
    setEditingClassIndex(null);
    setEditingClassValue('');
    setSelectedClassFilter('SEMUA');
    setAddStudentMode('excel');
    setNewStudentClass(uniqueClasses[0] || 'XII IPA 1');
    setExcelPasteText('');
    setImportNotice('');
    setNewStudentName('');
    setNewStudentMinat('');
    setNewStudentTarget('');
    setConfirmDeleteClass(null);
    setConfirmDeleteStudentId(null);
    setErrorMsg('');
  }, [
    isOpen,
    advisorName,
    advisorTitle,
    advisorClass,
    advisorBio,
    activePeriodLabel,
    classes,
    students,
  ]);

  if (!isOpen) return null;

  const handleAddClass = () => {
    const trimmed = newClassName.trim();
    if (!trimmed) return;
    if (draftClasses.some((c) => c.toLowerCase() === trimmed.toLowerCase())) {
      setErrorMsg(`Kelas "${trimmed}" sudah ada.`);
      return;
    }
    setErrorMsg('');
    setDraftClasses((prev) => [...prev, trimmed]);
    setNewStudentClass(trimmed);
    setNewClassName('');
  };

  const handleSaveRenameClass = (index: number) => {
    const oldName = draftClasses[index];
    const trimmed = editingClassValue.trim();
    if (!trimmed) return;
    if (
      trimmed.toLowerCase() !== oldName.toLowerCase() &&
      draftClasses.some((c) => c.toLowerCase() === trimmed.toLowerCase())
    ) {
      setErrorMsg(`Kelas "${trimmed}" sudah ada.`);
      return;
    }
    setErrorMsg('');
    setDraftClasses((prev) => prev.map((c, i) => (i === index ? trimmed : c)));
    setDraftStudents((prev) =>
      prev.map((s) => (s.kelas === oldName ? { ...s, kelas: trimmed } : s))
    );
    if (selectedClassFilter === oldName) {
      setSelectedClassFilter(trimmed);
    }
    if (newStudentClass === oldName) {
      setNewStudentClass(trimmed);
    }
    setEditingClassIndex(null);
    setEditingClassValue('');
  };

  const handleRequestDeleteClass = (className: string) => {
    const assignedCount = draftStudents.filter((s) => s.kelas === className).length;
    if (assignedCount > 0) {
      setConfirmDeleteClass(null);
      setErrorMsg(
        `Pindahkan ${assignedCount} murid dari kelas "${className}" terlebih dahulu sebelum menghapus kelas.`
      );
      return;
    }
    setErrorMsg('');
    setConfirmDeleteClass(className);
  };

  const handleConfirmDeleteClass = (className: string) => {
    const assignedCount = draftStudents.filter((s) => s.kelas === className).length;
    if (assignedCount > 0) {
      setConfirmDeleteClass(null);
      setErrorMsg(
        `Pindahkan ${assignedCount} murid dari kelas "${className}" terlebih dahulu sebelum menghapus kelas.`
      );
      return;
    }
    setErrorMsg('');
    setConfirmDeleteClass(null);
    const nextClasses = draftClasses.filter((c) => c !== className);
    setDraftClasses(nextClasses);
    if (selectedClassFilter === className) {
      setSelectedClassFilter('SEMUA');
    }
    if (newStudentClass === className) {
      setNewStudentClass(nextClasses[0] || '');
    }
  };

  const handleAddStudentInSettings = () => {
    const trimmedName = newStudentName.trim();
    if (!trimmedName) return;
    const assignedClass = newStudentClass.trim() || draftClasses[0] || 'XII IPA 1';
    if (!draftClasses.includes(assignedClass)) {
      setDraftClasses((prev) => [...prev, assignedClass]);
    }
    const newStudent: Student = {
      id: `std-${Date.now()}`,
      name: trimmedName,
      kelas: assignedClass,
      avatarUrl: '',
      coverUrl: '/src/assets/images/cover_academic_campus_1795793499129.jpg',
      minatBidang: newStudentMinat.trim() || 'Akademik Umum',
      targetUtama: newStudentTarget.trim() || 'Belum ditentukan',
      statusBulanIni: 'belum_dibina' as CoachingStatus,
      details: createDefaultStudentDetails({
        name: trimmedName,
        minatBidang: newStudentMinat.trim() || 'Akademik Umum',
        targetUtama: newStudentTarget.trim() || 'Belum ditentukan',
      }),
    };
    setDraftStudents((prev) => [...prev, newStudent]);
    setNewStudentName('');
    setNewStudentMinat('');
    setNewStudentTarget('');
    setImportNotice(`1 murid ditambahkan ke kelas ${assignedClass}.`);
    setErrorMsg('');
  };

  const handleImportExcelStudents = () => {
    if (parsedExcelStudents.length === 0) return;
    const assignedClass = newStudentClass.trim() || draftClasses[0] || 'XII IPA 1';
    if (!draftClasses.includes(assignedClass)) {
      setDraftClasses((prev) => [...prev, assignedClass]);
    }
    const baseTime = Date.now();
    const addedStudents: Student[] = parsedExcelStudents.map((row, idx) => ({
      id: `std-${baseTime}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
      name: row.name,
      kelas: assignedClass,
      avatarUrl: '',
      coverUrl: '/src/assets/images/cover_academic_campus_1795793499129.jpg',
      minatBidang: row.minatBidang,
      targetUtama: row.targetUtama,
      statusBulanIni: 'belum_dibina' as CoachingStatus,
      details: createDefaultStudentDetails({
        name: row.name,
        minatBidang: row.minatBidang,
        targetUtama: row.targetUtama,
      }),
    }));

    setDraftStudents((prev) => [...prev, ...addedStudents]);
    setExcelPasteText('');
    setSelectedClassFilter(assignedClass);
    setImportNotice(
      `${addedStudents.length} murid berhasil ditambahkan ke kelas ${assignedClass}. Klik "Simpan Pengaturan" untuk menyimpan.`
    );
    setErrorMsg('');
  };

  const handleChangeStudentClass = (studentId: string, nextClass: string) => {
    setDraftStudents((prev) =>
      prev.map((s) => (s.id === studentId ? { ...s, kelas: nextClass } : s))
    );
  };

  const handleRemoveStudent = (studentId: string) => {
    if (draftStudents.length <= 1) {
      setErrorMsg('Minimal harus ada 1 murid dalam daftar bimbingan.');
      return;
    }
    setDraftStudents((prev) => prev.filter((s) => s.id !== studentId));
    setConfirmDeleteStudentId(null);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftName.trim()) {
      setTab('guru');
      setErrorMsg('Nama Guru wajib diisi.');
      return;
    }
    onSave({
      advisorName: draftName.trim(),
      advisorTitle: draftTitle.trim() || 'Guru Pembina Akademik (BPA)',
      advisorClass:
        draftAdvisorClass.trim() ||
        (draftClasses.length > 0 ? draftClasses.join(', ') : 'Kelas XII'),
      advisorBio: draftBio.trim(),
      activePeriodLabel: draftPeriod.trim() || 'November 2026',
      classes: draftClasses,
      students: draftStudents,
    });
    onClose();
  };

  const filteredStudents =
    selectedClassFilter === 'SEMUA'
      ? draftStudents
      : draftStudents.filter((s) => s.kelas === selectedClassFilter);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-5 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="bg-white rounded-[3px] border border-[#DDDFE2] shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Classic Facebook Modal Header */}
        <div className="px-4 py-3 bg-[#3B5998] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            <h2 id="settings-modal-title" className="font-display font-bold text-sm sm:text-base">
              Settings · Info Guru &amp; Manajemen Kelas
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup settings"
            className="w-7 h-7 rounded-[2px] bg-[#29487D] hover:bg-[#1D3560] flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Sub-tab Switcher */}
        <div className="bg-[#F6F7F9] border-b border-[#DDDFE2] px-4 flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              setTab('guru');
              setErrorMsg('');
            }}
            className={`px-3.5 py-2.5 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-colors ${
              tab === 'guru'
                ? 'border-[#3B5998] text-[#1D2129] bg-white'
                : 'border-transparent text-[#365899] hover:bg-[#EBEDF0]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Nama &amp; Info Guru</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('kelas');
              setErrorMsg('');
            }}
            className={`px-3.5 py-2.5 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-colors ${
              tab === 'kelas'
                ? 'border-[#3B5998] text-[#1D2129] bg-white'
                : 'border-transparent text-[#365899] hover:bg-[#EBEDF0]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Manajemen Kelas ({draftClasses.length})</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {errorMsg && (
            <div className="p-2.5 rounded-[3px] bg-[#FEF2F2] border border-[#FECACA] text-xs font-medium text-[#B91C1C]">
              {errorMsg}
            </div>
          )}

          {tab === 'guru' ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
                    Nama Guru
                  </label>
                  <input
                    type="text"
                    required
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="Mis: Ibu Dian Wijaya, M.Pd."
                    className="w-full h-9 px-3 rounded-[2px] border border-[#CCD0D5] text-sm text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
                    Kelas yang Diampu / Dibina
                  </label>
                  <input
                    type="text"
                    value={draftAdvisorClass}
                    onChange={(e) => setDraftAdvisorClass(e.target.value)}
                    placeholder="Mis: Kelas XII (IPA & IPS)"
                    className="w-full h-9 px-3 rounded-[2px] border border-[#CCD0D5] text-sm text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
                    Jabatan / Peran Guru
                  </label>
                  <input
                    type="text"
                    value={draftTitle}
                    onChange={(e) => setDraftTitle(e.target.value)}
                    placeholder="Guru Pembina Akademik (BPA)"
                    className="w-full h-9 px-3 rounded-[2px] border border-[#CCD0D5] text-sm text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
                    Periode Pembinaan Aktif
                  </label>
                  <input
                    type="text"
                    value={draftPeriod}
                    onChange={(e) => setDraftPeriod(e.target.value)}
                    placeholder="November 2026"
                    className="w-full h-9 px-3 rounded-[2px] border border-[#CCD0D5] text-sm text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B4F56] mb-1">
                  Info Guru (Tampil pada Kartu Info Guru)
                </label>
                <textarea
                  rows={3}
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                  placeholder="Tuliskan deskripsi singkat tugas pembinaan, fokus bimbingan, atau jadwal konsultasi..."
                  className="w-full p-3 rounded-[2px] border border-[#CCD0D5] text-sm text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Section A: Kelola Daftar Kelas */}
              <div className="space-y-2.5">
                <h3 className="font-display font-bold text-xs text-[#1D2129] uppercase tracking-wide">
                  Daftar Kelas Binaan
                </h3>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddClass();
                      }
                    }}
                    placeholder="Nama kelas baru (mis: XII IPA 3)"
                    className="flex-1 h-9 px-3 rounded-[2px] border border-[#CCD0D5] text-xs sm:text-sm focus:border-[#3B5998] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddClass}
                    disabled={!newClassName.trim()}
                    className="h-9 px-3 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1 shrink-0 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Kelas</span>
                  </button>
                </div>

                <ul className="divide-y divide-[#E9EAED] border border-[#DDDFE2] rounded-[3px] bg-white">
                  {draftClasses.map((cls, idx) => {
                    const count = draftStudents.filter((s) => s.kelas === cls).length;
                    const isEditing = editingClassIndex === idx;
                    return (
                      <li
                        key={`${cls}-${idx}`}
                        className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
                      >
                        {isEditing ? (
                          <div className="flex items-center gap-2 flex-1">
                            <input
                              type="text"
                              value={editingClassValue}
                              onChange={(e) => setEditingClassValue(e.target.value)}
                              className="h-7 px-2 rounded-[2px] border border-[#3B5998] text-xs flex-1 focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleSaveRenameClass(idx)}
                              className="px-2.5 py-1 rounded-[2px] bg-[#16A34A] text-white font-semibold flex items-center gap-1"
                            >
                              <Check className="w-3 h-3" />
                              <span>Simpan</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingClassIndex(null)}
                              className="px-2 py-1 rounded-[2px] bg-[#F5F6F7] border border-[#DDDFE2] text-[#4B4F56]"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <>
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="font-bold text-[#1D2129]">{cls}</span>
                              <span className="text-[#606770] font-mono-num">
                                · {count} murid
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {confirmDeleteClass === cls ? (
                                <>
                                  <span className="text-[11px] font-semibold text-[#B91C1C]">
                                    Hapus kelas?
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmDeleteClass(cls)}
                                    className="px-2 py-1 rounded-[2px] bg-[#DC2626] hover:bg-[#B91C1C] text-white text-[11px] font-semibold"
                                  >
                                    Ya, Hapus
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteClass(null)}
                                    className="px-2 py-1 rounded-[2px] bg-[#F5F6F7] border border-[#DDDFE2] text-[#4B4F56] text-[11px] font-semibold"
                                  >
                                    Batal
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setConfirmDeleteClass(null);
                                      setEditingClassIndex(idx);
                                      setEditingClassValue(cls);
                                    }}
                                    className="px-2 py-1 rounded-[2px] text-[#365899] hover:bg-[#F5F6F7] font-semibold flex items-center gap-1"
                                  >
                                    <Edit3 className="w-3 h-3" />
                                    <span>Ubah</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleRequestDeleteClass(cls)}
                                    className="px-2 py-1 rounded-[2px] text-[#DC2626] hover:bg-[#FEF2F2] font-semibold flex items-center gap-1"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    <span>Hapus</span>
                                  </button>
                                </>
                              )}
                            </div>
                          </>
                        )}
                      </li>
                    );
                  })}
                  {draftClasses.length === 0 && (
                    <li className="px-3 py-3 text-xs text-[#606770] text-center">
                      Belum ada kelas terdaftar.
                    </li>
                  )}
                </ul>
              </div>

              {/* Section B: Tambah & Kelola Murid per Kelas */}
              <div className="space-y-2.5 pt-3 border-t border-[#E5E5E5]">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="font-display font-bold text-xs text-[#1D2129] uppercase tracking-wide">
                    Anggota Murid per Kelas ({draftStudents.length})
                  </h3>

                  <select
                    value={selectedClassFilter}
                    onChange={(e) => setSelectedClassFilter(e.target.value)}
                    className="h-7 px-2 rounded-[2px] border border-[#CCD0D5] bg-white text-xs text-[#1D2129]"
                  >
                    <option value="SEMUA">Semua Kelas</option>
                    {draftClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Tambah Murid ke Kelas (Copy Tabel Excel atau Input Satuan) */}
                <div className="p-3 rounded-[3px] bg-[#F6F7F9] border border-[#DDDFE2] space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="text-xs font-bold text-[#365899] flex items-center gap-1.5">
                      <UserPlus className="w-3.5 h-3.5" />
                      <span>Tambah Murid ke Kelas</span>
                    </p>

                    <div className="inline-flex rounded-[2px] border border-[#CCD0D5] bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setAddStudentMode('excel')}
                        className={`px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 transition-colors ${
                          addStudentMode === 'excel'
                            ? 'bg-[#3B5998] text-white'
                            : 'text-[#4B4F56] hover:bg-[#F5F6F7]'
                        }`}
                      >
                        <FileSpreadsheet className="w-3 h-3" />
                        <span>Copy dari Excel</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAddStudentMode('manual')}
                        className={`px-2.5 py-1 text-[11px] font-semibold border-l border-[#CCD0D5] transition-colors ${
                          addStudentMode === 'manual'
                            ? 'bg-[#3B5998] text-white'
                            : 'text-[#4B4F56] hover:bg-[#F5F6F7]'
                        }`}
                      >
                        Input Satuan
                      </button>
                    </div>
                  </div>

                  {/* Step 1: Pilih Kelas Tujuan */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                    <label className="text-xs font-semibold text-[#1D2129] shrink-0">
                      1. Pilih Kelas Tujuan:
                    </label>
                    <select
                      value={newStudentClass}
                      onChange={(e) => {
                        setNewStudentClass(e.target.value);
                        setImportNotice('');
                      }}
                      className="flex-1 h-8 px-2.5 rounded-[2px] border border-[#CCD0D5] bg-white text-xs font-semibold text-[#1D2129] focus:border-[#3B5998] focus:outline-none"
                    >
                      {draftClasses.map((cls) => (
                        <option key={cls} value={cls}>
                          {cls} ({draftStudents.filter((s) => s.kelas === cls).length} murid)
                        </option>
                      ))}
                    </select>
                  </div>

                  {importNotice && (
                    <div className="px-2.5 py-1.5 rounded-[2px] bg-[#DCFCE7] border border-[#86EFAC] text-[11px] font-medium text-[#166534]">
                      {importNotice}
                    </div>
                  )}

                  {addStudentMode === 'excel' ? (
                    <div className="space-y-2.5">
                      <div>
                        <label className="block text-xs font-semibold text-[#1D2129] mb-1">
                          2. Tempel (Paste) Tabel dari Excel / Google Sheets:
                        </label>
                        <p className="text-[11px] text-[#606770] mb-1.5">
                          Format kolom didukung: <strong>Nama</strong> saja,{' '}
                          <strong>Nama · Minat · Target</strong>, atau{' '}
                          <strong>No · Nama · Minat · Target</strong> (baris judul otomatis dilewati).
                        </p>
                        <textarea
                          rows={4}
                          value={excelPasteText}
                          onChange={(e) => {
                            setExcelPasteText(e.target.value);
                            setImportNotice('');
                          }}
                          placeholder={
                            'Tempel tabel Excel di sini (Ctrl+V / Cmd+V)...\nContoh:\nAlya Nurulita\tTeknik Kimia\tTeknik Kimia ITB\nBima Santoso\tEkonomi Bisnis\tManajemen UI'
                          }
                          className="w-full p-2.5 rounded-[2px] border border-[#CCD0D5] bg-white text-xs font-mono-num text-[#1D2129] placeholder:text-[#90949C] focus:border-[#3B5998] focus:outline-none"
                        />
                      </div>

                      {parsedExcelStudents.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-[11px] font-bold text-[#1D2129]">
                            Pratinjau Data ({parsedExcelStudents.length} murid siap ditambahkan ke{' '}
                            <span className="text-[#365899]">{newStudentClass}</span>):
                          </p>
                          <div className="max-h-36 overflow-y-auto border border-[#DDDFE2] rounded-[2px] bg-white">
                            <table className="w-full text-left border-collapse text-[11px]">
                              <thead className="bg-[#F5F6F7] border-b border-[#DDDFE2] text-[#4B4F56]">
                                <tr>
                                  <th className="px-2 py-1 font-semibold w-8">#</th>
                                  <th className="px-2 py-1 font-semibold">Nama Murid</th>
                                  <th className="px-2 py-1 font-semibold">Minat Bidang</th>
                                  <th className="px-2 py-1 font-semibold">Target Utama</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#E9EAED]">
                                {parsedExcelStudents.map((row, i) => (
                                  <tr key={`${row.name}-${i}`}>
                                    <td className="px-2 py-1 font-mono-num text-[#606770]">
                                      {i + 1}
                                    </td>
                                    <td className="px-2 py-1 font-semibold text-[#1D2129]">
                                      {row.name}
                                    </td>
                                    <td className="px-2 py-1 text-[#4B4F56]">
                                      {row.minatBidang}
                                    </td>
                                    <td className="px-2 py-1 text-[#15803D]">
                                      {row.targetUtama}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2">
                        {excelPasteText.trim() ? (
                          <button
                            type="button"
                            onClick={() => setExcelPasteText('')}
                            className="text-[11px] font-semibold text-[#606770] hover:text-[#DC2626]"
                          >
                            Bersihkan Teks
                          </button>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          onClick={handleImportExcelStudents}
                          disabled={parsedExcelStudents.length === 0 || draftClasses.length === 0}
                          className="px-3 py-1.5 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>
                            Tambahkan{' '}
                            {parsedExcelStudents.length > 0
                              ? `${parsedExcelStudents.length} `
                              : ''}
                            Murid ke {newStudentClass}
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={newStudentName}
                          onChange={(e) => setNewStudentName(e.target.value)}
                          placeholder="Nama Lengkap Murid"
                          className="h-8 px-2.5 rounded-[2px] border border-[#CCD0D5] bg-white text-xs focus:border-[#3B5998] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={newStudentMinat}
                          onChange={(e) => setNewStudentMinat(e.target.value)}
                          placeholder="Minat Bidang (mis: Informatika)"
                          className="h-8 px-2.5 rounded-[2px] border border-[#CCD0D5] bg-white text-xs focus:border-[#3B5998] focus:outline-none"
                        />
                        <input
                          type="text"
                          value={newStudentTarget}
                          onChange={(e) => setNewStudentTarget(e.target.value)}
                          placeholder="Target Jurusan/Kampus"
                          className="h-8 px-2.5 rounded-[2px] border border-[#CCD0D5] bg-white text-xs focus:border-[#3B5998] focus:outline-none"
                        />
                      </div>
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleAddStudentInSettings}
                          disabled={!newStudentName.trim() || draftClasses.length === 0}
                          className="px-3 py-1 rounded-[2px] bg-[#4267B2] hover:bg-[#365899] disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Tambahkan ke {newStudentClass}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Student List with Class Assignment */}
                <ul className="divide-y divide-[#E9EAED] border border-[#DDDFE2] rounded-[3px] bg-white max-h-56 overflow-y-auto">
                  {filteredStudents.map((s) => (
                    <li
                      key={s.id}
                      className="px-3 py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-[#1D2129] truncate">{s.name}</p>
                        <p className="text-[11px] text-[#606770] truncate">
                          {s.minatBidang}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={s.kelas}
                          onChange={(e) =>
                            handleChangeStudentClass(s.id, e.target.value)
                          }
                          aria-label={`Kelas untuk ${s.name}`}
                          className="h-7 px-2 rounded-[2px] border border-[#CCD0D5] bg-white text-xs text-[#1D2129]"
                        >
                          {draftClasses.map((cls) => (
                            <option key={cls} value={cls}>
                              {cls}
                            </option>
                          ))}
                          {!draftClasses.includes(s.kelas) && (
                            <option value={s.kelas}>{s.kelas}</option>
                          )}
                        </select>

                        {confirmDeleteStudentId === s.id ? (
                          <button
                            type="button"
                            onClick={() => handleRemoveStudent(s.id)}
                            className="px-2 py-1 rounded-[2px] bg-[#DC2626] text-white text-[11px] font-semibold"
                          >
                            Yakin Hapus
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteStudentId(s.id)}
                            aria-label={`Hapus ${s.name}`}
                            className="p-1 text-[#606770] hover:text-[#DC2626]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                  {filteredStudents.length === 0 && (
                    <li className="px-3 py-4 text-xs text-[#606770] text-center">
                      Tidak ada murid di kelas ini.
                    </li>
                  )}
                </ul>
              </div>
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
              Simpan Pengaturan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
