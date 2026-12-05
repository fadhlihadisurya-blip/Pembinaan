import { SEED_DATA } from '../data/seedData';
import { AppDataState, AuthSession } from '../types';
import { parsePeriodeToIsoDate } from '../utils/formatters';

const STORAGE_KEY = 'bpa_buku_pembinaan_murid_v2';
const AUTH_STORAGE_KEY = 'bpa_auth_session_v1';

export function loadAppData(): AppDataState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
      return SEED_DATA;
    }
    const parsed = JSON.parse(raw) as Partial<AppDataState>;
    if (!parsed || !Array.isArray(parsed.students) || !Array.isArray(parsed.posts)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
      return SEED_DATA;
    }
    const normalizedBank = (
      Array.isArray(parsed.competitionBank)
        ? parsed.competitionBank
        : SEED_DATA.competitionBank
    ).map((item) => {
      const seedBankMatch = SEED_DATA.competitionBank.find((b) => b.id === item.id);
      return {
        ...item,
        tingkat: item.tingkat || seedBankMatch?.tingkat || 'Nasional',
        bidang: item.bidang || seedBankMatch?.bidang || 'Akademik',
        penyelenggara: item.penyelenggara || seedBankMatch?.penyelenggara || '-',
        sudahDikurasi:
          typeof item.sudahDikurasi === 'boolean'
            ? item.sudahDikurasi
            : seedBankMatch?.sudahDikurasi ?? true,
      };
    });

    const normalizedPosts = parsed.posts.map((post) => {
      const seedPostMatch = SEED_DATA.posts.find((sp) => sp.id === post.id);
      return {
        ...post,
        aspekPembinaan: post.aspekPembinaan || seedPostMatch?.aspekPembinaan,
        lombaDiikuti: Array.isArray(post.lombaDiikuti)
          ? post.lombaDiikuti.map((comp) => {
              const seedCompMatch = seedPostMatch?.lombaDiikuti.find(
                (sc) => sc.id === comp.id
              );
              return {
                ...comp,
                tingkat: comp.tingkat || seedCompMatch?.tingkat || 'Nasional',
                penyelenggara:
                  comp.penyelenggara || seedCompMatch?.penyelenggara || '-',
                sudahDikurasi:
                  typeof comp.sudahDikurasi === 'boolean'
                    ? comp.sudahDikurasi
                    : seedCompMatch?.sudahDikurasi ?? false,
              };
            })
          : [],
        kurasiLomba: Array.isArray(post.kurasiLomba)
          ? post.kurasiLomba.map((cur) => {
              const bankMatch =
                (cur.bankId && normalizedBank.find((b) => b.id === cur.bankId)) ||
                SEED_DATA.competitionBank.find(
                  (b) => b.id === cur.bankId || b.nama === cur.nama
                );
              const seedCurMatch = seedPostMatch?.kurasiLomba.find(
                (sc) => sc.id === cur.id
              );
              return {
                ...cur,
                tingkat: cur.tingkat || bankMatch?.tingkat || 'Nasional',
                bidang: cur.bidang || bankMatch?.bidang || 'Akademik',
                penyelenggara: cur.penyelenggara || bankMatch?.penyelenggara || '-',
                sudahDikurasi:
                  typeof cur.sudahDikurasi === 'boolean'
                    ? cur.sudahDikurasi
                    : seedCurMatch?.sudahDikurasi ?? bankMatch?.sudahDikurasi ?? true,
              };
            })
          : [],
      };
    });

    const normalizedAchievements = (
      Array.isArray(parsed.extraAchievements)
        ? parsed.extraAchievements
        : SEED_DATA.extraAchievements
    ).map((ach) => {
      const seedAchMatch = SEED_DATA.extraAchievements.find((sa) => sa.id === ach.id);
      return {
        ...ach,
        tingkat: ach.tingkat || seedAchMatch?.tingkat || 'Nasional',
        tanggal:
          ach.tanggal ||
          seedAchMatch?.tanggal ||
          parsePeriodeToIsoDate(ach.periode),
        sudahDikurasi:
          typeof ach.sudahDikurasi === 'boolean'
            ? ach.sudahDikurasi
            : seedAchMatch?.sudahDikurasi ?? false,
      };
    });

    return {
      advisorName: parsed.advisorName || SEED_DATA.advisorName,
      advisorTitle: parsed.advisorTitle || SEED_DATA.advisorTitle,
      advisorClass: parsed.advisorClass || SEED_DATA.advisorClass,
      advisorBio: parsed.advisorBio || SEED_DATA.advisorBio,
      advisorAvatar: parsed.advisorAvatar || SEED_DATA.advisorAvatar,
      advisorCover: parsed.advisorCover || SEED_DATA.advisorCover,
      activePeriodLabel: parsed.activePeriodLabel || SEED_DATA.activePeriodLabel,
      classes:
        Array.isArray(parsed.classes) && parsed.classes.length > 0
          ? parsed.classes
          : SEED_DATA.classes,
      students: parsed.students.map((s) => {
        const seedMatch = SEED_DATA.students.find((seed) => seed.id === s.id);
        return {
          ...s,
          details: s.details || seedMatch?.details,
        };
      }),
      posts: normalizedPosts,
      competitionBank: normalizedBank,
      extraAchievements: normalizedAchievements,
      organizations: Array.isArray(parsed.organizations)
        ? parsed.organizations
        : SEED_DATA.organizations,
      violations: Array.isArray(parsed.violations)
        ? parsed.violations
        : SEED_DATA.violations,
      photos: Array.isArray(parsed.photos) ? parsed.photos : SEED_DATA.photos,
    };
  } catch {
    return SEED_DATA;
  }
}

export function saveAppData(state: AppDataState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetAppData(): AppDataState {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_DATA));
  } catch {
    // Ignore
  }
  return SEED_DATA;
}

export function loadAuthSession(): AuthSession {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return { role: 'guru', studentId: null };
    }
    const parsed = JSON.parse(raw) as AuthSession;
    if (parsed && (parsed.role === 'guru' || parsed.role === 'murid')) {
      return parsed;
    }
    return { role: 'guru', studentId: null };
  } catch {
    return { role: 'guru', studentId: null };
  }
}

export function saveAuthSession(session: AuthSession): void {
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore
  }
}
