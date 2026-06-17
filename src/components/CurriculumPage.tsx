import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  Layers, 
  Award, 
  ArrowLeft, 
  CheckCircle, 
  Target, 
  Zap, 
  Briefcase, 
  Search, 
  Compass, 
  Check, 
  TrendingUp, 
  Globe, 
  ShieldCheck, 
  Calendar,
  Grid,
  ExternalLink
} from 'lucide-react';

interface CurriculumPageProps {
  language: 'id' | 'en';
  activeSection: string;
  onBackToHome: () => void;
  onNavigate: (sectionId: string) => void;
}

type TabType = 'profile' | 'structure' | 'methods' | 'update';

export default function CurriculumPage({ 
  language, 
  activeSection, 
  onBackToHome, 
  onNavigate 
}: CurriculumPageProps) {
  const isId = language === 'id';

  // Determine initial active tab based on navigate parameters
  const [activeTab, setActiveTab] = useState<TabType>('profile');

  useEffect(() => {
    if (activeSection === 'curriculum-profile') {
      setActiveTab('profile');
    } else if (activeSection === 'curriculum-structure') {
      setActiveTab('structure');
    } else if (activeSection === 'curriculum-methods') {
      setActiveTab('methods');
    } else if (activeSection === 'curriculum-update') {
      setActiveTab('update');
    } else {
      setActiveTab('profile');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeSection]);

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    // Notify application route state to synchronize Navbar highlighting
    const sectionMapping = `curriculum-${tabId}`;
    onNavigate(sectionMapping);
  };

  const tabsConfig = [
    { 
      id: 'profile' as TabType, 
      labelId: 'Profil & Pendekatan', 
      labelEn: 'Profiles & Approach', 
      icon: Target 
    },
    { 
      id: 'structure' as TabType, 
      labelId: 'Struktur & Kelompok', 
      labelEn: 'Structure & Clusters', 
      icon: Layers 
    },
    { 
      id: 'methods' as TabType, 
      labelId: 'Metode & MBKM', 
      labelEn: 'Methods & MBKM', 
      icon: Zap 
    },
    { 
      id: 'update' as TabType, 
      labelId: 'Kurikulum 2024', 
      labelEn: 'Curriculum 2024', 
      icon: TrendingUp 
    },
  ];

  // Graduate Profiles Content
  const graduateProfiles = [
    {
      roleId: 'Asisten Manajer Bisnis Internasional',
      roleEn: 'Assistant International Business Manager',
      descId: 'Memiliki kecakapan taktis dalam merencanakan, mengorganisasikan, serta menyelia proses ekspansi, perdagangan lintas batas, dan operasional rantai nilai multinasional.',
      descEn: 'Capable of organizing, planning, and supervising cross-border operational frameworks, expansions, and multinational value chain projects directly.',
      badgesId: ['Manajemen Global', 'Analisis Pasar', 'Strategi Korporat'],
      badgesEn: ['Global Mgt', 'Market Analysis', 'Corporate Strategy']
    },
    {
      roleId: 'Staf Ekspor-Impor dan Logistik',
      roleEn: 'Export-Import and Logistics Specialist',
      descId: 'Ahli dalam menyiapkan deklarasi kepabeanan, merancang manifest pengiriman multimoda, mengelola Bill of Lading, serta memitigasi risiko regulasi global.',
      descEn: 'Expertise in custom brokerage declarations, multimodal transport manifests, Bill of Lading compliance, and global regulatory compliance policies.',
      badgesId: ['Kepabeanan / PPJK', 'Logistik Pelabuhan', 'L/C Drafting'],
      badgesEn: ['Customs Clearance', 'Seaport Logistics', 'Trade Documents']
    },
    {
      roleId: 'Staf Administrasi Bisnis Internasional',
      roleEn: 'International Business Administrator',
      descId: 'Menguasai administrasi niaga global, kontrak dagang multibahasa, penyusunan faktur komersial, serta optimalisasi komunikasi korporat transnasional.',
      descEn: 'Skilled in high-level transaction billing, multi-language trade sales contracts, commercial invoicing, and transnational administrative support.',
      badgesId: ['Korespondensi Global', 'Administrasi Niaga', 'Sistem ERP'],
      badgesEn: ['Global Mail', 'Business Admin', 'ERP Operations']
    },
    {
      roleId: 'Staf Hospitality dan Tourism Management',
      roleEn: 'Hospitality and Tourism Associate',
      descId: 'Profesional dalam merancang agenda kunjungan bisnis global, event berskala internasional, manajemen hubungan pelanggan asing, serta pelayanan prima berkelanjutan.',
      descEn: 'Specializes in organizing global corporate itineraries, international conventions, cross-cultural customer portfolios, and service delivery excellence.',
      badgesId: ['Layanan Global', 'Event MICE', 'Komunikasi Interpersonal'],
      badgesEn: ['Service Excellence', 'MICE Planning', 'Interpersonal Comm.']
    },
    {
      roleId: 'Wirausahawan Global (Global Entrepreneur)',
      roleEn: 'Global Entrepreneur',
      descId: 'Mampu mendeteksi pangsa ekspor potensial, melakukan hilirisasi produk unggulan daerah (Banyumas/Jateng), dan memasarkannya via hub digital global.',
      descEn: 'Capable of spotting profitable export niches, adding microvalue to local products, and exporting them smoothly using global digital marketplace networks.',
      badgesId: ['Hilirisasi Ekspor', 'Startup Digital', 'Inovasi Produk'],
      badgesEn: ['Export Hilirisation', 'Digital Startup', 'Product Innovation']
    },
    {
      roleId: 'Tenaga Profesional Perdagangan Digital & Ekspor Produk Daerah',
      roleEn: 'Digital Trade & Regional Product Export Professional',
      descId: 'Pakar e-commerce lintas batas yang mengintegrasikan komoditas agroindustri dan UMKM daerah menuju rantai pasok global modern.',
      descEn: 'Cross-border digital commerce strategist specializing in integrating agricultural commodities and small enterprises into smart global supply networks.',
      badgesId: ['Cross-Border E-Commerce', 'Banyumas Agro Export', 'SEO Global'],
      badgesEn: ['Digital Export', 'Agro-Supply Systems', 'Global SEO']
    }
  ];

  // Course Clusters Content
  const courseClusters = [
    {
      id: 'kepribadian',
      nameId: 'Pengembangan Kepribadian (MPK)',
      nameEn: 'Personality Development (MPK)',
      descId: 'Membentuk karakter beretika luhur, berwawasan kebangsaan yang kokoh, serta menjunjung tinggi kode etik profesi bisnis internasional.',
      descEn: 'Shapes ethical integrity, solid civic responsibilities, and professional business ethics.',
      coursesId: ['Pendidikan Pancasila', 'Kewarganegaraan', 'Agama', 'Bahasa Indonesia', 'Etika Bisnis'],
      coursesEn: ['Pancasila Civics', 'Citizenship Studies', 'Religions Study', 'Indonesian Language', 'Business Ethics']
    },
    {
      id: 'dasar',
      nameId: 'Keilmuan & Keterampilan Dasar (MKK)',
      nameEn: 'Scientific & Basic Skills (MKK)',
      descId: 'Membangun landasan kuantitatif, manajerial, analitik keuangan, serta literasi sistem komputasi bisnis digital.',
      descEn: 'Establishes technical foundation in quantitative calculations, financial accounts, and digital tools.',
      coursesId: ['Pengantar Manajemen', 'Ekonomi', 'Pengantar Akuntansi', 'Matematika Bisnis', 'Statistik', 'Aplikasi Komputer Bisnis'],
      coursesEn: ['Principles of Mgt', 'Economics', 'Accounting Basics', 'Business Math', 'Statistics', 'Business Computer App']
    },
    {
      id: 'utama',
      nameId: 'Keahlian Utama (MKB)',
      nameEn: 'Core Expertise (MKB)',
      descId: 'Kompetensi inti vokasional yang menyasar keahlian taktis pelaksanaan teknis perdagangan ekspor impor secara komprehensif.',
      descEn: 'Vocational competence focusing directly on practical export-import mechanics and trade flows.',
      coursesId: ['Bisnis Internasional', 'Teknik Perdagangan Ekspor-Impor', 'Keuangan Internasional', 'Rantai Suplai Global (Supply Chain)'],
      coursesEn: ['International Business', 'Export-Import Mechanics', 'International Finance', 'Global Supply Chain (SCM)']
    },
    {
      id: 'pendukung',
      nameId: 'Keahlian Pendukung (MPB)',
      nameEn: 'Supporting Expertise (MPB)',
      descId: 'Keterampilan interpersonal, bahasa niaga asing aktif, serta adaptabilitas navigasi negosiasi lintas budaya.',
      descEn: 'Develops interpersonal proficiency, active commercial languages, and cultural intelligence.',
      coursesId: ['Komunikasi Bisnis', 'Bahasa Inggris', 'Manajemen Lintas Budaya'],
      coursesEn: ['Business Comm.', 'English for Business', 'Cross-Cultural Management']
    },
    {
      id: 'wirausaha',
      nameId: 'Kewirausahaan & Pengembangan Diri',
      nameEn: 'Entrepreneurship & Self-Development',
      descId: 'Inkubasi mental kemandirian bisnis rintisan berskala global melalui lokakarya terapan berkelanjutan.',
      descEn: 'Fosters proactive startup capabilities and hands-on professional workshop exercises.',
      coursesId: ['Pengantar Bisnis', 'Workshop Pengembangan Diri'],
      coursesEn: ['Introduction to Business', 'Self-Development Workshop']
    },
    {
      id: 'lapangan',
      nameId: 'Praktik Lapangan / MBKM',
      nameEn: 'Field Practice / MBKM Initiatives',
      descId: 'Penerapan ilmu komparatif secara riil di pelabuhan, korporat logistik, atau program magang mandiri formal.',
      descEn: 'Direct commercial internships and comprehensive tests proving market competency.',
      coursesId: ['Magang Industri Terstruktur', 'Ujian Komprehensif'],
      coursesEn: ['Structured Industry Internship', 'Comprehensive Exam']
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50/70 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation & Page breadcrumb */}
        <div className="flex items-center gap-3 mb-6">
          <button 
            onClick={onBackToHome}
            className="group flex items-center justify-center w-9 h-9 bg-white hover:bg-slate-900 text-slate-600 hover:text-white rounded-xl shadow-xs transition-all duration-200 cursor-pointer border border-slate-200"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          </button>
          <div className="text-left">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
              FEB UNSOED • ACADEMICS
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {isId ? 'Kembali ke Beranda' : 'Back to Home'}
            </span>
          </div>
        </div>

        {/* Hero Jumbotron Section */}
        <div className="relative bg-slate-900 text-white rounded-3xl p-6 sm:p-10 mb-8 overflow-hidden shadow-2xl border border-slate-800">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative space-y-4 text-left max-w-4xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold rounded-full font-mono uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isId ? 'Kurikulum Berbasis Kompetensi' : 'Vocational Curriculum Matrix'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight font-sans text-slate-50">
              {isId ? 'Direktori Kurikulum & Keahlian Terapan' : 'Curriculum Blueprint & Applied Expertise'}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base font-normal leading-relaxed">
              {isId 
                ? 'Kurikulum Program Studi D3 Bisnis Internasional FEB UNSOED didesain akseleratif guna menghasilkan luluasan siap pakai di bidang kepabeanan ekspor-impor, manajemen logistik, komunikasi lintas budaya, serta wirausaha go-global.'
                : 'Interactive academic syllabus of PSD3BI FEB UNSOED, strategically modeled with global standards to train job-ready specialists in custom brokerage, dry-freight logistics, and global hospitality services.'}
            </p>
          </div>
        </div>

        {/* Sub-sub Tab Row / Nav */}
        <div className="relative flex flex-wrap items-center justify-center gap-1 p-1 mb-10 bg-slate-200/50 rounded-[24px] border border-slate-250 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] antialiased select-none mx-auto max-w-max">
          {tabsConfig.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-[20px] text-xs sm:text-sm transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-white border-slate-200 text-slate-900 font-bold shadow-sm scale-[1.01]'
                    : 'bg-transparent border-transparent text-[#6C6F93] hover:text-slate-800 hover:bg-white/40'
                }`}
              >
                <Icon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-slate-950 font-bold' : 'text-[#6C6F93]'}`} />
                <span className={`text-xs sm:text-sm tracking-wide font-semibold ${isActive ? 'text-slate-950 font-bold' : 'text-[#6C6F93]'}`}>
                  {isId ? tab.labelId : tab.labelEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Render Area */}
        <div className="transition-all duration-300">
          
          {/* TAB 1: PROFILES & APPROACH (OBE & KKNI) */}
          {activeTab === 'profile' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* OBE & KKNI Banner Info */}
              <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-indigo-50 border border-indigo-150 text-indigo-700 text-[10px] font-bold rounded-md font-mono uppercase">
                    Outcome-Based Education (OBE) & KKNI 5
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                    {isId ? 'Pendekatan Kurikulum & Standar Kualifikasi' : 'Curriculum Approach & Qualification Standards'}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {isId 
                      ? 'Kurikulum PSD3BI FEB UNSOED dirancang utuh dengan pendekatan Outcome-Based Education (OBE), di mana setiap materi, modul kelas, serta penilaian diorientasikan secara rigid pada pencapaian luaran kerja yang nyata. Kurikulum ini tersinkronisasi mulus dengan Kerangka Kualifikasi Nasional Indonesia (KKNI) Level 5, memadukan penalaran teoretis adaptif dengan kemahiran praktis langsung di lapangan.'
                      : 'Our program integrates Outcome-Based Education (OBE) principles to guide curriculum activities towards validated practical metrics. This approach complies fully with the Indonesian National Qualifications Framework (KKNI) Level 5, balancing mental agility and industry-ready practices.'}
                  </p>
                  
                  {/* Bullet Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <a 
                        href="https://drive.google.com/file/d/1aE38Ril5kZXMI6BNR0rW2qQrrRiPPpPC/view?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors text-xs sm:text-sm font-semibold text-slate-700 text-left"
                      >
                        <span>{isId ? 'Akurat Sesuai Standar KKNI 5' : 'Accredited under KKNI Level 5'}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <a 
                        href="https://kurikulum.akademik.unsoed.ac.id/dashboard" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors text-xs sm:text-sm font-semibold text-slate-700 text-left"
                      >
                        <span>{isId ? 'Berorientasi Luaran Hasil Nyata (OBE)' : 'Practical Outcomes Focused (OBE)'}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="lg:col-span-4 bg-slate-50 border border-slate-200/80 p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
                  <Award className="w-12 h-12 text-[#F6C744]" />
                  <span className="text-lg font-bold text-slate-800">{isId ? 'Lisensi Profesional' : 'Professional License'}</span>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {isId 
                      ? 'Bahan ajar selaras dengan standar kompetensi kerja nasional, menyiapkan mahasiswa untuk sertifikasi PPJK / BNSP.'
                      : 'Course syllabus aligns with national competencies, readying candidates for PPJK/BNSP certifications.'}
                  </p>
                </div>
              </div>

              {/* Title Section for Graduate Profiles */}
              <div className="text-center sm:text-left space-y-2 pt-4">
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2 justify-center sm:justify-start">
                  <GraduationCap className="w-6 h-6 text-[#F6C744] shrink-0" />
                  <a 
                    href="https://drive.google.com/file/d/1ZBlRXC_K_KOPt-EQ9VikNYyIfNkYmw9q/view?usp=sharing" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{isId ? 'Profil Lulusan Utama & Kompetensi Kerja' : 'Core Graduate Profiles & Competencies'}</span>
                    <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm">
                  {isId 
                    ? 'Target serapan karier alumnus prodi D3 Bisnis Internasional yang dipetakan secara detail menurut tuntutan dunia kerja multinasional:'
                    : 'Target career horizons and roles mapped for our graduates across global-scale business sectors:'}
                </p>
              </div>

              {/* Graduate Profile Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {graduateProfiles.map((profile, index) => (
                  <div 
                    key={index}
                    className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-[#F6C744]/10 text-slate-700 rounded-lg">
                          <Briefcase className="w-4 h-4 text-slate-600" />
                        </div>
                        <h4 className="font-semibold text-sm sm:text-base text-slate-800 leading-snug">
                          {isId ? profile.roleId : profile.roleEn}
                        </h4>
                      </div>
                      
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {isId ? profile.descId : profile.descEn}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                      {(isId ? profile.badgesId : profile.badgesEn).map((badge, idx) => (
                        <span 
                          key={idx}
                          className="text-[9.5px] font-mono font-medium tracking-wide bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 2: STRUCTURE & CLUSTERS */}
          {activeTab === 'structure' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* Structure metrics info cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center gap-4 shadow-2xs">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block font-bold font-mono">TOTAL COMPILATION</span>
                    <span className="text-xl sm:text-2xl font-extrabold text-slate-800">110 SKS</span>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center gap-4 shadow-2xs">
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block font-bold font-mono">PRACTICAL STUDIES</span>
                    <a 
                      href="https://drive.google.com/file/d/1X51hkvbSpl4D4-rw6FdC_sG9-3PIBrXC/view?usp=sharing" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors text-xl sm:text-2xl font-extrabold text-slate-800"
                    >
                      <span>60% {isId ? 'Praktik' : 'Practice'}</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                    </a>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex items-center gap-4 shadow-2xs">
                  <div className="p-3 bg-[#F6C744]/10 text-slate-700 rounded-xl">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-slate-400 text-xs block font-bold font-mono">THEORETICAL FRAMEWORK</span>
                    <a 
                      href="https://drive.google.com/file/d/1X51hkvbSpl4D4-rw6FdC_sG9-3PIBrXC/view?usp=sharing" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors text-xl sm:text-2xl font-extrabold text-slate-800"
                    >
                      <span>40% {isId ? 'Teori' : 'Theory'}</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                    </a>
                  </div>
                </div>

              </div>

              {/* Composition explanation */}
              <div className="bg-emerald-50/50 border border-emerald-100 p-6 rounded-2xl">
                <p className="text-slate-700 text-sm leading-relaxed">
                  {isId 
                    ? 'Beban studi akademik dirancang padat dan fokus berkelanjutan sebanyak 110 SKS. Komposisi kurikulum mengedepankan aspek vokasional kerja dengan rincian 60% praktik lapangan bimbingan intensif dan 40% pemahaman teoretis kelas. Hal ini memastikan lulusan tanggap mempraktikkan regulasi tata niaga ekspor dan logistik internasional secara lincah sejak hari pertama kelulusan.'
                    : 'The total academic volume requires 110 total credits tailored for intensive, fast-tracked learning. Reflecting its high modern vocational integrity, the syllabus consists of 60% practical labs and simulations and 40% deep theoretical models. Graduates acquire reliable, functional knowledge to coordinate customs protocols with immediate professional dexterity.'}
                </p>
              </div>

              {/* Kelompok Kajian List / Course Group Grid */}
              <div className="text-center sm:text-left space-y-2 pt-2">
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2 justify-center sm:justify-start">
                  <Grid className="w-6 h-6 text-indigo-600" />
                  <span>{isId ? 'Enam Kelompok Kajian Kurikulum' : 'The Six Allied Course Clusters'}</span>
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm">
                  {isId 
                    ? 'Klasifikasi pengelompokan mata kuliah beserta rincian sebaran contoh mata kuliah terapan:'
                    : 'Syllabus structure categorized into 6 core groups with direct representative course examples:'}
                </p>
              </div>

              {/* course clusters cards layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courseClusters.map((cluster) => (
                  <div 
                    key={cluster.id}
                    className="bg-white border border-slate-200/90 hover:border-slate-350 rounded-2xl p-6 shadow-2xs hover:shadow-sm transition-all duration-200 text-left flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="inline-block px-2.5 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold font-mono rounded-md">
                        {cluster.id.toUpperCase()}
                      </div>
                      
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                        {isId ? cluster.nameId : cluster.nameEn}
                      </h4>
                      
                      <p className="text-slate-500 text-xs leading-relaxed shadow-3xs pt-1">
                        {isId ? cluster.descId : cluster.descEn}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-2.5">
                      <span className="block text-[10.5px] font-bold text-slate-400 uppercase tracking-wider font-mono">
                        {isId ? 'Contoh Mata Kuliah:' : 'Class Examples:'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {(isId ? cluster.coursesId : cluster.coursesEn).map((course, idx) => (
                          <span 
                            key={idx}
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 bg-indigo-50/50 border border-indigo-100 px-2.5 py-1 rounded-lg"
                          >
                            <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0"></span>
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 3: METHODS & MBKM */}
          {activeTab === 'methods' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* SCL description */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                
                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-yellow-50 border border-yellow-150 text-yellow-800 text-[10px] font-bold rounded-full font-mono uppercase">
                      <Zap className="w-3.5 h-3.5 text-yellow-600" />
                      <span>Student-Centered Learning</span>
                    </div>
                    
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                      <a 
                        href="https://drive.google.com/drive/folders/1Iim-NQUoIgyxZmJmi9HfIbePCVXzPwZ7?usp=drive_link" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>{isId ? 'Metode SCL Terpadu' : 'Active Student-Centered Methods'}</span>
                        <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                      </a>
                    </h2>
                    
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {isId 
                        ? 'Kami meninggalkan metode dikte pasif satu arah. Pengajaran PSD3BI mengimplementasikan kerangka Student-Centered Learning (SCL) holistik, menempatkan mahasiswa sebagai inisiator pemecah masalah utama. Proses pengajaran ditikberatkan pada perumusan solusi konkret.'
                        : 'Moving away from obsolete passive learning, our department adopts Student-Centered Learning (SCL) formats. Students lead sessions, research modern case files, and structure global-facing projects.'}
                    </p>
                  </div>

                  {/* SCL details */}
                  <div className="space-y-3 pt-6 border-t border-slate-100 mt-6">
                    <div className="flex gap-3">
                      <div className="p-1 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 h-max mt-0.5">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-xs sm:text-sm">Project-Based Learning (PBL)</h4>
                        <p className="text-slate-500 text-xs leading-relaxed">
                          {isId 
                            ? 'Simulasi proyek langsung penyusunan Letter of Credit, invoice dagang manufaktur, serta negosiasi global.'
                            : 'Project simulations drafting operational Letters of Credit, global bills, and transaction pricing.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <div className="p-1 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 h-max mt-0.5">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 text-xs sm:text-sm">Case-Based Learning (CBL)</h4>
                        <p className="text-slate-500 text-xs leading-relaxed">
                          {isId 
                            ? 'Pembedahan studi kasus riil kemacetan rantai pasok pelabuhan kontainer, risiko valas internasional, dan kepabeanan.'
                            : 'Analyzing cargo blockages, transnational currency volatility, and customs regulatory disputes.'}
                        </p>
                      </div>
                    </div>
                  </div>

                </div>

                {/* MBKM Showcase Card */}
                <div className="bg-slate-900 text-white p-6 sm:p-8 rounded-3xl flex flex-col justify-between border border-slate-850">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold rounded-full font-mono uppercase">
                      <Compass className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Merdeka Belajar Kampus Merdeka</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                      <a 
                        href="https://drive.google.com/drive/folders/17hDtoJVTI-69z0B3C7mQfwp-Tz_1k1ld?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-[#F6C744] hover:underline inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>{isId ? 'Integrasi Kurikulum & MBKM' : 'MBKM Curriculum Integration'}</span>
                        <ExternalLink className="w-4 h-4 text-slate-450 shrink-0" />
                      </a>
                    </h2>

                    <p className="text-slate-300 text-sm leading-relaxed">
                      {isId 
                        ? 'Melalui payung kebijakan Merdeka Belajar Kampus Merdeka (MBKM), kami memastikan mahasiswa terhubung mulus dengan kancah industri riil sebelum wisuda. Mahasiswa berhak mengambil skema magang kerja mandiri di perusahaan partner bersertifikasi selama 1-2 semester penuh yang dikonversikan langsung sebagai beban mata kuliah wajib prodi.'
                        : 'Under the national MBKM directive, our students translate academic terms directly into corporate value. Candidates participate in credit-bearing professional internships for 1-2 complete semesters, integrated into the study program curriculum.'}
                    </p>
                  </div>

                  <div className="bg-slate-800 border border-slate-750 p-4 rounded-xl mt-6">
                    <span className="block text-xs font-bold font-mono text-indigo-300 uppercase tracking-wider mb-2">
                      {isId ? 'Nilai Tambah Sinergi MBKM:' : 'Key MBKM Synergies:'}
                    </span>
                    <ul className="space-y-2 text-xs text-slate-300">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#F6C744] rounded-full shrink-0"></span>
                        <span>{isId ? 'Akomodasi Magang Pelabuhan & PPJK Terpadu' : 'Accredits Port Handling & customs attachments'}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#F6C744] rounded-full shrink-0"></span>
                        <span>{isId ? 'Konversi SKS Instan Bebas Kompleksitas Birokrasi' : 'Pre-approved SKS transfers with zero friction'}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#F6C744] rounded-full shrink-0"></span>
                        <span>{isId ? 'Pengajaran Langsung Dosen Pakar Asosiasi Ekspor' : 'Direct interaction with expert logistics associations'}</span>
                      </li>
                    </ul>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* TAB 4: CURRICULUM UPDATES (KURIKULUM 2024 & SDG COOPERATIONS) */}
          {activeTab === 'update' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* Kurikulum 2024 Jumbotron Overview */}
              <div className="bg-gradient-to-tr from-indigo-900 to-slate-900 text-white p-6 sm:p-10 rounded-3xl border border-indigo-800 shadow-xl">
                <div className="max-w-3xl space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 text-[#F6C744] text-[10px] font-bold rounded-lg font-mono uppercase tracking-widest">
                    <Calendar className="w-3.5 h-3.5 text-[#F6C744]" />
                    <span>KURIKULUM BARU 2024</span>
                  </div>
                  
                  <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                    {isId ? 'Evaluasi Periodik & Orientasi Industri Digital' : 'Periodic Audit & Modern Digital Adaptation'}
                  </h2>
                  
                  <p className="text-slate-350 text-xs sm:text-sm leading-relaxed">
                    {isId 
                      ? 'Prodi melaksanakan pemutakhiran total kurikulum secara periodik (Kurikulum 2024) guna merespons penetrasi kecerdasan buatan, digitalisasi rantai pasok global, dan perluasan perdagangan lintas batas berbasis digital. Kurikulum 2024 diorientasikan kokoh untuk mengalihkan proses logistik konvensional menuju ranah digitalisasi tinggi guna menyiapkan eksekutif perdagangan masa depan.'
                      : 'The study program conducts rigorous periodic evaluations of our syllabus (Kurikulum 2024) to address digital supply chains, trade finance automation, and cross-border e-commerce networks. The updated syllabus adapts logistics models into automated global trade patterns.'}
                  </p>
                </div>
              </div>

              {/* Specialization Blocks */}
              <div className="text-center sm:text-left space-y-2 pt-2 animate-fadeIn">
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2 justify-center sm:justify-start">
                  <Compass className="w-6 h-6 text-indigo-600" />
                  <span>{isId ? 'Dua Peminatan Strategis Vokasional' : 'Two Strategic Vocational Specialisations'}</span>
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm">
                  {isId 
                    ? 'Memberikan kebebasan opsi peminatan yang sangat spesifik sesuai prospek karier global pasca kelulusan:'
                    : 'Gives specific pathways allowing focus tailored to your target global career:'}
                </p>
              </div>

              {/* Specialization Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl space-y-4 shadow-3xs hover:border-slate-350 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold font-mono text-sm">
                    EXIM
                  </div>
                  <h4 className="text-lg font-bold text-slate-800">Export & Import Management</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {isId 
                      ? 'Didesain komprehensif bagi mahasiswa yang berikhtiar memimpin sistem kendali pelabuhan kargo kargo, manajemen pergudangan berikat, dan dokumen penyelesaian kepabeanan ekspor impor komoditas.'
                      : 'Structured for students striving to lead air-sea cargo operations, manage custom-bonded depots, and clear trade clearance frameworks.'}
                  </p>
                </div>

                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-2xl space-y-4 shadow-3xs hover:border-slate-350 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold font-mono text-sm">
                    HOSP
                  </div>
                  <h4 className="text-lg font-bold text-slate-800">Hospitality & Tourism Management</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {isId 
                      ? 'Menyisipkan kompetensi tinggi dalam pelayanan interaksi tamu asing, operasional korporat perhotelan multinasional, MICE (Meetings, Incentives, Conventions, Exhibitions), serta diplomasi budaya bisnis.'
                      : 'Imparts competencies in high-tier guest interaction, global hotel chains management, MICE conventions coordination, and global corporate business diplomacy.'}
                  </p>
                </div>

              </div>

              {/* Added Course Table */}
              <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xs">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-250">
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                    {isId ? 'Penambahan Mata Kuliah Baru Utama (Kurikulum 2024)' : 'Newly Introduced Global-Oriented Courses'}
                  </h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-normal text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-100 text-slate-500 font-bold border-b border-slate-200">
                        <th className="px-6 py-3">{isId ? 'Mata Kuliah' : 'Course Title'}</th>
                        <th className="px-6 py-3">{isId ? 'Rasionalisasi & Orientasi Global' : 'Syllabus Focus & Relevance'}</th>
                        <th className="px-6 py-3">{isId ? 'Keluaran Praktis' : 'Practical Outcomes'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-slate-700">
                      <tr>
                        <td className="px-6 py-4.5 font-bold text-slate-850">Manajemen Tourism dan Hospitality</td>
                        <td className="px-6 py-4.5">Merespons pesatnya industri jasa dunia dan sinergi rute pariwisata internasional.</td>
                        <td className="px-6 py-4.5"><span className="text-xs bg-slate-100 px-2.5 py-1 rounded-md text-slate-650 font-semibold font-mono">Service Blueprints</span></td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4.5 font-bold text-slate-850">Cross-Cultural Communication for Business</td>
                        <td className="px-6 py-4.5">Membekali kefasihan etika bisnis, teknik berunding multilateral, dan korespondensi transnasional.</td>
                        <td className="px-6 py-4.5"><span className="text-xs bg-indigo-50 px-2.5 py-1 rounded-md text-indigo-700 font-semibold font-mono">Global Lobbying</span></td>
                      </tr>
                      <tr>
                        <td className="px-6 py-4.5 font-bold text-slate-850">Digital Ekspor-Impor</td>
                        <td className="px-6 py-4.5">Mengadopsi pemanfaatan platform kepabeanan modern terotomatisasi, smart logistik, dan web e-commerce.</td>
                        <td className="px-6 py-4.5"><span className="text-xs bg-emerald-50 px-2.5 py-1 rounded-md text-emerald-700 font-semibold font-mono">Border Trade SEO</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SDG Integration Showcase */}
              <div className="bg-emerald-50/50 border border-emerald-150 p-6 sm:p-8 rounded-3xl space-y-4">
                <div className="flex items-center gap-2 justify-start">
                  <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                    {isId ? 'Dukungan Konkret Terhadap Sustainable Development Goals (SDGs)' : 'Concrete Alignment with Sustainable Development Goals (SDGs)'}
                  </h4>
                </div>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {isId 
                    ? 'Kurikulum 2024 prodi PSD3BI mengintegrasikan poin-poin krusial dari agenda aksi global Perserikatan Bangsa-Bangsa (PBB) demi kelestarian sirkulasi kelayakan bisnis masa depan, secara khusus menyerap:'
                    : 'The updated 2024 curriculum embeds international United Nations directives into core classrooms to cultivate sustainable global corporate citizenship, explicitly supporting:'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="bg-white border border-emerald-100 p-4 rounded-xl space-y-1.5 shadow-3xs">
                    <span className="text-[10px] font-bold text-slate-450 uppercase block font-mono">SDG 8</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-850 block">{isId ? 'Pekerjaan Layak & Pertumbuhan Ekonomi' : 'Decent Work & Economic Growth'}</span>
                    <span className="text-[11px] text-slate-500 block leading-relaxed">{isId ? 'Penyiapan lisensi profesi guna menjamin kesempatan serapan profesional kerja tinggi.' : 'Equipping candidates with recognized licenses guaranteeing career uptake.'}</span>
                  </div>

                  <div className="bg-white border border-emerald-100 p-4 rounded-xl space-y-1.5 shadow-3xs">
                    <span className="text-[10px] font-bold text-slate-450 uppercase block font-mono">SDG 9</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-850 block">{isId ? 'Industri, Inovasi & Infrastruktur' : 'Industry, Innovation & Infrastructure'}</span>
                    <span className="text-[11px] text-slate-500 block leading-relaxed">{isId ? 'Penerapan digitalisasi logistik terotomatisasi, internet-of-things kargo, & e-commerce ekspor.' : 'Modernizing digital logistics and automated blockchain shipping networks.'}</span>
                  </div>

                  <div className="bg-white border border-emerald-100 p-4 rounded-xl space-y-1.5 shadow-3xs">
                    <span className="text-[10px] font-bold text-slate-450 uppercase block font-mono">SDG 17</span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-850 block">{isId ? 'Kemitraan untuk Mencapai Tujuan' : 'Partnerships for the Goals'}</span>
                    <span className="text-[11px] text-slate-500 block leading-relaxed">{isId ? 'Sinergi multibahasa lintas benua bersama 13 kampus mitra kerja sama riset dunia.' : 'Bilateral research pacts and teaching mobilities across 13 states.'}</span>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
