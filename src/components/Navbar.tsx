import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  LogIn,
  Search,
  ShieldCheck,
  User,
  Users,
  X,
} from 'lucide-react';
import { AuthSession, Student } from '../types';
import {
  getStatusDotClass,
  getStatusLabel,
  getStatusTextClass,
} from '../utils/formatters';
import { Avatar } from './Avatar';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  authSession: AuthSession;
  advisorName: string;
  advisorAvatar: string;
  students: Student[];
  focusedStudentId: string;
  onSelectFocusedStudent: (studentId: string) => void;
  onSwitchToGuru: () => void;
  onSwitchToMurid: (studentId: string) => void;
  onResetHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  authSession,
  advisorName,
  advisorAvatar,
  students,
  focusedStudentId,
  onSelectFocusedStudent,
  onSwitchToGuru,
  onSwitchToMurid,
  onResetHome,
}) => {
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [editStudentMenuOpen, setEditStudentMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const editMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setLoginMenuOpen(false);
      }
      if (editMenuRef.current && !editMenuRef.current.contains(e.target as Node)) {
        setEditStudentMenuOpen(false);
      }
    };
    if (loginMenuOpen || editStudentMenuOpen) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [loginMenuOpen, editStudentMenuOpen]);

  const activeStudent =
    authSession.role === 'murid'
      ? students.find((s) => s.id === authSession.studentId) || students[0]
      : null;

  const activeName =
    authSession.role === 'guru'
      ? advisorName.split(',')[0]
      : activeStudent?.name || 'Murid';

  const activeAvatar =
    authSession.role === 'guru' ? advisorAvatar : activeStudent?.avatarUrl || '';

  const focusedStudent =
    students.find((s) => s.id === focusedStudentId) || students[0];

  return (
    <header className="sticky top-0 z-40 bg-[#3B5998] border-b border-[#29487D] text-white shadow-sm no-print">
      <div className="max-w-[1060px] mx-auto px-3 sm:px-4 h-[46px] flex items-center justify-between gap-3 sm:gap-5">
        {/* Left: Classic White Square Logo Badge + Brand */}
        <button
          type="button"
          onClick={onResetHome}
          className="flex items-center gap-2 text-left shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-[2px] py-0.5"
        >
          <div className="w-7 h-7 rounded-[2px] bg-white text-[#3B5998] flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4 stroke-[2.5]" />
          </div>
          <span className="font-display font-bold text-[15px] tracking-tight text-white whitespace-nowrap hidden sm:inline">
            Buku Pembinaan Murid
          </span>
          <span className="font-display font-bold text-sm tracking-tight text-white whitespace-nowrap sm:hidden">
            Buku BPA
          </span>
        </button>

        {/* Middle: Classic Rectangular White Search Box */}
        <div className="flex-1 max-w-md relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari catatan, prestasi, lomba, atau organisasi..."
            aria-label="Pencarian cepat"
            className="w-full h-[28px] pl-2.5 pr-14 rounded-[2px] bg-white text-[13px] text-[#1D2129] placeholder:text-[#8D949E] border border-[#29487D] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute right-8 top-1/2 -translate-y-1/2 text-[#606770] hover:text-[#1D2129] p-0.5"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <div className="absolute right-0 top-0 bottom-0 w-7 bg-[#F5F6F7] border-l border-[#DDDFE2] rounded-r-[2px] flex items-center justify-center pointer-events-none">
            <Search className="w-3.5 h-3.5 text-[#4B4F56]" />
          </div>
        </div>

        {/* Right: Guru Student Selector Dropdown / Murid Login Switcher + Account Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {authSession.role === 'murid' ? (
            <button
              type="button"
              onClick={onSwitchToGuru}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#29487D] hover:bg-[#1D3560] text-white text-xs font-semibold whitespace-nowrap transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Login Guru</span>
            </button>
          ) : (
            <div className="relative" ref={editMenuRef}>
              <button
                type="button"
                onClick={() => {
                  setEditStudentMenuOpen((prev) => !prev);
                  setLoginMenuOpen(false);
                }}
                aria-label="Pilih nama murid yang akan diedit"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#29487D] hover:bg-[#1D3560] text-white text-xs font-semibold whitespace-nowrap transition-colors max-w-[150px] sm:max-w-[220px]"
              >
                <Users className="w-3.5 h-3.5 shrink-0" />
                {focusedStudent && (
                  <span
                    className={`w-2.5 h-2.5 rounded-full shrink-0 border border-white/70 ${
                      focusedStudent.statusBulanIni === 'sudah_dibina'
                        ? 'bg-[#22C55E]'
                        : focusedStudent.statusBulanIni === 'terjadwal'
                        ? 'bg-[#F59E0B]'
                        : 'bg-[#EF4444]'
                    }`}
                    title={getStatusLabel(focusedStudent.statusBulanIni)}
                  />
                )}
                <span className="truncate">
                  {focusedStudent?.name || 'Pilih Murid'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-white/80 shrink-0" />
              </button>

              {editStudentMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-72 bg-white text-[#1D2129] rounded-[3px] border border-[#DDDFE2] shadow-xl z-50 overflow-hidden">
                  <div className="px-3 py-2 bg-[#F6F7F9] border-b border-[#E5E5E5]">
                    <span className="font-display font-bold text-xs text-[#1D2129] block">
                      Pilih Murid untuk Diedit
                    </span>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] text-[#606770]">
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                        Sudah dibina
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                        Terjadwal
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                        Belum dibina
                      </span>
                    </div>
                  </div>

                  <div className="p-1.5 max-h-72 overflow-y-auto space-y-0.5">
                    {students.map((s) => {
                      const isSelected = focusedStudentId === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            onSelectFocusedStudent(s.id);
                            setEditStudentMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[2px] text-left transition-colors ${
                            isSelected ? 'bg-[#E7F3FF]' : 'hover:bg-[#F5F6F7]'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <Avatar
                              src={s.avatarUrl}
                              name={s.name}
                              size="xs"
                              shape="square"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#365899] truncate flex items-center gap-1.5">
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 ${getStatusDotClass(
                                    s.statusBulanIni
                                  )}`}
                                  title={getStatusLabel(s.statusBulanIni)}
                                />
                                <span className="truncate">{s.name}</span>
                              </p>
                              <p className="text-[11px] text-[#606770] truncate">
                                {s.kelas} ·{' '}
                                <span
                                  className={`font-semibold ${getStatusTextClass(
                                    s.statusBulanIni
                                  )}`}
                                >
                                  {getStatusLabel(s.statusBulanIni)}
                                </span>
                              </p>
                            </div>
                          </div>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-[#3B5998] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Account / Quick Login Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                setLoginMenuOpen((prev) => !prev);
                setEditStudentMenuOpen(false);
              }}
              className="flex items-center gap-2 px-2 py-1 rounded-[2px] hover:bg-[#29487D] transition-colors"
            >
              <Avatar
                src={activeAvatar}
                name={activeName}
                size="xs"
                shape="square"
                className="w-6 h-6 border-white/40"
              />
              <div className="hidden sm:block text-left leading-tight">
                <p className="text-xs font-bold text-white whitespace-nowrap max-w-[125px] truncate">
                  {activeName}
                </p>
              </div>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-[2px] bg-white/15 text-white whitespace-nowrap">
                {authSession.role === 'guru' ? 'Guru' : 'Murid'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-white/80" />
            </button>

            {loginMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-72 bg-white text-[#1D2129] rounded-[3px] border border-[#DDDFE2] shadow-xl z-50 overflow-hidden">
                <div className="px-3.5 py-2.5 bg-[#F6F7F9] border-b border-[#E5E5E5] flex items-center gap-2">
                  <LogIn className="w-3.5 h-3.5 text-[#3B5998]" />
                  <span className="font-display font-bold text-xs text-[#1D2129]">
                    Login Cepat Akun
                  </span>
                </div>

                {/* Guru Option */}
                <div className="p-2 border-b border-[#E9EAED]">
                  <p className="px-2 pb-1 text-[11px] font-semibold text-[#606770]">
                    Mode Guru (Bisa Tambah &amp; Edit Isi)
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onSwitchToGuru();
                      setLoginMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between gap-2 p-2 rounded-[2px] text-left transition-colors ${
                      authSession.role === 'guru'
                        ? 'bg-[#E7F3FF]'
                        : 'hover:bg-[#F5F6F7]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar
                        src={advisorAvatar}
                        name={advisorName}
                        size="sm"
                        shape="square"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[#365899] truncate">
                          {advisorName}
                        </p>
                        <p className="text-[11px] text-[#606770] flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-[#16A34A]" />
                          <span>Guru Pembina Akademik</span>
                        </p>
                      </div>
                    </div>
                    {authSession.role === 'guru' && (
                      <Check className="w-4 h-4 text-[#3B5998] shrink-0" />
                    )}
                  </button>
                </div>

                {/* Murid Options */}
                <div className="p-2 max-h-64 overflow-y-auto">
                  <p className="px-2 pb-1 text-[11px] font-semibold text-[#606770]">
                    Mode Murid (Hanya Lihat, Tidak Bisa Edit)
                  </p>
                  <div className="space-y-0.5">
                    {students.map((s) => {
                      const isActive =
                        authSession.role === 'murid' &&
                        authSession.studentId === s.id;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => {
                            onSwitchToMurid(s.id);
                            setLoginMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 p-2 rounded-[2px] text-left transition-colors ${
                            isActive ? 'bg-[#E7F3FF]' : 'hover:bg-[#F5F6F7]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Avatar
                              src={s.avatarUrl}
                              name={s.name}
                              size="sm"
                              shape="square"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#365899] truncate flex items-center gap-1.5">
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 ${getStatusDotClass(
                                    s.statusBulanIni
                                  )}`}
                                />
                                <span className="truncate">{s.name}</span>
                              </p>
                              <p className="text-[11px] text-[#606770] flex items-center gap-1">
                                <User className="w-3 h-3" />
                                <span>{s.kelas} · Baca Saja</span>
                              </p>
                            </div>
                          </div>
                          {isActive && (
                            <Check className="w-4 h-4 text-[#3B5998] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
