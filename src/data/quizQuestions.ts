import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // === BAGIAN 1: HAZARD VS RISIKO & RUMUS RISK = HAZARD + EXPOSURE (SLIDE 1–5) ===
  {
    id: 1,
    slideRef: 'Slide 1–2',
    topic: 'Hazard vs Risiko',
    question:
      'Dalam konsep Keselamatan dan Kesehatan Kerja (K3) keperawatan, segala sumber, situasi, atau tindakan yang berpotensi menimbulkan cedera atau penyakit akibat kerja disebut sebagai...',
    options: {
      A: 'Risiko (Risk)',
      B: 'Bahaya (Hazard)',
      C: 'Pajanan (Exposure)',
      D: 'Insiden (Incident)',
      E: 'Komplikasi Klinis',
    },
    answer: 'B',
    explanation:
      'Hazard (bahaya) adalah sumber, situasi, atau tindakan yang memiliki potensi menimbulkan kerugian, cedera, atau gangguan kesehatan. Risiko adalah peluang dan dampak terjadinya kerugian tersebut.',
  },
  {
    id: 2,
    slideRef: 'Slide 2–3',
    topic: 'Hazard vs Risiko',
    question:
      'Rumus dasar hubungan antara bahaya, pajanan, dan risiko dalam manajemen keselamatan asuhan keperawatan yang tepat adalah...',
    options: {
      A: 'Hazard = Risk + Exposure',
      B: 'Exposure = Risk × Hazard',
      C: 'Risk = Hazard + Exposure',
      D: 'Risk = Hazard − Exposure',
      E: 'Hazard = Exposure ÷ Risk',
    },
    answer: 'C',
    explanation:
      'Rumus dasar yang digunakan adalah Risk = Hazard + Exposure. Artinya, risiko nyata timbul ketika terdapat sumber bahaya (hazard) disertai kontak atau pajanan (exposure) pada pekerja kesehatan.',
  },
  {
    id: 3,
    slideRef: 'Slide 3–4',
    topic: 'Hazard vs Risiko',
    question:
      'Seorang perawat menyimpan jarum suntik bekas pakai di dalam safety box tertutup rapat yang tahan tusuk. Berdasarkan konsep Risk = Hazard + Exposure, pernyataan yang paling akurat adalah...',
    options: {
      A: 'Hazard hilang total sehingga jarum tidak lagi berbahaya',
      B: 'Exposure meningkat karena jarum terkumpul dalam satu wadah',
      C: 'Hazard tetap ada, namun risiko tertusuk sangat rendah karena exposure diputus',
      D: 'Risiko tetap tinggi selama safety box berada di ruang perawatan',
      E: 'Safety box hanya menurunkan dampak tetapi tidak mempengaruhi pajanan',
    },
    answer: 'C',
    explanation:
      'Jarum bekas tetap merupakan sumber bahaya (hazard), tetapi penempatan di safety box tertutup memutus kontak langsung (exposure) sehingga tingkat risiko cedera turun drastis.',
  },
  {
    id: 4,
    slideRef: 'Slide 3–4',
    topic: 'Hazard vs Risiko',
    question:
      'Manakah di bawah ini yang merupakan definisi paling tepat dari Risiko (Risk) dalam pelayanan keperawatan?',
    options: {
      A: 'Sumber mikroorganisme patogen yang berada di ruang isolasi',
      B: 'Kombinasi antara kemungkinan (probabilitas) terjadinya bahaya dan keparahan dampaknya',
      C: 'Alat pelindung diri yang digunakan untuk menahan percikan cairan tubuh',
      D: 'Kejadian kecelakaan kerja yang sudah menyebabkan kecacatan permanen',
      E: 'Prosedur operasional standar yang disusun oleh komite keperawatan',
    },
    answer: 'B',
    explanation:
      'Risiko (Risk) adalah kombinasi antara likelihood/probabilitas terjadinya peristiwa berbahaya dengan consequence/keparahan cedera atau penyakit yang diakibatkannya.',
  },
  {
    id: 5,
    slideRef: 'Slide 4–5',
    topic: 'Hazard vs Risiko',
    question:
      'Lantai ruang rawat inap yang basah akibat tumpahan cairan infus merupakan contoh dari..., sedangkan kemungkinan perawat terpeleset dan mengalami fraktur pergelangan tangan merupakan contoh dari...',
    options: {
      A: 'Exposure; Hazard',
      B: 'Risk; Exposure',
      C: 'Hazard; Risk',
      D: 'Near-miss; Hazard',
      E: 'Kontrol administratif; Risk',
    },
    answer: 'C',
    explanation:
      'Lantai basah adalah sumber bahaya (Hazard). Kemungkinan terpeleset beserta dampak fraktur yang dapat terjadi adalah Risiko (Risk).',
  },
  {
    id: 6,
    slideRef: 'Slide 5',
    topic: 'Hazard vs Risiko',
    question:
      'Jalur pajanan (exposure) utama yang paling sering menyebabkan penularan virus Hepatitis B dan HIV pada perawat saat melakukan tindakan invasif adalah...',
    options: {
      A: 'Inhalasi udara ruangan ber-AC',
      B: 'Perkutan akibat luka tusuk jarum (Needle Stick Injury) atau percikan ke mukosa',
      C: 'Kontak kulit utuh dengan pakaian pasien yang kering',
      D: 'Paparan cahaya lampu tindakan bedah',
      E: 'Konsumsi makanan di kantin rumah sakit',
    },
    answer: 'B',
    explanation:
      'Patogen bloodborne seperti HBV, HCV, dan HIV terutama memajan perawat melalui jalur perkutan (tertusuk jarum/benda tajam terkontaminasi) serta percikan darah/cairan tubuh ke membran mukosa atau kulit luka.',
  },

  // === BAGIAN 2: STANDAR MANAJEMEN RISIKO AS/NZS 4360:2004 (SLIDE 6–10) ===
  {
    id: 7,
    slideRef: 'Slide 6–7',
    topic: 'AS/NZS 4360:2004',
    question:
      'Standar manajemen risiko internasional asal Australia/Selandia Baru yang banyak diadopsi dalam manajemen risiko keselamatan pasien dan K3 rumah sakit adalah...',
    options: {
      A: 'ISO 9001:2000',
      B: 'AS/NZS 4360:2004',
      C: 'OSHA 1910:1970',
      D: 'Permenkes 1204:2004',
      E: 'SNI 19-9000:2001',
    },
    answer: 'B',
    explanation:
      'AS/NZS 4360:2004 adalah standar manajemen risiko Australia/New Zealand yang menjadi acuan klasik penerapan kerangka manajemen risiko secara sistematis di fasilitas kesehatan.',
  },
  {
    id: 8,
    slideRef: 'Slide 7–8',
    topic: 'AS/NZS 4360:2004',
    question:
      'Tahap pertama dalam siklus inti proses manajemen risiko menurut standar AS/NZS 4360:2004 adalah...',
    options: {
      A: 'Pengendalian risiko (Treat risks)',
      B: 'Evaluasi risiko (Evaluate risks)',
      C: 'Menetapkan konteks (Establish the context)',
      D: 'Analisis dampak finansial rumah sakit',
      E: 'Pelaporan insiden ke kementerian',
    },
    answer: 'C',
    explanation:
      'Tahap pertama AS/NZS 4360:2004 adalah Menetapkan Konteks (Establish the context), yakni mendefinisikan ruang lingkup, sasaran, lingkungan internal/eksternal, dan kriteria risiko.',
  },
  {
    id: 9,
    slideRef: 'Slide 8',
    topic: 'AS/NZS 4360:2004',
    question:
      'Dalam kerangka kerja AS/NZS 4360:2004, dua proses pendukung yang harus berjalan terus-menerus di sepanjang setiap tahapan inti manajemen risiko adalah...',
    options: {
      A: 'Eliminasi dan Substitusi',
      B: 'Pengadaan APD dan Vaksinasi',
      C: 'Komunikasi & Konsultasi serta Pemantauan & Tinjauan (Monitor & Review)',
      D: 'Pengkajian dan Diagnosis Keperawatan',
      E: 'Audit keuangan dan Akreditasi bangsal',
    },
    answer: 'C',
    explanation:
      'Pada diagram standar AS/NZS 4360:2004, Komunikasi & Konsultasi berada di sisi kiri dan Pemantauan & Tinjauan (Monitor & Review) di sisi kanan, mendampingi seluruh tahapan inti.',
  },
  {
    id: 10,
    slideRef: 'Slide 8–9',
    topic: 'AS/NZS 4360:2004',
    question:
      'Urutan yang benar untuk empat tahapan inti penilaian dan penanganan setelah menetapkan konteks pada AS/NZS 4360:2004 adalah...',
    options: {
      A: 'Identifikasi Risiko → Analisis Risiko → Evaluasi Risiko → Pengendalian Risiko',
      B: 'Evaluasi Risiko → Identifikasi Risiko → Pengendalian Risiko → Analisis Risiko',
      C: 'Analisis Risiko → Pengendalian Risiko → Identifikasi Risiko → Evaluasi Risiko',
      D: 'Pengendalian Risiko → Analisis Risiko → Evaluasi Risiko → Identifikasi Risiko',
      E: 'Identifikasi Risiko → Pengendalian Risiko → Evaluasi Risiko → Analisis Risiko',
    },
    answer: 'A',
    explanation:
      'Alur sistematis AS/NZS 4360:2004 setelah menetapkan konteks adalah: Identifikasi Risiko → Analisis Risiko → Evaluasi Risiko → Pengendalian (Treat) Risiko.',
  },
  {
    id: 11,
    slideRef: 'Slide 9',
    topic: 'AS/NZS 4360:2004',
    question:
      'Pada tahap Evaluasi Risiko (Evaluate Risks) menurut AS/NZS 4360:2004, aktivitas utama yang dilakukan oleh tim K3 dan keperawatan adalah...',
    options: {
      A: 'Membeli seluruh peralatan medis baru tanpa melihat anggaran',
      B: 'Membandingkan tingkat risiko hasil analisis dengan kriteria risiko untuk menentukan prioritas penanganan',
      C: 'Menentukan struktur organisasi rumah sakit',
      D: 'Menghapus seluruh laporan kejadian nyaris cedera',
      E: 'Menyusun jadwal cuti tahunan perawat',
    },
    answer: 'B',
    explanation:
      'Evaluasi risiko membandingkan estimasi tingkat risiko dari tahap analisis terhadap kriteria yang telah ditetapkan guna memutuskan risiko mana yang dapat diterima dan mana yang diprioritaskan untuk dikendalikan.',
  },
  {
    id: 12,
    slideRef: 'Slide 10',
    topic: 'AS/NZS 4360:2004',
    question:
      'Mengapa tahap Pemantauan dan Tinjauan (Monitor and Review) sangat penting dalam manajemen risiko keperawatan?',
    options: {
      A: 'Agar dokumen manajemen risiko tidak perlu diubah selama 10 tahun',
      B: 'Untuk memastikan efektivitas pengendalian tetap terjaga saat kondisi klinik, teknologi, atau jenis penyakit berubah',
      C: 'Untuk mencari kesalahan individu perawat saat terjadi kecelakaan',
      D: 'Sebagai pengganti tahap identifikasi bahaya awal',
      E: 'Untuk meniadakan kebutuhan pelatihan K3 bagi perawat baru',
    },
    answer: 'B',
    explanation:
      'Lingkungan klinis bersifat dinamis (muncul penyakit baru, alat baru, pergantian staf). Pemantauan dan tinjauan memastikan kontrol K3 tetap relevan dan efektif.',
  },

  // === BAGIAN 3: FAKTOR BAHAYA & PEME (SLIDE 11–15) ===
  {
    id: 13,
    slideRef: 'Slide 11–12',
    topic: 'Faktor Bahaya & PEME',
    question:
      'Akronim PEME yang digunakan untuk mengidentifikasi sumber faktor bahaya di tempat kerja keperawatan terdiri atas...',
    options: {
      A: 'Patient, Emergency, Medicine, Evaluation',
      B: 'People, Equipment, Material, Environment',
      C: 'Prevention, Education, Monitoring, Ergonomics',
      D: 'Policy, Engineering, Management, Exposure',
      E: 'Protection, Elimination, Mitigation, Execution',
    },
    answer: 'B',
    explanation:
      'PEME merupakan singkatan dari People (manusia), Equipment (peralatan), Material (bahan), dan Environment (lingkungan) sebagai empat unsur sumber potensi bahaya kerja.',
  },
  {
    id: 14,
    slideRef: 'Slide 12',
    topic: 'Faktor Bahaya & PEME',
    question:
      'Seorang perawat mengalami kelelahan berat akibat jadwal shift malam berturut-turut sehingga lupa mengunci rem tempat tidur pasien. Dalam kerangka PEME, akar masalah kelelahan tersebut termasuk unsur...',
    options: {
      A: 'Material',
      B: 'Environment',
      C: 'People',
      D: 'Equipment',
      E: 'Elimination',
    },
    answer: 'C',
    explanation:
      'Kelelahan fisik/mental, kurangnya kompetensi, stres, dan perilaku tidak aman pekerja termasuk dalam faktor People (manusia) pada kerangka PEME.',
  },
  {
    id: 15,
    slideRef: 'Slide 12–13',
    topic: 'Faktor Bahaya & PEME',
    question:
      'Kabel monitor EKG yang terkelupas dan roda brankar pasien yang macet termasuk ke dalam kategori sumber bahaya PEME bagian...',
    options: {
      A: 'People',
      B: 'Material',
      C: 'Environment',
      D: 'Equipment',
      E: 'Psikososial',
    },
    answer: 'D',
    explanation:
      'Kerusakan instrumen, alat medis, bed, brankar, dan instalasi perkakas kerja masuk ke unsur Equipment (peralatan) dalam konsep PEME.',
  },
  {
    id: 16,
    slideRef: 'Slide 13',
    topic: 'Faktor Bahaya & PEME',
    question:
      'Obat kemoterapi sitostatika, larutan disinfektan klorin, dan spesimen darah pasien infeksius dalam konsep PEME dikelompokkan sebagai faktor...',
    options: {
      A: 'Material',
      B: 'Equipment',
      C: 'Environment',
      D: 'People',
      E: 'Ergonomi',
    },
    answer: 'A',
    explanation:
      'Bahan kimia, obat berbahaya, gas medis, serta cairan biologis yang ditangani selama pelayanan termasuk dalam kategori Material pada PEME.',
  },
  {
    id: 17,
    slideRef: 'Slide 14',
    topic: 'Faktor Bahaya & PEME',
    question:
      'Manakah pasangan yang TEPAT antara golongan faktor bahaya kerja dengan contoh klinisnya di rumah sakit?',
    options: {
      A: 'Bahaya Fisika — Virus Hepatitis B dan Mycobacterium tuberculosis',
      B: 'Bahaya Kimia — Radiasi sinar-X dan kebisingan genset',
      C: 'Bahaya Ergonomi — Postur membungkuk berulang saat memindahkan pasien',
      D: 'Bahaya Biologi — Tumpahan formalin dan gas anestesi',
      E: 'Bahaya Psikososial — Kabel defibrilator yang korsleting',
    },
    answer: 'C',
    explanation:
      'Postur kerja janggal, mengangkat beban/pasien secara manual, dan gerakan repetitif merupakan contoh nyata Bahaya Ergonomi yang memicu cedera muskuloskeletal.',
  },
  {
    id: 18,
    slideRef: 'Slide 15',
    topic: 'Faktor Bahaya & PEME',
    question:
      'Beban kerja berlebih, sistem shift rotasi cepat, konflik antar-profesi, serta ancaman kekerasan verbal dari keluarga pasien di IGD termasuk golongan faktor bahaya...',
    options: {
      A: 'Fisika',
      B: 'Kimia',
      C: 'Biologi',
      D: 'Mekanik',
      E: 'Psikososial',
    },
    answer: 'E',
    explanation:
      'Stres kerja, beban emosional tinggi, jam kerja shift, dan kekerasan di tempat kerja merupakan faktor bahaya Psikososial yang berisiko menimbulkan burnout hingga kesalahan klinis.',
  },

  // === BAGIAN 4: PROSES MANAJEMEN RISIKO & HIRARC (SLIDE 16–20) ===
  {
    id: 19,
    slideRef: 'Slide 16–17',
    topic: 'HIRARC',
    question:
      'Kepanjangan yang tepat dari metode manajemen risiko operasional HIRARC adalah...',
    options: {
      A: 'Hospital Infection Risk Assessment and Reporting Control',
      B: 'Hazard Identification, Risk Assessment, and Risk Control',
      C: 'Health Inspection, Risk Analysis, and Recovery Care',
      D: 'Hazard Intervention, Regulation Audit, and Risk Classification',
      E: 'Hospital Incident Review, Action, and Risk Compliance',
    },
    answer: 'B',
    explanation:
      'HIRARC adalah singkatan dari Hazard Identification (Identifikasi Bahaya), Risk Assessment (Penilaian Risiko), dan Risk Control (Pengendalian Risiko).',
  },
  {
    id: 20,
    slideRef: 'Slide 17–18',
    topic: 'HIRARC',
    question:
      'Dalam tahap Risk Assessment pada HIRARC, dua parameter utama yang dikalikan pada matriks risiko untuk menentukan tingkat risiko (Low, Medium, High, Extreme) adalah...',
    options: {
      A: 'Jumlah perawat × Lama shift kerja',
      B: 'Harga APD × Jumlah tempat tidur',
      C: 'Kemungkinan terjadi (Likelihood) × Keparahan dampak (Severity/Consequence)',
      D: 'Usia pasien × Lama rawat inap',
      E: 'Suhu ruangan × Kelembapan udara',
    },
    answer: 'C',
    explanation:
      'Penilaian risiko dalam matriks HIRARC menggunakan rumus Skor Risiko = Likelihood (kemungkinan) × Severity/Consequence (keparahan dampak).',
  },
  {
    id: 21,
    slideRef: 'Slide 18',
    topic: 'HIRARC',
    question:
      'Metode penguraian langkah demi langkah suatu prosedur tindakan keperawatan untuk menemukan potensi bahaya pada setiap tahapnya disebut...',
    options: {
      A: 'Job Safety Analysis (JSA)',
      B: 'Post-Exposure Prophylaxis (PEP)',
      C: 'Medical Check Up (MCU)',
      D: 'Root Financial Audit',
      E: 'Clinical Pathway Discharge',
    },
    answer: 'A',
    explanation:
      'Job Safety Analysis (JSA) memecah suatu pekerjaan/tindakan menjadi langkah-langkah berurutan guna mengidentifikasi hazard dan menetapkan cara kerja aman di tiap langkah.',
  },
  {
    id: 22,
    slideRef: 'Slide 19',
    topic: 'HIRARC',
    question:
      'Seorang perawat hampir tertusuk jarum yang tertinggal di atas seprai pasien, namun berhasil menyadarinya sebelum tangan menyentuh jarum tersebut. Kejadian ini disebut...',
    options: {
      A: 'Penyakit Akibat Kerja (PAK)',
      B: 'Kejadian Sentinel',
      C: 'Near-Miss (Kejadian Nyaris Cedera)',
      D: 'Risiko Residual Nol',
      E: 'Komplikasi Terapi',
    },
    answer: 'C',
    explanation:
      'Near-miss (nyaris cedera) adalah insiden yang belum sampai menimbulkan cedera pada pekerja/pasien, tetapi memiliki potensi tinggi menyebabkan kecelakaan bila tidak segera dilaporkan dan diperbaiki.',
  },
  {
    id: 23,
    slideRef: 'Slide 19–20',
    topic: 'HIRARC',
    question:
      'Tingkat risiko yang masih tersisa setelah tim keperawatan menerapkan berbagai langkah pengendalian K3 pada dokumen HIRARC disebut...',
    options: {
      A: 'Inherent Risk (Risiko Awal)',
      B: 'Residual Risk (Risiko Sisa)',
      C: 'Catastrophic Risk',
      D: 'Zero Hazard',
      E: 'Occupational Disease',
    },
    answer: 'B',
    explanation:
      'Residual risk adalah risiko yang masih tersisa setelah pengendalian (eliminasi, substitusi, rekayasa, administratif, APD) diterapkan, dan harus dipastikan berada pada batas yang dapat diterima.',
  },
  {
    id: 24,
    slideRef: 'Slide 20',
    topic: 'HIRARC',
    question:
      'Kapan dokumen HIRARC di suatu unit keperawatan WAJIB ditinjau ulang dan diperbarui?',
    options: {
      A: 'Hanya sekali saat rumah sakit pertama kali dibangun',
      B: 'Hanya jika ada permintaan dari pasien rawat jalan',
      C: 'Setiap ada perubahan prosedur, alat medis baru, renovasi ruang, atau pasca terjadinya insiden/kecelakaan kerja',
      D: 'Setiap 15 tahun sekali mengikuti masa bangunan',
      E: 'Tidak perlu ditinjau ulang selama perawat sudah memiliki STR',
    },
    answer: 'C',
    explanation:
      'HIRARC bersifat dinamis dan wajib di-review berkala serta setiap kali terjadi perubahan metode kerja, alat baru, tata ruang, regulasi, atau setelah terjadi insiden K3.',
  },

  // === BAGIAN 5: HIERARKI PENGENDALIAN PERMENAKER 05/MEN/1996 (SLIDE 21–24) ===
  {
    id: 25,
    slideRef: 'Slide 21–22',
    topic: 'Hierarki Pengendalian',
    question:
      'Regulasi di Indonesia yang menjadi dasar penerapan Sistem Manajemen K3 (SMK3) beserta prinsip hierarki pengendalian risiko di tempat kerja adalah...',
    options: {
      A: 'Permenaker No. 05/MEN/1996',
      B: 'UU No. 22 Tahun 2009',
      C: 'Kepmenhub No. 14 Tahun 2010',
      D: 'Permendikbud No. 3 Tahun 2020',
      E: 'Perda Kota Bandung No. 1 Tahun 2005',
    },
    answer: 'A',
    explanation:
      'Permenaker No. 05/MEN/1996 tentang Sistem Manajemen Keselamatan dan Kesehatan Kerja (SMK3) mengatur penerapan sistematis K3 termasuk urutan hierarki pengendalian bahaya.',
  },
  {
    id: 26,
    slideRef: 'Slide 22',
    topic: 'Hierarki Pengendalian',
    question:
      'Urutan Hierarki Pengendalian Risiko dari yang PALING EFEKTIF hingga lapisan perlindungan TERAKHIR adalah...',
    options: {
      A: 'APD → Administratif → Rekayasa Teknik → Substitusi → Eliminasi',
      B: 'Substitusi → Eliminasi → Administratif → Rekayasa Teknik → APD',
      C: 'Eliminasi → Substitusi → Rekayasa Teknik → Pengendalian Administratif → APD',
      D: 'Rekayasa Teknik → Eliminasi → Substitusi → APD → Administratif',
      E: 'Eliminasi → Administratif → Substitusi → Rekayasa Teknik → APD',
    },
    answer: 'C',
    explanation:
      'Urutan baku hierarki pengendalian dari efektivitas tertinggi ke terendah adalah: 1. Eliminasi, 2. Substitusi, 3. Rekayasa Teknik (Engineering), 4. Pengendalian Administratif, dan 5. Alat Pelindung Diri (APD).',
  },
  {
    id: 27,
    slideRef: 'Slide 22–23',
    topic: 'Hierarki Pengendalian',
    question:
      'Rumah sakit memutuskan mengganti sarung tangan berbahan lateks yang sering menyebabkan alergi berat pada perawat dengan sarung tangan berbahan nitril bebas serbuk. Tindakan ini termasuk tingkat pengendalian...',
    options: {
      A: 'Eliminasi',
      B: 'Substitusi',
      C: 'Pengendalian Administratif',
      D: 'Rekayasa Teknik',
      E: 'Evaluasi Risiko',
    },
    answer: 'B',
    explanation:
      'Substitusi adalah mengganti bahan, material, atau alat yang berbahaya/alergenik (lateks) dengan alternatif lain yang lebih rendah bahayanya (nitril).',
  },
  {
    id: 28,
    slideRef: 'Slide 23',
    topic: 'Hierarki Pengendalian',
    question:
      'Pemasangan sistem ventilasi tekanan negatif dengan filter HEPA di ruang isolasi TB serta penyediaan safety box tahan tusuk dan retractable safety needle termasuk kategori...',
    options: {
      A: 'Eliminasi',
      B: 'Pengendalian Administratif',
      C: 'Rekayasa Teknik (Engineering Control)',
      D: 'Alat Pelindung Diri (APD)',
      E: 'Substitusi Bahan Kimia',
    },
    answer: 'C',
    explanation:
      'Rekayasa Teknik (Engineering Control) memodifikasi desain ruang, ventilasi, atau mekanisme peralatan agar pekerja terisolasi secara fisik dari sumber bahaya.',
  },
  {
    id: 29,
    slideRef: 'Slide 23–24',
    topic: 'Hierarki Pengendalian',
    question:
      'Penyusunan SOP cuci tangan 5 momen, pengaturan rotasi shift ruang isolasi, pemasangan rambu peringatan "Awas Lantai Licin", dan program vaksinasi Hepatitis B termasuk jenis pengendalian...',
    options: {
      A: 'Eliminasi',
      B: 'Substitusi',
      C: 'Rekayasa Teknik',
      D: 'Pengendalian Administratif',
      E: 'Alat Pelindung Diri',
    },
    answer: 'D',
    explanation:
      'Pengendalian Administratif mengatur prosedur kerja, pelatihan, rotasi jam kerja, rambu keselamatan, dan program kesehatan kerja untuk mengurangi durasi dan peluang pajanan.',
  },
  {
    id: 30,
    slideRef: 'Slide 24',
    topic: 'Hierarki Pengendalian',
    question:
      'Mengapa Alat Pelindung Diri (APD) ditempatkan pada urutan TERAKHIR dalam hierarki pengendalian bahaya?',
    options: {
      A: 'Karena APD tidak berguna sama sekali di rumah sakit',
      B: 'Karena APD tidak menghilangkan sumber bahaya, sangat bergantung pada kepatuhan pemakai, dan dapat rusak/bocor',
      C: 'Karena APD selalu lebih mahal dibanding renovasi sistem ventilasi ruangan',
      D: 'Karena perawat hanya boleh memakai APD jika terjadi wabah nasional',
      E: 'Karena APD melanggar kenyamanan pasien secara hukum',
    },
    answer: 'B',
    explanation:
      'APD hanya menjadi penghalang di tubuh pekerja tanpa menghilangkan bahaya di lingkungan; efektivitasnya bergantung pada ukuran yang pas, kepatuhan pemakaian, dan teknik pelepasan yang benar.',
  },

  // === BAGIAN 6: BAHAYA DI RS KEPMENKES NO. 432 (SLIDE 25–28) ===
  {
    id: 31,
    slideRef: 'Slide 25',
    topic: 'Bahaya RS Kepmenkes 432',
    question:
      'Pedoman Manajemen Kesehatan dan Keselamatan Kerja (K3) di Rumah Sakit di Indonesia secara spesifik diatur dalam...',
    options: {
      A: 'Kepmenkes No. 432/MENKES/SK/IV/2007',
      B: 'Kepmenaker No. 01/MEN/1981',
      C: 'AS/NZS 4360:2004',
      D: 'Permenaker No. 05/MEN/1996',
      E: 'UU No. 38 Tahun 2014 tentang Keperawatan',
    },
    answer: 'A',
    explanation:
      'Kepmenkes No. 432/MENKES/SK/IV/2007 menetapkan Pedoman Manajemen K3 di Rumah Sakit (K3RS), termasuk identifikasi bahaya potensial di seluruh unit layanan RS.',
  },
  {
    id: 32,
    slideRef: 'Slide 26',
    topic: 'Bahaya RS Kepmenkes 432',
    question:
      'Berdasarkan Kepmenkes No. 432/MENKES/SK/IV/2007, sasaran utama program K3 Rumah Sakit meliputi perlindungan terhadap...',
    options: {
      A: 'Hanya dokter spesialis di kamar bedah',
      B: 'Hanya direktur dan staf administrasi keuangan',
      C: 'Sumber daya manusia RS (petugas), pasien, pendamping/pengunjung, serta lingkungan RS',
      D: 'Hanya petugas keamanan dan parkir rumah sakit',
      E: 'Hanya pasien rawat inap kelas VIP',
    },
    answer: 'C',
    explanation:
      'K3RS bertujuan menciptakan lingkungan kerja rumah sakit yang aman, sehat, dan bebas kecelakaan/PAK bagi seluruh SDM RS, pasien, pengunjung, dan masyarakat sekitar.',
  },
  {
    id: 33,
    slideRef: 'Slide 26–27',
    topic: 'Bahaya RS Kepmenkes 432',
    question:
      'Radiasi pengion di instalasi radiologi, suhu panas di unit sterilisasi (CSSD) dan laundry, serta kebisingan mesin genset diklasifikasikan dalam Kepmenkes 432 sebagai bahaya...',
    options: {
      A: 'Bahaya Biologi',
      B: 'Bahaya Fisik',
      C: 'Bahaya Kimia',
      D: 'Bahaya Ergonomi',
      E: 'Bahaya Psikososial',
    },
    answer: 'B',
    explanation:
      'Radiasi, kebisingan, suhu ekstrem (panas/dingin), pencahayaan, getaran, dan listrik merupakan kelompok Bahaya Fisik di rumah sakit.',
  },
  {
    id: 34,
    slideRef: 'Slide 27',
    topic: 'Bahaya RS Kepmenkes 432',
    question:
      'Dalam pengelolaan limbah rumah sakit sesuai standar K3RS, kantong plastik berwarna KUNING dan UNGU masing-masing diperuntukkan bagi limbah...',
    options: {
      A: 'Domestik dan Radioaktif',
      B: 'Infeksius/Patologis dan Sitostatika (Kemoterapi)',
      C: 'Farmasi kedaluwarsa dan Domestik',
      D: 'Kertas perkantoran dan Limbah infeksius',
      E: 'Radioaktif dan Limbah tajam',
    },
    answer: 'B',
    explanation:
      'Kode warna limbah RS: Kuning untuk limbah infeksius dan patologis; Ungu untuk limbah sitostatika/kemoterapi; Cokelat untuk kimia/farmasi; Merah untuk radioaktif; Hitam untuk domestik non-medis.',
  },
  {
    id: 35,
    slideRef: 'Slide 27–28',
    topic: 'Bahaya RS Kepmenkes 432',
    question:
      'Gas anestesi (seperti halotan dan N2O), formalin di laboratorium patologi, serta glutaraldehid untuk disinfeksi alat endoskopi merupakan contoh bahaya di rumah sakit dari golongan...',
    options: {
      A: 'Bahaya Kimia',
      B: 'Bahaya Mekanik',
      C: 'Bahaya Ergonomi',
      D: 'Bahaya Biologi',
      E: 'Bahaya Psikososial',
    },
    answer: 'A',
    explanation:
      'Gas anestesi, disinfektan tingkat tinggi, reagen laboratorium, dan obat sitostatika merupakan kelompok Bahaya Kimia yang dapat memicu iritasi, toksisitas organ, atau gangguan reproduksi.',
  },
  {
    id: 36,
    slideRef: 'Slide 28',
    topic: 'Bahaya RS Kepmenkes 432',
    question:
      'Tabung oksigen bertekanan tinggi yang diletakkan berdiri bebas tanpa rantai pengikat di samping tempat tidur pasien menimbulkan bahaya RS berupa...',
    options: {
      A: 'Bahaya biologi airborne',
      B: 'Bahaya mekanik (jatuh menimpa/katup patah bertekanan) dan risiko kebakaran/ledakan',
      C: 'Bahaya psikososial',
      D: 'Bahaya radiasi pengion',
      E: 'Bahaya dermatitis kontak lateks',
    },
    answer: 'B',
    explanation:
      'Tabung gas medis bertekanan wajib diikat rantai atau diletakkan pada troli khusus serta dijauhkan dari sumber api karena berisiko jatuh menimpa (mekanik), katup patah meluncur, dan memicu kebakaran oksigen.',
  },

  // === BAGIAN 7: PAK KEPMENAKER 01/MEN/1981 & WHO (SLIDE 29–32) ===
  {
    id: 37,
    slideRef: 'Slide 29',
    topic: 'PAK Kepmenaker & WHO',
    question:
      'Kewajiban pelaporan Penyakit Akibat Kerja (PAK) di Indonesia yang memuat 30 kelompok jenis penyakit akibat kerja diatur dalam...',
    options: {
      A: 'Kepmenakertrans No. 01/MEN/1981',
      B: 'Kepmenkes No. 432/MENKES/SK/IV/2007',
      C: 'AS/NZS 4360:2004',
      D: 'Permenkes No. 11 Tahun 2017',
      E: 'PP No. 50 Tahun 2012',
    },
    answer: 'A',
    explanation:
      'Kepmenakertrans No. 01/MEN/1981 tentang Kewajiban Melapor Penyakit Akibat Kerja menetapkan daftar 30 jenis PAK serta tata cara pelaporannya.',
  },
  {
    id: 38,
    slideRef: 'Slide 29–30',
    topic: 'PAK Kepmenaker & WHO',
    question:
      'Menurut Kepmenakertrans No. 01/MEN/1981, batas waktu pelaporan tertulis Penyakit Akibat Kerja kepada instansi ketenagakerjaan setelah diagnosis ditegakkan adalah paling lambat...',
    options: {
      A: '1 × 24 jam',
      B: '2 × 24 jam',
      C: '7 × 24 jam',
      D: '14 hari kerja',
      E: '30 hari kalender',
    },
    answer: 'B',
    explanation:
      'Berdasarkan Pasal 2 Kepmenakertrans No. 01/MEN/1981, pengurus atau badan yang ditunjuk wajib melaporkan secara tertulis tiap kasus PAK selambat-lambatnya dalam waktu 2 × 24 jam setelah dibuat diagnosis.',
  },
  {
    id: 39,
    slideRef: 'Slide 30',
    topic: 'PAK Kepmenaker & WHO',
    question:
      'Perbedaan mendasar antara Penyakit Akibat Kerja (PAK / Occupational Disease) dengan Penyakit Akibat Hubungan Kerja (PAHK / Work-Related Disease) menurut konsep WHO adalah...',
    options: {
      A: 'PAK hanya terjadi pada tenaga non-medis, sedangkan PAHK hanya pada dokter',
      B: 'PAK memiliki penyebab spesifik langsung dari pekerjaan, sedangkan PAHK bersifat multifaktorial di mana pekerjaan menjadi salah satu pemicu atau faktor pemberat',
      C: 'PAK tidak dapat dicegah, sedangkan PAHK selalu sembuh sendiri tanpa obat',
      D: 'PAHK selalu disebabkan oleh virus, sedangkan PAK hanya oleh bahan kimia',
      E: 'Tidak ada perbedaan antara keduanya menurut WHO',
    },
    answer: 'B',
    explanation:
      'PAK (occupational disease) memiliki hubungan sebab-akibat spesifik dengan pajanan kerja tertentu. PAHK (work-related disease) bersifat multifaktorial di mana lingkungan kerja ikut berkontribusi atau memperberat penyakit.',
  },
  {
    id: 40,
    slideRef: 'Slide 31',
    topic: 'PAK Kepmenaker & WHO',
    question:
      'Dalam klasifikasi 4 kategori penyakit yang berhubungan dengan pekerjaan menurut WHO, kondisi asma atau nyeri punggung bawah (LBP) yang sudah dimiliki pekerja lalu menjadi jauh lebih parah karena pajanan kerja termasuk kategori...',
    options: {
      A: 'Penyakit yang hanya disebabkan oleh pekerjaan saja',
      B: 'Penyakit bawaan genetik murni tanpa pengaruh lingkungan',
      C: 'Penyakit yang diperberat atau dipicu oleh kondisi/faktor pekerjaan',
      D: 'Penyakit infeksi komunitas non-kerja',
      E: 'Kecelakaan lalu lintas di luar jam dinas',
    },
    answer: 'C',
    explanation:
      'WHO membagi 4 kategori: (1) disebabkan semata oleh pekerjaan, (2) pekerjaan sebagai salah satu penyebab, (3) pekerjaan sebagai kontributor/faktor pendukung, dan (4) pekerjaan memperberat penyakit yang sudah ada.',
  },
  {
    id: 41,
    slideRef: 'Slide 31–32',
    topic: 'PAK Kepmenaker & WHO',
    question:
      'Manakah kombinasi berikut yang paling sering dilaporkan sebagai Penyakit Akibat Kerja (PAK) pada profesi perawat di rumah sakit?',
    options: {
      A: 'Katarak akibat menyelam dan penyakit dekompresi',
      B: 'Hepatitis B/C pasca tertusuk jarum, TB paru nosokomial, dermatitis kontak, dan Low Back Pain (LBP)',
      C: 'Silikosis tambang batu bara dan bisinosis pabrik kapas',
      D: 'Keracunan pestisida pertanian dan gigitan ular sawah',
      E: 'Tuli akibat ledakan meriam dan frostbite kutub',
    },
    answer: 'B',
    explanation:
      'Perawat paling rentan terhadap PAK berupa infeksi bloodborne (HBV/HCV/HIV), infeksi airborne (TB), dermatitis kontak akibat lateks/antiseptik, serta gangguan muskuloskeletal (LBP/HNP).',
  },
  {
    id: 42,
    slideRef: 'Slide 32',
    topic: 'PAK Kepmenaker & WHO',
    question:
      'Upaya pencegahan primer dan deteksi dini Penyakit Akibat Kerja (PAK) yang wajib difasilitasi rumah sakit bagi tenaga keperawatan meliputi...',
    options: {
      A: 'Pemotongan gaji bagi perawat yang sakit saat dinas',
      B: 'Pemeriksaan kesehatan awal, berkala, dan khusus (MCU), imunisasi Hepatitis B, serta pemantauan pajanan',
      C: 'Menghapus jadwal istirahat agar beban kerja cepat selesai',
      D: 'Melarang perawat melaporkan luka tusuk jarum',
      E: 'Menggunakan satu sarung tangan untuk beberapa pasien sekaligus',
    },
    answer: 'B',
    explanation:
      'Surveilans kesehatan pekerja (MCU awal, berkala, khusus), vaksinasi Hepatitis B, pelatihan K3, ergonomi kerja, dan penyediaan APD tepat guna merupakan pilar utama pencegahan PAK.',
  },

  // === BAGIAN 8: 5 TAHAP ASUHAN KEPERAWATAN & STUDI KASUS RUANG ISOLASI (SLIDE 33–40) ===
  {
    id: 43,
    slideRef: 'Slide 33–34',
    topic: '5 Tahap Asuhan Keperawatan',
    question:
      'Mengecek status penularan pasien, memeriksa risiko perilaku kekerasan, serta memastikan ketersediaan safety box dan APD sebelum menyentuh pasien merupakan penerapan K3 pada tahap proses keperawatan...',
    options: {
      A: 'Pengkajian (Assessment)',
      B: 'Diagnosis Keperawatan',
      C: 'Implementasi',
      D: 'Evaluasi',
      E: 'Terminasi',
    },
    answer: 'A',
    explanation:
      'Pada tahap Pengkajian, perawat mengumpulkan data menyeluruh terkait kondisi pasien, status infeksius, perilaku, serta potensi bahaya di lingkungan sekitar sebelum merancang tindakan.',
  },
  {
    id: 44,
    slideRef: 'Slide 34',
    topic: '5 Tahap Asuhan Keperawatan',
    question:
      'Penerapan 5 Momen Cuci Tangan WHO, teknik aseptik, prinsip no-recapping jarum, dan mekanika tubuh ergonomis saat memandikan/memindahkan pasien berlangsung pada tahap asuhan keperawatan...',
    options: {
      A: 'Pengkajian',
      B: 'Diagnosis Keperawatan',
      C: 'Perencanaan',
      D: 'Implementasi',
      E: 'Evaluasi',
    },
    answer: 'D',
    explanation:
      'Implementasi adalah tahap pelaksanaan langsung intervensi keperawatan di mana perawat mempraktikkan seluruh prosedur keselamatan, kewaspadaan standar, dan teknik ergonomis.',
  },
  {
    id: 45,
    slideRef: 'Slide 34–35',
    topic: '5 Tahap Asuhan Keperawatan',
    question:
      'Setelah selesai merawat pasien isolasi, perawat memeriksa apakah ada kebocoran sarung tangan, mengevaluasi kepatuhan urutan doffing APD, dan memastikan tidak ada kejadian pajanan. Aktivitas ini termasuk tahap...',
    options: {
      A: 'Pengkajian awal',
      B: 'Diagnosis Keperawatan',
      C: 'Perencanaan intervensi',
      D: 'Evaluasi',
      E: 'Triase',
    },
    answer: 'D',
    explanation:
      'Tahap Evaluasi menilai keberhasilan tindakan asuhan sekaligus efektivitas proteksi K3, mendeteksi dini pajanan/insiden, dan menentukan tindak lanjut perbaikan.',
  },
  {
    id: 46,
    slideRef: 'Slide 35–36',
    topic: 'Studi Kasus Isolasi HIV/AIDS',
    question:
      'Seorang perawat di ruang isolasi HIV/AIDS tidak sengaja tertusuk jarum bekas infus pasien. Tindakan pertolongan pertama dan tindak lanjut K3 yang PALING TEPAT adalah...',
    options: {
      A: 'Memeras luka sekuat mungkin agar darah keluar lalu merendamnya dengan alkohol 96%',
      B: 'Mencuci luka di bawah air mengalir dengan sabun tanpa memeras, melapor segera ke PPI/K3, dan menjalani evaluasi PEP maksimal dalam 72 jam (ideal 1–4 jam)',
      C: 'Mengabaikannya karena jarum hanya menembus sedikit lapisan kulit',
      D: 'Menutup luka dengan kapas alkohol dan menunggu hasil tes darah 3 bulan lagi tanpa melapor',
      E: 'Memberikan antibiotik oral biasa tanpa berkonsultasi ke tim K3/dokter',
    },
    answer: 'B',
    explanation:
      'Protokol pajanan darah HIV: segera bilas dengan air mengalir dan sabun lembut (JANGAN diperas atau dihisap), laporkan segera ke PPI/K3, lakukan penilaian risiko sumber pajanan, dan mulai Post-Exposure Prophylaxis (PEP) sesegera mungkin (ideal 1–4 jam, batas maks 72 jam).',
  },
  {
    id: 47,
    slideRef: 'Slide 36–37',
    topic: 'Studi Kasus Isolasi Covid-19',
    question:
      'Saat perawat akan melakukan tindakan intubasi atau suction terbuka (Aerosol Generating Procedure / AGP) pada pasien ruang isolasi Covid-19, jenis perlindungan pernapasan dan ruangan yang WAJIB digunakan adalah...',
    options: {
      A: 'Masker kain 3 lapis di ruang rawat terbuka berjendela tertutup',
      B: 'Masker bedah longgar dengan kipas angin mengarah ke pasien',
      C: 'Respirator N95 (fit-tested/seal check), pelindung mata/face shield, gaun kedap cairan, sarung tangan, di ruang isolasi bertekanan negatif',
      D: 'Hanya face shield tanpa masker agar suara instruksi terdengar jelas',
      E: 'Sarung tangan steril saja karena virus hanya menular lewat kulit kaki',
    },
    answer: 'C',
    explanation:
      'Tindakan penghasil aerosol (AGP) pada pasien Covid-19 menimbulkan risiko transmisi airborne berdensitas tinggi sehingga wajib memakai APD lengkap termasuk respirator N95 yang lulus seal-check dan ruang bertekanan negatif.',
  },
  {
    id: 48,
    slideRef: 'Slide 37–38',
    topic: 'Studi Kasus Isolasi TB Paru',
    question:
      'Standar rekayasa lingkungan ruang isolasi airborne untuk pasien Tuberkulosis (TB) Paru aktif yang tepat guna mencegah penularan ke perawat adalah...',
    options: {
      A: 'Ruang bertekanan positif dengan pintu dibiarkan terbuka lebar',
      B: 'Ruang bertekanan negatif dengan pertukaran udara minimal ≥ 12 ACH (Air Changes per Hour), filter HEPA, dan pintu selalu tertutup',
      C: 'Ruang tertutup rapat tanpa ventilasi maupun penyaring udara',
      D: 'Menempatkan pasien TB di samping ruang bayi dengan sekat tirai kain',
      E: 'Menyalakan AC sentral resirkulasi tanpa filter ke seluruh bangsal',
    },
    answer: 'B',
    explanation:
      'TB Paru menular melalui droplet nuclei airborne (< 5 mikron). Ruang isolasi airborne memerlukan tekanan negatif (udara mengalir masuk ke ruang pasien, tidak keluar koridor), minimal ≥ 12 ACH, filtrasi HEPA, dan pintu tertutup.',
  },
  {
    id: 49,
    slideRef: 'Slide 38–39',
    topic: 'Studi Kasus Isolasi TB Paru',
    question:
      'Ketika pasien TB Paru aktif harus dipindahkan sementara keluar ruang isolasi untuk pemeriksaan radiologi, jenis masker yang tepat dipakai oleh PASIEN dan PERAWAT pendamping adalah...',
    options: {
      A: 'Pasien memakai masker bedah; perawat memakai respirator N95',
      B: 'Pasien tidak perlu memakai masker; perawat memakai masker kain',
      C: 'Pasien memakai respirator N95 berkatup; perawat tidak memakai masker',
      D: 'Keduanya tidak perlu masker jika perjalanan kurang dari 10 menit',
      E: 'Pasien memakai sarung tangan; perawat memakai apron plastik saja',
    },
    answer: 'A',
    explanation:
      'Pasien TB memakai masker bedah (source control) untuk menahan percikan batuknya keluar, sedangkan perawat memakai respirator N95 (tanpa katup atau tertutup sesuai standar) untuk menyaring partikel airborne yang terhirup.',
  },
  {
    id: 50,
    slideRef: 'Slide 39–40',
    topic: 'Studi Kasus Rehabilitasi Narkoba',
    question:
      'Di ruang rehabilitasi narkoba (NAPZA), pasien yang mengalami gejala putus zat (withdrawal) menunjukkan agitasi berat dan ancaman agresi fisik. Prinsip keselamatan K3 keperawatan yang PALING UTAMA adalah...',
    options: {
      A: 'Mendekat sangat rapat dan membentak pasien agar segera tenang',
      B: 'Mengunci diri bersama pasien di ruang sempit tanpa memberi tahu rekan jaga',
      C: 'Menyingkirkan benda tajam, menjaga jarak aman dan akses pintu keluar (jangan membelakangi pasien), melakukan de-eskalasi verbal tenang, serta mengaktifkan bantuan tim',
      D: 'Membiarkan lemari obat psikotropika terbuka agar pasien melihat obatnya tersedia',
      E: 'Memakai kalung tanda pengenal panjang di leher tanpa fitur lepas otomatis',
    },
    answer: 'C',
    explanation:
      'Pada ruang rehabilitasi NAPZA, hazard utamanya adalah kekerasan fisik/verbal, cedera diri, dan penyalahgunaan benda tajam/obat. Pengamanan lingkungan, posisi aman dengan rute keluar terbuka, komunikasi de-eskalasi, dan kerja tim adalah prosedur keselamatan wajib.',
  },
];
