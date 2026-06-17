import { StudyProgram, Testimonial, FaqItem, AdmissionPath } from './types';

export const STUDY_PROGRAMS_ID: StudyProgram[] = [
  {
    id: 'ekspor-impor',
    name: 'Konsentrasi Ekspor-Impor (Ahli Madya)',
    degree: 'D3',
    description: 'Menguasai prosedur praktis ekspor dan impor, pembuatan dokumen perdagangan internasional (Letter of Credit, Bill of Lading, Invoice), serta regulasi perdagangan lintas batas secara komprehensif.',
    accreditation: 'Unggul',
    features: [
      'Praktikum Dokumen Ekspor-Impor Realistis',
      'Pembelajaran Penggunaan Software Ekshibisi & Bea Cukai',
      'Kurikulum Berbasis Standar Kompetensi Kerja Nasional Indonesia (SKKNI)',
      'Sertifikasi Kompetensi Ahli Ekspor-Impor BNSP'
    ],
    careerPaths: [
      'Export-Import Officer di Perusahaan Multinasional',
      'International Trading Consultant Assistant',
      'Staff Dokumen Pembayaran Internasional di Perbankan',
      'Wirausahawan Ekspor Produk Lokal (Globalpreneur)'
    ],
    duration: '6 Semester (3 Tahun)',
    iconName: 'Globe'
  },
  {
    id: 'kepabeanan-customs',
    name: 'Spesialisasi Kepabeanan & PPJK',
    degree: 'D3',
    description: 'Mendalami tata cara pengurusan dokumen kepabeanan, pengelompokan klasifikasi barang (HS Code), dan tarif bea masuk guna mempersiapkan lulusan menghadapi ujian sertifikasi ahli kepabeanan.',
    accreditation: 'Unggul',
    features: [
      'Persiapan Sertifikasi PPJK (Pengusaha Pengurusan Jasa Kepabeanan)',
      'Simulasi Aplikasi EDI & Kepabeanan Bea Cukai Terpadu',
      'Kunjungan Praktik Kerja ke Pelabuhan & Kantor Bea Cukai',
      'Instruktur Ahli dari Lingkungan Direktorat Jenderal Pajak & Bea Cukai'
    ],
    careerPaths: [
      'Customs Clearance Specialist (Ahli Kepabeanan)',
      'Staff Operasional di Kantor Konsultan Pajak & Bea Cukai',
      'PPJK Administrator',
      'Fungsional Bea dan Cukai Swasta / Korporat'
    ],
    duration: '6 Semester (3 Tahun)',
    iconName: 'FileCheck'
  },
  {
    id: 'logistik-supply-chain',
    name: 'Logistik & Rantai Pasok Global',
    degree: 'D3',
    description: 'Mempelajari koordinasi pemindahan barang lintas negara, manajemen pergudangan (warehousing), freight forwarding, pengiriman laut/udara internasional, serta cold chain logistics.',
    accreditation: 'Unggul',
    features: [
      'Kurikulum Manajemen Logistik Laut, Udara & Darat',
      'Praktikum Supply Chain Management (SCM) Software',
      'Magang Wajib di Freight Forwarding Terkemuka',
      'Sertifikasi Logistik Internasional BNSP'
    ],
    careerPaths: [
      'Global Supply Chain Coordinator',
      'Inventory & Warehouse Assistant Manager',
      'Freight Forwarding Administrator',
      'Logistics Analyst di E-Commerce Global'
    ],
    duration: '6 Semester (3 Tahun)',
    iconName: 'Truck'
  },
  {
    id: 'pemasaran-bahasa',
    name: 'Pemasaran Global & Bahasa Asing Bisnis',
    degree: 'D3',
    description: 'Menggabungkan ilmu riset pasar internasional dan e-commerce lintas batas dengan penguasaan komunikasi bahasa Inggris bisnis serta bahasa Mandarin/Jepang untuk kemitraan strategis.',
    accreditation: 'Unggul',
    features: [
      'Praktikum Cross-Border E-Commerce & Global Selling',
      'Pembelajaran Bahasa Inggris Bisnis Intensif & Mandarin/Jepang Komersial',
      'Riset Pasar Internasional & Negosiasi Ekspor',
      'Sertifikasi Bahasa Asing Terstandarisasi (TOEIC & HSK)'
    ],
    careerPaths: [
      'Global Marketing Officer',
      'International Business Relationship Specialist',
      'Cross-Border E-Commerce Administrator',
      'Interpreter / Negosiator Bisnis Internasional'
    ],
    duration: '6 Semester (3 Tahun)',
    iconName: 'Languages'
  }
];

export const STUDY_PROGRAMS_EN: StudyProgram[] = [
  {
    id: 'ekspor-impor',
    name: 'Export-Import Concentration (Associate Degree)',
    degree: 'D3',
    description: 'Mastering practical export and import procedures, international trade documentation (Letter of Credit, Bill of Lading, Invoice), and custom cross-border regulations comprehensively.',
    accreditation: 'Unggul',
    features: [
      'Realistic Export-Import Documentation Practicums',
      'Training on Maritime Exhibition & Customs software',
      'Curriculum aligned with national professional competencies (SKKNI)',
      'Export-Import Expert Certification (BNSP, National Bureau)'
    ],
    careerPaths: [
      'Export-Import Officer in Multinational Enterprises',
      'International Trading Assistant Consultant',
      'Trade Finance / LC Specialist at Commercial Banks',
      'Globalpreneur / Global Exporter of Artisanal Local Goods'
    ],
    duration: '6 Semesters (3 Years)',
    iconName: 'Globe'
  },
  {
    id: 'kepabeanan-customs',
    name: 'Customs & PPJK Broker Specialization',
    degree: 'D3',
    description: 'Delving into custom clearance procedures, Goods Tariff Classification (HS Code), and custom duties to fully prepare graduates for official custom broker (PPJK) board cert exams.',
    accreditation: 'Unggul',
    features: [
      'Direct PPJK Customs Broker Prep Program support',
      'EDI System & Integrated State Custom Hub simulations',
      'Hands-on field visits to sea ports & custom zones',
      'Official instructors from Ministry of Finance (Customs & Excise)'
    ],
    careerPaths: [
      'Licensed Customs Clearance Specialist',
      'Associate Customs & Tariffs Consultant',
      'PPJK Freight & Cargo Administrator',
      'Corporate Trade Compliance Executive'
    ],
    duration: '6 Semesters (3 Years)',
    iconName: 'FileCheck'
  },
  {
    id: 'logistik-supply-chain',
    name: 'Global Logistics & Supply Chain Management',
    degree: 'D3',
    description: 'Studying the orchestration of trans-national goods transit, modern warehousing, multinational freight forwarding, marine/air freight routing, and global cargo logistics.',
    accreditation: 'Unggul',
    features: [
      'Maritime, Air, and Land Logistics joint curriculum',
      'Hands-on Enterprise Supply Chain (SCM) Software Labs',
      'Mandatory semester-long internships with Tier-1 freight forwarders',
      'BNSP International Logistics Professional qualifications'
    ],
    careerPaths: [
      'Global Supply Chain Coordinator',
      'Bilingual Inventory & Hub Assistant Manager',
      'Freight Forwarding Operation Administrator',
      'Logistics Analyst at Global E-Commerce Outlets'
    ],
    duration: '6 Semesters (3 Years)',
    iconName: 'Truck'
  },
  {
    id: 'pemasaran-bahasa',
    name: 'Global Marketing & Commercial Languages',
    degree: 'D3',
    description: 'Blending international market analysis & cross-border selling with commercial negotiations in English, along with Business Mandarin or Japanese.',
    accreditation: 'Unggul',
    features: [
      'Cross-border E-Commerce storefront setup & global selling labs',
      'Intensive Corporate English and Commercial Mandarin / Japanese',
      'International Market Surveys & mock billing negotiations',
      'Standardized International Language scores (TOEIC & HSK)'
    ],
    careerPaths: [
      'Bilingual Global Marketing Officer',
      'International Business Relationship Specialist',
      'Cross-Border E-Commerce storefront Administrator',
      'International Trade Negotiator / Multilingual Liaison'
    ],
    duration: '6 Semesters (3 Years)',
    iconName: 'Languages'
  }
];

export const TESTIMONIALS_ID: Testimonial[] = [
  {
    id: 't1',
    name: 'Farhan Maulana, A.Md.B.I.',
    role: 'Alumni - Export-Import Specialist di PT Astra Honda Motor',
    content: 'Kuliah di D3 Bisnis Internasional FEB Unsoed memberikan keunggulan kompetitif yang sangat dicari industri. Kami tidak hanya belajar teori, tapi langsung praktik mengisi dokumen L/C, Pemberitahuan Ekspor Barang (PEB), dan memahami jalur kepabeanan. Begitu lulus langsung terserap kerja!',
    rating: 5,
    year: 'Lulusan 2022',
    avatarSeed: 'farhan'
  },
  {
    id: 't2',
    name: 'Gisela Clarissa Putri',
    role: 'Mahasiswa Aktif - Peraih Internship di DHL Global Forwarding Singapore',
    content: 'Dosen-dosen di D3 Bisnis Internasional FEB Unsoed sangat suportif dalam membimbing karier global kami. Melalui modul penguasaan bahasa bisnis dan program magang, saya beruntung mendapatkan kesempatan magang internasional di Singapura selama satu semester penuh.',
    rating: 5,
    year: 'Aktif - Angkatan 2024',
    avatarSeed: 'gisela'
  },
  {
    id: 't3',
    name: 'Rian Hidayat, A.Md.',
    role: 'Alumni - Customs Executive & PPJK Certified Professional di PT Samudera Indonesia',
    content: 'Prodi ini membekali kita dengan persiapan ujian sertifikasi profesi ahli kepabeanan yang sangat matang. Jejaring alumni dan dosen praktisi langsung mementori kami sehingga kami siap kerja di sektor logistik laut dan pelabuhan internasional.',
    rating: 5,
    year: 'Lulusan 2020',
    avatarSeed: 'rian'
  }
];

export const TESTIMONIALS_EN: Testimonial[] = [
  {
    id: 't1',
    name: 'Farhan Maulana, A.Md.B.I.',
    role: 'Alumni - Export-Import Specialist at PT Astra Honda Motor',
    content: 'Studying D3 International Business at FEB Unsoed gives you a massive competitive edge wanted by active industries. We did not just read books, but actively simulated filing actual L/C letters, custom declarations, and cargo routing. Transitioned to my dream job upon graduation!',
    rating: 5,
    year: 'Class of 2022 Alumni',
    avatarSeed: 'farhan'
  },
  {
    id: 't2',
    name: 'Gisela Clarissa Putri',
    role: 'Active Student - Selected Intern at DHL Global Forwarding Singapore',
    content: 'The faculty at D3 International Business is incredibly supportive of our career dreams. Thanks to intensive commercial business language modules and structured internships, I landed a full-semester international internship in Singapore.',
    rating: 5,
    year: 'Active Student - Cohort 2024',
    avatarSeed: 'gisela'
  },
  {
    id: 't3',
    name: 'Rian Hidayat, A.Md.',
    role: 'Alumni - Customs Executive & PPJK Specialist at PT Samudera Indonesia',
    content: 'This program structures customs clearance and broker boarding preparations so smoothly. The deep alumni network and dedicated practitioners directly guided us to land core roles at global logistics, marine ports, and global supply hubs.',
    rating: 5,
    year: 'Class of 2020 Alumni',
    avatarSeed: 'rian'
  }
];

export const ADMISSION_PATHS_ID: AdmissionPath[] = [
  {
    id: 'snbp',
    name: 'SNBP (Seleksi Nasional Berdasarkan Prestasi)',
    description: 'Jalur penerimaan vokasi di FEB Unsoed berdasarkan prestasi akademik (nilai rapor sekolah) dan non-akademik tanpa melalui ujian tulis.',
    timeline: 'Januari - Maret setiap tahun',
    requirements: [
      'Siswa SMA/MA/SMK kelas XII berprestasi unggul di sekolahnya',
      'Memiliki NISN dan terdaftar aktif di PDSS nasional',
      'Nilai rapor semester I-V yang menunjukkan kenaikan berkala',
      'Menyertakan sertifikat prestasi bidang bisnis, bahasa, atau kepemimpinan jika ada'
    ],
    link: 'https://snpmb.bppp.kemdikbud.go.id/'
  },
  {
    id: 'snbt',
    name: 'SNBT (Seleksi Nasional Berdasarkan Tes UTBK)',
    description: 'Seleksi menggunakan nilai Ujian Tulis Berbasis Komputer (UTBK) nasional dengan penekanan pada potensi kognitif dan literasi bahasa Inggris-Indonesia.',
    timeline: 'Maret - Juni setiap tahun',
    requirements: [
      'Siswa lulusan SMA/MA/SMK tahun berjalan atau lulusan 2 tahun sebelumnya',
      'Telah mengikuti UTBK-SNBT yang diselenggarakan oleh SNPMB Kemendikbud',
      'Sehat jasmani dan rohani guna menunjang studi vokasional aktif',
      'Kesediaan memenuhi ketentuan uang kuliah tunggal (UKT) vokasi yang terjangkau'
    ],
    link: 'https://snpmb.bppp.kemdikbud.go.id/'
  },
  {
    id: 'mandiri',
    name: 'SPMB Mandiri Unsoed (Vokasi)',
    description: 'Jalur mandiri resmi Unsoed khusus pendaftaran Program Diploma (D3) dengan menggunakan nilai UTBK mandiri maupun non-UTBK (portofolio).',
    timeline: 'Juni - Agustus setiap tahun',
    requirements: [
      'Lulusan SMA/MA/SMK/Sederajat dalam 3 tahun terakhir',
      'Mengikuti pendaftaran ujian online mandiri Unsoed atau mengunggah nilai UTBK',
      'Membayar biaya seleksi pendaftaran vokasi sesuai prosedur SPMB Unsoed',
      'Komitmen kesiapan mendukung sarana prasarana pendidikan diploma'
    ],
    link: 'https://pendaftaran.admisi.unsoed.ac.id/'
  }
];

export const ADMISSION_PATHS_EN: AdmissionPath[] = [
  {
    id: 'snbp',
    name: 'SNBP (Academic Merit Selection)',
    description: 'National non-written pathway into FEB Unsoed vocational courses based on high school grades, scholastic metrics, and notable achievements.',
    timeline: 'January - March annually',
    requirements: [
      'High school / Vocational school graduates holding top class rank',
      'Registered with active NISN on the national student data base (PDSS)',
      'Consistent academic progress verified by Semester 1-5 report cards',
      'Supporting prizes in foreign languages, trading, or sports/clubs if any'
    ],
    link: 'https://snpmb.bppp.kemdikbud.go.id/'
  },
  {
    id: 'snbt',
    name: 'SNBT (National Scholastic Computer Test)',
    description: 'Unified national university entrance test examining cognitive abilities, logical analysis, as well as English & Indonesian reasoning.',
    timeline: 'March - June annually',
    requirements: [
      'Graduates of SMA/MA/SMK from the current or past two academic years',
      'Official examination score from the UTBK test run by BPPP/Government',
      'Sound physical & mental health required for active field trade tasks',
      'Compliance with the highly subsidized state tuition system (UKT)'
    ],
    link: 'https://snpmb.bppp.kemdikbud.go.id/'
  },
  {
    id: 'mandiri',
    name: 'Autonomous SPMB Mandiri (Vocational)',
    description: 'Unsoed’s dedicated internal pathway for Diploma (D3) applicants using either national test metrics or direct exam entries.',
    timeline: 'June - August annually',
    requirements: [
      'Graduates within the recent 3 years of academic completion',
      'Take Unsoed’s online autonomous scholastic exam or upload official test records',
      'Submit the vocational registration fee through official banking channels',
      'General readiness to support and thrive in diploma studies'
    ],
    link: 'https://pendaftaran.admisi.unsoed.ac.id/'
  }
];

export const FAQ_ITEMS_ID: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Apa perbedaan mendasar D3 Bisnis Internasional dengan S1 Manajemen?',
    answer: 'D3 Bisnis Internasional merupakan pendidikan tinggi vokasional yang menekankan pada penguasaan keahlian praktis kerja (60% praktik langsung, 40% teori). Mahasiswa diajarkan prosedur riil ekspor-impor, administrasi kepabeanan, penanganan kargo, dan negosiasi bisnis multibahasa, agar siap bekerja dan langsung produktif sejak hari pertama bekerja.',
    category: 'Akademik'
  },
  {
    id: 'faq2',
    question: 'Apakah program studi D3 Bisnis Internasional FEB Unsoed sudah terakreditasi?',
    answer: 'Ya, Program Studi D3 Bisnis Internasional di bawah naungan Fakultas Ekonomi dan Bisnis Universitas Jenderal Soedirman telah resmi terakreditasi UNGGUL oleh BAN-PT, menjamin standar akademik kualitas tertinggi bagi seluruh peserta didik.',
    category: 'Akademik'
  },
  {
    id: 'faq3',
    question: 'Fasilitas praktikum apa yang disediakan di FEB Unsoed bagi prodi ini?',
    answer: 'Kami menyediakan Laboratorium Ekspor-Impor, Pusat Simulasi Bea Cukai Mandiri, Laboratorium Bahasa Asing Interaktif, ruang kuliah ber-AC dengan multimedia canggih, co-working space kolaboratif, serta akses perpustakaan dengan ribuan referensi perdagangan dunia.',
    category: 'Fasilitas'
  },
  {
    id: 'faq4',
    question: 'Bagaimana prospek penempatan magang bagi para mahasiswanya?',
    answer: 'D3 Bisnis Internasional mewajibkan magang industri selama 1 semester. Kami bekerja sama erat dengan instansi Kepabeanan (Bea Cukai), PT Pelabuhan Indonesia (Pelindo), Badan Karantina, perusahaan Freight Forwarding multinasional (DHL, Samudera Indonesia), serta berbagai UKM eksportir nasional.',
    category: 'Karir'
  },
  {
    id: 'faq5',
    question: 'Apakah lulusan D3 Bisnis Internasional bisa melanjutkan studi ke jenjang S1?',
    answer: 'Sangat bisa. Lulusan prodi D3 Bisnis Internasional FEB Unsoed (bergelar Ahli Madya - A.Md.B.I.) dapat melanjutkan alih jenjang (ekstensi) ke program S1 Manajemen atau S1 Bisnis Internasional di berbagai perguruan tinggi negeri maupun swasta yang menerima jalur transfer diploma.',
    category: 'Pendaftaran'
  }
];

export const FAQ_ITEMS_EN: FaqItem[] = [
  {
    id: 'faq1',
    question: 'What is the core difference between D3 International Business and S1 Management?',
    answer: 'D3 is a focused vocational program centering heavily on practical field work (60% active simulations/labs, 40% theory). Students learn actual marine freight documentation, custom clearance systems, port transit, and foreign negotiations, assuring immediate industry placement.',
    category: 'Akademik'
  },
  {
    id: 'faq2',
    question: 'Is the D3 International Business program officially accredited?',
    answer: 'Yes! The D3 International Business program under the Faculty of Economics and Business, Jenderal Soedirman University is officially accredited UNGGUL (Excellent) by BAN-PT, the absolute highest national quality seal.',
    category: 'Akademik'
  },
  {
    id: 'faq3',
    question: 'What practice labs and facilities are provided by FEB Unsoed?',
    answer: 'We feature an Export-Import Simulation Suite, a Dedicated Custom Clearance computerized terminal, Interactive Business Language suites, state-of-the-art air-conditioned smart classrooms, co-working spaces, and a digital trading library.',
    category: 'Fasilitas'
  },
  {
    id: 'faq4',
    question: 'How does the mandatory industry internship work?',
    answer: 'All students complete a full 1-semester internship. We hold strategic bounds with State Customs Offices, PELINDO (Sea Ports), Quarantine Boards, leading freight forwarders (DHL, Samudera Indonesia), and local exporting businesses.',
    category: 'Karir'
  },
  {
    id: 'faq5',
    question: 'Can D3 graduates continue block studies to obtain S1/Bachelor degrees?',
    answer: 'Absolutely. Graduates holding the title Ahli Madya (A.Md.B.I.) are fully qualified to enter top-up extension Bachelor programs (S1 Manajemen, S1 Bisnis Internasional) at prestigious partner state or private universities.',
    category: 'Pendaftaran'
  }
];
