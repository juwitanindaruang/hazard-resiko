import type { AvatarRankInfo, AvatarRankName, K3ModuleSection, ObbyStage } from '../types';

export const APP_IMAGES = {
  heroObby: '/src/assets/images/roblox_nurse_hero_1797099751787.jpg',
  isolationWard: '/src/assets/images/isolation_ward_obby_1797099751278.jpg',
  cadetNurse: '/src/assets/images/rank_cadet_nurse_1797099753544.jpg',
  safetyWarden: '/src/assets/images/rank_safety_warden_1797099753829.jpg',
} as const;

export const AVATAR_RANKS: AvatarRankInfo[] = [
  {
    name: 'Cadet Nurse',
    minScore: 0,
    maxScore: 24999,
    level: 1,
    titleId: 'Perawat Kadet K3',
    description: 'Tahap awal penguasaan identifikasi hazard klinis dan kewaspadaan dasar.',
    accentHex: '#475569',
    image: APP_IMAGES.cadetNurse,
  },
  {
    name: 'Ward Safety Ranger',
    minScore: 25000,
    maxScore: 44999,
    level: 2,
    titleId: 'Penjaga Keselamatan Bangsal',
    description: 'Terampil menerapkan HIRARC, PEME, dan hierarki pengendalian bahaya.',
    accentHex: '#0284C7',
    image: APP_IMAGES.cadetNurse,
  },
  {
    name: 'Infection Control Hero',
    minScore: 45000,
    maxScore: 64999,
    level: 3,
    titleId: 'Pahlawan Pencegahan Infeksi',
    description: 'Tangguh mengamankan prosedur ruang isolasi HIV, TB, Covid-19, dan PAK.',
    accentHex: '#059669',
    image: APP_IMAGES.safetyWarden,
  },
  {
    name: 'Chief K3 Warden',
    minScore: 65000,
    maxScore: null,
    level: 4,
    titleId: 'Komandan Utama K3 Keperawatan',
    description: 'Penguasaan paripurna standar AS/NZS 4360, Permenaker, Kepmenkes, dan asuhan aman.',
    accentHex: '#D97706',
    image: APP_IMAGES.safetyWarden,
  },
];

export function getRankByScore(score: number): AvatarRankInfo {
  if (score >= 65000) return AVATAR_RANKS[3];
  if (score >= 45000) return AVATAR_RANKS[2];
  if (score >= 25000) return AVATAR_RANKS[1];
  return AVATAR_RANKS[0];
}

export function getRankInfoByName(name: AvatarRankName): AvatarRankInfo {
  return AVATAR_RANKS.find((r) => r.name === name) ?? AVATAR_RANKS[0];
}

export const K3_MODULES: K3ModuleSection[] = [
  {
    id: 1,
    code: 'Bagian 01',
    title: 'Hazard vs Risiko & Rumus Risk = Hazard + Exposure',
    slideRange: 'Slide 1–5',
    regulationOrRef: 'Konsep Dasar K3 Keperawatan',
    summary:
      'Memahami perbedaan fundamental antara bahaya (hazard) sebagai sumber potensi cedera dengan risiko (risk) sebagai probabilitas dan dampak kerugian akibat terjadinya pajanan (exposure) pada perawat maupun pasien.',
    formula: {
      expression: 'Risk = Hazard + Exposure',
      caption:
        'Tanpa adanya pajanan (exposure), suatu sumber bahaya (hazard) tidak langsung menimbulkan insiden. Memutus pajanan akan menurunkan tingkat risiko secara signifikan.',
    },
    keyPoints: [
      {
        label: 'Hazard (Bahaya)',
        detail:
          'Segala sumber, situasi, atau tindakan yang berpotensi menimbulkan cedera, penyakit akibat kerja, kerusakan properti, atau gangguan lingkungan (contoh: jarum bekas pakai, lantai licin, aerosol TB).',
      },
      {
        label: 'Risk (Risiko)',
        detail:
          'Kombinasi antara kemungkinan (likelihood/probability) terjadinya suatu peristiwa berbahaya dengan tingkat keparahan (consequence/severity) dampak yang ditimbulkannya.',
      },
      {
        label: 'Exposure (Pajanan)',
        detail:
          'Kontak aktual antara pekerja kesehatan dengan sumber bahaya melalui jalur inhalasi, perkutan (tusukan), mukokutan (percikan), atau beban fisik berulang.',
      },
      {
        label: 'Implikasi Klinis Keperawatan',
        detail:
          'Perawat tidak selalu dapat menghilangkan pasien infeksius (hazard), tetapi dapat memutus exposure melalui ventilasi tekanan negatif, safety box, dan APD yang sesuai.',
      },
    ],
    clinicalTip:
      'Jarum suntik di dalam safety box tertutup tetap merupakan hazard benda tajam, tetapi risikonya mendekati nol karena jalur exposure terhadap perawat telah diputus.',
  },
  {
    id: 2,
    code: 'Bagian 02',
    title: 'Standar Manajemen Risiko AS/NZS 4360:2004',
    slideRange: 'Slide 6–10',
    regulationOrRef: 'AS/NZS 4360:2004 Risk Management Standard',
    summary:
      'Standar internasional dari Australia dan Selandia Baru yang menjadi rujukan utama penerapan manajemen risiko sistematis di fasilitas pelayanan kesehatan, menekankan siklus berkelanjutan dari penetapan konteks hingga evaluasi.',
    keyPoints: [
      {
        label: '1. Menetapkan Konteks (Establish the Context)',
        detail:
          'Menentukan ruang lingkup, sasaran keselamatan, parameter lingkungan internal-eksternal unit layanan (IGD, ICU, ruang isolasi), serta kriteria risiko yang dapat diterima.',
      },
      {
        label: '2. Identifikasi Risiko (Identify Risks)',
        detail:
          'Mengenali apa, kapan, di mana, dan bagaimana potensi bahaya dapat terjadi selama tindakan keperawatan berlangsung.',
      },
      {
        label: '3. Analisis & Evaluasi Risiko',
        detail:
          'Menilai probabilitas dan dampak risiko berdasarkan pengendalian yang ada, lalu membandingkannya dengan kriteria risiko untuk menentukan prioritas penanganan.',
      },
      {
        label: '4. Pengendalian Risiko (Treat Risks)',
        detail:
          'Memilih opsi mitigasi terbaik: menghindari risiko, menurunkan kemungkinan/dampak, memindahkan risiko, atau menerima risiko residual yang terkelola.',
      },
      {
        label: '5. Komunikasi, Konsultasi & Pemantauan',
        detail:
          'Berlangsung di setiap tahap melalui pelaporan insiden, audit K3 berkala, dan koordinasi multidisiplin antara perawat, dokter, PPI, dan manajemen RS.',
      },
    ],
    clinicalTip:
      'Dua proses pendukung pada AS/NZS 4360:2004 yang selalu aktif paralel di setiap tahapan adalah Komunikasi & Konsultasi serta Pemantauan & Tinjauan (Monitor & Review).',
  },
  {
    id: 3,
    code: 'Bagian 03',
    title: 'Faktor Bahaya Lingkungan Kerja & Konsep PEME',
    slideRange: 'Slide 11–15',
    regulationOrRef: 'Klasifikasi Bahaya Kerja & Kerangka PEME',
    summary:
      'Sumber bahaya di tatanan layanan kesehatan dianalisis melalui empat pilar PEME (People, Equipment, Material, Environment) serta dikelompokkan ke dalam lima golongan faktor bahaya kerja.',
    formula: {
      expression: 'PEME = People · Equipment · Material · Environment',
      caption:
        'Keempat unsur kerja ini saling berinteraksi; kegagalan pada satu unsur dapat memicu kecelakaan kerja atau infeksi nosokomial.',
    },
    keyPoints: [
      {
        label: 'People (Manusia)',
        detail:
          'Kelelahan shift malam, kurang pelatihan SOP, ketidakpatuhan cuci tangan/APD, stres kerja, dan praktik tidak aman seperti recapping jarum dua tangan.',
      },
      {
        label: 'Equipment (Peralatan)',
        detail:
          'Alat medis rusak, kabel monitor terkelupas, bed pasien tanpa rem/side rail, atau ketiadaan alat bantu transfer pasien (patient lift).',
      },
      {
        label: 'Material (Bahan)',
        detail:
          'Cairan tubuh infeksius, obat kemoterapi/sitostatika, gas anestesi, disinfektan konsentrat tinggi (klorin, glutaraldehid), serta bahan mudah terbakar.',
      },
      {
        label: 'Environment (Lingkungan)',
        detail:
          'Ventilasi buruk, pencahayaan redup, lantai basah/licin, kebisingan alarm monitor, tata ruang sempit, dan suhu ruangan tidak ergonomis.',
      },
      {
        label: '5 Golongan Faktor Bahaya',
        detail:
          'Fisika (radiasi, bising, listrik, suhu), Kimia (antiseptik, sitostatika, lateks), Biologi (HIV, HBV, TB, SARS-CoV-2), Ergonomi (angkat pasien, postur statis), dan Psikososial (shift kerja, kekerasan pasien, burnout).',
      },
    ],
    clinicalTip:
      'Saat menginvestigasi insiden tertusuk jarum, periksa keempat unsur PEME: teknik perawat (People), desain safety needle/box (Equipment), darah pasien (Material), dan pencahayaan ruang tindakan (Environment).',
  },
  {
    id: 4,
    code: 'Bagian 04',
    title: 'Proses Manajemen Risiko & HIRARC',
    slideRange: 'Slide 16–20',
    regulationOrRef: 'HIRARC (Hazard Identification, Risk Assessment, and Risk Control)',
    summary:
      'HIRARC adalah metodologi operasional untuk memetakan bahaya di setiap prosedur keperawatan, menghitung skor risiko melalui matriks Kemungkinan × Keparahan, dan menetapkan pengendalian terukur.',
    formula: {
      expression: 'Skor Risiko = Likelihood (Kemungkinan) × Severity (Keparahan)',
      caption:
        'Semakin tinggi skor risiko (Low, Medium, High, Extreme), semakin mendesak tindakan pengendalian dan eskalasi manajemen yang diperlukan.',
    },
    keyPoints: [
      {
        label: 'HI — Hazard Identification',
        detail:
          'Mengidentifikasi seluruh bahaya rutin maupun non-rutin menggunakan observasi lapangan, Job Safety Analysis (JSA), inspeksi ruangan, dan laporan insiden/near-miss.',
      },
      {
        label: 'RA — Risk Assessment',
        detail:
          'Mengevaluasi probabilitas kejadian (skala 1–5: Rare hingga Almost Certain) dan tingkat keparahan (skala 1–5: Insignificant hingga Catastrophic) untuk mendapatkan kategori risiko.',
      },
      {
        label: 'RC — Risk Control',
        detail:
          'Menetapkan langkah pengendalian sesuai hierarki K3, menunjuk penanggung jawab, menetapkan batas waktu, serta menilai ulang risiko sisa (residual risk).',
      },
      {
        label: 'Prinsip Near-Miss (Nyaris Cedera)',
        detail:
          'Pelaporan kejadian nyaris cedera wajib dilakukan tanpa budaya menyalahkan (non-punitive) untuk mencegah kecelakaan fatal di kemudian hari.',
      },
    ],
    clinicalTip:
      'HIRARC bukan dokumen sekali buat; ia harus ditinjau ulang setiap kali ada prosedur baru, alat medis baru, renovasi ruangan, atau pasca terjadinya insiden K3.',
  },
  {
    id: 5,
    code: 'Bagian 05',
    title: 'Hierarki Pengendalian Risiko (Permenaker No. 05/MEN/1996)',
    slideRange: 'Slide 21–24',
    regulationOrRef: 'Permenaker No. 05/MEN/1996 tentang Sistem Manajemen K3 (SMK3)',
    summary:
      'Pengendalian bahaya wajib diterapkan berurutan dari tingkat paling efektif (menghilangkan sumber bahaya) hingga lapisan pertahanan terakhir (APD), bukan langsung mengandalkan APD semata.',
    keyPoints: [
      {
        label: '1. Eliminasi (Paling Efektif)',
        detail:
          'Menghilangkan sumber bahaya secara fisik dari area kerja, misalnya menghentikan penggunaan termometer air raksa (merkuri) atau menghilangkan proses manual yang tidak perlu.',
      },
      {
        label: '2. Substitusi',
        detail:
          'Mengganti bahan, alat, atau proses berbahaya dengan alternatif yang lebih aman, misalnya mengganti disinfektan toksik dengan bahan rendah iritasi atau sarung tangan lateks dengan nitril bebas alergi.',
      },
      {
        label: '3. Rekayasa Teknik (Engineering Control)',
        detail:
          'Memisahkan pekerja dari bahaya melalui desain fisik/alat: ruang isolasi tekanan negatif + HEPA filter, safety needle/retractable syringe, safety box tahan tusuk, dan biological safety cabinet.',
      },
      {
        label: '4. Pengendalian Administratif',
        detail:
          'Mengatur cara kerja melalui SOP, rotasi jadwal shift, pembatasan jam pajanan, pelatihan K3 rutin, rambu peringatan bahaya, serta program vaksinasi Hepatitis B.',
      },
      {
        label: '5. Alat Pelindung Diri / APD (Lapisan Terakhir)',
        detail:
          'Melindungi individu saat bahaya tidak sepenuhnya hilang: sarung tangan, masker bedah/N95, pelindung mata/face shield, gaun/coverall, dan sepatu tertutup.',
      },
    ],
    clinicalTip:
      'Mengganti jarum biasa dengan needleless IV system termasuk Substitusi/Rekayasa Teknik, sedangkan memasang poster larangan recapping termasuk Pengendalian Administratif.',
  },
  {
    id: 6,
    code: 'Bagian 06',
    title: 'Bahaya di Rumah Sakit (Kepmenkes No. 432/MENKES/SK/IV/2007)',
    slideRange: 'Slide 25–28',
    regulationOrRef: 'Kepmenkes No. 432/MENKES/SK/IV/2007 Pedoman Manajemen K3RS',
    summary:
      'Rumah sakit merupakan tempat kerja berisiko tinggi dengan kompleksitas bahaya potensial yang dapat mengancam tenaga kesehatan, pasien, pengunjung, dan masyarakat sekitar.',
    keyPoints: [
      {
        label: 'Bahaya Fisik RS',
        detail:
          'Radiasi pengion (X-ray, CT-Scan, radioterapi), kebisingan genset/ICU, pencahayaan kurang, suhu ekstrem (CSSD/laundry), getaran, serta bahaya listrik dan kebakaran (oksigen bertekanan).',
      },
      {
        label: 'Bahaya Biologi RS',
        detail:
          'Virus (HIV, Hepatitis B/C, SARS-CoV-2), bakteri (Mycobacterium tuberculosis, MRSA), jamur, dan parasit melalui darah, droplet, airborne, serta limbah infeksius.',
      },
      {
        label: 'Bahaya Kimia RS',
        detail:
          'Obat sitostatika/kemoterapi, gas anestesi (halotan, N2O), formalin/glutaraldehid, etilen oksida, merkuri, dan agen pembersih korosif.',
      },
      {
        label: 'Bahaya Ergonomi & Mekanik',
        detail:
          'Mengangkat/memindahkan pasien manual (risiko low back pain/HNP), berdiri terlalu lama di kamar operasi, mendorong brankar berat, dan tertusuk benda tajam.',
      },
      {
        label: 'Bahaya Psikososial & Limbah Medis',
        detail:
          'Beban kerja tinggi, kerja bergilir (shift), konflik interpersonal, kekerasan verbal/fisik dari pasien atau keluarga, serta pengelolaan limbah B3/infeksius yang tidak sesuai kode warna.',
      },
    ],
    clinicalTip:
      'Pemilahan limbah RS sesuai warna kantong: Kuning untuk limbah infeksius/patologis, Ungu untuk sitostatika, Cokelat untuk kimia/farmasi kedaluwarsa, Merah untuk radioaktif, dan Hitam untuk domestik.',
  },
  {
    id: 7,
    code: 'Bagian 07',
    title: 'Penyakit Akibat Kerja (PAK) — Kepmenaker 01/MEN/1981 & WHO',
    slideRange: 'Slide 29–32',
    regulationOrRef: 'Kepmenakertrans No. 01/MEN/1981 & Klasifikasi WHO',
    summary:
      'Membedakan Penyakit Akibat Kerja (PAK) yang memiliki penyebab spesifik di tempat kerja dengan Penyakit Akibat Hubungan Kerja (PAHK), serta kewajiban deteksi dini, pelaporan 2×24 jam, dan pencegahannya.',
    keyPoints: [
      {
        label: 'Kepmenakertrans No. 01/MEN/1981',
        detail:
          'Mengatur kewajiban melapor Penyakit Akibat Kerja (30 kelompok penyakit) secara tertulis kepada instansi ketenagakerjaan dalam waktu paling lambat 2×24 jam setelah diagnosis ditegakkan.',
      },
      {
        label: '4 Kategori Penyakit Hubungan Kerja (WHO)',
        detail:
          '(1) Penyakit yang hanya disebabkan oleh pekerjaan (mis. pneumokoniosis); (2) Pekerjaan sebagai salah satu penyebab; (3) Pekerjaan sebagai faktor pemberat/kontributor (mis. asma, nyeri punggung bawah); (4) Penyakit yang memperberat kondisi yang sudah ada.',
      },
      {
        label: 'Contoh PAK pada Perawat',
        detail:
          'Infeksi Hepatitis B/C atau HIV pasca tertusuk jarum (NSI), Tuberkulosis paru akibat pajanan airborne, dermatitis kontak akibat lateks/disinfektan, gangguan muskuloskeletal (LBP/HNP), serta gangguan stres pascatrauma/burnout.',
      },
      {
        label: 'Upaya Pencegahan PAK',
        detail:
          'Pemeriksaan kesehatan awal, berkala, dan khusus (MCU), imunisasi Hepatitis B, surveilans K3, ergonomi kerja, serta tatalaksana profilaksis pasca pajanan (PEP) segera.',
      },
    ],
    clinicalTip:
      'Perbedaan utama: PAK disebabkan secara langsung oleh faktor spesifik pekerjaan (occupational disease), sedangkan PAHK bersifat multifaktorial di mana pekerjaan ikut memicu atau memperberat penyakit (work-related disease).',
  },
  {
    id: 8,
    code: 'Bagian 08',
    title: '5 Tahap Asuhan Keperawatan & Studi Kasus Ruang Isolasi',
    slideRange: 'Slide 33–40',
    regulationOrRef: 'Proses Keperawatan Aman K3 & Kewaspadaan Berbasis Transmisi',
    summary:
      'Integrasi prinsip pencegahan risiko dan hazard pada kelima tahap proses keperawatan serta penerapan protokol keselamatan spesifik pada empat zona ruang isolasi berisiko tinggi.',
    keyPoints: [
      {
        label: '1. Pengkajian (Assessment)',
        detail:
          'Mengidentifikasi status infeksius pasien, potensi agresi, risiko jatuh, kondisi lingkungan ruangan, serta kesiapan alat dan APD sebelum melakukan kontak.',
      },
      {
        label: '2. Diagnosis Keperawatan',
        detail:
          'Merumuskan masalah keselamatan aktual maupun potensial (mis. Risiko Infeksi, Risiko Cedera, Risiko Perilaku Kekerasan) berdasarkan data klinis dan analisis bahaya.',
      },
      {
        label: '3. Perencanaan (Planning)',
        detail:
          'Menyusun rencana intervensi sesuai SOP K3, memilih level APD tepat guna, menyiapkan safety box di jangkauan lengan, serta menentukan bantuan tim bila pasien tidak kooperatif.',
      },
      {
        label: '4. Implementasi',
        detail:
          'Melaksanakan 5 Momen Cuci Tangan WHO, teknik aseptik, tidak melakukan recapping jarum, mekanika tubuh ergonomis saat mobilisasi pasien, dan kepatuhan urutan donning/doffing APD.',
      },
      {
        label: '5. Evaluasi',
        detail:
          'Menilai efektivitas proteksi, memeriksa keutuhan APD setelah tindakan, memantau tanda pajanan/insiden, mendokumentasikan tindakan, serta melaporkan near-miss bila terjadi.',
      },
    ],
    clinicalTip:
      'Urutan melepas APD (doffing) yang benar adalah langkah paling krusial mencegah kontaminasi diri: lepas bagian paling terkontaminasi (sarung tangan) lebih dulu dan lakukan kebersihan tangan di setiap transisi kritis.',
    caseStudies: [
      {
        id: 'hiv',
        wardName: 'Ruang Isolasi HIV / AIDS',
        transmissionType: 'Bloodborne & Cairan Tubuh (Kewaspadaan Standar)',
        primaryHazards: [
          'Luka tusuk jarum bekas pakai (Needle Stick Injury / NSI)',
          'Percikan darah atau cairan tubuh ke mukosa mata/mulut atau kulit luka',
          'Penanganan limbah benda tajam & linen terkontaminasi darah',
        ],
        nurseActions: [
          'Terapkan Kewaspadaan Standar pada semua pasien tanpa stigma',
          'Dilarang menutup kembali jarum (no recapping); langsung buang ke safety box tahan tusuk (isi maks 3/4)',
          'Jika terpajan: cuci luka dengan air mengalir & sabun (jangan diperas), lapor PPI/K3 segera, evaluasi PEP dalam < 72 jam (ideal 1–4 jam)',
        ],
        ppeSpec: 'Sarung tangan (double glove saat tindakan invasif), masker bedah + kacamata goggle/face shield bila ada risiko percikan, apron kedap air.',
      },
      {
        id: 'covid',
        wardName: 'Ruang Isolasi Covid-19',
        transmissionType: 'Droplet, Kontak & Airborne (khusus prosedur aerosol/AGP)',
        primaryHazards: [
          'Aerosol bervirus tinggi saat intubasi, suction terbuka, nebulisasi, atau CPR',
          'Kontaminasi silang saat melepas APD (doffing error)',
          'Kelelahan panas (heat stress) dan dehidrasi akibat penggunaan coverall berkepanjangan',
        ],
        nurseActions: [
          'Lakukan fit-test/seal check respirator N95 sebelum masuk ruang isolasi',
          'Gunakan ruang tekanan negatif saat melakukan Aerosol Generating Procedures (AGP)',
          'Terapkan sistem buddy system saat donning dan doffing serta batasi durasi shift zona merah',
        ],
        ppeSpec: 'Respirator N95/KN95 fit-tested, pelindung mata/face shield, gaun/coverall kedap cairan, sarung tangan, penutup kepala & sepatu boot/tertutup.',
      },
      {
        id: 'tb',
        wardName: 'Ruang Isolasi TB Paru',
        transmissionType: 'Airborne (Droplet Nuclei < 5 mikron melayang di udara)',
        primaryHazards: [
          'Inhalasi Mycobacterium tuberculosis saat pasien batuk atau pengambilan sampel dahak',
          'Ventilasi ruang perawatan tidak memadai (< 12 ACH) atau pintu ruang isolasi terbuka',
          'Risiko penularan TB Resistan Obat (TB-RO / MDR-TB)',
        ],
        nurseActions: [
          'Tempatkan pasien di ruang isolasi airborne bertekanan negatif (≥ 12 pertukaran udara/jam + HEPA filter) dengan pintu selalu tertutup',
          'Ajarkan pasien etika batuk dan berikan masker bedah pada pasien saat transportasi keluar ruangan',
          'Lakukan pengambilan sputum di bilik khusus berventilasi baik/ruang terbuka dengan posisi perawat membelakangi arah angin (upwind)',
        ],
        ppeSpec: 'Respirator partikulat N95 (wajib bagi perawat) + sarung tangan & gaun bila kontak sputum; pasien memakai masker bedah.',
      },
      {
        id: 'narkoba',
        wardName: 'Ruang Rehabilitasi Narkoba (NAPZA)',
        transmissionType: 'Hazard Psikososial, Perilaku Kekerasan & Infeksi Penyerta',
        primaryHazards: [
          'Agresi fisik/verbal akibat gejala putus zat (withdrawal) atau halusinasi/delusi',
          'Risiko cedera diri pasien (bunuh diri) dan penyalahgunaan benda tajam/obat di ruang rawat',
          'Risiko penyakit penyerta bloodborne (HIV, Hepatitis B/C) pada pengguna jarum suntik (IDU)',
        ],
        nurseActions: [
          'Jaga jarak aman, jangan membelakangi pasien, dan pastikan akses pintu keluar tidak terhalang',
          'Gunakan komunikasi terapeutik teknik de-eskalasi verbal dengan nada tenang dan tidak menghakimi',
          'Lakukan pengamanan lingkungan (singkirkan benda tajam/tali), kunci lemari psikotropika ganda, serta kerja tim saat pasien gaduh gelisah',
        ],
        ppeSpec: 'Pakaian kerja tanpa aksesori mudah ditarik (lanyard putus otomatis), alat komunikasi darurat/panic button, serta APD Kewaspadaan Standar saat tindakan invasif.',
      },
    ],
  },
];

export const OBBY_STAGES: ObbyStage[] = [
  {
    stage: 1,
    zoneName: 'Zona IGD — Tindakan Injeksi IV',
    hazardCategory: 'Hazard Biologi & Benda Tajam',
    slideRef: 'Slide 1–5 & 35',
    scenario:
      'Kamu baru selesai mengambil sampel darah pasien dengan status serologi belum diketahui. Di meja tindakan ada safety box berjarak 40 cm dan tutup jarum di baki. Apa langkah paling aman agar Risk = Hazard + Exposure tetap minimal?',
    choices: [
      {
        id: 's1-a',
        label: 'Menutup kembali jarum menggunakan dua tangan lalu membuangnya ke kantong kuning.',
        isSafe: false,
        feedback:
          'Berbahaya! Recapping dua tangan adalah penyebab tertinggi Needle Stick Injury (NSI), dan jarum tidak boleh dibuang ke kantong plastik biasa.',
        points: 0,
      },
      {
        id: 's1-b',
        label: 'Langsung membuang spuit beserta jarum tanpa recapping ke dalam safety box tahan tusuk.',
        isSafe: true,
        feedback:
          'Tepat! Membuang langsung tanpa menutup ulang jarum memutus pajanan (exposure) dan mematuhi Kewaspadaan Standar.',
        points: 200,
      },
      {
        id: 's1-c',
        label: 'Membengkokkan jarum di tepi bengkok agar tidak melukai petugas kebersihan.',
        isSafe: false,
        feedback:
          'Tidak aman! Membengkokkan atau mematahkan jarum justru meningkatkan risiko tusukan dan percikan darah.',
        points: 0,
      },
    ],
  },
  {
    stage: 2,
    zoneName: 'Zona Isolasi TB Paru — Pengambilan Sputum',
    hazardCategory: 'Hazard Biologi Airborne',
    slideRef: 'Slide 37–38',
    scenario:
      'Pasien suspek TB Paru MDR perlu dilakukan edukasi dan pengambilan dahak pagi. Pintu ruang isolasi bertekanan negatif terbuka sedikit dan hanya tersedia masker bedah di meja luar.',
    choices: [
      {
        id: 's2-a',
        label: 'Memakai masker bedah rangkap dua dan berdiri tepat di depan wajah pasien.',
        isSafe: false,
        feedback:
          'Kurang aman! Masker bedah tidak menyaring droplet nuclei airborne (< 5 mikron) dan tidak rapat di wajah.',
        points: 0,
      },
      {
        id: 's2-b',
        label: 'Mengambil respirator N95 fit-tested, memastikan pintu ruang tekanan negatif tertutup, dan berdiri di arah datang angin (upwind).',
        isSafe: true,
        feedback:
          'Hebat! Respirator N95, tekanan negatif ≥ 12 ACH, dan posisi upwind memutus inhalasi kuman TB airborne.',
        points: 200,
      },
      {
        id: 's2-c',
        label: 'Meminta pasien batuk di koridor bangsal agar ruangan tidak bau.',
        isSafe: false,
        feedback:
          'Berisiko tinggi! Koridor bangsal akan menyebarkan droplet nuclei ke pasien lain dan petugas.',
        points: 0,
      },
    ],
  },
  {
    stage: 3,
    zoneName: 'Zona Isolasi Covid-19 — Prosedur Suction Terbuka',
    hazardCategory: 'Aerosol Generating Procedure (AGP)',
    slideRef: 'Slide 36–37',
    scenario:
      'Pasien Covid-19 terpasang ventilator membutuhkan tindakan suction jalan napas yang menghasilkan aerosol tinggi. Kamu sudah memakai sarung tangan dan masker bedah.',
    choices: [
      {
        id: 's3-a',
        label: 'Lanjut tindakan segera karena sarung tangan sudah terpasang dan tindakan hanya 2 menit.',
        isSafe: false,
        feedback:
          'Berbahaya! Prosedur penghasil aerosol (AGP) melepaskan partikel virus berdensitas tinggi yang menembus celah masker bedah.',
        points: 0,
      },
      {
        id: 's3-b',
        label: 'Lengkapi APD level 3 (N95 seal-checked, goggle/face shield, gaun kedap cairan, sarung tangan) di ruang tekanan negatif sebelum suction.',
        isSafe: true,
        feedback:
          'Tepat sekali! AGP mewajibkan proteksi airborne + mukosa mata + kontak lengkap serta pengawasan urutan doffing setelah selesai.',
        points: 200,
      },
      {
        id: 's3-c',
        label: 'Menyalakan kipas angin berdiri agar aerosol cepat keluar ke pintu.',
        isSafe: false,
        feedback:
          'Salah! Kipas angin menyebarkan turbulensi aerosol ke seluruh ruangan dan area koridor.',
        points: 0,
      },
    ],
  },
  {
    stage: 4,
    zoneName: 'Zona Isolasi HIV/AIDS — Pajanan Darah',
    hazardCategory: 'Bloodborne Exposure & PEP',
    slideRef: 'Slide 35–36',
    scenario:
      'Saat melepas infus pasien HIV+, ujung jari rekan perawat tidak sengaja tergores jarum terkontaminasi darah hingga berdarah sedikit. Apa langkah pertolongan pertama yang benar?',
    choices: [
      {
        id: 's4-a',
        label: 'Memeras luka kuat-kuat dan menghisapnya, lalu merendam jari dalam larutan klorin pekat.',
        isSafe: false,
        feedback:
          'Berbahaya! Memeras luka atau memakai klorin merusak jaringan kulit dan justru memperluas masuknya virus.',
        points: 0,
      },
      {
        id: 's4-b',
        label: 'Cuci segera di bawah air mengalir dan sabun tanpa memeras, tutup plester steril, lapor tim K3/PPI, dan evaluasi PEP dalam < 72 jam.',
        isSafe: true,
        feedback:
          'Sempurna! Pencucian lembut air mengalir + sabun diikuti pelaporan segera dan evaluasi Post-Exposure Prophylaxis (PEP) idealnya 1–4 jam (maks 72 jam).',
        points: 200,
      },
      {
        id: 's4-c',
        label: 'Menunggu hingga akhir shift 6 jam lagi untuk melapor agar pelayanan bangsal tidak terganggu.',
        isSafe: false,
        feedback:
          'Terlambat! Efektivitas PEP menurun drastis bila ditunda; pelaporan pajanan darah harus segera dilakukan.',
        points: 0,
      },
    ],
  },
  {
    stage: 5,
    zoneName: 'Zona Bangsal Bedah — Hierarki Pengendalian',
    hazardCategory: 'Permenaker 05/MEN/1996',
    slideRef: 'Slide 21–24',
    scenario:
      'Di ruang rawat masih ditemukan termometer air raksa (merkuri) yang rawan pecah dan melepaskan uap beracun. Manakah tindakan yang menempati level TERTINGGI dalam Hierarki Pengendalian?',
    choices: [
      {
        id: 's5-a',
        label: 'Mewajibkan perawat memakai masker dan sarung tangan tebal setiap mengukur suhu (APD).',
        isSafe: false,
        feedback:
          'APD adalah lapisan perlindungan paling akhir (tingkat ke-5), bukan tingkat tertinggi.',
        points: 0,
      },
      {
        id: 's5-b',
        label: 'Menghilangkan seluruh termometer merkuri dari RS dan menggantinya dengan termometer digital (Eliminasi/Substitusi).',
        isSafe: true,
        feedback:
          'Benar! Eliminasi dan substitusi menempati puncak hierarki pengendalian Permenaker 05/MEN/1996 karena menghilangkan sumber bahaya merkuri.',
        points: 200,
      },
      {
        id: 's5-c',
        label: 'Menempelkan stiker "Hati-Hati Mudah Pecah" di wadah termometer (Administratif).',
        isSafe: false,
        feedback:
          'Rambu peringatan termasuk Pengendalian Administratif (level 4), efektivitasnya di bawah Eliminasi dan Substitusi.',
        points: 0,
      },
    ],
  },
  {
    stage: 6,
    zoneName: 'Zona Rawat Inap — Ergonomi Transfer Pasien',
    hazardCategory: 'Hazard Ergonomi & PEME',
    slideRef: 'Slide 12–15 & 27',
    scenario:
      'Pasien dengan berat 85 kg pasca stroke perlu dipindahkan dari tempat tidur ke kursi roda. Kamu sedang jaga sendiri di kamar pasien. Bagaimana tindakan ergonomis yang aman?',
    choices: [
      {
        id: 's6-a',
        label: 'Mengangkat pasien seorang diri dengan membungkukkan punggung agar cepat selesai.',
        isSafe: false,
        feedback:
          'Berisiko tinggi cedera tulang belakang (Low Back Pain / HNP) yang merupakan salah satu PAK tersering pada perawat.',
        points: 0,
      },
      {
        id: 's6-b',
        label: 'Kunci rem bed & kursi roda, panggil rekan perawat/gunakan alat bantu transfer, tekuk lutut (bukan pinggang), dan dekatkan beban ke pusat tubuh.',
        isSafe: true,
        feedback:
          'Mantap! Menggunakan alat bantu (Equipment), kerja tim (People), dan mekanika tubuh benar melindungi perawat dan pasien sekaligus.',
        points: 200,
      },
      {
        id: 's6-c',
        label: 'Menarik lengan pasien dengan cepat tanpa mengunci rem kursi roda.',
        isSafe: false,
        feedback:
          'Berbahaya! Kursi roda yang tidak terkunci memicu pasien jatuh serta mencederai bahu pasien dan pinggang perawat.',
        points: 0,
      },
    ],
  },
  {
    stage: 7,
    zoneName: 'Zona Rehabilitasi Narkoba — Pasien Agresif',
    hazardCategory: 'Hazard Psikososial & Kekerasan',
    slideRef: 'Slide 39–40',
    scenario:
      'Pasien rehabilitasi NAPZA mengalami gejala putus zat berat, mulai berteriak, mengepalkan tangan, dan mendekati meja yang terdapat gunting perban. Apa respons K3 perawat yang tepat?',
    choices: [
      {
        id: 's7-a',
        label: 'Membentak balik pasien dan memojokkan pasien di sudut ruangan seorang diri.',
        isSafe: false,
        feedback:
          'Memicu eskalasi kekerasan fisik! Pasien yang merasa terpojok cenderung menyerang untuk membela diri.',
        points: 0,
      },
      {
        id: 's7-b',
        label: 'Amankan/jauhkan benda tajam bila aman, jaga jarak dan akses pintu keluar, gunakan de-eskalasi suara tenang, serta aktifkan bantuan tim/keamanan.',
        isSafe: true,
        feedback:
          'Luar biasa! Mengamankan lingkungan, menjaga rute evakuasi, komunikasi de-eskalasi, dan memanggil tim adalah standar keselamatan ruang rehabilitasi.',
        points: 200,
      },
      {
        id: 's7-c',
        label: 'Membelakangi pasien untuk mencatat di komputer nurse station.',
        isSafe: false,
        feedback:
          'Sangat berisiko! Jangan pernah membelakangi pasien yang sedang berada dalam fase gaduh gelisah/agresif.',
        points: 0,
      },
    ],
  },
  {
    stage: 8,
    zoneName: 'Zona Farmasi & Limbah — Tumpahan Kimia & PAK',
    hazardCategory: 'Kepmenkes 432 & Kepmenaker 01/1981',
    slideRef: 'Slide 25–32',
    scenario:
      'Ampul obat sitostatika (kemoterapi) terjatuh dan pecah di lantai ruang persiapan obat. Selain penanganan tumpahan, ke kantong warna apa limbah sitostatika dibuang?',
    choices: [
      {
        id: 's8-a',
        label: 'Lap dengan tisu biasa tanpa sarung tangan lalu buang ke kantong hitam domestik.',
        isSafe: false,
        feedback:
          'Sangat berbahaya! Sitostatika bersifat karsinogenik/mutagenik dan dapat diserap kulit maupun terhirup.',
        points: 0,
      },
      {
        id: 's8-b',
        label: 'Isolasi area, pakai APD spill kit kemoterapi (double glove, masker, goggle, gaun), bersihkan dengan spill kit, dan buang ke wadah/kantong UNGU.',
        isSafe: true,
        feedback:
          'Checkpoint Final Berhasil! Limbah sitostatika wajib ditangani dengan spill kit khusus dan dibuang ke kantong/wadah berwarna UNGU.',
        points: 200,
      },
      {
        id: 's8-c',
        label: 'Siram air sebanyak-banyaknya agar larut ke saluran pembuangan kamar mandi.',
        isSafe: false,
        feedback:
          'Salah! Menyiram dengan air menyebarkan kontaminasi kimia sitostatika dan mencemari saluran air RS.',
        points: 0,
      },
    ],
  },
];
