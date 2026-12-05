import React, { useEffect, useMemo, useState } from 'react';
import { ImageEditModal, ProfileImageType } from './components/ImageEditModal';
import { Navbar } from './components/Navbar';
import { PrintReportModal } from './components/PrintReportModal';
import { ProfileWorkspace } from './components/ProfileWorkspace';
import { SettingsModal, SettingsPayload } from './components/SettingsModal';
import { StudentInfoModal } from './components/StudentInfoModal';
import {
  loadAppData,
  loadAuthSession,
  saveAppData,
  saveAuthSession,
} from './services/storage';
import {
  ActivityPhoto,
  AppDataState,
  AuthSession,
  CoachingPost,
  CoachingStatus,
  CompetitionBankItem,
  ProfileTab,
  QuickFilter,
  StandaloneAchievement,
  Student,
  StudentOrganization,
  StudentProfileDetails,
  StudentViolation,
} from './types';
import { getResolvedStudentDetails } from './utils/studentDetails';

export default function App() {
  const [appData, setAppData] = useState<AppDataState>(() => loadAppData());
  const [authSession, setAuthSession] = useState<AuthSession>(() => loadAuthSession());
  const [activeTab, setActiveTab] = useState<ProfileTab>('timeline');
  const [guruFocusedStudentId, setGuruFocusedStudentId] = useState<string>(
    () => appData.students[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<QuickFilter>('semua');

  // Modals (Guru only)
  const [printingPost, setPrintingPost] = useState<CoachingPost | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isStudentInfoOpen, setIsStudentInfoOpen] = useState(false);
  const [editingImageType, setEditingImageType] = useState<ProfileImageType | null>(
    null
  );

  useEffect(() => {
    saveAppData(appData);
  }, [appData]);

  useEffect(() => {
    saveAuthSession(authSession);
  }, [authSession]);

  const canEdit = authSession.role === 'guru';

  const studentsById = useMemo(() => {
    const map = new Map<string, Student>();
    appData.students.forEach((s) => map.set(s.id, s));
    return map;
  }, [appData.students]);

  // Always displays a student profile (Profil Murid):
  // - Murid mode: locked to the logged-in student's profile
  // - Guru mode: selected student from the Navbar dropdown
  const focusedStudent = useMemo(() => {
    if (authSession.role === 'murid') {
      return (
        (authSession.studentId && studentsById.get(authSession.studentId)) ||
        appData.students[0]
      );
    }
    return studentsById.get(guruFocusedStudentId) || appData.students[0];
  }, [authSession, guruFocusedStudentId, studentsById, appData.students]);

  // Filtered & chronologically sorted timeline posts
  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return [...appData.posts]
      .sort((a, b) => {
        const dateDiff = b.tanggalSesi.localeCompare(a.tanggalSesi);
        if (dateDiff !== 0) return dateDiff;
        return b.createdAt.localeCompare(a.createdAt);
      })
      .filter((post) => {
        const student = studentsById.get(post.studentId);
        if (!student) return false;

        if (focusedStudent && post.studentId !== focusedStudent.id) {
          return false;
        }

        if (
          canEdit &&
          !focusedStudent &&
          quickFilter === 'belum_dibina' &&
          student.statusBulanIni !== 'belum_dibina'
        ) {
          return false;
        }

        if (!q) return true;

        const searchableText = [
          student.name,
          student.kelas,
          student.minatBidang,
          student.targetUtama,
          post.bulan,
          String(post.tahun),
          post.progresBelajar,
          post.kendalaSolusi,
          post.pemetaanJurusan.pilihan1Jurusan,
          post.pemetaanJurusan.pilihan1Kampus,
          post.pemetaanJurusan.pilihan2Jurusan,
          post.pemetaanJurusan.pilihan2Kampus,
          ...post.lombaDiikuti.map((c) => `${c.nama} ${c.bidang} ${c.hasil}`),
          ...post.kurasiLomba.map(
            (c) => `${c.nama} ${c.tingkat} ${c.bidang} ${c.penyelenggara} ${c.status}`
          ),
          ...(post.aspekPembinaan ? Object.values(post.aspekPembinaan) : []),
        ]
          .join(' ')
          .toLowerCase();

        return searchableText.includes(q);
      });
  }, [
    appData.posts,
    studentsById,
    focusedStudent,
    canEdit,
    quickFilter,
    searchQuery,
  ]);

  // Quick Login Handlers
  const handleSwitchToGuru = () => {
    setAuthSession({ role: 'guru', studentId: null });
    setActiveTab('timeline');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchToMurid = (studentId: string) => {
    setAuthSession({ role: 'murid', studentId });
    setActiveTab('timeline');
    setQuickFilter('semua');
    setSearchQuery('');
    setIsSettingsOpen(false);
    setIsStudentInfoOpen(false);
    setEditingImageType(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Guru Mutation Handlers (guarded by canEdit)

  const handleSavePost = (
    postData: Omit<CoachingPost, 'id' | 'createdAt' | 'komentar'>,
    existingId?: string
  ) => {
    if (!canEdit) return;
    setAppData((prev) => {
      let updatedPosts: CoachingPost[];
      if (existingId) {
        updatedPosts = prev.posts.map((p) =>
          p.id === existingId ? { ...p, ...postData } : p
        );
      } else {
        const newPost: CoachingPost = {
          ...postData,
          id: `post-${Date.now()}`,
          createdAt: new Date().toISOString(),
          komentar: [],
        };
        updatedPosts = [newPost, ...prev.posts];
      }

      const j1 = postData.pemetaanJurusan.pilihan1Jurusan.trim();
      const k1 = postData.pemetaanJurusan.pilihan1Kampus.trim();
      const j2 = postData.pemetaanJurusan.pilihan2Jurusan.trim();
      const k2 = postData.pemetaanJurusan.pilihan2Kampus.trim();

      const hasJ1 = Boolean(j1 && j1 !== 'Belum ditentukan' && j1 !== '-');
      const hasJ2 = Boolean(j2 && j2 !== 'Belum ditentukan' && j2 !== '-');
      const nextProdi1 = hasJ1
        ? k1 && k1 !== '-' && !j1.includes(`(${k1})`)
          ? `${j1} (${k1})`
          : j1
        : '';
      const nextProdi2 = hasJ2
        ? k2 && k2 !== '-' && !j2.includes(`(${k2})`)
          ? `${j2} (${k2})`
          : j2
        : '';

      const updatedStudents = prev.students.map((s) => {
        if (s.id !== postData.studentId) return s;
        const resolvedDetails = getResolvedStudentDetails(s);
        const updatedDetails: StudentProfileDetails = {
          ...resolvedDetails,
          rencanaStudiProdi1: hasJ1 ? nextProdi1 : resolvedDetails.rencanaStudiProdi1,
          rencanaStudiProdi2: hasJ2 ? nextProdi2 : resolvedDetails.rencanaStudiProdi2,
        };
        const mergedTarget = [
          updatedDetails.rencanaStudiProdi1,
          updatedDetails.rencanaStudiProdi2,
        ]
          .filter((v) => v && v !== '-' && v !== 'Belum ditentukan')
          .join(' · ');

        return {
          ...s,
          statusBulanIni: 'sudah_dibina' as CoachingStatus,
          targetUtama: mergedTarget || s.targetUtama,
          details: updatedDetails,
        };
      });

      return {
        ...prev,
        posts: updatedPosts,
        students: updatedStudents,
      };
    });
  };

  const handleDeletePost = (postId: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== postId),
    }));
  };

  const handleToggleActionItem = (postId: string, actionId: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          rencanaAksi: post.rencanaAksi.map((item) =>
            item.id === actionId
              ? { ...item, completed: !item.completed }
              : item
          ),
        };
      }),
    }));
  };

  const handleAddComment = (postId: string, text: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          komentar: [
            ...post.komentar,
            {
              id: `com-${Date.now()}`,
              authorName: prev.advisorName,
              createdAt: new Date().toISOString(),
              text,
            },
          ],
        };
      }),
    }));
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      posts: prev.posts.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          komentar: post.komentar.filter((c) => c.id !== commentId),
        };
      }),
    }));
  };

  const handleSaveSettings = (payload: SettingsPayload) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      advisorName: payload.advisorName,
      advisorTitle: payload.advisorTitle,
      advisorClass: payload.advisorClass,
      advisorBio: payload.advisorBio,
      activePeriodLabel: payload.activePeriodLabel,
      classes: payload.classes,
      students: payload.students,
    }));
    if (
      !guruFocusedStudentId ||
      !payload.students.some((s) => s.id === guruFocusedStudentId)
    ) {
      setGuruFocusedStudentId(payload.students[0]?.id || '');
    }
  };

  const handleSaveStudentInfo = (
    studentId: string,
    updates: {
      name: string;
      minatBidang: string;
      targetUtama: string;
      details: StudentProfileDetails;
    }
  ) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === studentId
          ? {
              ...s,
              minatBidang: updates.minatBidang,
              targetUtama: updates.targetUtama,
              details: updates.details,
            }
          : s
      ),
    }));
  };

  const handleSaveProfileImage = (newUrl: string) => {
    if (!canEdit || !editingImageType || !focusedStudent) return;
    setAppData((prev) => ({
      ...prev,
      students: prev.students.map((s) =>
        s.id === focusedStudent.id
          ? {
              ...s,
              avatarUrl: editingImageType === 'avatar' ? newUrl : s.avatarUrl,
              coverUrl: editingImageType === 'cover' ? newUrl : s.coverUrl,
            }
          : s
      ),
    }));
  };

  // Achievements CRUD
  const handleAddAchievement = (item: Omit<StandaloneAchievement, 'id'>) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      extraAchievements: [
        {
          ...item,
          id: `ach-${Date.now()}`,
          createdAt: item.createdAt || new Date().toISOString(),
        },
        ...prev.extraAchievements,
      ],
    }));
  };

  const handleUpdateAchievement = (updated: StandaloneAchievement) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      extraAchievements: prev.extraAchievements.map((a) =>
        a.id === updated.id ? updated : a
      ),
    }));
  };

  const handleDeleteAchievement = (id: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      extraAchievements: prev.extraAchievements.filter((a) => a.id !== id),
    }));
  };

  // Bank Lomba CRUD
  const handleAddBankCompetition = (item: Omit<CompetitionBankItem, 'id'>) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      competitionBank: [
        ...prev.competitionBank,
        { ...item, id: `bank-${Date.now()}` },
      ],
    }));
  };

  const handleUpdateBankCompetition = (updated: CompetitionBankItem) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      competitionBank: prev.competitionBank.map((c) =>
        c.id === updated.id ? updated : c
      ),
    }));
  };

  const handleDeleteBankCompetition = (id: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      competitionBank: prev.competitionBank.filter((c) => c.id !== id),
    }));
  };

  // Organizations CRUD
  const handleAddOrganization = (item: Omit<StudentOrganization, 'id'>) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      organizations: [
        { ...item, id: `org-${Date.now()}` },
        ...prev.organizations,
      ],
    }));
  };

  const handleUpdateOrganization = (updated: StudentOrganization) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      organizations: prev.organizations.map((o) =>
        o.id === updated.id ? updated : o
      ),
    }));
  };

  const handleDeleteOrganization = (id: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      organizations: prev.organizations.filter((o) => o.id !== id),
    }));
  };

  // Violations CRUD
  const handleAddViolation = (item: Omit<StudentViolation, 'id'>) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      violations: [
        {
          ...item,
          id: `vio-${Date.now()}`,
          createdAt: item.createdAt || new Date().toISOString(),
        },
        ...prev.violations,
      ],
    }));
  };

  const handleUpdateViolation = (updated: StudentViolation) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      violations: prev.violations.map((v) =>
        v.id === updated.id ? updated : v
      ),
    }));
  };

  const handleDeleteViolation = (id: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      violations: prev.violations.filter((v) => v.id !== id),
    }));
  };

  const handleTogglePostCompetitionCurated = (postId: string, compId: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      posts: prev.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              lombaDiikuti: post.lombaDiikuti.map((c) =>
                c.id === compId ? { ...c, sudahDikurasi: !c.sudahDikurasi } : c
              ),
            }
          : post
      ),
    }));
  };

  const handleTogglePostKurasiCurated = (postId: string, curId: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      posts: prev.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              kurasiLomba: post.kurasiLomba.map((c) =>
                c.id === curId
                  ? { ...c, sudahDikurasi: !(c.sudahDikurasi ?? true) }
                  : c
              ),
            }
          : post
      ),
    }));
  };

  // Photos CRUD
  const handleAddPhoto = (item: Omit<ActivityPhoto, 'id'>) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      photos: [{ ...item, id: `pic-${Date.now()}` }, ...prev.photos],
    }));
  };

  const handleDeletePhoto = (id: string) => {
    if (!canEdit) return;
    setAppData((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== id),
    }));
  };

  return (
    <div className="min-h-screen bg-[#E9EBEE] text-[#1D2129]">
      {/* Classic Facebook Blue Top Navbar with Quick Login Switcher */}
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        authSession={authSession}
        advisorName={appData.advisorName}
        advisorAvatar={appData.advisorAvatar}
        students={appData.students}
        focusedStudentId={focusedStudent?.id || ''}
        onSelectFocusedStudent={(id) => {
          if (!canEdit) return;
          setGuruFocusedStudentId(id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchToGuru={handleSwitchToGuru}
        onSwitchToMurid={handleSwitchToMurid}
        onResetHome={() => {
          setActiveTab('timeline');
          setQuickFilter('semua');
          setSearchQuery('');
        }}
      />

      {/* Unified Classic Facebook Profile Layout (Identical for Guru & Murid) */}
      <main className="px-3 sm:px-4 py-4 no-print">
        <ProfileWorkspace
          canEdit={canEdit}
          appData={appData}
          focusedStudent={focusedStudent}
          activeTab={activeTab}
          searchQuery={searchQuery}
          quickFilter={quickFilter}
          filteredPosts={filteredPosts}
          onTabChange={setActiveTab}
          onSelectStudent={(id) => {
            if (!canEdit) return;
            setGuruFocusedStudentId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onResetFilters={() => {
            setQuickFilter('semua');
            setSearchQuery('');
          }}
          onOpenSettings={() => canEdit && setIsSettingsOpen(true)}
          onOpenStudentInfoEdit={() => canEdit && setIsStudentInfoOpen(true)}
          onOpenImageEdit={(type) => canEdit && setEditingImageType(type)}
          onToggleActionItem={handleToggleActionItem}
          onAddComment={handleAddComment}
          onDeleteComment={handleDeleteComment}
          onSavePost={handleSavePost}
          onDeletePost={handleDeletePost}
          onPrintPost={(p) => setPrintingPost(p)}
          onAddAchievement={handleAddAchievement}
          onUpdateAchievement={handleUpdateAchievement}
          onDeleteAchievement={handleDeleteAchievement}
          onTogglePostCompetitionCurated={handleTogglePostCompetitionCurated}
          onAddBankCompetition={handleAddBankCompetition}
          onUpdateBankCompetition={handleUpdateBankCompetition}
          onDeleteBankCompetition={handleDeleteBankCompetition}
          onTogglePostKurasiCurated={handleTogglePostKurasiCurated}
          onAddOrganization={handleAddOrganization}
          onUpdateOrganization={handleUpdateOrganization}
          onDeleteOrganization={handleDeleteOrganization}
          onAddViolation={handleAddViolation}
          onUpdateViolation={handleUpdateViolation}
          onDeleteViolation={handleDeleteViolation}
          onAddPhoto={handleAddPhoto}
          onDeletePhoto={handleDeletePhoto}
        />
      </main>

      {/* Modals (Guru Settings / Profile Photo / Info Murid + Print Modal) */}
      {canEdit && (
        <>

          <SettingsModal
            isOpen={isSettingsOpen}
            advisorName={appData.advisorName}
            advisorTitle={appData.advisorTitle}
            advisorClass={appData.advisorClass}
            advisorBio={appData.advisorBio}
            activePeriodLabel={appData.activePeriodLabel}
            classes={appData.classes}
            students={appData.students}
            onClose={() => setIsSettingsOpen(false)}
            onSave={handleSaveSettings}
          />

          {focusedStudent && (
            <StudentInfoModal
              isOpen={isStudentInfoOpen}
              student={focusedStudent}
              onClose={() => setIsStudentInfoOpen(false)}
              onSave={handleSaveStudentInfo}
            />
          )}

          {focusedStudent && (
            <ImageEditModal
              isOpen={editingImageType !== null}
              imageType={editingImageType || 'avatar'}
              targetName={focusedStudent.name}
              currentUrl={
                editingImageType === 'cover'
                  ? focusedStudent.coverUrl
                  : focusedStudent.avatarUrl
              }
              onClose={() => setEditingImageType(null)}
              onSave={handleSaveProfileImage}
            />
          )}
        </>
      )}

      <PrintReportModal
        post={printingPost}
        student={
          printingPost ? studentsById.get(printingPost.studentId) || null : null
        }
        advisorName={appData.advisorName}
        onClose={() => setPrintingPost(null)}
      />
    </div>
  );
}
