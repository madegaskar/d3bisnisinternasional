import React, { useState, useEffect } from 'react';
import { Menu, X, Search, AlertCircle, Sparkles, Check, ArrowRight } from 'lucide-react';
// @ts-ignore
import logoPng from '@/assets/.aistudio/Logo FEB Unsoed.png';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
}

interface SearchRegistryItem {
  id: string;
  category: string;
  categoryEn: string;
  title: string;
  titleEn: string;
  desc: string;
  descEn: string;
  keywords: string[];
}

const searchRegistry: SearchRegistryItem[] = [
  {
    id: 'home',
    category: 'Sistem Utama',
    categoryEn: 'Main Navigation',
    title: 'Beranda Utama PSD3BI',
    titleEn: 'Main Homepage PSD3BI',
    desc: 'Halaman beranda program studi D3 Bisnis Internasional FEB Universitas Jenderal Soedirman.',
    descEn: 'Homepage of D3 International Business study program FEB UNSOED.',
    keywords: ['home', 'beranda', 'utama', 'selamat datang', 'unsoed', 'prodi', 'profile', 'pendaftaran']
  },
  {
    id: 'about',
    category: 'Tentang Kami',
    categoryEn: 'About Us',
    title: 'Visi, Misi & Tujuan Akreditasi',
    titleEn: 'Vision, Mission & Goals',
    desc: 'Kerangka sasaran strategis, keunggulan ekspor impor, Visi Keilmuan, dan nilai-nilai luhur PSD3BI.',
    descEn: 'Strategic goals, export-import excellence, Scientific Vision, and core educational values of PSD3BI.',
    keywords: ['visi', 'misi', 'tujuan', 'about', 'tentang', 'profil lulusan', 'sejarah', 'sasaran', 'karir', 'prospek', 'pekerjaan', 'lulus', 'wisuda', 'graduate', 'careers', 'career', 'unsoed']
  },
  {
    id: 'about-history',
    category: 'Tentang Kami',
    categoryEn: 'About Us',
    title: 'Sejarah & Profil Program Studi',
    titleEn: 'History & Profile of Program Study',
    desc: 'Dibuka tahun akademik 2001/2002 SK DIKTI 1851/D/T/2001, mencetak lulusan vokasi terampil bidang bisnis global ekspor impor.',
    descEn: 'DIKTI Permit No. 1851/D/T/2001, established in the academic year of 2001/2002 to craft skilled export-import specialists.',
    keywords: ['sejarah', 'profil', 'SK', '2001', 'dirjen dikti', 'sejarah prodi', 'history', 'profile', 'pendirian', 'kronologi']
  },
  {
    id: 'about-vision',
    category: 'Tentang Kami',
    categoryEn: 'About Us',
    title: 'Visi, Misi & Tujuan Terperinci 2034',
    titleEn: 'Detailed Vision, Mission & Goals 2034',
    desc: 'Visi menjadi pusat vokasi bisnis global memberdayakan potensi lokal, Misi penguasaan aplikasi bisnis global, riset terapan, dsb.',
    descEn: 'Verbatim vision and mission focusing on international standing, professional ethics, digital competencies, and regional empowerment.',
    keywords: ['visi', 'misi', 'tujuan', 'verbatim', '2034', 'pemberdayaan', 'lokal', 'banyumas', 'riset terapan', 'pengabdian', 'vision', 'mission']
  },
  {
    id: 'about-accreditation',
    category: 'Tentang Kami',
    categoryEn: 'About Us',
    title: 'Akreditasi & Reputasi Global Internasional',
    titleEn: 'Domestic Accreditation & Global Reputation',
    desc: 'Mutu akademis Unggul BAN-PT/LAMEMBA (No. 10010/SK/BAN-PT/Ak.KP/D3/11/2023) dan Akreditasi Internasional FIBAA 2024.',
    descEn: 'Excellent national status (UNGGUL) and full international FIBAA accreditation 2024, member of AACSB and ABEST21.',
    keywords: ['akreditasi', 'reputasi', 'global', 'fibaa', 'unggul', 'sk ban-pt', 'ban-pt', 'lamemba', 'aacsb', 'abest21', 'accreditation', 'reputation']
  },
  {
    id: 'staff',
    category: 'Personel Akademik',
    categoryEn: 'Academic Members',
    title: 'Dosen & Staff Akademik Pengajar',
    titleEn: 'Lecturers & Academic Staff Profiles',
    desc: 'Menampilkan jajaran dosen pengajar ahli berprestasi dengan tautan langsung profile SINTA masing-masing.',
    descEn: 'Roster of qualified academic experts with active direct links to their official SINTA profiles.',
    keywords: ['dosen', 'staff', 'pakar', 'pengajar', 'lecturer', 'dosen', 'wiwiek', 'dian', 'rio', 'ratno', 'ade irma', 'filda', 'bagas', 'bambang', 'chandra', 'aldila', 'ekaningtyas', 'dwi astarani', 'alisa', 'lina', 'tiladela']
  },
  {
    id: 'curriculum',
    category: 'Kurikulum',
    categoryEn: 'Syllabi',
    title: 'Rancangan Kurikulum Bisnis Internasional',
    titleEn: 'International Business Curriculum Matrix',
    desc: 'Informasi sebaran mata kuliah unggulan, SKS, pencapaian pembelajaran, dan konsentrasi praktek ekspor impor.',
    descEn: 'Semester-by-semester course distributions, credit weights, and export-import practical frameworks.',
    keywords: ['kurikulum', 'makul', 'sks', 'semester', 'mata kuliah', 'curriculum', 'course', 'sebaran', 'mata kuliah pilihan', 'praktikum', 'ekspor', 'impor', 'export', 'import']
  },
  {
    id: 'curriculum-profile',
    category: 'Kurikulum',
    categoryEn: 'Curriculum',
    title: 'Profil Lulusan & Pendekatan Kurikulum OBE',
    titleEn: 'Graduate Profiles & OBE Curriculum Approach',
    desc: 'Kerangka Outcome-Based Education (OBE), kualifikasi KKNI Level 5, wirausaha global, dan asisten manajer bisnis.',
    descEn: 'Outcome-Based Education (OBE) standard, KKNI Level 5 qualification, global entrepreneur profiles, and assistant managers.',
    keywords: ['profil lulusan', 'obe', 'kkni', 'graduate profiles', 'keahlian', 'pekerjaan', 'kompetensi', 'pendekatan']
  },
  {
    id: 'curriculum-structure',
    category: 'Kurikulum',
    categoryEn: 'Curriculum',
    title: 'Struktur & Kelompok Mata Kuliah D3',
    titleEn: 'Syllabus Structure & Course Clusters',
    desc: 'Sebaran 110 SKS terbagi menjadi 6 kelompok kajian utama dengan proporsi 60% praktikum vokasional dan 40% teori akademik.',
    descEn: 'Distribution of 110 total credits divided into 6 study groups with 60% vocational practice and 40% academic theory.',
    keywords: ['sks', 'struktur', 'makul', 'mata kuliah', 'kelompok', 'kajian', 'clusters', 'sebaran', 'teori', 'praktikum']
  },
  {
    id: 'curriculum-methods',
    category: 'Kurikulum',
    categoryEn: 'Curriculum',
    title: 'Metode Pembelajaran SCL & Magang MBKM',
    titleEn: 'SCL Active Learning Methods & MBKM Internships',
    desc: 'Penerapan pengajaran aktif Student-Centered Learning (SCL), Project-Based Learning (PBL), Case-Based Learning (CBL), dan skema magang kerja mandiri MBKM.',
    descEn: 'Implementation of Student-Centered Learning (SCL), Project-Based (PBL), Case-Based (CBL) frameworks, and MBKM internships.',
    keywords: ['metode', 'pembelajaran', 'scl', 'pbl', 'cbl', 'mbkm', 'magang', 'learning', 'active', 'case-based', 'project-based']
  },
  {
    id: 'curriculum-update',
    category: 'Kurikulum',
    categoryEn: 'Curriculum',
    title: 'Pembaruan Kurikulum 2024 & Orientasi Global',
    titleEn: 'Updated 2024 Syllabus & Global Orientation',
    desc: 'Spesialisasi blok interaktif Export & Import Management dan Hospitality & Tourism, kelas komunikasi lintas budaya baru, serta keselarasan SDGs.',
    descEn: 'Updated 2024 curriculum with core Export-Import, Hospitality specializations, new communication courses, and SDGs compliance.',
    keywords: ['pembaruan', 'kurikulum 2024', 'sustainable', 'sdg', 'global', 'orientasi', 'specialization', 'export import', 'hospitality', 'asuransi', 'pariwisata']
  },
  {
    id: 'facilities',
    category: 'Fasilitas Kampus',
    categoryEn: 'Campus Ecosystem',
    title: 'Laboratorium & Ekosistem Digital',
    titleEn: 'Laboratory & Digital Facilities',
    desc: 'Ruang kelas multimedia terintegrasi, Finance Lab, Lab Bisnis Internasional, dan sarana praktek digital.',
    descEn: 'Equipped multimedia classrooms, Finance Lab, Digital Trade Simulation Hub, and student computer lab centers.',
    keywords: ['lab', 'laboratorium', 'mushola', 'fasilitas', 'ruang', 'kelas', 'computer', 'ekosistem', 'ecosystem', 'facilities', 'infrastructure', 'peralatan', 'sarpras', 'keuangan']
  },
  {
    id: 'facilities-classroom',
    category: 'Fasilitas Kampus',
    categoryEn: 'Campus Ecosystem',
    title: 'Ruang Kelas & Infrastruktur Akademik',
    titleEn: 'Classrooms & Academic Infrastructure',
    desc: '25 Ruang kelas representative dengan pendingin udara AC, Wi-Fi, LCD proyektor dwi-bahasa Gedung G Internasional.',
    descEn: '25 classrooms with AC, high-speed Wi-Fi, and LCD projectors in International G Building.',
    keywords: ['kelas', 'gedung g', 'internasional', 'ruang', 'kuliah', 'ac', 'wifi', 'proyektor', 'whiteboard', 'meja', 'kursi', 'classroom', 'spaces', 'infrastructure']
  },
  {
    id: 'facilities-labs',
    category: 'Fasilitas Kampus',
    categoryEn: 'Campus Ecosystem',
    title: 'Laboratorium Terpadu & Pusat Praktik Vokasi',
    titleEn: 'Integrated Labs & Vocational Practice Center',
    desc: 'Laboratorium Ekspor Impor, Galeri Investasi BEI, Digital Marketing, Komputer, Perbankan dan Properti, serta Bahasa.',
    descEn: 'Export-import lab, BEI stock simulator, digital marketing, computer lab, property and banking, plus language suites.',
    keywords: ['laboratorium', 'lab', 'ekspor impor', 'bei', 'bursa efek', 'galeri investasi', 'digital marketing', 'multimedia', 'e-marketing', 'komputer', 'perbankan', 'properti', 'bahasa', 'vokasi', 'praktik']
  },
  {
    id: 'facilities-digital',
    category: 'Fasilitas Kampus',
    categoryEn: 'Campus Ecosystem',
    title: 'Ekosistem Digital & Perpustakaan Internasional',
    titleEn: 'Digital Ecosystem & International Library',
    desc: 'Elearning eLDirU, SIA, Teraversa, Perpustakaan Digital finger scan, face print presensi cerdas, global journals (Scopus).',
    descEn: 'Virtual eLDirU portal, SIA login, face print biometrics, secure digital library with finger scans, Scopus database access.',
    keywords: ['digital', 'eldiru', 'sia', 'teraversa', 'elearning', 'perpustakaan', 'finger scan', 'presensi', 'face print', 'absensi', 'jurnal', 'scopus', 'ebscohost', 'proquest', 'smartpls', 'spss', 'turnitin', 'grammarly']
  },
  {
    id: 'facilities-student',
    category: 'Fasilitas Kampus',
    categoryEn: 'Campus Ecosystem',
    title: 'Fasilitas Mahasiswa, Olahraga & Kampus Inklusif',
    titleEn: 'Student Life, Sports & Inclusive Campus',
    desc: 'Student lounge, lift difabel, ramp kursi roda, GOR bulu tangkis, fitness center, klinik pratama, RSGMP, CCTV.',
    descEn: 'Wheelchair lifts, access ramps, student lounge, Unsoed Sport Center, badminton courts, fitness gym, clinic healthcare.',
    keywords: ['sport center', 'olahraga', 'bulutangkis', 'tenis', 'futsal', 'basket', 'voli', 'jogging', 'fitness', 'gym', 'difabel', 'disabilitas', 'inklusif', 'lift', 'ramp', 'lounge', 'sekretariat', 'klinik', 'rsgmp', 'cctv', 'apar', 'hydrant']
  },
  {
    id: 'virtual-tour',
    category: 'Fasilitas Kampus',
    categoryEn: 'Campus Ecosystem',
    title: 'Virtual Tour 360 FEB UNSOED',
    titleEn: 'Virtual Tour 360 Interactive',
    desc: 'Tur kampus virtual panoramic interaktif 360 derajat untuk mengamati seluruh area gedung FEB UNSOED.',
    descEn: 'An immersive 360-degree interactive panorama tour across FEB UNSOED buildings and labs.',
    keywords: ['virtual', 'tour', '360', 'panorama', 'kampus', 'keliling', 'explore', 'gedung', 'interactive', 'lihat']
  },
  {
    id: 'global-network',
    category: 'Kemitraan',
    categoryEn: 'Global Network',
    title: 'International Global Network & Placement',
    titleEn: 'Global Network & International Collaborations',
    desc: 'Program Kuliah Kerja Lapangan (KKL), magang industri tingkat global, dan transfer kredit internasional.',
    descEn: 'Industrial field trips, cross-border internships, student mobility schemes, and global partners.',
    keywords: ['global', 'network', 'mitra', 'internasional', 'kkl', 'double degree', 'kemitraan', 'prince of songkla', 'thailand', 'malaysia', 'study abroad', 'exchange', 'magang', 'placement']
  },
  {
    id: 'global-network-alliances',
    category: 'Jejaring Global',
    categoryEn: 'Global Network',
    title: 'Aliansi Strategis & Karir Internasional (Strategic Alliances)',
    titleEn: 'Strategic Alliances & International Careers',
    desc: 'Aliansi industri, logistik multinasional, kepabeanan ekspor impor, dan kemitraan akademik dengan perguruan tinggi dunia.',
    descEn: 'Industrial placement networks, seaport operations, air cargo hubs, and international university alliances.',
    keywords: ['aliansi strategis', 'alumni', 'karir', 'career', 'placement', 'alliances', 'dhl', 'jict', 'shopee', 'astra', 'astra international', 'tbk', 'narita', 'airport', 'pos indonesia', 'bumn', 'magang']
  },
  {
    id: 'global-network-partners',
    category: 'Jejaring Global',
    categoryEn: 'Global Network',
    title: 'Mitra Akademik Internasional (Global Academic Partners)',
    titleEn: 'Global Academic Partners',
    desc: 'Daftar 13 perguruan tinggi mitra luar negeri aktif di Asia, Jepang, hingga Eropa Barat untuk kurikulum standar global.',
    descEn: 'List of 13 prestigious university alliances across Asia, Japan, and Western Europe supporting FIBAA standards.',
    keywords: ['mitra akademik', 'academic partners', 'universitas mitra', 'kerjasama luar negeri', 'foreign partner', 'management and science university', 'teikyo', 'yunlin', 'debrecen', 'hebei', 'takamatsu', 'osaka', 'selcuk', 'gelisim', 'marie curie', 'poland', 'turkey', 'japan', 'china']
  },
  {
    id: 'global-network-mobility',
    category: 'Jejaring Global',
    categoryEn: 'Global Network',
    title: 'Mobilitas Mahasiswa & Staf (Student & Staff Mobility)',
    titleEn: 'Student & Staff Mobility',
    desc: 'Pertukaran kredit bilateral, program IISMA Vokasi, pengajaran outbound ke mancanegara, dan dosen tamu dunia.',
    descEn: 'Bilateral Credit transfers, vocational IISMA fellowships, outbound lectures, and international visiting lecturers.',
    keywords: ['mobilitas', 'mobility', 'student exchange', 'credit transfer', 'visiting lecturer', 'guest lecturer', 'sakinah shukri', 'bulent esiyok', 'aidi ahmi', 'mengajar luar negeri', 'vietnam', 'ho chi minh', 'kiet', 'pakistan']
  },
  {
    id: 'global-network-research',
    category: 'Jejaring Global',
    categoryEn: 'Global Network',
    title: 'Riset & Pengabdian Global (Global Research & Community Service)',
    titleEn: 'Global Research & Community Services',
    desc: 'Kerja sama penelitian lintas benua (UiTM, Curtin, Victoria) dan pengabdian masyarakat transnasional berdampak langsung.',
    descEn: 'Co-authored papers with global institutions (UiTM, Curtin, Victoria) and green transnational volunteer service.',
    keywords: ['riset', 'penelitian global', 'joint research', 'pengabdian global', 'community service', 'rotary club', 'asahikawa', 'unimas', 'sarawak', 'pohon', 'ikan', 'wisata', 'ekoturis', 'curtin', 'uitm']
  },
  {
    id: 'global-network-conferences',
    category: 'Jejaring Global',
    categoryEn: 'Global Network',
    title: 'Konferensi Internasional (International Conferences)',
    titleEn: 'International Conferences',
    desc: 'Penyelenggaraan forum sains bereputasi tahunan FEB seperti ICORE, ISCA, ICSEMA, dan Diploma International Conference.',
    descEn: 'Premium global conferences run by FEB UNSOED: ICORE, ISCA, ICSEMA, and Diploma International Conference.',
    keywords: ['konferensi', 'conferences', 'seminar internasional', 'icore', 'isca', 'icsema', 'diploma conference', 'diseminasi', 'riset', 'uum', 'hebei']
  },
  {
    id: 'partnerships',
    category: 'Kemitraan',
    categoryEn: 'Global Network',
    title: 'Kerjasama Strategis & Daftar MoUs',
    titleEn: 'Strategic Partnerships & MoUs',
    desc: 'Daftar Memorandum of Understanding (MoU) aktif dengan industri perbankan (BSI), pariwisata, dan universitas mitra.',
    descEn: 'Detailed registry of partnership documents with BSI, Banyumas Tourism Association, and global institutes.',
    keywords: ['partnership', 'kerjasama', 'mou', 'kolaborasi', 'industri', 'instansi', 'bsi', 'bank syariah', 'pariwisata banyumas', 'asosiasi', 'mitra', 'mou list']
  },
  {
    id: 'accreditation',
    category: 'Mutu Akreditasi',
    categoryEn: 'Accreditation',
    title: 'Portal Akreditasi LAMEMBA',
    titleEn: 'LAMEMBA Quality Assurance Portal',
    desc: 'Sistem keterbukaan penjaminan mutu komprehensif, evaluasi borang kriteria 1 sampai 9 LAMEMBA.',
    descEn: 'Academic standards transparency framework across the 9 formal evaluation criteria of LAMEMBA.',
    keywords: ['akreditasi', 'lamemba', 'ban-pt', 'mutu', 'accreditation', 'ded', 'evaluasi diri', 'lkps', 'borang', 'standard']
  },
  {
    id: 'acc-orientasi',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Kriteria 1: Orientasi Strategis',
    titleEn: 'Criteria 1: Strategic Orientation',
    desc: 'Evaluasi visi keilmuan prodi, misi, serta target sasaran tridharma jangka pendek hingga panjang.',
    descEn: 'Scientific vision alignment, operational missions, and educational milestones of the program.',
    keywords: ['kriteria 1', 'orientasi', 'strategis', 'visi', 'misi', 'sasaran', 'short goals', 'long term']
  },
  {
    id: 'acc-tata-pamong',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Kriteria 2: Tata Pamong & Tata Kelola',
    titleEn: 'Criteria 2: Governance & Management',
    desc: 'Struktur kepemimpinan, kepatuhan SPMI, audit mutu GKM, dan fungsi penjaminan mutu UPM FEB.',
    descEn: 'Governance integrity, compliance with university quality standards (SPMI), GKM, and UPM audit groups.',
    keywords: ['kriteria 2', 'tata pamong', 'tata kelola', 'spmi', 'gkm', 'upm', 'organisasi', 'dekan', 'kepemimpinan']
  },
  {
    id: 'acc-mahasiswa',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Kriteria 3: Pengelolaan Mahasiswa',
    titleEn: 'Criteria 3: Student Management',
    desc: 'Layanan prestasi mahasiswa, beasiswa, tracer study penyerapan lulusan, dan statistik pendaftaran.',
    descEn: 'Comprehensive student support, career tracking via Tracer Study surveys, admissions data, and grants.',
    keywords: ['kriteria 3', 'mahasiswa', 'maba', 'pendaftaran', 'rekrutmen', 'beasiswa', 'alumni', 'tracer study', 'prestasi', 'aktif']
  },
  {
    id: 'acc-dosen',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Kriteria 4: Pengelolaan Dosen & Pendidik',
    titleEn: 'Criteria 4: Lecturer & Staff Management',
    desc: 'Kualifikasi doktor/magister dosen, rasio kepengajaran, serta sertifikat kompetensi ekspor impor.',
    descEn: 'PhD/Master teaching designations, lecturer ratio guidelines, and professional trading credentials.',
    keywords: ['kriteria 4', 'dosen', 'tendik', 'tenaga kependidikan', 'sumber daya', 'pengajar', 'analisis sdm']
  },
  {
    id: 'acc-keuangan',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Kriteria 5: Keuangan & Sarpras',
    titleEn: 'Criteria 5: Finance & Infrastructure',
    desc: 'Alokasi dan keberlanjutan sirkulasi dana tridharma bersama pengelolaan infrastruktur digital.',
    descEn: 'Financial allocation audits for research and teaching alongside high-tech facilities investments.',
    keywords: ['kriteria 5', 'keuangan', 'sarpras', 'dana', 'anggaran', 'sarana', 'prasarana', 'biaya', 'saldo']
  },
  {
    id: 'acc-pendidikan',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Kriteria 6: Pendidikan & Pembelajaran',
    titleEn: 'Criteria 6: Education & Learning',
    desc: 'Struktur kurikulum terapan, ketersediaan modul RPS, praktikum terapan, dan interaksi pembelajaran.',
    descEn: 'Delivery of curriculum files, interactive teaching models, course plans (RPS), and lab internships.',
    keywords: ['kriteria 6', 'pendidikan', 'pembelajaran', 'rps', 'kuliah', 'metode', 'praktikum', 'teaching', 'kelas']
  },
  {
    id: 'acc-penelitian',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Kriteria 7 & 8: Penelitian & PKM',
    titleEn: 'Criteria 7 & 8: Research & Community Services',
    desc: 'Riset ilmiah kolaboratif dosen dan mahasiswa serta hilirisasi pengabdian kepada masyarakat banyumas.',
    descEn: 'Collaborative academic publishing items and community-centric development projects locally.',
    keywords: ['kriteria 7', 'kriteria 8', 'penelitian', 'pkm', 'pengabdian', 'jurnal', 'publikasi', 'buku', 'riset']
  },
  {
    id: 'acc-tim-ded',
    category: 'Kriteria Akreditasi',
    categoryEn: 'Accreditation Criteria',
    title: 'Tim Penyusun DED & Surat Tugas Dekan',
    titleEn: 'DED Compiler Task Force Team',
    desc: 'Statis legalitas penyusun borang berdasarkan Surat Tugas Dekan FEB UNSOED No 4844/UN23.7/JM.01.00/2025 resmi.',
    descEn: 'Dean Directive Decree Number 4844/UN23.7/JM.01.00/2025 authorizing the formal quality compilation work.',
    keywords: ['tim penyusun', 'ded', 'penyusun', 'surat tugas', '4844', 'banten', 'panitia', 'tim', 'mutu', 'bank syariah', 'pariwisata', 'songkla', 'wiwiek', 'dian', 'rio', 'ratno', 'ade irma', 'filda']
  }
];

export default function Navbar({ onNavigate, activeSection, language, setLanguage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info'; id: number } | null>(null);

  const triggerToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const toastId = Date.now();
    setToast({ message, type, id: toastId });
    setTimeout(() => {
      setToast(prev => prev && prev.id === toastId ? null : prev);
    }, 4500);
  };

  const getSearchResults = (query: string): SearchRegistryItem[] => {
    if (!query.trim()) return [];
    const cleanQuery = query.toLowerCase().trim();
    
    return searchRegistry.filter(item => {
      const inTitleId = item.title.toLowerCase().includes(cleanQuery);
      const inTitleEn = item.titleEn.toLowerCase().includes(cleanQuery);
      const inDescId = item.desc.toLowerCase().includes(cleanQuery);
      const inDescEn = item.descEn.toLowerCase().includes(cleanQuery);
      const inKeywords = item.keywords.some(kw => kw.toLowerCase().includes(cleanQuery));
      const inCategory = item.category.toLowerCase().includes(cleanQuery) || item.categoryEn.toLowerCase().includes(cleanQuery);
      
      return inTitleId || inTitleEn || inDescId || inDescEn || inKeywords || inCategory;
    });
  };

  const handleSelectSearchResult = (item: SearchRegistryItem) => {
    handleItemClick(item.id);
    setSearchQuery('');
    setSearchOpen(false);
    setIsOpen(false);
    triggerToast(
      language === 'id' 
        ? `Membuka halaman: ${item.title}` 
        : `Opening section: ${item.titleEn}`,
      'success'
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const results = getSearchResults(searchQuery);
    if (results.length > 0) {
      handleSelectSearchResult(results[0]);
    } else {
      triggerToast(
        language === 'id' 
          ? `Kata kunci "${searchQuery}" tidak tersedia` 
          : `Keyword "${searchQuery}" is not available`,
        'error'
      );
    }
  };

  const toggleMobileDropdown = (item: string) => {
    setExpandedItem(expandedItem === item ? null : item);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = language === 'id' ? [
    { label: 'Beranda', id: 'home' },
    { label: 'Tentang Kami', id: 'about' },
    { label: 'Kurikulum', id: 'curriculum' },
    { label: 'Fasilitas', id: 'facilities' },
    { label: 'Global Network', id: 'global-network' },
    { label: 'Akreditasi', id: 'accreditation' },
  ] : [
    { label: 'Home', id: 'home' },
    { label: 'About Us', id: 'about' },
    { label: 'Curriculum', id: 'curriculum' },
    { label: 'Facilities', id: 'facilities' },
    { label: 'Global Network', id: 'global-network' },
    { label: 'Accreditation', id: 'accreditation' },
  ];

  const mobileNavItems = language === 'id' ? [
    { label: 'Beranda', id: 'home' },
    { label: 'Tentang Departemen', id: 'about' },
    { label: 'Staff Akademik', id: 'staff' },
    { label: 'Kurikulum', id: 'curriculum' },
    { label: 'Ecosystem & Lab', id: 'facilities' },
    { label: 'Virtual Tour FEB UNSOED', id: 'virtual-tour' },
    { label: 'Global Network', id: 'global-network' },
    { label: 'Akreditasi', id: 'accreditation' },
  ] : [
    { label: 'Home', id: 'home' },
    { label: 'About Department', id: 'about' },
    { label: 'Academic Staff', id: 'staff' },
    { label: 'Curriculum', id: 'curriculum' },
    { label: 'Ecosystem & Lab', id: 'facilities' },
    { label: 'Virtual Tour FEB UNSOED', id: 'virtual-tour' },
    { label: 'Global Network', id: 'global-network' },
    { label: 'Accreditation', id: 'accreditation' },
  ];

  const accSubItems = language === 'id' ? [
    { label: 'Orientasi Strategis', id: 'acc-orientasi' },
    { label: 'Tata Pamong & Tata Kelola', id: 'acc-tata-pamong' },
    { label: 'Pengelolaan Mahasiswa', id: 'acc-mahasiswa' },
    { label: 'Pengelolaan Dosen & Tendik', id: 'acc-dosen' },
    { label: 'Keuangan & Sarpras', id: 'acc-keuangan' },
    { label: 'Pendidikan & Pembelajaran', id: 'acc-pendidikan' },
    { label: 'Penelitian & PKM', id: 'acc-penelitian' },
    { label: 'Tim Penyusun DED', id: 'acc-tim-ded' },
  ] : [
    { label: 'Strategic Orientation', id: 'acc-orientasi' },
    { label: 'Governance & Management', id: 'acc-tata-pamong' },
    { label: 'Student Management', id: 'acc-mahasiswa' },
    { label: 'Lecturer & Staff (Tendik)', id: 'acc-dosen' },
    { label: 'Finance & Infrastructure', id: 'acc-keuangan' },
    { label: 'Education & Learning', id: 'acc-pendidikan' },
    { label: 'Research & Community Service', id: 'acc-penelitian' },
    { label: 'DED Compiler Team', id: 'acc-tim-ded' },
  ];

  const globalSubItems = language === 'id' ? [
    { label: 'Beranda Jejaring', id: 'global-network' },
    { label: 'Aliansi Strategis', id: 'global-network-alliances' },
    { label: 'Mitra Akademik Internasional', id: 'global-network-partners' },
    { label: 'Mobilitas Mahasiswa & Staf', id: 'global-network-mobility' },
    { label: 'Riset & Pengabdian Global', id: 'global-network-research' },
    { label: 'Konferensi Internasional', id: 'global-network-conferences' },
  ] : [
    { label: 'Network Overview', id: 'global-network' },
    { label: 'Strategic Alliances', id: 'global-network-alliances' },
    { label: 'Global Academic Partners', id: 'global-network-partners' },
    { label: 'Student & Staff Mobility', id: 'global-network-mobility' },
    { label: 'Global Research & Services', id: 'global-network-research' },
    { label: 'International Conferences', id: 'global-network-conferences' },
  ];

  const aboutSubItems = language === 'id' ? [
    { label: 'Sejarah & Profil', id: 'about-history' },
    { label: 'Visi, Misi & Tujuan', id: 'about-vision' },
    { label: 'Akreditasi & Reputasi', id: 'about-accreditation' },
    { label: 'Staff Akademik', id: 'staff' },
  ] : [
    { label: 'History & Profile', id: 'about-history' },
    { label: 'Vision, Mission & Goals', id: 'about-vision' },
    { label: 'Accreditation & Reputation', id: 'about-accreditation' },
    { label: 'Academic Staff', id: 'staff' },
  ];

  const curriculumSubItems = language === 'id' ? [
    { label: 'Profil & Pendekatan', id: 'curriculum-profile' },
    { label: 'Struktur & Kelompok', id: 'curriculum-structure' },
    { label: 'Metode & MBKM', id: 'curriculum-methods' },
    { label: 'Kurikulum Baru 2024', id: 'curriculum-update' },
  ] : [
    { label: 'Profiles & Approach', id: 'curriculum-profile' },
    { label: 'Structure & Clusters', id: 'curriculum-structure' },
    { label: 'Methods & MBKM', id: 'curriculum-methods' },
    { label: 'Curriculum 2024', id: 'curriculum-update' },
  ];

  const facilitiesSubItems = language === 'id' ? [
    { label: 'Ruang Kelas & Infrastruktur', id: 'facilities-classroom' },
    { label: 'Laboratorium & Praktik', id: 'facilities-labs' },
    { label: 'Ekosistem Digital', id: 'facilities-digital' },
    { label: 'Gaya Hidup & Inklusi', id: 'facilities-student' },
    { label: 'Virtual Tour 360', id: 'virtual-tour' },
  ] : [
    { label: 'Classrooms & Spaces', id: 'facilities-classroom' },
    { label: 'Vocational Labs', id: 'facilities-labs' },
    { label: 'Digital Ecosystem', id: 'facilities-digital' },
    { label: 'Student Life & Inclusion', id: 'facilities-student' },
    { label: 'Virtual Tour 360', id: 'virtual-tour' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setIsOpen(false);
    setExpandedItem(null);
  };

  return (
    <header
      id="main-navbar"
      className="fixed left-0 right-0 top-[12px] z-50 mx-auto flex w-full items-center justify-center px-3 sm:px-4"
    >
      <div 
        className={`relative flex flex-col w-full max-w-[1120px] rounded-2xl p-1.5 transition-all duration-300 backdrop-blur-md ${
          isScrolled 
            ? 'bg-white/90 shadow-md border border-slate-200/80 scale-[0.99] sm:scale-100' 
            : 'bg-white/60 hover:bg-white/75 shadow-sm border border-slate-200/50'
        }`}
      >
        <div className="flex items-center justify-between w-full px-1 sm:px-2">
          {/* Logo FEB Unsoed */}
          <div className="flex flex-1 items-center justify-start min-w-0">
            <a
              id="brand-logo"
              className="flex items-center gap-2 rounded-xl py-1 px-2 transition-all duration-300 hover:bg-slate-50 cursor-pointer z-50 text-left min-w-0"
              onClick={() => handleItemClick('home')}
            >
              <img
                alt="Logo FEB Unsoed"
                className="object-contain h-[28px] sm:h-[34px] w-auto transition-all shrink-0"
                src={logoPng}
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col min-w-0">
                <span 
                  className="text-slate-800 font-bold text-[10px] sm:text-[11.5px] leading-tight select-none pr-0"
                  style={{ marginRight: '-20px' }}
                >
                  D3 Bisnis Internasional
                </span>
                <span className="text-yellow-600 font-bold text-[8px] sm:text-[9px] leading-none mt-0.5 select-none">
                  FEB UNSOED
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center justify-center gap-0.5 lg:flex shrink-0 ml-[40px]">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              
              if (item.id === 'about') {
                const isDropdownActive = activeSection === 'about' || activeSection.startsWith('about-') || activeSection === 'staff';
                return (
                  <div key={item.id} className="relative group/btn py-1">
                    <button
                      className={`cursor-pointer transition-all duration-200 inline-flex h-9 w-max items-center justify-center rounded-xl px-3 py-2 text-sm font-medium outline-none focus:outline-none focus:ring-0 gap-1.5 hover:bg-slate-100 ${
                        isDropdownActive
                          ? 'text-slate-500 bg-slate-50/50'
                          : 'text-slate-500'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg className="w-3 h-3 transition-transform duration-200 group-hover/btn:rotate-180 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Premium Dropdown list for About */}
                    <div className="absolute top-[105%] left-1/2 -translate-x-[40%] mt-1 w-64 bg-white border border-slate-200/60 rounded-xl shadow-xl py-1.5 hidden group-hover/btn:block animate-fadeIn text-left z-50 backdrop-blur-md before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']">
                      {aboutSubItems.map((subItem) => {
                        const isSubActive = activeSection === subItem.id;
                        return (
                          <a
                            key={subItem.id}
                            id={`nav-link-sub-${subItem.id}`}
                            onClick={() => handleItemClick(subItem.id)}
                            className={`block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-955 hover:bg-slate-50 cursor-pointer transition-colors ${
                              isSubActive ? 'text-slate-905 bg-slate-50/50' : ''
                            } ${subItem.id === 'staff' ? 'border-t border-slate-100 mt-1 pt-2' : ''}`}
                          >
                            {subItem.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (item.id === 'facilities') {
                const isDropdownActive = activeSection === 'facilities' || activeSection.startsWith('facilities-') || activeSection === 'virtual-tour';
                return (
                  <div key={item.id} className="relative group/btn py-1">
                    <button
                      className={`cursor-pointer transition-all duration-200 inline-flex h-9 w-max items-center justify-center rounded-xl px-3 py-2 text-sm font-medium outline-none focus:outline-none focus:ring-0 gap-1.5 hover:bg-slate-100 ${
                        isDropdownActive
                          ? 'text-slate-500 bg-slate-50/50'
                          : 'text-slate-500'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg className="w-3 h-3 transition-transform duration-200 group-hover/btn:rotate-180 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Premium Dropdown list for Facilities */}
                    <div className="absolute top-[105%] left-1/2 -translate-x-[40%] mt-1 w-64 bg-white border border-slate-200/60 rounded-xl shadow-xl py-1.5 hidden group-hover/btn:block animate-fadeIn text-left z-50 backdrop-blur-md before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']">
                      {facilitiesSubItems.map((subItem) => {
                        const isSubActive = activeSection === subItem.id;
                        return (
                          <a
                            key={subItem.id}
                            id={`nav-link-sub-${subItem.id}`}
                            onClick={() => handleItemClick(subItem.id)}
                            className={`block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-955 hover:bg-slate-50 cursor-pointer transition-colors ${
                              isSubActive ? 'text-slate-905 bg-slate-50/50' : ''
                            } ${subItem.id === 'virtual-tour' ? 'border-t border-slate-100 mt-1 pt-2' : ''}`}
                          >
                            {subItem.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (item.id === 'accreditation') {
                const isDropdownActive = activeSection === 'accreditation' || activeSection.startsWith('acc-');

                return (
                  <div key={item.id} className="relative group/btn py-1">
                    <button
                      className={`cursor-pointer transition-all duration-200 inline-flex h-9 w-max items-center justify-center rounded-xl px-3 py-2 text-sm font-medium outline-none focus:outline-none focus:ring-0 gap-1.5 hover:bg-slate-100 ${
                        isDropdownActive
                          ? 'text-slate-500 bg-slate-50/50'
                          : 'text-slate-500'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg className="w-3 h-3 transition-transform duration-200 group-hover/btn:rotate-180 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Premium Dropdown list for Accreditation */}
                    <div className="absolute top-[105%] left-1/2 -translate-x-[40%] mt-1 w-64 bg-white border border-slate-200/60 rounded-xl shadow-xl py-1.5 hidden group-hover/btn:block animate-fadeIn text-left z-50 backdrop-blur-md before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']">
                      {accSubItems.map((subItem) => {
                        const isSubActive = activeSection === subItem.id;
                        return (
                          <a
                            key={subItem.id}
                            id={`nav-link-sub-${subItem.id}`}
                            onClick={() => handleItemClick(subItem.id)}
                            className={`block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-955 hover:bg-slate-50 cursor-pointer transition-colors ${
                              isSubActive ? 'text-slate-900 bg-slate-50/50' : ''
                            }`}
                          >
                            {subItem.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (item.id === 'curriculum') {
                const isDropdownActive = activeSection === 'curriculum' || activeSection.startsWith('curriculum-');

                return (
                  <div key={item.id} className="relative group/btn py-1">
                    <button
                      className={`cursor-pointer transition-all duration-200 inline-flex h-9 w-max items-center justify-center rounded-xl px-3 py-2 text-sm font-medium outline-none focus:outline-none focus:ring-0 gap-1.5 hover:bg-slate-100 ${
                        isDropdownActive
                          ? 'text-slate-500 bg-slate-50/50'
                          : 'text-slate-500'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg className="w-3 h-3 transition-transform duration-200 group-hover/btn:rotate-180 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Premium Dropdown list for Curriculum */}
                    <div className="absolute top-[105%] left-1/2 -translate-x-[40%] mt-1 w-64 bg-white border border-slate-200/60 rounded-xl shadow-xl py-1.5 hidden group-hover/btn:block animate-fadeIn text-left z-50 backdrop-blur-md before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']">
                      {curriculumSubItems.map((subItem) => {
                        const isSubActive = activeSection === subItem.id;
                        return (
                          <a
                            key={subItem.id}
                            id={`nav-link-sub-${subItem.id}`}
                            onClick={() => handleItemClick(subItem.id)}
                            className={`block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-955 hover:bg-slate-50 cursor-pointer transition-colors ${
                              isSubActive ? 'text-slate-900 bg-slate-50/50' : ''
                            }`}
                          >
                            {subItem.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              if (item.id === 'global-network') {
                const isDropdownActive = activeSection === 'global-network' || activeSection.startsWith('global-network-');

                return (
                  <div key={item.id} className="relative group/btn py-1">
                    <button
                      className={`cursor-pointer transition-all duration-200 inline-flex h-9 w-max items-center justify-center rounded-xl px-3 py-2 text-sm font-medium outline-none focus:outline-none focus:ring-0 gap-1.5 hover:bg-slate-100 ${
                        isDropdownActive
                          ? 'text-slate-500 bg-slate-50/50'
                          : 'text-slate-500'
                      }`}
                    >
                      <span>{item.label}</span>
                      <svg className="w-3 h-3 transition-transform duration-200 group-hover/btn:rotate-180 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    
                    {/* Premium Dropdown list for Global Network */}
                    <div className="absolute top-[105%] left-1/2 -translate-x-[40%] mt-1 w-64 bg-white border border-slate-200/60 rounded-xl shadow-xl py-1.5 hidden group-hover/btn:block animate-fadeIn text-left z-50 backdrop-blur-md before:absolute before:-top-3 before:left-0 before:right-0 before:h-3 before:content-['']">
                      {globalSubItems.map((subItem) => {
                        const isSubActive = activeSection === subItem.id;
                        return (
                          <a
                            key={subItem.id}
                            id={`nav-link-sub-${subItem.id}`}
                            onClick={() => handleItemClick(subItem.id)}
                            className={`block px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-955 hover:bg-slate-50 cursor-pointer transition-colors ${
                              isSubActive ? 'text-slate-900 bg-slate-50/50' : ''
                            }`}
                          >
                            {subItem.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                );
              }

              return (
                <div key={item.id} className="py-1">
                  <button
                    id={`nav-link-${item.id}`}
                    onClick={() => handleItemClick(item.id)}
                    className={`cursor-pointer transition-all duration-200 inline-flex h-9 w-max items-center justify-center rounded-xl px-3 py-2 text-sm font-medium outline-none focus:outline-none focus:ring-0 hover:bg-slate-100 ${
                      isActive
                        ? 'text-slate-500 bg-slate-50/50'
                        : 'text-slate-500'
                    }`}
                  >
                    {item.label}
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Right Action Utilities */}
          <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              id="search-toggle-btn"
              onClick={() => setSearchOpen(!searchOpen)}
              className="hover:text-slate-900 h-8 w-8 sm:h-9 sm:w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center transition-all text-slate-600 cursor-pointer shrink-0"
              aria-label="Cari"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>

            <button
              type="button"
              id="lang-selector-btn"
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              className="inline-flex h-8 w-8 sm:h-9 sm:w-11 items-center justify-center rounded-xl hover:bg-slate-100 hover:text-slate-900 text-xs sm:text-sm font-bold transition-all text-slate-600 cursor-pointer shrink-0"
            >
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Mobile menu Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="hover:text-slate-900 h-8 w-8 sm:h-9 sm:w-9 rounded-xl hover:bg-slate-100 flex items-center justify-center lg:hidden transition-all text-slate-600 cursor-pointer z-50 shrink-0"
            >
              {isOpen ? <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" /> : <Menu className="w-4.5 h-4.5 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Input */}
        {searchOpen && (
          <div id="navbar-search-bar" className="py-2.5 px-3 mt-2 border-t border-slate-200/50 animate-fadeIn relative">
            <form onSubmit={handleSearchSubmit} className="relative max-w-lg mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder={language === 'id' ? "Ketik kata kunci dan tekan Enter..." : "Type keyword and press Enter..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/90 border border-slate-200/90 focus:border-purple-600 text-slate-800 rounded-xl pl-9 pr-16 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-purple-200 shadow-inner transition-all"
                  autoFocus
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-slate-400 hover:text-slate-600 text-[10px] font-bold font-sans px-1"
                    >
                      Reset
                    </button>
                  )}
                  <button
                    type="submit"
                    className="bg-purple-900 hover:bg-purple-950 text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded"
                  >
                    {language === 'id' ? 'Cari' : 'Find'}
                  </button>
                </div>
              </div>
            </form>

            {/* Instant Suggestions Dropdown */}
            {searchQuery.trim() && (
              <div className="max-w-lg mx-auto bg-white border border-slate-150 rounded-xl shadow-xl mt-1.5 overflow-hidden animate-fadeIn z-50 relative">
                <div className="bg-slate-50 px-3 py-1.5 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider font-mono">
                    {language === 'id' ? 'Saran Halaman & Informasi' : 'Suggested Sections & Pages'}
                  </span>
                  <span className="text-[9px] text-slate-400">
                    {getSearchResults(searchQuery).length} {language === 'id' ? 'ketemu' : 'found'}
                  </span>
                </div>
                
                <div className="max-h-[220px] overflow-y-auto divide-y divide-slate-50 text-left">
                  {getSearchResults(searchQuery).length > 0 ? (
                    getSearchResults(searchQuery).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectSearchResult(item)}
                        className="w-full text-left p-2.5 hover:bg-slate-50/80 transition-colors flex items-start gap-2.5 group cursor-pointer"
                      >
                        <div className="mt-1 p-1 bg-purple-50 group-hover:bg-purple-100 rounded text-purple-700 transition-colors shrink-0">
                          <Sparkles className="w-3 h-3" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 justify-between">
                            <span className="font-bold text-slate-800 text-[11.5px] truncate">{language === 'id' ? item.title : item.titleEn}</span>
                            <span className="text-[9px] font-mono font-bold bg-slate-100 px-1.5 py-0.2 rounded text-slate-400 shrink-0 uppercase">
                              {language === 'id' ? item.category : item.categoryEn}
                            </span>
                          </div>
                          <p className="text-[10.5px] text-slate-500 truncate mt-0.5">{language === 'id' ? item.desc : item.descEn}</p>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="p-4 text-center space-y-1">
                      <div className="text-slate-400 font-bold text-[11px]">
                        ❌ {language === 'id' ? 'Hasil tidak ditemukan' : 'No matches found'}
                      </div>
                      <p className="text-[10px] text-slate-400 font-sans">
                        {language === 'id' 
                          ? `Tekan enter atau klik cari untuk pemicu notifikasi formal.` 
                          : `Press enter or search to trigger formal notifications.`}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Full-screen Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col lg:hidden">
          {/* Top header block */}
          <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between bg-white py-5 pl-7 pr-5">
            <a
              className="flex cursor-pointer items-center min-w-0"
              onClick={() => handleItemClick('home')}
            >
              <img
                alt="Logo FEB Unsoed"
                className="object-contain h-8 w-auto shrink-0 mr-2.5"
                src={logoPng}
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col text-left min-w-0">
                <span className="text-slate-800 font-semibold text-[11px] leading-none truncate select-none">
                  D3 Bisnis Internasional
                </span>
                <span className="text-yellow-600 font-bold text-[8.5px] leading-none mt-1 select-none">
                  FEB UNSOED
                </span>
              </div>
            </a>
            
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center disabled:opacity-40 transition focus-visible:outline-none rounded-lg shrink-0 cursor-pointer disabled:cursor-not-allowed text-slate-500 hover:text-slate-700 bg-white shadow-sm border border-slate-200/60 h-8.5 w-8.5"
              aria-label="Close navigation menu"
            >
              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M4.18934 4.18934C4.77513 3.60355 5.72487 3.60355 6.31066 4.18934L12 9.87868L17.6893 4.18934C18.2751 3.60355 19.2249 3.60355 19.8107 4.18934C20.3964 4.77513 20.3964 5.72487 19.8107 6.31066L14.1213 12L19.8107 17.6893C20.3964 18.2751 20.3964 19.2249 19.8107 19.8107C19.2249 20.3964 18.2751 20.3964 17.6893 19.8107L12 14.1213L6.31066 19.8107C5.72487 20.3964 4.77513 20.3964 4.18934 19.8107C3.60355 19.2249 3.60355 18.2751 4.18934 17.6893L9.87868 12L4.18934 6.31066C3.60355 5.72487 3.60355 4.77513 4.18934 4.18934Z" fill="currentColor"></path>
              </svg>
            </button>
          </div>

          {/* Scrollable navigation area */}
          <div className="absolute inset-0 overflow-auto pb-[130px] pt-[76px]">
            <div className="flex flex-col px-6 py-0">
              {/* 1. Beranda / Home */}
              <div className="border-t border-slate-100 py-4 first:border-0">
                <button
                  onClick={() => handleItemClick('home')}
                  className={`block w-full text-left text-base font-semibold leading-tight transition-colors ${
                    activeSection === 'home' ? 'text-slate-700 font-semibold' : 'text-slate-700'
                  }`}
                >
                  {language === 'id' ? 'Beranda' : 'Home'}
                </button>
              </div>

              {/* 2. Tentang Kami / About Us with Collapsible accordion */}
              <div className="w-full shrink-0 overflow-hidden border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown('about')}
                  className="group flex items-center gap-2 overflow-hidden text-left w-full transition-colors text-sm font-medium text-slate-700 py-4"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <p className={`text-base font-semibold leading-tight ${
                      activeSection === 'about' || activeSection.startsWith('about-') || activeSection === 'staff' ? 'text-slate-700 font-semibold' : 'text-slate-700'
                    }`}>
                      {language === 'id' ? 'Tentang Kami' : 'About Us'}
                    </p>
                  </div>
                  <svg
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      expandedItem === 'about' ? 'rotate-180 text-slate-700' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {expandedItem === 'about' && (
                  <div className="pl-4 pb-4 space-y-3.5 animate-fadeIn border-l-2 border-slate-200 ml-1">
                    {aboutSubItems.map((subItem) => {
                      const isSubActive = activeSection === subItem.id;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleItemClick(subItem.id)}
                          className={`block w-full text-left py-1 px-1 text-sm font-semibold transition-colors ${
                            isSubActive ? 'text-slate-700 font-bold' : 'text-slate-655 hover:text-slate-700'
                          }`}
                        >
                          • {subItem.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 3. Kurikulum with collapsible accordion */}
              <div className="w-full shrink-0 overflow-hidden border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown('curriculum')}
                  className="group flex items-center gap-2 overflow-hidden text-left w-full transition-colors text-sm font-medium text-slate-700 py-4"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <p className={`text-base font-semibold leading-tight ${
                      activeSection === 'curriculum' || activeSection.startsWith('curriculum-') ? 'text-slate-700 font-semibold' : 'text-slate-700'
                    }`}>
                      {language === 'id' ? 'Kurikulum' : 'Curriculum'}
                    </p>
                  </div>
                  <svg
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      expandedItem === 'curriculum' ? 'rotate-180 text-slate-700' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {expandedItem === 'curriculum' && (
                  <div className="pl-4 pb-4 space-y-3.5 animate-fadeIn border-l-2 border-slate-200 ml-1">
                    {curriculumSubItems.map((subItem) => {
                      const isSubActive = activeSection === subItem.id;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleItemClick(subItem.id)}
                          className={`block w-full text-left py-1 px-1 text-sm font-semibold transition-colors ${
                            isSubActive ? 'text-slate-700 font-bold' : 'text-slate-600 hover:text-slate-700'
                          }`}
                        >
                          • {subItem.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 4. Fasilitas / Ecosystem */}
              <div className="w-full shrink-0 overflow-hidden border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown('facilities')}
                  className="group flex items-center gap-2 overflow-hidden text-left w-full transition-colors text-sm font-medium text-slate-700 py-4"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <p className={`text-base font-semibold leading-tight ${
                      activeSection === 'facilities' || activeSection.startsWith('facilities-') || activeSection === 'virtual-tour' ? 'text-slate-700 font-bold' : 'text-slate-700'
                    }`}>
                      {language === 'id' ? 'Fasilitas' : 'Facilities'}
                    </p>
                  </div>
                  <svg
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      expandedItem === 'facilities' ? 'rotate-180 text-slate-700' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {expandedItem === 'facilities' && (
                  <div className="pl-4 pb-4 space-y-3.5 animate-fadeIn border-l-2 border-slate-200 ml-1 font-sans">
                    {facilitiesSubItems.map((subItem) => {
                      const isSubActive = activeSection === subItem.id;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleItemClick(subItem.id)}
                          className={`block w-full text-left py-1 px-1 text-sm font-semibold transition-colors ${
                            isSubActive ? 'text-slate-700 font-extrabold' : 'text-slate-655 hover:text-slate-700'
                          }`}
                        >
                          • {subItem.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 5. Global Network with collapsible accordion */}
              <div className="w-full shrink-0 overflow-hidden border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown('global')}
                  className="group flex items-center gap-2 overflow-hidden text-left w-full transition-colors text-sm font-medium text-slate-700 py-4"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <p className={`text-base font-semibold leading-tight ${
                      activeSection === 'global-network' || activeSection.startsWith('global-network-') ? 'text-slate-700 font-semibold' : 'text-slate-700'
                    }`}>
                      {language === 'id' ? 'Jejaring Global' : 'Global Network'}
                    </p>
                  </div>
                  <svg
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      expandedItem === 'global' ? 'rotate-180 text-slate-700' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {expandedItem === 'global' && (
                  <div className="pl-4 pb-4 space-y-3.5 animate-fadeIn border-l-2 border-slate-200 ml-1">
                    {globalSubItems.map((subItem) => {
                      const isSubActive = activeSection === subItem.id;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleItemClick(subItem.id)}
                          className={`block w-full text-left py-1 px-1 text-sm font-semibold transition-colors ${
                            isSubActive ? 'text-slate-700 font-bold' : 'text-slate-600 hover:text-slate-700'
                          }`}
                        >
                          • {subItem.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 6. Akreditasi criteria with collapsible */}
              <div className="w-full shrink-0 overflow-hidden border-t border-slate-100 mb-4 animate-fadeIn">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown('accreditation')}
                  className="group flex items-center gap-2 overflow-hidden text-left w-full transition-colors text-sm font-medium text-slate-700 py-4"
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <p className={`text-base font-semibold leading-tight ${
                      activeSection === 'accreditation' || activeSection.startsWith('acc-') ? 'text-slate-700 font-semibold' : 'text-slate-700'
                    }`}>
                      {language === 'id' ? 'Kriteria Akreditasi' : 'Accreditation Criteria'}
                    </p>
                  </div>
                  <svg
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      expandedItem === 'accreditation' ? 'rotate-180 text-slate-700' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {expandedItem === 'accreditation' && (
                  <div className="pl-4 pb-4 space-y-3.5 animate-fadeIn border-l-2 border-slate-200 ml-1">
                    {accSubItems.map((subItem) => {
                      const isSubActive = activeSection === subItem.id;
                      return (
                        <button
                          key={subItem.id}
                          onClick={() => handleItemClick(subItem.id)}
                          className={`block w-full text-left py-1 px-1 text-sm font-semibold transition-colors ${
                            isSubActive ? 'text-slate-700 font-bold' : 'text-slate-600 hover:text-slate-700'
                          }`}
                        >
                          • {subItem.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom sticky Dual CTAs & Search box */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white via-white/95 to-transparent px-6 pb-6 pt-10 border-t border-slate-100 z-20">
            <div className="flex flex-col gap-3">
              
              {/* Dynamic Suggestions List for Mobile (positioned above keyboard/input) */}
              {searchQuery.trim() && (
                <div className="bg-white border border-slate-200 rounded-xl shadow-lg max-h-[160px] overflow-y-auto divide-y divide-slate-100 text-left">
                  {getSearchResults(searchQuery).length > 0 ? (
                    getSearchResults(searchQuery).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectSearchResult(item)}
                        className="w-full text-left p-2.5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-800 text-[11px] truncate">
                            {language === 'id' ? item.title : item.titleEn}
                          </p>
                          <p className="text-[9.5px] text-slate-500 truncate mt-0.5">
                            {language === 'id' ? item.desc : item.descEn}
                          </p>
                        </div>
                        <span className="text-[8px] font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded text-slate-400 uppercase shrink-0">
                          {language === 'id' ? item.category : item.categoryEn}
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="p-3 text-center">
                      <p className="text-slate-400 text-[10px] font-bold">
                        ❌ {language === 'id' ? 'Hasil tidak ditemukan' : 'No matches found'}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Search query box */}
              <form onSubmit={handleSearchSubmit} className="relative w-full">
                <input
                  type="text"
                  placeholder={language === 'id' ? "Cari informasi prodi..." : "Search prodi info..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-purple-600 text-slate-800 rounded-xl pl-4 pr-10 py-2.5 text-xs focus:outline-none"
                />
                <button type="submit" className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-purple-600 shrink-0">
                  <Search className="w-4 h-4" />
                </button>
              </form>
 
               <div className="flex flex-col gap-2">
                 <button
                   type="button"
                   onClick={() => {
                     setLanguage(language === 'id' ? 'en' : 'id');
                   }}
                   className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-sm font-semibold transition focus-visible:outline-none bg-white text-slate-800 shadow-sm hover:bg-slate-50 border border-slate-200 h-10 rounded-xl cursor-pointer w-full select-none"
                 >
                   🌐 {language === 'id' ? 'Bahasa Indonesia (ID)' : 'English (EN)'}
                 </button>
               </div>
             </div>
           </div>
         </div>
       )}

      {/* Dynamic Toast Alerts Popup */}
      {toast && (
        <div 
          className={`fixed top-24 right-4 sm:right-6 z-[9999] p-3 rounded-xl shadow-2xl flex items-center gap-3 border transition-all duration-300 transform translate-x-0 max-w-sm font-sans ${
            toast.type === 'success' 
              ? 'bg-emerald-950 border-emerald-500/50 text-emerald-50 shadow-emerald-950/20' 
              : toast.type === 'error'
              ? 'bg-rose-950 border-rose-500/50 text-rose-50 shadow-rose-950/20'
              : 'bg-slate-900 border-slate-700 text-slate-50'
          }`}
          id="search-notification-toast"
        >
          {toast.type === 'success' ? (
            <div className="p-1.5 bg-emerald-900/60 rounded-lg text-emerald-400 shrink-0">
              <Check className="w-4 h-4" />
            </div>
          ) : (
            <div className="p-1.5 bg-rose-900/60 rounded-lg text-rose-400 shrink-0">
              <AlertCircle className="w-4 h-4" />
            </div>
          )}
          
          <div className="flex-1 min-w-0 pr-1 text-left">
            <p className="text-[11.5px] font-semibold leading-relaxed">
              {toast.message}
            </p>
          </div>
          
          <button 
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-white transition-colors shrink-0 p-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </header>
  );
}
