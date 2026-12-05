import { AppDataState } from '../types';

export const SEED_DATA: AppDataState = {
  advisorName: 'Ibu Dian Wijaya, M.Pd.',
  advisorTitle: 'Guru Pembina Akademik (BPA)',
  advisorClass: 'Kelas XII (IPA & IPS)',
  advisorBio:
    'Membina perkembangan akademik bulanan murid kelas XII, pemetaan jurusan PTN, strategi tryout SNBT, serta kurasi lomba nasional.',
  advisorAvatar: '/src/assets/images/avatar_bpa_teacher_1795793497659.jpg',
  advisorCover: '/src/assets/images/cover_academic_campus_1795793499129.jpg',
  activePeriodLabel: 'November 2026',
  classes: ['XII IPA 1', 'XII IPA 2', 'XII IPS 1'],
  students: [
    {
      id: 'std-rakha',
      name: 'Rakha Pratama',
      kelas: 'XII IPA 1',
      avatarUrl: '/src/assets/images/avatar_student_rakha_1795793497475.jpg',
      coverUrl: '/src/assets/images/cover_academic_campus_1795793499129.jpg',
      minatBidang: 'Informatika & Matematika Terapan',
      targetUtama: 'STEI-Komputasi ITB · Ilmu Komputer UI',
      statusBulanIni: 'sudah_dibina',
      jadwalTerdekat: '2026-12-18T09:30',
      jadwalCatatan: 'Evaluasi Tryout SNBT #5 & finalisasi berkas SNBP',
      details: {
        namaLengkapPanggilan: 'Rakha Pratama (Rakha)',
        nisNisn: '202410089 / 0084519234',
        ttlUsia: 'Bandung, 14 Maret 2009 (17 tahun)',
        alamatDomisili: 'Jl. Cempaka Putih Tengah No. 18, Jakarta Pusat',
        modaTransportasi: 'Diantar orang tua (motor)',
        asalSekolah: 'SMP Negeri 1 Jakarta',
        namaOrtuWali: 'Bpk. Hendra Pratama / Ibu Sari Wulandari',
        pekerjaanPendidikanOrtu: 'Pegawai BUMN (S1) / Guru SMP (S1)',
        whatsappOrtuWali: '0812-8834-1120',
        kontakDarurat: '0813-1120-9045 (Paman · Bpk. Andi)',
        statusTempatTinggal: 'Tinggal dengan orang tua kandung',
        kondisiEkonomiBantuan: 'Mandiri (Non-beasiswa)',
        golonganDarah: 'O',
        riwayatPenyakitKronis: 'Tidak ada',
        alergi: 'Debu ruangan (ringan)',
        kebutuhanKhusus: 'Berkacamata (-1,75)',
        rekapKehadiran: 'Sakit: 1 · Izin: 0 · Alpa: 0',
        catatanKeterlambatan: '0 kali terlambat semester ini',
        kepatuhanTataTertib: 'Sangat baik (seragam & atribut lengkap)',
        rekapNilaiMapel: 'Rata-rata rapor sem. 5: 92,8 (TO SNBT #4: 718)',
        mapelDikuasai: 'Informatika (96), Matematika Lanjut (95), Fisika (92)',
        mapelSulit: 'Literasi Bahasa Inggris (manajemen waktu bacaan)',
        gayaBelajar: 'Visual & Kinestetik (praktik kode & diagram)',
        fasilitasBelajarRumah: 'Laptop pribadi, meja belajar, Wi-Fi rumah stabil',
        hobiKegemaran: 'Competitive programming, catur, & membaca artikel teknologi',
        rencanaStudiProdi1: 'STEI - Komputasi (ITB)',
        rencanaStudiProdi2: 'Ilmu Komputer (UI)',
        ekstrakurikuler: 'Klub Olimpiade Informatika & Robotik (KOIR)',
        keaktifanOrganisasi: 'OSIS Seksi TIK · Ketua Divisi Pemrograman KOIR',
        riwayatPrestasi: 'Juara 1 OSN-P Informatika 2026 · Medali Perak KSAN 2026',
        interaksiTemanSebaya: 'Mudah bergaul, sering menjadi tutor sebaya algoritma',
        sikapTerhadapGuru: 'Sopan, komunikatif, dan proaktif berkonsultasi',
        kestabilanEmosiPercayaDiri: 'Tenang saat ujian, percaya diri cukup tinggi',
        catatanMasalahPribadi: 'Tidak ada kendala; dukungan keluarga sangat kondusif',
      },
    },
    {
      id: 'std-nadia',
      name: 'Nadia Putri Maharani',
      kelas: 'XII IPA 2',
      avatarUrl: '/src/assets/images/avatar_student_nadia_1795793497836.jpg',
      coverUrl: '/src/assets/images/cover_academic_campus_1795793499129.jpg',
      minatBidang: 'Kedokteran & Bioteknologi Molekuler',
      targetUtama: 'Pendidikan Dokter UI · Kedokteran UGM',
      statusBulanIni: 'terjadwal',
      jadwalTerdekat: '2026-11-29T10:00',
      jadwalCatatan: 'Review skor UTBK Biologi & persiapan LKTIN Bio-Medik',
      details: {
        namaLengkapPanggilan: 'Nadia Putri Maharani (Nadia)',
        nisNisn: '202410112 / 0087342190',
        ttlUsia: 'Yogyakarta, 22 Juli 2009 (17 tahun)',
        alamatDomisili: 'Komplek Griya Melati Blok C4, Jakarta Timur',
        modaTransportasi: 'Kendaraan umum / TransJakarta',
        asalSekolah: 'SMP Labschool Rawamangun',
        namaOrtuWali: 'dr. Bambang Wijanarko / Ibu Ratna Dewi',
        pekerjaanPendidikanOrtu: 'Dokter Umum (S1) / Apoteker (S1)',
        whatsappOrtuWali: '0811-9450-3388',
        kontakDarurat: '0815-8821-4409 (Kakak · Rina)',
        statusTempatTinggal: 'Tinggal dengan orang tua kandung',
        kondisiEkonomiBantuan: 'Mandiri (Non-beasiswa)',
        golonganDarah: 'A',
        riwayatPenyakitKronis: 'Maag ringan jika telat makan',
        alergi: 'Udang / makanan laut tertentu',
        kebutuhanKhusus: 'Tidak ada',
        rekapKehadiran: 'Sakit: 2 · Izin: 1 (Lomba) · Alpa: 0',
        catatanKeterlambatan: '1 kali terlambat (kemacetan pagi)',
        kepatuhanTataTertib: 'Sangat tertib & rapi',
        rekapNilaiMapel: 'Rata-rata rapor sem. 5: 91,9 (TO SNBT #3: 694)',
        mapelDikuasai: 'Biologi (93), Kimia (91), Bahasa Indonesia (90)',
        mapelSulit: 'Penalaran Matematika topik Peluang & Kombinatorik',
        gayaBelajar: 'Visual (peta konsep berwarna & flashcard)',
        fasilitasBelajarRumah: 'Tablet belajar, laptop, internet Wi-Fi rumah',
        hobiKegemaran: 'Menulis karya ilmiah, fotografi alam, & kegiatan sosial',
        rencanaStudiProdi1: 'Pendidikan Dokter (UI)',
        rencanaStudiProdi2: 'Kedokteran (UGM)',
        ekstrakurikuler: 'PMR Wira & Kelompok Ilmiah Remaja (KIR)',
        keaktifanOrganisasi: 'Ketua Umum PMR Wira · Tim Riset Senior KIR',
        riwayatPrestasi: 'Medali Perak KRBRN 2026 · Finalis OKDN Unair 2026',
        interaksiTemanSebaya: 'Ramah, empatik, dan mudah bekerja sama dalam tim',
        sikapTerhadapGuru: 'Santun, teliti mencatat arahan pembina',
        kestabilanEmosiPercayaDiri: 'Perfeksionis; perlu pengingat menjaga waktu istirahat',
        catatanMasalahPribadi: 'Kelelahan fisik sempat muncul saat padat agenda PMR',
      },
    },
    {
      id: 'std-dimas',
      name: 'Dimas Bagaskara',
      kelas: 'XII IPS 1',
      avatarUrl: '/src/assets/images/avatar_student_dimas_1795793499390.jpg',
      coverUrl: '/src/assets/images/cover_academic_campus_1795793499129.jpg',
      minatBidang: 'Ekonomi Pembangunan & Bisnis Digital',
      targetUtama: 'Ilmu Ekonomi FEB UGM · Manajemen Bisnis ITS',
      statusBulanIni: 'belum_dibina',
      jadwalTerdekat: '2026-12-01T13:30',
      jadwalCatatan: 'Pembinaan rutin November (reschedule ke awal minggu)',
      details: {
        namaLengkapPanggilan: 'Dimas Bagaskara (Dimas)',
        nisNisn: '202410205 / 0089120456',
        ttlUsia: 'Surabaya, 5 November 2008 (18 tahun)',
        alamatDomisili: 'Jl. Tebet Barat Dalam VI No. 7, Jakarta Selatan',
        modaTransportasi: 'Bawa motor pribadi (parkir resmi siswa)',
        asalSekolah: 'SMP Negeri 115 Jakarta',
        namaOrtuWali: 'Bpk. Agus Santoso / Ibu Maya Kusuma',
        pekerjaanPendidikanOrtu: 'Wiraswasta Kuliner (SMA) / Staf Administrasi (D3)',
        whatsappOrtuWali: '0813-7740-2910',
        kontakDarurat: '0812-1044-5521 (Ibu Maya)',
        statusTempatTinggal: 'Tinggal dengan orang tua kandung',
        kondisiEkonomiBantuan: 'Penerima Beasiswa Prestasi Sekolah',
        golonganDarah: 'B',
        riwayatPenyakitKronis: 'Asma ringan (bawa inhaler cadangan di tas)',
        alergi: 'Udara dingin berlebih',
        kebutuhanKhusus: 'Tidak ada',
        rekapKehadiran: 'Sakit: 1 · Izin: 2 · Alpa: 0',
        catatanKeterlambatan: '2 kali terlambat (perlu pengingat jam berangkat)',
        kepatuhanTataTertib: 'Baik',
        rekapNilaiMapel: 'Rata-rata rapor sem. 5: 88,4 (TO SNBT #3: 648)',
        mapelDikuasai: 'Ekonomi (89), Sosiologi (88), Geografi (87)',
        mapelSulit: 'Matematika Dasar & Penalaran Kuantitatif (aljabar)',
        gayaBelajar: 'Auditori & Diskusi (mudah paham lewat studi kasus)',
        fasilitasBelajarRumah: 'Smartphone, laptop bersama keluarga, paket data/Wi-Fi',
        hobiKegemaran: 'Debat ekonomi, kewirausahaan UMKM, & futsal',
        rencanaStudiProdi1: 'Ilmu Ekonomi FEB (UGM)',
        rencanaStudiProdi2: 'Manajemen Bisnis (ITS)',
        ekstrakurikuler: 'Klub Debat & Kewirausahaan Siswa',
        keaktifanOrganisasi: 'Komisi Aspirasi MPK · Ketua Panitia Festival UMKM',
        riwayatPrestasi: 'Juara 3 Business Case Challenge 2026 · Best Speaker UNPAD',
        interaksiTemanSebaya: 'Aktif, persuasif, dan dipercaya memimpin kepanitiaan',
        sikapTerhadapGuru: 'Terbuka, komunikatif, dan antusias saat diskusi kasus',
        kestabilanEmosiPercayaDiri: 'Cukup stabil, kadang ragu saat mengerjakan soal hitung',
        catatanMasalahPribadi: 'Membantu usaha keluarga akhir pekan; jadwal belajar disesuaikan',
      },
    },
  ],
  competitionBank: [
    {
      id: 'bank-1',
      nama: 'ARKAVIDIA 10.0 Competitive Programming ITB',
      tingkat: 'Nasional',
      bidang: 'Informatika & Algoritma',
      penyelenggara: 'HMIF Institut Teknologi Bandung',
      deadline: '2026-12-05',
      linkInfo: 'https://arkavidia.id/cp',
      catatan:
        'Tingkat Nasional SMA/Sederajat, format tim maksimal 3 siswa. Sertifikat diakui untuk portofolio SNBP.',
      sudahDikurasi: true,
    },
    {
      id: 'bank-2',
      nama: 'Lomba Karya Tulis Ilmiah Nasional (LKTIN) Bio-Medik UGM',
      tingkat: 'Nasional',
      bidang: 'Biologi & Kesehatan',
      penyelenggara: 'Fakultas Kedokteran, Kesehatan Masyarakat & Keperawatan UGM',
      deadline: '2026-12-12',
      linkInfo: 'https://fkkmk.ugm.ac.id/lktin',
      catatan:
        'Pengumpulan abstrak gratis; finalis dipresentasikan di Yogyakarta pada Januari 2027.',
      sudahDikurasi: true,
    },
    {
      id: 'bank-3',
      nama: 'Olimpiade Ekonomi Nasional (OEN) FEB UI',
      tingkat: 'Nasional',
      bidang: 'Ekonomi & Keuangan',
      penyelenggara: 'BEM FEB Universitas Indonesia',
      deadline: '2026-12-18',
      linkInfo: 'https://oen-febui.org',
      catatan:
        'Babak penyisihan daring serentak nasional, mencakup makroekonomi, akuntansi dasar, dan studi kasus.',
      sudahDikurasi: true,
    },
    {
      id: 'bank-4',
      nama: 'National Science & Innovation Fair (NSIF) 2027',
      tingkat: 'Nasional',
      bidang: 'Sains Terapan & Riset',
      penyelenggara: 'Pusat Prestasi Sains Nusantara',
      deadline: '2027-01-10',
      linkInfo: 'https://nsif.or.id',
      catatan:
        'Cocok untuk siswa yang sudah memiliki prototipe atau draf riset eksperimental dari semester 4–5.',
      sudahDikurasi: false,
    },
  ],
  posts: [
    {
      id: 'post-rakha-nov26',
      studentId: 'std-rakha',
      bulan: 'November',
      tahun: 2026,
      tanggalSesi: '2026-11-26',
      createdAt: '2026-11-26T14:20:00.000Z',
      progresBelajar:
        'Rata-rata nilai rapor semester 5 sementara naik menjadi 92,8 (Matematika Lanjut 95, Informatika 96). Skor Tryout SNBT #4 meningkat +42 poin menjadi 718 dengan lonjakan paling signifikan pada subtes Penalaran Kuantitatif dan Penalaran Umum.',
      kendalaSolusi:
        'Kendala: Akurasi soal Literasi Bahasa Inggris masih turun di 5 nomor terakhir karena manajemen waktu bacaan panjang. Solusi: Teknik skimming paragraf topik + latihan 2 paket bacaan akademik tiap Selasa & Kamis.',
      aspekPembinaan: {
        tingkatStresKelelahan:
          'Stres terkendali; sempat lelah saat minggu ulangan harian berdekatan dengan jadwal binaan olimpiade.',
        rinduRumah:
          'Rindu keluarga masih dalam batas wajar dan terobati dengan telepon rutin setiap akhir pekan.',
        moodDominan:
          'Senang karena skor TO SNBT #4 naik signifikan; sedikit cemas menghadapi seleksi berkas SNBP.',
        hubunganTemanSekamar:
          'Harmonis dan saling mendukung; tidak ada konflik atau keluhan kebiasaan di kamar.',
        kenyamananBerinteraksi:
          'Memiliki 2 teman dekat satu angkatan untuk berdiskusi dan nyaman bergaul di asrama.',
        hubunganPembinaMusyrif:
          'Terbuka dan tidak sungkan berkonsultasi dengan musyrif saat butuh izin belajar malam.',
        kendalaBelajarMandiri:
          'Jam belajar malam efektif; kesulitan utama ada pada kecepatan membaca teks panjang Literasi Bahasa Inggris.',
        keseimbanganIstirahatBelajar:
          'Cukup seimbang dengan jadwal belajar 19.30–21.30 WIB, meski sesekali masih menyelesaikan soal hingga 22.15.',
        targetMotivasiBelajar:
          'Motivasi belajar tinggi dan konsisten menuju STEI-K ITB.',
        kualitasDurasiTidur:
          'Tidur rata-rata 6,5–7 jam per malam; disarankan mematikan gawai sebelum 22.00 WIB.',
        polaMakanKesehatan:
          'Nafsu makan baik, cocok dengan menu asrama, tidak ada keluhan fisik berulang.',
        kebutuhanLogistikPribadi:
          'Seragam, alat tulis, dan perlengkapan harian asrama lengkap dan terawat.',
      },
      rencanaAksi: [
        {
          id: 'act-r1',
          text: 'Selesaikan 6 paket latihan Literasi Bahasa Inggris bertempo sebelum 10 Desember 2026',
          completed: true,
        },
        {
          id: 'act-r2',
          text: 'Rampungkan 15 soal Dynamic Programming & Graph sebagai persiapan ARKAVIDIA 10.0',
          completed: false,
        },
        {
          id: 'act-r3',
          text: 'Susun rekap portofolio sertifikat olimpiade 3 semester terakhir untuk konsultasi SNBP',
          completed: false,
        },
      ],
      lombaDiikuti: [
        {
          id: 'past-r1',
          nama: 'Kompetisi Sains & Algoritma Nasional (KSAN) 2026',
          tingkat: 'Nasional',
          bidang: 'Informatika',
          penyelenggara: 'Komunitas Olimpiade Informatika Indonesia',
          hasil: 'Medali Perak (Peringkat 4 Nasional)',
          tier: 'perak',
          sudahDikurasi: true,
        },
      ],
      kurasiLomba: [
        {
          id: 'cur-r1',
          bankId: 'bank-1',
          nama: 'ARKAVIDIA 10.0 Competitive Programming ITB',
          tingkat: 'Nasional',
          bidang: 'Informatika & Algoritma',
          penyelenggara: 'HMIF Institut Teknologi Bandung',
          deadline: '2026-12-05',
          linkInfo: 'https://arkavidia.id/cp',
          status: 'Didaftarkan',
          sudahDikurasi: true,
        },
      ],
      pemetaanJurusan: {
        pilihan1Jurusan:
          'Sekolah Teknik Elektro dan Informatika - Komputasi (STEI-K)',
        pilihan1Kampus: 'Institut Teknologi Bandung (ITB)',
        pilihan2Jurusan: 'Ilmu Komputer',
        pilihan2Kampus: 'Universitas Indonesia (UI)',
        evaluasiPeluang:
          'Peluang jalur SNBP sangat kompetitif dan realistis (indeks sekolah mendukung, nilai Matematika & Informatika konsisten di atas 94, ditambah sertifikat Medali Perak KSAN). Tetap siapkan jalur SNBT sebagai pengaman dengan target skor minimal 730.',
      },
      komentar: [
        {
          id: 'com-r1',
          authorName: 'Ibu Dian Wijaya, M.Pd.',
          createdAt: '2026-11-27T08:15:00.000Z',
          text: 'Update: Tim ARKAVIDIA Rakha bersama Kevin & Farel sudah terkonfirmasi pembayaran pendaftarannya pagi ini.',
        },
      ],
    },
    {
      id: 'post-nadia-okt26',
      studentId: 'std-nadia',
      bulan: 'Oktober',
      tahun: 2026,
      tanggalSesi: '2026-10-28',
      createdAt: '2026-10-28T11:00:00.000Z',
      progresBelajar:
        'Nilai Biologi dan Kimia bertahan sangat stabil di angka 93 dan 91 pada asesmen tengah semester. Skor Tryout SNBT #3 mencapai 694.',
      kendalaSolusi:
        'Kendala: Jadwal kegiatan ekstrakurikuler PMR sempat berbenturan dengan jam bimbingan sore. Solusi: Delegasi tugas operasional PMR ke pengurus kelas XI & disiplin tidur pukul 22.15 WIB.',
      aspekPembinaan: {
        tingkatStresKelelahan:
          'Cukup merasa kelelahan fisik karena padatnya agenda PMR dan tugas sekolah.',
        rinduRumah:
          'Kadang rindu masakan rumah saat akhir pekan, namun tidak mengganggu fokus belajar.',
        moodDominan:
          'Senang saat eksperimen KIR berjalan lancar; cemas jika target hafalan Biologi tertinggal.',
        hubunganTemanSekamar:
          'Baik dan akrab dengan teman sekamar; saling mengingatkan waktu istirahat.',
        kenyamananBerinteraksi:
          'Mudah bercerita dengan sahabat sekamar dan diterima baik di lingkungan pergaulan.',
        hubunganPembinaMusyrif:
          'Merasa nyaman melapor ke musyrif putri bila mengalami kelelahan atau butuh obat maag.',
        kendalaBelajarMandiri:
          'Jam belajar malam cukup kondusif; perlu pendampingan pada soal Peluang & Kombinatorik.',
        keseimbanganIstirahatBelajar:
          'Perlu perbaikan pembagian waktu karena sering mengerjakan tugas organisasi saat jam istirahat.',
        targetMotivasiBelajar:
          'Motivasi tetap tinggi untuk masuk Pendidikan Dokter UI/UGM.',
        kualitasDurasiTidur:
          'Durasi tidur masih di bawah 6 jam saat pekan padat; ditargetkan naik menjadi 7 jam.',
        polaMakanKesehatan:
          'Nafsu makan baik namun perlu menjaga jadwal makan agar maag ringan tidak kambuh.',
        kebutuhanLogistikPribadi:
          'Perlengkapan seragam dan kebutuhan pribadi asrama mencukupi.',
      },
      rencanaAksi: [
        {
          id: 'act-n1',
          text: 'Finalisasi kerangka abstrak riset herbal antimikroba bersama pembina KIR',
          completed: true,
        },
        {
          id: 'act-n2',
          text: 'Tuntaskan bank soal Penalaran Matematika topik Peluang & Statistika (40 soal)',
          completed: true,
        },
        {
          id: 'act-n3',
          text: 'Ikuti Tryout SNBT #4 dengan target tembus skor 710+',
          completed: false,
        },
      ],
      lombaDiikuti: [
        {
          id: 'past-n1',
          nama: 'Olimpiade Kedokteran Dasar Nasional (OKDN) Unair',
          tingkat: 'Nasional',
          bidang: 'Biologi & Kedokteran',
          penyelenggara: 'Fakultas Kedokteran Universitas Airlangga',
          hasil: 'Finalis 15 Besar Nasional',
          tier: 'finalis',
          sudahDikurasi: true,
        },
      ],
      kurasiLomba: [
        {
          id: 'cur-n1',
          bankId: 'bank-2',
          nama: 'Lomba Karya Tulis Ilmiah Nasional (LKTIN) Bio-Medik UGM',
          tingkat: 'Nasional',
          bidang: 'Biologi & Kesehatan',
          penyelenggara: 'Fakultas Kedokteran, Kesehatan Masyarakat & Keperawatan UGM',
          deadline: '2026-12-12',
          linkInfo: 'https://fkkmk.ugm.ac.id/lktin',
          status: 'Direkomendasikan',
          sudahDikurasi: true,
        },
        {
          id: 'cur-n2',
          bankId: 'bank-4',
          nama: 'National Science & Innovation Fair (NSIF) 2027',
          tingkat: 'Nasional',
          bidang: 'Sains Terapan & Riset',
          penyelenggara: 'Pusat Prestasi Sains Nusantara',
          deadline: '2027-01-10',
          linkInfo: 'https://nsif.or.id',
          status: 'Direkomendasikan',
          sudahDikurasi: false,
        },
      ],
      pemetaanJurusan: {
        pilihan1Jurusan: 'Pendidikan Dokter',
        pilihan1Kampus: 'Universitas Indonesia (UI)',
        pilihan2Jurusan: 'Kedokteran',
        pilihan2Kampus: 'Universitas Gadjah Mada (UGM)',
        evaluasiPeluang:
          'Posisi nilai rapor saat ini masuk 3 besar paralel IPA 2. Perlu dorongan satu prestasi juara di tingkat nasional (LKTIN Bio-Medik UGM menjadi target strategis) agar portofolio SNBP semakin kuat menghadapi keketatan FK UI/UGM.',
      },
      komentar: [],
    },
    {
      id: 'post-dimas-okt26',
      studentId: 'std-dimas',
      bulan: 'Oktober',
      tahun: 2026,
      tanggalSesi: '2026-10-25',
      createdAt: '2026-10-25T15:30:00.000Z',
      progresBelajar:
        'Peningkatan terlihat pada mata pelajaran Ekonomi (89) dan Sosiologi (88). Skor Tryout SNBT #3 berada di angka 648.',
      kendalaSolusi:
        'Kendala: Kurang percaya diri pada soal aljabar dan Penalaran Kuantitatif. Solusi: Pendampingan tutor sebaya 2 kali seminggu dari level dasar bertahap.',
      aspekPembinaan: {
        tingkatStresKelelahan:
          'Merasa sedikit terbebani mengejar ketertinggalan materi Matematika Dasar.',
        rinduRumah:
          'Merindukan keluarga saat membantu usaha kuliner akhir pekan, namun tetap semangat kembali ke asrama.',
        moodDominan:
          'Senang saat diskusi studi kasus ekonomi; cemas ketika menghadapi kuis hitung cepat.',
        hubunganTemanSekamar:
          'Hubungan dengan teman sekamar sangat baik dan saling membantu belajar kelompok.',
        kenyamananBerinteraksi:
          'Sangat nyaman berinteraksi, aktif berdiskusi, dan memiliki banyak teman dekat.',
        hubunganPembinaMusyrif:
          'Dekat dengan pembina asrama dan terbuka saat meminta izin mengikuti les tambahan.',
        kendalaBelajarMandiri:
          'Jam belajar malam kadang terdistraksi obrolan kamar; butuh fokus pada Matematika Dasar.',
        keseimbanganIstirahatBelajar:
          'Cukup seimbang antara kegiatan wajib asrama, futsal sore, dan belajar malam.',
        targetMotivasiBelajar:
          'Motivasi mulai meningkat kembali setelah didampingi tutor sebaya.',
        kualitasDurasiTidur:
          'Tidur cukup 7 jam, sesekali begadang saat mempersiapkan acara kepanitiaan.',
        polaMakanKesehatan:
          'Cocok dengan menu asrama; selalu membawa inhaler cadangan untuk antisipasi asma ringan.',
        kebutuhanLogistikPribadi:
          'Seragam dan kebutuhan harian cukup; sepatu olahraga baru saja diganti.',
      },
      rencanaAksi: [
        {
          id: 'act-d1',
          text: 'Selesaikan modul fondasi Aljabar & Persamaan Linear (Bab 1–3)',
          completed: true,
        },
        {
          id: 'act-d2',
          text: 'Buat ringkasan tren inflasi & suku bunga BI kuartal III sebagai bahan esai lomba ekonomi',
          completed: false,
        },
        {
          id: 'act-d3',
          text: 'Konsultasikan nilai rapor Ekonomi & Matematika dengan orang tua pada akhir bulan',
          completed: true,
        },
      ],
      lombaDiikuti: [
        {
          id: 'past-d1',
          nama: 'National Business Case Challenge SMA 2026',
          tingkat: 'Nasional',
          bidang: 'Bisnis & Ekonomi',
          penyelenggara: 'SBM Institut Teknologi Bandung',
          hasil: 'Juara 3 (Medali Perunggu)',
          tier: 'perunggu',
          sudahDikurasi: false,
        },
      ],
      kurasiLomba: [
        {
          id: 'cur-d1',
          bankId: 'bank-3',
          nama: 'Olimpiade Ekonomi Nasional (OEN) FEB UI',
          tingkat: 'Nasional',
          bidang: 'Ekonomi & Keuangan',
          penyelenggara: 'BEM FEB Universitas Indonesia',
          deadline: '2026-12-18',
          linkInfo: 'https://oen-febui.org',
          status: 'Direkomendasikan',
          sudahDikurasi: true,
        },
      ],
      pemetaanJurusan: {
        pilihan1Jurusan: 'Ilmu Ekonomi',
        pilihan1Kampus: 'Universitas Gadjah Mada (UGM)',
        pilihan2Jurusan: 'Manajemen Bisnis',
        pilihan2Kampus: 'Institut Teknologi Sepuluh Nopember (ITS)',
        evaluasiPeluang:
          'Peluang di Manajemen Bisnis ITS cukup terbuka melalui jalur SNBT maupun prestasi bisnis, sedangkan untuk Ilmu Ekonomi UGM masih membutuhkan kenaikan skor Penalaran Kuantitatif minimal +50 poin agar aman di atas passing grade tahun lalu.',
      },
      komentar: [
        {
          id: 'com-d1',
          authorName: 'Ibu Dian Wijaya, M.Pd.',
          createdAt: '2026-11-04T09:10:00.000Z',
          text: 'Orang tua Dimas sudah dihubungi via WhatsApp dan sangat mendukung jadwal les tambahan Penalaran Kuantitatif tiap Rabu sore.',
        },
      ],
    },
    {
      id: 'post-rakha-okt26',
      studentId: 'std-rakha',
      bulan: 'Oktober',
      tahun: 2026,
      tanggalSesi: '2026-10-22',
      createdAt: '2026-10-22T10:00:00.000Z',
      progresBelajar:
        'Rakha mempertahankan tren nilai di atas 90 pada seluruh mapel peminatan MIPA. Skor Tryout SNBT #3 meraih 676.',
      kendalaSolusi:
        'Kendala: Terlalu lama mengecek ulang hitungan di awal soal. Solusi: Aturan maksimal 90 detik per soal.',
      aspekPembinaan: {
        tingkatStresKelelahan:
          'Tingkat stres rendah; mampu mengatur ritme latihan soal olimpiade dan tugas kelas.',
        rinduRumah:
          'Sudah terbiasa tinggal di asrama dan tidak mengalami homesickness yang mengganggu.',
        moodDominan:
          'Antusias menjelang babak final KSAN; sedikit cemas mengatur waktu pengerjaan tryout.',
        hubunganTemanSekamar:
          'Baik dan kondusif, kamar tenang saat jam belajar.',
        kenyamananBerinteraksi:
          'Nyaman berinteraksi dengan teman satu tim KOIR maupun teman sekamar.',
        hubunganPembinaMusyrif:
          'Komunikasi dengan pembina berjalan baik dan tertib.',
        kendalaBelajarMandiri:
          'Belajar mandiri berjalan efektif; fokus meningkatkan kecepatan subtes Pemahaman Umum.',
        keseimbanganIstirahatBelajar:
          'Waktu belajar dan istirahat terkelola dengan baik.',
        targetMotivasiBelajar:
          'Motivasi belajar terjaga tinggi.',
        kualitasDurasiTidur:
          'Tidur rutin pukul 22.00–04.45 WIB dengan kualitas baik.',
        polaMakanKesehatan:
          'Pola makan teratur dan kondisi fisik sehat.',
        kebutuhanLogistikPribadi:
          'Seluruh kebutuhan pribadi dan seragam mencukupi.',
      },
      rencanaAksi: [
        {
          id: 'act-r0-1',
          text: 'Ikuti babak final Kompetisi Sains & Algoritma Nasional dengan simulasi 2 jam penuh',
          completed: true,
        },
        {
          id: 'act-r0-2',
          text: 'Evaluasi hasil Tryout #3 bersama mentor subtes Bahasa Indonesia',
          completed: true,
        },
      ],
      lombaDiikuti: [
        {
          id: 'past-r0-1',
          nama: 'Penyisihan Kompetisi Sains & Algoritma Nasional (KSAN)',
          tingkat: 'Nasional',
          bidang: 'Informatika',
          penyelenggara: 'Komunitas Olimpiade Informatika Indonesia',
          hasil: 'Medali Emas Regional & Lolos Nasional',
          tier: 'emas',
          sudahDikurasi: true,
        },
      ],
      kurasiLomba: [],
      pemetaanJurusan: {
        pilihan1Jurusan:
          'Sekolah Teknik Elektro dan Informatika - Komputasi (STEI-K)',
        pilihan1Kampus: 'Institut Teknologi Bandung (ITB)',
        pilihan2Jurusan: 'Ilmu Komputer',
        pilihan2Kampus: 'Universitas Gadjah Mada (UGM)',
        evaluasiPeluang:
          'Pilihan 1 tetap STEI-K ITB karena kesesuaian minat pemrograman kompetitif sangat kuat. Pilihan 2 masih dievaluasi antara Ilmu Komputer UI atau UGM berdasarkan sebaran alumni tahun sebelumnya.',
      },
      komentar: [],
    },
  ],
  extraAchievements: [
    {
      id: 'ach-1',
      studentId: 'std-rakha',
      nama: 'Olimpiade Sains Nasional Tingkat Provinsi (OSN-P) Informatika',
      tingkat: 'Provinsi',
      bidang: 'Informatika & Komputer',
      penyelenggara: 'Puspresnas Kemendikbudristek',
      tanggal: '2026-07-18',
      periode: '18/07/2026',
      hasil: 'Juara 1 Tingkat Provinsi',
      tier: 'emas',
      sudahDikurasi: true,
      createdAt: '2026-07-18T10:00:00.000Z',
    },
    {
      id: 'ach-2',
      studentId: 'std-nadia',
      nama: 'Kompetisi Riset Biologi Remaja Nasional (KRBRN)',
      tingkat: 'Nasional',
      bidang: 'Biologi Molekuler',
      penyelenggara: 'LIPI / BRIN Muda',
      tanggal: '2026-08-22',
      periode: '22/08/2026',
      hasil: 'Medali Perak Karya Ilmiah',
      tier: 'perak',
      sudahDikurasi: true,
      createdAt: '2026-08-22T10:00:00.000Z',
    },
    {
      id: 'ach-3',
      studentId: 'std-dimas',
      nama: 'Lomba Debat Ekonomi & Kebijakan Publik SMA',
      tingkat: 'Nasional',
      bidang: 'Ekonomi',
      penyelenggara: 'Fakultas Ekonomi UNPAD',
      tanggal: '2026-09-15',
      periode: '15/09/2026',
      hasil: 'Best Speaker & Juara 2 Tim',
      tier: 'perak',
      sudahDikurasi: false,
      createdAt: '2026-09-15T10:00:00.000Z',
    },
  ],
  organizations: [
    {
      id: 'org-1',
      studentId: 'std-rakha',
      namaOrganisasi: 'Klub Olimpiade Informatika & Robotik (KOIR)',
      jabatan: 'Ketua Divisi Pemrograman Kompetitif',
      periode: '2025 – 2026',
      kategori: 'Ekstrakurikuler',
      catatan:
        'Mengajar materi C++ dasar dan struktur data untuk 18 anggota kelas X–XI setiap Jumat sore.',
    },
    {
      id: 'org-2',
      studentId: 'std-rakha',
      namaOrganisasi: 'OSIS Seksi Bidang TIK & Publikasi Digital',
      jabatan: 'Koordinator Sistem Informasi Sekolah',
      periode: '2025 – 2026',
      kategori: 'Organisasi',
      catatan:
        'Mengelola portal pendaftaran kegiatan lomba internal sekolah dan dokumentasi daring.',
    },
    {
      id: 'org-3',
      studentId: 'std-nadia',
      namaOrganisasi: 'Palang Merah Remaja (PMR) Wira',
      jabatan: 'Ketua Umum',
      periode: '2025 – 2026',
      kategori: 'Ekstrakurikuler',
      catatan:
        'Memimpin 45 anggota; mulai Oktober 2026 mendelegasikan tugas harian ke wakil agar fokus persiapan UTBK.',
    },
    {
      id: 'org-4',
      studentId: 'std-nadia',
      namaOrganisasi: 'Kelompok Ilmiah Remaja (KIR) Sains Hayati',
      jabatan: 'Anggota Tim Riset Senior',
      periode: '2024 – 2026',
      kategori: 'Ekstrakurikuler',
      catatan:
        'Aktif menyusun penelitian uji efektivitas ekstrak daun sirih sebagai antiseptik alami.',
    },
    {
      id: 'org-5',
      studentId: 'std-dimas',
      namaOrganisasi: 'Majelis Perwakilan Kelas (MPK)',
      jabatan: 'Komisi Aspirasi & Anggaran',
      periode: '2025 – 2026',
      kategori: 'Organisasi',
      catatan:
        'Menyusun laporan evaluasi anggaran program kerja OSIS setiap akhir semester.',
    },
    {
      id: 'org-6',
      studentId: 'std-dimas',
      namaOrganisasi: 'Panitia Festival Kewirausahaan & Pasar Siswa',
      jabatan: 'Ketua Pelaksana',
      periode: 'September 2026',
      kategori: 'Kepanitiaan',
      catatan:
        'Berhasil menggandeng 22 stan UMKM pelajar dengan total transaksi lebih dari Rp18 juta.',
    },
  ],
  violations: [
    {
      id: 'vio-1',
      studentId: 'std-dimas',
      judul: 'Terlambat mengikuti apel pagi asrama (2 kali dalam sepekan)',
      kategori: 'Kedisiplinan Asrama',
      tingkat: 'Ringan',
      tanggal: '2026-11-12',
      tindakLanjut:
        'Pembinaan jadwal tidur & pemasangan alarm bersama musyrif kamar; berkomitmen bangun pukul 04.30 WIB.',
      status: 'Dalam Pembinaan',
      createdAt: '2026-11-12T08:00:00.000Z',
    },
    {
      id: 'vio-2',
      studentId: 'std-nadia',
      judul: 'Melewati batas jam malam belajar mandiri di ruang baca',
      kategori: 'Tata Tertib Asrama',
      tingkat: 'Ringan',
      tanggal: '2026-10-20',
      tindakLanjut:
        'Sudah diberikan nasihat oleh pembina agar menyelesaikan rangkuman sebelum pukul 22.00 WIB demi menjaga kesehatan.',
      status: 'Selesai',
      createdAt: '2026-10-20T09:00:00.000Z',
    },
  ],
  photos: [
    {
      id: 'pic-1',
      studentId: 'std-rakha',
      imageUrl: '/src/assets/images/foto_sesi_pembinaan_1796350679550.jpg',
      caption:
        'Sesi pembinaan akademik bulanan di perpustakaan bersama Ibu Dian membahas strategi Tryout SNBT & persiapan ARKAVIDIA 10.0.',
      tanggal: '2026-11-26',
      kategori: 'Sesi Pembinaan',
    },
    {
      id: 'pic-2',
      studentId: 'std-nadia',
      imageUrl: '/src/assets/images/foto_lomba_prestasi_1796350679252.jpg',
      caption:
        'Penyerahan piala dan piagam penghargaan tim lomba nasional SMA di aula utama sekolah.',
      tanggal: '2026-10-19',
      kategori: 'Prestasi Lomba',
    },
    {
      id: 'pic-3',
      studentId: 'std-dimas',
      imageUrl: '/src/assets/images/foto_kegiatan_organisasi_1796350681751.jpg',
      caption:
        'Rapat koordinasi program kerja organisasi siswa dan perencanaan kegiatan sains serta kewirausahaan.',
      tanggal: '2026-10-11',
      kategori: 'Organisasi',
    },
    {
      id: 'pic-4',
      studentId: 'std-rakha',
      imageUrl: '/src/assets/images/cover_academic_campus_1795793499129.jpg',
      caption:
        'Dokumentasi kunjungan studi kampus untuk pengenalan fakultas & pemetaan target jurusan kuliah.',
      tanggal: '2026-09-28',
      kategori: 'Studi Kampus',
    },
  ],
};
