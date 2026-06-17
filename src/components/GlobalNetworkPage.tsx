import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Globe, School, GraduationCap, HeartHandshake, 
  Presentation, ChevronRight, Award, Landmark, Sparkles, 
  Compass, Users, FlaskConical, ChevronLeft, ChevronRight as ChevronRightIcon, Quote,
  ExternalLink
} from 'lucide-react';

interface GlobalNetworkPageProps {
  language: 'id' | 'en';
  activeSection?: string;
  onBackToHome: () => void;
  onNavigate?: (id: string) => void;
}

type TabType = 'overview' | 'alliances' | 'partners' | 'mobility' | 'research' | 'conferences';

export default function GlobalNetworkPage({ 
  language, 
  activeSection = 'global-network', 
  onBackToHome, 
  onNavigate 
}: GlobalNetworkPageProps) {
  const isId = language === 'id';
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Synchronize state with navbar selection deep links
  useEffect(() => {
    if (!activeSection) return;
    if (activeSection === 'global-network-partners') {
      setActiveTab('partners');
    } else if (activeSection === 'global-network-alliances' || activeSection === 'global-network-aliansi-strategis') {
      setActiveTab('alliances');
    } else if (activeSection === 'global-network-mobility') {
      setActiveTab('mobility');
    } else if (activeSection === 'global-network-research') {
      setActiveTab('research');
    } else if (activeSection === 'global-network-conferences') {
      setActiveTab('conferences');
    } else if (activeSection === 'global-network') {
      setActiveTab('overview');
    }
  }, [activeSection]);

  const rawPartners = [
    { name: 'Management and Science University', nick: 'MSU', locationId: 'Malaysia', locationEn: 'Malaysia', type: 'Dual Degree & Credit Transfer' },
    { name: 'Teikyo University', nick: 'TU', locationId: 'Jepang', locationEn: 'Japan', type: 'Cultural Exchange & Study Visit' },
    { name: 'Yunlin University', nick: 'YUST', locationId: 'Taiwan', locationEn: 'Taiwan', type: 'Information Technology & Data Research' },
    { name: 'Debrecen University', nick: 'UD', locationId: 'Hungaria', locationEn: 'Hungary', type: 'Erasmus Fellowships & Curriculum OBE' },
    { name: 'Hebei University', nick: 'HBU', locationId: 'Tiongkok', locationEn: 'China', type: 'Collaborative Conferences & Science' },
    { name: 'Takamatsu University', nick: 'Takamatsu', locationId: 'Jepang', locationEn: 'Japan', type: 'Industrial Governance Studies' },
    { name: 'Osaka University', nick: 'OU', locationId: 'Jepang', locationEn: 'Japan', type: 'Scientific Research & Lab Integration' },
    { name: 'Universiti Utara Malaysia', nick: 'UUM', locationId: 'Malaysia', locationEn: 'Malaysia', type: 'Co-Host Conferences & PhD Placements' },
    { name: 'Chaoyang University of Technology', nick: 'CYUT', locationId: 'Taiwan', locationEn: 'Taiwan', type: 'E-Commerce Logistics & Trade Training' },
    { name: 'Mahasarakham University', nick: 'MSU-TH', locationId: 'Thailand', locationEn: 'Thailand', type: 'Joint Regional Community Projects' },
    { name: 'Marie Curie-Sklodowska University', nick: 'UMCS', locationId: 'Polandia', locationEn: 'Poland', type: 'Theoretical Seminar Exchange' },
    { name: 'Selcuk University', nick: 'SU', locationId: 'Turki', locationEn: 'Turkey', type: 'Inter-continental Business Studies' },
    { name: 'Istanbul Gelisim University', nick: 'IGU', locationId: 'Turki', locationEn: 'Turkey', type: 'Visiting Lectures & Economic Forum' }
  ];

  const exchangeStudents = [
    'Rama Baharudin',
    'Faizal Shahid Ramadhan',
    'Avantie Khairunnisa',
    'Firda Aprilia Pratanti',
    'Muhammad Radhia Farrel',
    'Alicka Alfariza',
    'Ammara Shafiqa Kasakeyan',
    'Aurellia Clevaya Gerbang Bunga'
  ];

  const testimonials = [
    {
      id: 't1',
      name: 'Farhan Maulana, A.Md.B.I.',
      roleId: 'Alumni - Export-Import Specialist di PT Astra Honda Motor',
      roleEn: 'Alumni - Export-Import Specialist at PT Astra Honda Motor',
      contentId: 'Melalui program praktek L/C, Pemberitahuan Ekspor Barang (PEB), dan kepabeanan yang ada di D3 Bisnis Internasional FEB Unsoed, saya tidak canggung menghadapi klien global. Begitu lulus langsung terserap kerja di bagian perdagangan lintas batas Astra!',
      contentEn: 'Through the practical L/C simulations, PEB declarations, and custom procedures taught in this major, I easily handle international clients. Securing a border trade executive post at Astra felt highly natural upon graduation!',
      avatarSeed: 'farhan',
      rating: 5
    },
    {
      id: 't2',
      name: 'Gisela Clarissa Putri',
      roleId: 'Mahasiswa Aktif - Peraih Magang di DHL Global Forwarding Singapore',
      roleEn: 'Active Student - Intern at DHL Global Forwarding Singapore',
      contentId: 'Komunikasi intensif bahasa Mandarin dan Inggris bisnis mempersiapkan kompetensi saya hingga lolos seleksi penempatan magang internasional di DHL Singapore selama satu semester penuh. Dosen di prodi ini benar-benar suportif!',
      contentEn: 'Intensive commercial Chinese and Corporate English prepared me to clear the selection for a full-semester international internship at DHL Singapore. The faculty members are extremely supportive of global career paths!',
      avatarSeed: 'gisela',
      rating: 5
    }
  ];

  const [activeTestiIdx, setActiveTestiIdx] = useState(0);

  const nextTesti = () => {
    setActiveTestiIdx((prev) => (prev + 1) % testimonials.length);
  };

  const prevTesti = () => {
    setActiveTestiIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const tabsConfig = [
    { id: 'overview' as TabType, labelId: 'Jejaring & Karir', labelEn: 'Alliances Hub', icon: Globe },
    { id: 'alliances' as TabType, labelId: 'Aliansi Strategis', labelEn: 'Strategic Alliances', icon: Sparkles },
    { id: 'partners' as TabType, labelId: 'Mitra Akademik', labelEn: 'Academic Partners', icon: School },
    { id: 'mobility' as TabType, labelId: 'Mobilitas Staf & Mhs', labelEn: 'Staff & Student Mobility', icon: GraduationCap },
    { id: 'research' as TabType, labelId: 'Riset & Pengabdian', labelEn: 'Research & Services', icon: HeartHandshake },
    { id: 'conferences' as TabType, labelId: 'Konferensi', labelEn: 'Conferences', icon: Presentation }
  ];

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    if (onNavigate) {
      const sectionMapping = tabId === 'overview' ? 'global-network' : `global-network-${tabId}`;
      onNavigate(sectionMapping);
    }
  };

  const activeTabDetails = tabsConfig.find(t => t.id === activeTab) || tabsConfig[0];

  return (
    <div className="pt-24 pb-20 min-h-screen bg-slate-50 flex flex-col justify-between">
      <div className="max-w-7xl mx-auto px-4 md:px-8 w-full flex-grow flex flex-col justify-start">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
          <button
            onClick={onBackToHome}
            className="group inline-flex items-center gap-2 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>{isId ? 'Beranda' : 'Home'}</span>
          </button>
          
          <ChevronRight className="w-3.5 h-3.5 text-slate-350" />
          
          <span className="text-slate-550 font-bold">
            {isId ? 'Jejaring Global' : 'Global Network'}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-350" />
          <span className="text-slate-800 font-semibold">
            {isId ? activeTabDetails.labelId : activeTabDetails.labelEn}
          </span>
        </div>

        {/* Page Inner Header */}
        <div className="bg-gradient-to-r from-purple-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden mb-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative space-y-4 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 text-indigo-200 text-[10px] font-semibold rounded-full font-mono uppercase">
              <Globe className="w-3.5 h-3.5 text-[#F6C744]" />
              <span>{isId ? 'Informasi Jejaring Global' : 'Global Outreach Division'}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold leading-tight font-sans">
              {isId ? 'Eksposur & Kolaborasi Internasional' : 'International Exposure & Collaborations'}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm font-normal max-w-4xl leading-relaxed">
              {isId 
                ? 'Halaman representatif resmi untuk mengelola sinergi Tridharma Internasiolan PSD3BI FEB UNSOED. Memfasilitasi pertukaran mahasiswa, riset bilateral lintas negara, pengabdian masyarakat, dan program mobilitas dosen dunia.'
                : 'Official directory of FEB UNSOED’s global academic & corporate alliance networks, showcasing bilateral internships, collaborative cross-border research, conferences, and student exchange operations.'}
            </p>
          </div>
        </div>

        {/* Global Network Custom Tab Navigation */}
        <div className="relative flex flex-wrap items-center justify-center gap-1 p-1 mt-6 mb-10 bg-[#F7F9FC] rounded-[24px] border border-slate-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] antialiased select-none mx-auto max-w-max">
          {tabsConfig.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-[20px] text-xs sm:text-sm transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-white border-slate-200/40 text-slate-900 font-semibold shadow-sm scale-[1.01]'
                    : 'bg-transparent border-transparent text-[#6C6F93] hover:text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-slate-800' : 'text-[#6C6F93]'}`} />
                <p className={`text-xs sm:text-sm font-medium transition-colors duration-200 ${isActive ? 'text-slate-950 font-semibold' : 'text-[#6C6F93]'}`}>
                  {isId ? tab.labelId : tab.labelEn}
                </p>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="transition-all duration-300">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
                {/* Introduction Text */}
                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-4">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Globe className="w-5.5 h-5.5 text-purple-600" />
                    <span>{isId ? 'Misi Konektivitas Global' : 'Global Connectivity Mission'}</span>
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {isId 
                      ? 'Diploma 3 Bisnis Internasional FEB Jenderal Soedirman berkomitmen tinggi melahirkan eksekutif muda yang tidak hanya fasih secara teori dasar, melainkan terbiasa berinteraksi di kancah tata niaga dunia secara nyata.'
                      : 'The D3 International Business study program at FEB UNSOED actively shapes high-caliber business specialists trained under international curricular standards and accustomed to actual global trading rules.'}
                  </p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {isId
                      ? 'Guna mewujudkan visi tersebut, kurikulum kami diseimbangkan dengan paparan aktif dari para pengajar tamu luar negeri, peluang transferable credit bilateral, serta magang transnasional di kota-kota hub utama Asia Tenggara.'
                      : 'To accomplish this, our syllabus is validated through intense interactions with guest facilitators, international credit transfer pathways, and transnational internships at Southeast Asian commercial hubs.'}
                  </p>
                </div>

                {/* Key Statistics Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href="https://drive.google.com/drive/folders/1L8AXytI4JXMdHsQQwfE5pvH5rOlX1Xwy?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all duration-200 p-6 rounded-2xl flex flex-col justify-between group text-left"
                  >
                    <div>
                      <span className="text-slate-400 text-xs font-bold uppercase tracking-wider group-hover:text-indigo-600 transition-colors flex items-center gap-1">
                        {isId ? 'Mitra Luar Negeri' : 'Global Alliances'}
                        <ExternalLink className="w-3 h-3 text-slate-300 group-hover:text-indigo-500 shrink-0" />
                      </span>
                      <span className="text-3xl sm:text-4xl font-extrabold text-purple-900 my-2 block">13+</span>
                    </div>
                    <span className="text-[11px] text-slate-500 leading-tight block">{isId ? 'MoU MoU Perguruan Tinggi Aktif' : 'Active University MoU Alliances'}</span>
                  </a>
                  <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">{isId ? 'Penerima IISMA' : 'IISMA Awardees'}</span>
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#F6C744] my-2">8</span>
                    <span className="text-[11px] text-slate-500 leading-tight">{isId ? 'Mahasiswa Vokasi Berprestasi' : 'Vocational Scholarship Scholars'}</span>
                  </div>
                  <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">{isId ? 'Program Mengajar' : 'Teaching Outbound'}</span>
                    <span className="text-3xl sm:text-4xl font-extrabold text-blue-900 my-2">3+</span>
                    <span className="text-[11px] text-slate-500 leading-tight">{isId ? 'Negara Mitra Outbound' : 'Outbound Lecture Countries'}</span>
                  </div>
                  <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">{isId ? 'Konferensi Dunia' : 'Global forums'}</span>
                    <span className="text-3xl sm:text-4xl font-extrabold text-emerald-950 my-2">4+</span>
                    <span className="text-[11px] text-slate-500 leading-tight">{isId ? 'Forum Diseminasi tahunan' : 'Annual Research conferences'}</span>
                  </div>
                </div>
              </div>

              {/* IISMA Summary widget */}
              <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl text-left space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 text-slate-700 font-semibold text-sm">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5.5 h-5.5 text-indigo-600" />
                    <a 
                      href="https://drive.google.com/drive/folders/107hammT9jh7kUGMd8Ld56ASu2xkOcz-c" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>
                        {isId 
                          ? 'Prestasi Mobilitas Global & Program IISMA' 
                          : 'Global Mobility Achievements (IISMA Selection)'}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </a>
                  </div>
                  <span className="sm:ml-auto text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 shadow-sm w-fit">
                    {isId ? '8 Mahasiswa Penerima' : '8 Fellowship Scholars'}
                  </span>
                </div>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-4xl">
                  {isId 
                    ? 'Berdasarkan dokumen resmi Rencana Kerja dan Evaluasi Diri (DED), mahasiswa aktif D3BI FEB UNSOED secara berkala lolos seleksi beasiswa bergengsi nasional di bawah naungan Kemendikbudristek RI untuk menjalani program pertukaran internasional (credit transfer) kelas dunia, termasuk Indonesian International Student Mobility Awards (IISMA) di Prince of Songkla University, Thailand:'
                    : 'Our undergraduate scholars regularly pass highly competitive national selections to earn Indonesian International Student Mobility Awards (IISMA) fellowships sponsored by the Ministry of Education, achieving World-Class credit transfers at Prince of Songkla University, Thailand:'}
                </p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
                  {exchangeStudents.map((student, idx) => (
                    <div key={idx} className="bg-slate-50 border border-slate-200 px-3 py-3 rounded-xl shadow-sm text-center flex flex-col justify-center hover:border-slate-300 transition-all duration-200">
                      <span className="block text-xs font-semibold text-slate-700 leading-tight">{student}</span>
                      <span className="block text-[10px] font-medium text-slate-400 mt-1">IISMA Awardee</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              <div className="bg-[#252528] text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
                <Quote className="absolute top-6 right-6 w-16 h-16 text-white/10 pointer-events-none" />

                <div className="flex items-center gap-2.5 text-[#F6C744] mb-6 text-left">
                  <GraduationCap className="w-6 h-6" />
                  <span className="text-sm font-semibold">{isId ? 'Kisah Sukses Alumni & Mahasiswa' : 'Student & Alumni Stories'}</span>
                </div>

                <div className="min-h-[160px] flex flex-col justify-between text-left relative z-10">
                  <div>
                    <p className="text-slate-100 text-sm sm:text-base leading-relaxed italic font-normal mb-6">
                      "{isId ? testimonials[activeTestiIdx].contentId : testimonials[activeTestiIdx].contentEn}"
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-800">
                    <div>
                      <h4 className="text-[#F6C744] font-semibold text-base">{testimonials[activeTestiIdx].name}</h4>
                      <p className="text-white/70 text-xs mt-0.5">{isId ? testimonials[activeTestiIdx].roleId : testimonials[activeTestiIdx].roleEn}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        id="btn-prev-testi-new"
                        onClick={prevTesti}
                        className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all border border-white/10 cursor-pointer"
                        aria-label={isId ? 'Ulasan Sebelumnya' : 'Previous Review'}
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <span className="text-slate-400 text-xs font-mono">
                        {activeTestiIdx + 1} / {testimonials.length}
                      </span>
                      <button
                        id="btn-next-testi-new"
                        onClick={nextTesti}
                        className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all border border-white/10 cursor-pointer"
                        aria-label={isId ? 'Ulasan Selanjutnya' : 'Next Review'}
                      >
                        <ChevronRightIcon className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 1.5: ALIANSI STRATEGIS / STRATEGIC ALLIANCES */}
          {activeTab === 'alliances' && (
            <div className="space-y-12 animate-fadeIn text-left">
              
              {/* Core Hero/Introduction Header Card */}
              <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white border border-indigo-950 p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-lg">
                <div className="absolute top-0 right-0 w-80 h-80 bg-[#F6C744]/10 rounded-full blur-[80px] pointer-events-none" />
                <div className="relative space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F6C744]/20 border border-[#F6C744]/30 text-yellow-250 text-[10px] font-bold uppercase tracking-widest rounded-full font-mono">
                    <Sparkles className="w-3.5 h-3.5 text-[#F6C744]" />
                    <span>{isId ? 'Pilar Daya Saing Global' : 'Pillar of Global Competitiveness'}</span>
                  </span>
                  
                  <h3 className="text-xl sm:text-2xl font-bold font-sans tracking-tight">
                    {isId ? 'Direktori Resmi Aliansi Strategis & Karir Internasional' : 'Official Bureau of Strategic & Career Alliances'}
                  </h3>
                  <p className="text-slate-200 text-xs sm:text-sm font-normal max-w-4xl leading-relaxed">
                    {isId 
                      ? 'Program D3 Bisnis Internasional FEB Universitas Jenderal Soedirman secara proaktif merangkaikan aliansi sinergis dengan perguruan tinggi dunia untuk kesiapan akademik, dipadukan penguasaan rantai pasok praktis dengan korporasi multinasional (MNC) serta otoritas logistik kepabeanan global.'
                      : 'The D3 International Business division of FEB UNSOED dynamically orchestrates synergistic alliances with top-ranking global universities for academic transferability, coupled with practical supply-chain training at multinational corporations (MNC) and leading logistical hubs.'}
                  </p>
                </div>
              </div>

              {/* Section 1: Academic Alliances Grid */}
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-indigo-50 text-indigo-700 rounded-xl border border-indigo-100 flex items-center justify-center">
                      <School className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-extrabold text-slate-800">
                        {isId ? '1. Aliansi & Kemitraan Akademik Internasional' : '1. International Academic Alliances'}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {isId ? 'Sinergi penyetaraan kurikulum hibrida, riset bersama, dan pertukaran pengajar' : 'Bilateral transferability, co-authored publishings, and outbound guest programs'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full w-fit">
                    {isId ? '9 Institusi Mitra' : '9 Host Partners'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[
                    {
                      name: 'Universiti Utara Malaysia',
                      nick: 'UUM',
                      logoUrl: 'https://www.uum.edu.my/images/logouum-small.png',
                      location: isId ? 'Kedah, Malaysia' : 'Kedah, Malaysia',
                      role: isId ? 'Double Degree & Konferensi Bersama' : 'Double Degree & Joint Conferences',
                      desc: isId 
                        ? 'Aliansi akademik utama untuk penyelenggaraan konferensi internasional tahunan ICORE, serta membuka skema studi lanjut PhD bagi jajaran staf dosen FEB.'
                        : 'Major academic anchor co-hosting the annual ICORE global conferences and accelerating PhD progression pathways for collegiate faculty members.',
                      benefits: isId 
                        ? ['Penyelenggara Bersama ICORE', 'Pertukaran Kredit SKS', 'Riset Kolaboratif Bilateral']
                        : ['Co-Host of ICORE Session', 'Academic Credit Transfer', 'Bilateral Research Joint-logs']
                    },
                    {
                      name: 'Management and Science University',
                      nick: 'MSU',
                      logoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjw0ZVYyTSEYwh0jhuzgJO52JuPVwff0iDMg&s',
                      location: isId ? 'Selangor, Malaysia' : 'Selangor, Malaysia',
                      role: isId ? 'Transfer Kredit & Kuliah Tamu' : 'Credit Transfers & Guest Lectures',
                      desc: isId 
                        ? 'Kemitraan strategis reguler dalam mendatangkan dosen terbang untuk mengajar silabus bisnis global, serta membuka kesempatan pertukaran mahasiswa.'
                        : 'Strategic partner periodically providing international guest professors for corporate syllabus courses and managing student-exchange credits.',
                      benefits: isId 
                        ? ['Dosen Tamu Reguler', 'Pertukaran Kredit Internasional', 'Studi Banding Korporat']
                        : ['Scheduled Guest Lecturing', 'International Credit Swap', 'MNC Observational Visits']
                    },
                    {
                      name: 'Prince of Songkla University',
                      nick: 'PSU',
                      logoUrl: 'https://www.psu.ac.th/img/logos/psu_en.png',
                      location: isId ? 'Songkhla, Thailand' : 'Songkhla, Thailand',
                      role: isId ? 'Destinasi Utama Beasiswa IISMA Vokasi' : 'Premier Vocational IISMA Destination',
                      desc: isId 
                        ? 'Mitra perguruan tinggi regional utama penerima delegasi beasiswa penuh IISMA Kemendikbudristek RI bagi mahasiswa aktif D3BI.'
                        : 'Primary Southeast Asian host university for the highly prestigious national vocational IISMA full-scholarship delegates from FEB UNSOED.',
                      benefits: isId 
                        ? ['Mitra IISMA Vokasi Resmi', 'Kelas Multikultural', 'Transfer Kredit Setara']
                        : ['Official IISMA Host', 'Multicultural Campus Entry', 'Mapped Credit Conversion']
                    },
                    {
                      name: 'Osaka University',
                      nick: 'OU',
                      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/85/Osaka_University_Logo.png',
                      location: isId ? 'Osaka, Jepang' : 'Osaka, Japan',
                      role: isId ? 'Riset Sains & Pertukaran Laboratorium' : 'Scientific Research & Lab Exchange',
                      desc: isId 
                        ? 'Kolaborasi kajian strategis bertaraf papan atas dunia untuk pertukaran metodologi logistik terapan Jepang, kurikulum, serta magang riset.'
                        : 'Collaborative academic linkages for exploring Japanese applied maritime logistics and advanced curriculum frameworks with high-impact research tags.',
                      benefits: isId 
                        ? ['Riset Logistik Terapan', 'Kunjungan Ilmiah Staf', 'Studi Manajemen Jepang']
                        : ['Applied Logistics Study', 'Faculty Academic Visits', 'Japanese Corporate Model']
                    },
                    {
                      name: 'Teikyo University',
                      nick: 'TU',
                      logoUrl: 'https://www.teikyo-u.ac.jp/application/files/3615/8985/8326/teikyo_noimage.jpg',
                      location: isId ? 'Tokyo, Jepang' : 'Tokyo, Japan',
                      role: isId ? 'Kunjungan Budaya & Kuliah Umum' : 'Cultural Exchange & Open Lectures',
                      desc: isId 
                        ? 'Pintu gerbang penyerbukan pemikiran inovatif dan tatap muka budaya Asia Timur bagi delegasi mahasiswa, dipadukan seminar bersama.'
                        : 'Pioneering portal for East Asian socio-commercial immersion, joint cultural symposia, and bilateral lectures with Japanese specialists.',
                      benefits: isId 
                        ? ['Pertukaran Budaya Aktif', 'Seminar Kewirausahaan Asia', 'Sertifikasi Kehadiran']
                        : ['Bilateral Cultural Swap', 'Asia Entrepreneurship', 'Interactive Seminar Certificates']
                    },
                    {
                      name: 'Hebei University',
                      nick: 'HBU',
                      logoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToORiz8OJ_DolNAgnuQq-7vIGU3e5OB34qIQ&s',
                      location: isId ? 'Hebei, Tiongkok' : 'Hebei, China',
                      role: isId ? 'Diseminasi Ilmiah & Co-Host Konferensi' : 'Scientific Dissemination & Co-Hosting',
                      desc: isId 
                        ? 'Kolaborasi riset lintas negara yang kuat, khususnya dalam co-hosting publikasi internasional di bidang tata niaga regional.'
                        : 'Fostering deep-level scientific dissemination through the co-hosting of international conferences focusing on regional circular trade models.',
                      benefits: isId 
                        ? ['Mitra Publikasi Jurnal', 'Co-Host Seminar Internasional', 'Riset Ekonomi Transnasional']
                        : ['Peer-Review Journaling', 'Symposium Co-Host Link', 'Transnational Economics Core']
                    },
                    {
                      name: 'Furtwangen University',
                      nick: 'HFU',
                      logoUrl: 'https://www.hs-furtwangen.de/_assets/b171af707e733feaa1ac38ef4229b16c/img/logo/logo-gray.min.1776679264.svg',
                      location: isId ? 'Baden-Württemberg, Jerman' : 'Baden-Württemberg, Germany',
                      role: isId ? 'Penyelarasan Kurikulum OBE & FIBAA' : 'OBE & FIBAA Curriculum Calibration',
                      desc: isId 
                        ? 'Pengembangan sistem silabus vokasi bersandar mutu tinggi Eropa Barat, pengayaan instrumen akreditasi FIBAA, serta kuliah umum internasional.'
                        : 'Developing applied curriculum designs mirroring Western European benchmarks to accelerate FIBAA international standards and global lectures.',
                      benefits: isId 
                        ? ['Kurikulum Standar Eropa', 'Integrasi Mutu FIBAA', 'Kuliah Hibrida Bersama']
                        : ['European Syllabus Model', 'FIBAA Quality Alignment', 'Bilateral Hybrid Lectures']
                    },
                    {
                      name: 'University of Debrecen',
                      nick: 'UD',
                      logoUrl: 'https://edu.unideb.hu/elemek/fologo.png',
                      location: isId ? 'Debrecen, Hungaria' : 'Debrecen, Hungary',
                      role: isId ? 'Beasiswa Erasmus & Mobilitas Eropa' : 'Erasmus Fellowships & European Mobility',
                      desc: isId 
                        ? 'Sinergi penguatan reputasi global melalui peluang Erasmus, kajian ekologi perdagangan sirkular, dan diskusi kurikulum internasional.'
                        : 'Strengthening continental academic networks with European Erasmus fellowship pathways, circular trading modules, and curricular benchmarks.',
                      benefits: isId 
                        ? ['Inisiasi Hibah Erasmus', 'Benchmark Akademik Uni Eropa', 'Pertukaran Jurnal Riset']
                        : ['Erasmus Pathway Ready', 'EU Academic Benchmark', 'Peer Research Exchange']
                    },
                    {
                      name: 'Selcuk University',
                      nick: 'SU',
                      logoUrl: 'https://aday.selcuk.edu.tr/Content/assets/images/bg/logo-en.jpg',
                      location: isId ? 'Konya, Turki' : 'Konya, Turkey',
                      role: isId ? 'Studi Bisnis Kontinental & Seminar' : 'Inter-continental Business Studies',
                      desc: isId 
                        ? 'Menjembatani pemahaman niaga lintas batas Asia-Eropa, tata kelola logistik maritim terpadu, serta kebudayaan korporasi Mediterania.'
                        : 'Bridging strategic commerce between Asian and European markets, maritime trading protocols, and Mediterranean global corporate studies.',
                      benefits: isId 
                        ? ['Kajian Dagang Lintas Jalur Sutra', 'Seminar Internasional', 'Sinergi Publikasi']
                        : ['Silk-Road Commerce Forum', 'Joint Scientific Sessions', 'Co-authored Scientific Journals']
                    }
                  ].map((partner, pidx) => (
                    <div 
                      key={pidx} 
                      className="bg-white border border-slate-200 rounded-3xl p-5 hover:border-indigo-400 hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-xs select-none"
                    >
                      <div className="space-y-4">
                        {/* Partner Logo and Info Block */}
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-slate-50 border border-slate-200/60 rounded-2xl p-2 flex items-center justify-center shrink-0 shadow-xs">
                            <img 
                              src={partner.logoUrl} 
                              alt={partner.name} 
                              className="w-full h-full object-contain mx-auto"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-extrabold text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded tracking-wide">
                              {partner.nick}
                            </span>
                            <h5 className="font-extrabold text-slate-800 text-sm mt-1 leading-snug">
                              {partner.name}
                            </h5>
                            <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">
                              {partner.location}
                            </span>
                          </div>
                        </div>

                        {/* Co-op Role Brief */}
                        <div className="py-2.5 px-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">{isId ? 'Model Sinergi' : 'Collaboration Focus'}</p>
                          <p className="text-slate-800 font-extrabold text-xs mt-0.5">{partner.role}</p>
                        </div>

                        {/* Detailed Description */}
                        <p className="text-xs text-slate-500 leading-relaxed min-h-[50px]">
                          {partner.desc}
                        </p>
                      </div>

                      {/* Benefits Badges Container */}
                      <div className="border-t border-slate-100 mt-4 pt-3 space-y-2">
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">{isId ? 'Spesifikasi Output' : 'Core Deliverables'}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {partner.benefits.map((benefit, bidx) => (
                            <span 
                              key={bidx} 
                              className="text-[9px] font-semibold bg-indigo-50/50 text-indigo-600 border border-indigo-100/50 px-2 py-0.5 rounded-md"
                            >
                              • {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Section 2: Industrial Placements & Logistics Grid */}
              <div className="space-y-6 pt-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-[#F6C744]/10 text-brand-gray-700 rounded-xl border border-yellow-200 flex items-center justify-center">
                      <HeartHandshake className="w-5 h-5 text-[#F6C744]" />
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-extrabold text-slate-800">
                        {isId ? '2. Aliansi Industri, Logistik & Kepabeanan Multinasional' : '2. Multinational Corporate & Logistics Alliances'}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {isId ? 'Peluang magang taktis bersertifikat luar negeri, tata ekosistem ekspor impor, dan rekrutmen lulusan' : 'Certified overseas internships, practical trade simulation, and career placements'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold bg-[#F6C744]/15 text-slate-700 border border-yellow-250/30 px-3 py-1 rounded-full w-fit">
                    {isId ? '6 Korporasi Global' : '6 Global Enterprise Hubs'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {[
                    {
                      name: 'DHL Global Forwarding',
                      nick: 'DHL',
                      logoUrl: 'https://www.dhl.com/content/dam/dhl/global/core/images/logos/dhl-logo.svg',
                      location: isId ? 'Singapura & Kawasan Regional' : 'Singapore & Regional Hubs',
                      role: isId ? 'Penempatan Kerja & Magang Manajemen' : 'Work Placement & Management Internships',
                      desc: isId 
                        ? 'Penyedia utama program internsip ekspor-impor satu semester penuh di kantor regional hub DHL, membekali mahasiswa dengan standar logistik darurat lintas benua.'
                        : 'Premier partner providing full-semester export-import internships at DHL regional offices, training students in complex customs and global express freight laws.',
                      benefits: isId 
                        ? ['Magang Internasional Berbayar', 'Sertifikasi Kepabeanan Global', 'Prioritas Rekrutmen Karir']
                        : ['Paid International Placement', 'Customs Handling Badge', 'Direct Corporate Recruitment']
                    },
                    {
                      name: 'Jakarta International Container Terminal',
                      nick: 'JICT',
                      logoUrl: 'https://media.licdn.com/dms/image/v2/C560BAQEBc2X66x7Fww/company-logo_200_200/company-logo_200_200/0/1630629688873/jictindonesia_logo?e=1782950400&v=beta&t=cbQgOg0aQHIVdxwAqBKG3YS504cW9WTYhSojMe34FFw',
                      location: isId ? 'Tanjung Priok, Indonesia' : 'Tanjung Priok, Indonesia',
                      role: isId ? 'Praktek Tata Operasional Pelabuhan Ekspor' : 'Seaport Cargo & Export Operations',
                      desc: isId 
                        ? 'Sinergi eksplorasi lapangan langsung proses bongkar muat kargo internasional, tata kelola kepabeanan kontainer, serta digitalisasi port clearance terpadu.'
                        : 'Direct onsite workspace partnership exploring seaport clearance, container terminal loading workflows, customized tariff calculation, and logistics tracking.',
                      benefits: isId 
                        ? ['Kunjungan Lapangan Praktik', 'Simulasi Dokumen PEB/PIB', 'Sertifikat Kompetensi Kargo']
                        : ['Onsite Marine Operations', 'Digitized Custom Port Simulation', 'Competency Port Certification']
                    },
                    {
                      name: 'Shopee Logistics & Express',
                      nick: 'Shopee',
                      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopee_logo.svg/960px-Shopee_logo.svg.png',
                      location: isId ? 'Singapura & Indonesia' : 'Singapore & Indonesia',
                      role: isId ? 'Sistem Logistik E-Commerce Terpadu' : 'E-Commerce Global Logistics Systems',
                      desc: isId 
                        ? 'Mempelajari ekosistem pengiriman lintas batas e-commerce, otomasi manajemen rantai pasok (SCM), digitalisasi pergudangan raksasa, dan micro-fulfillment.'
                        : 'Active training on border e-commerce distribution networks, large-scale supply chain automation, cross-border custom clearances, and digitized warehousing grids.',
                      benefits: isId 
                        ? ['Kurikulum E-Commerce Terapan', 'Magang Manajemen Supply Chain', 'Pendirian Start-up Mitra']
                        : ['Applied E-Commerce Syllabus', 'SCM Trainee Placements', 'MNC Incubation Work']
                    },
                    {
                      name: 'PT Astra International Tbk',
                      nick: 'ASTRA',
                      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/a/a8/Logo_of_PT_Astra_International_Tbk_terbaru_2025.png',
                      location: isId ? 'Jakarta & Kawasan Industri, Indonesia' : 'Jakarta & Industrial Areas, Indonesia',
                      role: isId ? 'Magang Manajemen & Kepatuhan Ekspor-Impor' : 'Management Trainee & Export-Import Compliance',
                      desc: isId 
                        ? 'Menyerap praktik terbaik pengelolaan rantai pasok global, kepatuhan bea cukai (Customs Compliance), instrumen pembiayaan perdagangan internasional (Trade Finance), dan jaringan distribusi ekspor multinasional di bawah naungan Astra Group.'
                        : 'Experiencing premium global supply chain operations, customs compliance procedures, trade finance instruments, and international export distribution networks across the conglomerate.',
                      benefits: isId 
                        ? ['Magang Eksekutif Ekspor', 'Manajemen Rantai Pasok Global', 'Hubungan Bea Cukai & Kepabeanan']
                        : ['Export Executive Attachment', 'Global Supply Chain Practice', 'Customs & Regulatory Affairs']
                    },
                    {
                      name: 'Narita International Airport Cargo',
                      nick: 'NAA',
                      logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Narita_Airport_Logo.svg/3840px-Narita_Airport_Logo.svg.png',
                      location: isId ? 'Chiba, Jepang' : 'Chiba, Japan',
                      role: isId ? 'Praktek Penyaluran Udara Internasional' : 'Air Transport Warehousing Inspections',
                      desc: isId 
                        ? 'Studi observasi operasional pergudangan berpendingin udara (cold-chain air cargo), kepabeanan bandara udara global, dan keselamatan kargo penerbangan.'
                        : 'Hands-on operational case analyses of international cold-chain air cargo flow, elite airport customs processing, and aviation safety clearances at Narita.',
                      benefits: isId 
                        ? ['Kunjungan Hub Udara Jepang', 'Kajian Cold-Chain Ekspor', 'Workshop Kepabeanan Internasional']
                        : ['Japan Aviation Cargo Tour', 'Global Cold-Chain Case', 'Bilateral Aviation Customs Seminar']
                    },
                    {
                      name: 'Pos Indonesia (Persero)',
                      nick: 'POS',
                      logoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUde2rd0WVTmwMAf-PJk-BrxsOdz-DzQCaGw&s',
                      location: isId ? 'Bandung & Regional, Indonesia' : 'Bandung & National Hubs, Indonesia',
                      role: isId ? 'Integrasi Logistik Universal & Finansial' : 'Domestic Air Post & Cargo Operations',
                      desc: isId 
                        ? 'Penyedia utama magang sistem logistik pos domestik terintegrasi, pelacakan pos laut, pergudangan bea cukai regional, dan layanan finansial lintas negara.'
                        : 'Robust vocational placement covering domestic transport networks, seafreight tracking integration, post clearance systems, and digital money orders.',
                      benefits: isId 
                        ? ['Magang Logistik BUMN', 'Sistem Distribusi Wilayah', 'Pelatihan Finansial Lintas Negara']
                        : ['State-Owned Logistics Internship', 'Domestic Hub Routings', 'Cross-Border Wire Transfers']
                    }
                  ].map((partner, pidx) => (
                    <div 
                      key={pidx} 
                      className="bg-white border border-slate-200 rounded-3xl p-5 hover:border-[#F6C744] hover:shadow-md transition-all duration-300 flex flex-col justify-between shadow-xs select-none"
                    >
                      <div className="space-y-4">
                        {/* Partner Logo and Info Block */}
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-slate-50 border border-slate-200/60 rounded-2xl p-2 flex items-center justify-center shrink-0 shadow-xs">
                            <img 
                              src={partner.logoUrl} 
                              alt={partner.name} 
                              className="w-full h-full object-contain mx-auto"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-mono font-extrabold text-brand-gray-700 bg-amber-50 border border-yellow-200 px-2 py-0.5 rounded tracking-wide">
                              {partner.nick}
                            </span>
                            <h5 className="font-extrabold text-slate-800 text-sm mt-1 leading-snug">
                              {partner.name}
                            </h5>
                            <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">
                              {partner.location}
                            </span>
                          </div>
                        </div>

                        {/* Co-op Role Brief */}
                        <div className="py-2.5 px-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <p className="text-slate-500 text-[10px] uppercase font-bold tracking-wider">{isId ? 'Model Sinergi Industri' : 'Industry Collaboration'}</p>
                          <p className="text-slate-800 font-extrabold text-xs mt-0.5">{partner.role}</p>
                        </div>

                        {/* Detailed Description */}
                        <p className="text-xs text-slate-500 leading-relaxed min-h-[50px]">
                          {partner.desc}
                        </p>
                      </div>

                      {/* Benefits Badges Container */}
                      <div className="border-t border-slate-100 mt-4 pt-3 space-y-2">
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wide">{isId ? 'Program & Keunggulan' : 'Internship & Career Perks'}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {partner.benefits.map((benefit, bidx) => (
                            <span 
                              key={bidx} 
                              className="text-[9px] font-semibold bg-amber-50/50 text-[#92400e] border border-amber-100/50 px-2 py-0.5 rounded-md"
                            >
                              • {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: GLOBAL ACADEMIC PARTNERS */}
          {activeTab === 'partners' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* Introduction Card */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50/55 border border-indigo-150 p-6 sm:p-8 rounded-3xl">
                <div className="flex items-center gap-3 mb-3 text-indigo-700">
                  <Award className="w-6 h-6" />
                  <h3 className="font-bold font-sans text-sm sm:text-base uppercase tracking-wider">
                    {isId ? 'AKREDITASI INTERNASIONAL FIBAA & STANDAR GLOBAL' : 'FIBAA COMPLIANCE & INTERNATIONAL BENCHMARKS'}
                  </h3>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {isId
                    ? 'Fakultas Ekonomi dan Bisnis Universitas Jenderal Soedirman (FEB UNSOED) berkomitmen penuh menyongsong masa depan pendidikan tinggi berkualitas global. Guna mendukung akselerasi akreditasi internasional FIBAA, kami secara progresif membangun aliansi kuat dengan perguruan tinggi papan atas di penjuru Asia, Jepang, hingga Eropa Barat. Kolaborasi ini dirancang komprehensif untuk penyetaraan kurikulum internasional, penyelenggaraan perkuliahan hibrida, riset lintas batas, dan transfer kredit.'
                    : 'The Faculty of Economics and Business, Jenderal Soedirman University (FEB UNSOED) is fully committed to spearheading world-class academic excellence. To accelerate our FIBAA international accreditation and global competitiveness, we maintain active alliances with prestigious universities across Asia, Japan, and Western Europe. This comprehensive network drives credit transfers, hybrid academic exchanges, and global standard curricular mapping.'}
                </p>
              </div>

              {/* Partners Grid */}
              <div>
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-purple-600" />
                  <a 
                    href="https://drive.google.com/drive/folders/1L8AXytI4JXMdHsQQwfE5pvH5rOlX1Xwy?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-indigo-600 hover:underline flex items-center gap-1.5 transition-colors"
                  >
                    <span>{isId ? 'Daftar Perguruan Tinggi Mitra Luar Negeri' : 'Registered Foreign Partner Universities'}</span>
                    <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" />
                  </a>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {rawPartners.map((pt, idx) => (
                    <div key={idx} className="bg-white border border-slate-200 hover:border-indigo-400 hover:shadow-md transition-all duration-200 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md">
                            {pt.nick}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-650">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#F6C744]" />
                            {isId ? pt.locationId : pt.locationEn}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-slate-800 line-clamp-2 leading-snug">
                          {pt.name}
                        </h4>
                        <p className="text-xs text-slate-500 mt-2 font-normal leading-relaxed">
                          {pt.type}
                        </p>
                      </div>

                      <div className="border-t border-slate-100 mt-4 pt-3 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                        <span>{isId ? 'Rencana & Kerja Aksternal' : 'Institutional Agreement'}</span>
                        <span className="text-indigo-600 font-bold">Active MoU</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: STUDENT & STAFF MOBILITY */}
          {activeTab === 'mobility' && (
            <div className="space-y-10 animate-fadeIn text-left">
              
              {/* Introduction Card */}
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50/50 border border-purple-150 p-6 sm:p-8 rounded-3xl">
                <div className="flex items-center gap-3 mb-3 text-purple-700">
                  <Sparkles className="w-6 h-6" />
                  <h3 className="font-bold font-sans text-sm sm:text-base uppercase tracking-wider">
                    {isId ? 'KOMITMEN METODE OUTBOUND & EKSPOSUR GLOBAL' : 'COMMITMENT TO TRANSNATIONAL EDUCATION'}
                  </h3>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {isId
                    ? 'Program Studi Diploma 3 Bisnis Internasional (PSD3BI) berkomitmen kuat dalam mendukung perluasan wawasan mahasiswa dan dosen dalam skala global melalui program pertukaran bilateral dan exposure internasional secara aktif. Dosen dan mahasiswa difasilitasi dalam program terstruktur nasional untuk menyerap pengalaman kepengajaran terbaik.'
                    : 'The D3 International Business study program is deeply committed to nurturing our students and academic staff with unparalleled international insights through active exchange models, fellowship delegations, and global exposure. We ensure our community actively absorbs leading pedagogical and commercial practices.'}
                </p>
              </div>

              {/* Student Fellowship Sub-section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-base flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-indigo-600" />
                    <a 
                      href="https://drive.google.com/drive/folders/107hammT9jh7kUGMd8Ld56ASu2xkOcz-c" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{isId ? 'Mobilitas & Rekognisi Mahasiswa' : 'Student Mobility & Credit Transfers'}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </a>
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {isId
                      ? 'Delegasi mahasiswa aktif kami secara berkala bersaing secara nasional dan terpilih dalam Indonesian International Student Mobility Awards (IISMA) di Prince of Songkla University, Thailand, serta program pertukaran kredit mahasiswa semesteran ke Management and Science University (MSU) di Malaysia.'
                      : 'Our student delegates regularly pass competitive federal selections for the Indonesian International Student Mobility Awards (IISMA) vocational program at Prince of Songkla University, Thailand, alongside annual comprehensive credit transfers to Management and Science University (MSU) in Malaysia.'}
                  </p>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <span className="text-[10px] font-mono font-extrabold text-indigo-500 block mb-2 tracking-wider">
                      {isId ? 'PARTISIPASI PROGRAM UNGGULAN' : 'HIGHLIGHTED STUDY DELEGATIONS'}
                    </span>
                    <ul className="space-y-2 text-xs text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-indigo-600 shrink-0">•</span>
                        <span>
                          <strong>{isId ? 'Program IISMA Vokasi' : 'IISMA Vocational Awards'}</strong> — Prince of Songkla University, Thailand.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-indigo-600 shrink-0">•</span>
                        <span>
                          <strong>{isId ? 'Program Transfer Kredit' : 'Bilateral Credit Transfers'}</strong> — Management and Science University (MSU), Malaysia.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Outbound Lecturer teaching */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <h4 className="font-bold text-slate-800 text-base flex items-center gap-2">
                    <Compass className="w-5 h-5 text-purple-600" />
                    <span>{isId ? 'Mengajar di Luar Negeri (Outbound Teaching)' : 'Outbound Lecturer Mobility'}</span>
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {isId
                      ? 'Dosen-dosen terbaik PSD3BI FEB UNSOED secara aktif bersinergi sebagai pendidik tamu di tingkat eksternal untuk mengajar langsung di luar negeri (Inbound/Outbound Mobility) guna membuktikan keandalan akademis dosen lokal kami.'
                      : 'Our outstanding faculty members regularly disseminate their scientific expertise in commercial disciplines by traveling and teaching directly in classrooms abroad, solidifying FEB UNSOED’s standard across regional borders.'}
                  </p>

                  <div className="bg-slate-50 rounded-xl p-4">
                    <span className="text-[10px] font-mono font-extrabold text-purple-500 block mb-2 tracking-wider">
                      {isId ? 'UNIVERSITAS TUJUAN DOSEN PSD3BI' : 'OUTBOUND HOSTING INSTITUTIONS'}
                    </span>
                    <ul className="space-y-2 text-xs text-slate-700">
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-purple-600 shrink-0">•</span>
                        <span>
                          <a 
                            href="https://drive.google.com/drive/folders/1h9K7W4bPyl8dXWZtu-KLWp4mA3JN8Ltx" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-purple-600 hover:underline inline-flex items-center gap-1 transition-colors"
                          >
                            <strong>Ho Chi Minh City University of Technology and Education</strong>
                            <ExternalLink className="w-3  h-3 text-slate-400 shrink-0" />
                          </a> — Vietnam.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-purple-600 shrink-0">•</span>
                        <span>
                          <a 
                            href="https://unsoed.ac.id/dosen-feb-unsoed-jadi-visiting-lecturer-di-universiti-utara-malaysia-dan-management-and-science-university/" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-purple-600 hover:underline inline-flex items-center gap-1 transition-colors"
                          >
                            <strong>Universiti Utara Malaysia (UUM)</strong>
                            <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                          </a> — Malaysia.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-purple-600 shrink-0">•</span>
                        <span>
                          <a 
                            href="https://drive.google.com/drive/folders/1h9K7W4bPyl8dXWZtu-KLWp4mA3JN8Ltx" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="hover:text-purple-600 hover:underline inline-flex items-center gap-1 transition-colors"
                          >
                            <strong>Korangi Institute of Science and Technology (KIET University)</strong>
                            <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                          </a> — Pakistan.
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>

              {/* Guest / Visiting Lecturer Sub-section */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
                <h4 className="font-bold text-slate-800 text-lg flex items-center gap-2 border-b border-slate-100 pb-3">
                  <Users className="w-5.5 h-5.5 text-indigo-600" />
                  <span>{isId ? 'Program Kuliah Tamu (Visiting & Guest Lecturer)' : 'International Guest Lecturer Program'}</span>
                </h4>
                
                <p className="text-xs sm:text-sm text-slate-655 max-w-4xl">
                  {isId
                    ? 'Guna meningkatkan transfer keilmuan yang valid dan terkini, kami secara periodik mengundang para akademisi terkemuka dunia untuk menyajikan perkuliahan hibrida langsung berbasis silabus modular internasional di PSD3BI:'
                    : 'To build interactive, top-tier classrooms, we regularly host leading global professors as guest lecturers to teach core economic syllabus models, ensuring direct transfer of up-to-date industry practices:'}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Speaker 1 */}
                  <div className="bg-slate-55 border border-slate-200 rounded-xl p-4 text-left flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded">
                        GUEST LECTURER
                      </span>
                      <h5 className="font-extrabold text-slate-800 text-xs sm:text-sm mt-3">
                        <a 
                          href="https://www.instagram.com/p/DBl1ehYv8v4/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1 transition-colors"
                        >
                          Dr. Sakinah Shukri
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                      </h5>
                      <p className="text-xs text-slate-500 mt-1">Management and Science University (MSU)</p>
                    </div>
                    <span className="text-[11px] font-bold text-indigo-650 mt-4 block">Malaysia</span>
                  </div>

                  {/* Speaker 2 */}
                  <div className="bg-slate-55 border border-slate-200 rounded-xl p-4 text-left flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-purple-50 text-purple-600 rounded">
                        GUEST LECTURER
                      </span>
                      <h5 className="font-extrabold text-slate-800 text-xs sm:text-sm mt-3">
                        <a 
                          href="https://www.instagram.com/p/DDdTnQnTt6P/?img_index=1" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-purple-600 hover:underline inline-flex items-center gap-1 transition-colors"
                        >
                          Prof. Dr. Bulent Esiyok
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                      </h5>
                      <p className="text-xs text-slate-500 mt-1">Istanbul Gelisim University</p>
                    </div>
                    <span className="text-[11px] font-bold text-purple-650 mt-4 block">Turkey</span>
                  </div>

                  {/* Speaker 3 */}
                  <div className="bg-slate-55 border border-slate-200 rounded-xl p-4 text-left flex flex-col justify-between">
                    <div>
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded">
                        GUEST LECTURER
                      </span>
                      <h5 className="font-extrabold text-slate-800 text-xs sm:text-sm mt-3">
                        <a 
                          href="https://drive.google.com/drive/folders/1ciFC69enL2Kqq34vkF7NjlsgS5oEFEww?usp=sharing" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-emerald-600 hover:underline inline-flex items-center gap-1 transition-colors"
                        >
                          Dr. Aidi Ahmi
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                      </h5>
                      <p className="text-xs text-slate-550 mt-1">Universiti Utara Malaysia (UUM)</p>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-650 mt-4 block">Malaysia</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 4: GLOBAL RESEARCH & COMMUNITY SERVICE */}
          {activeTab === 'research' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* Introduction Card */}
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border border-emerald-150 p-6 sm:p-8 rounded-3xl">
                <div className="flex items-center gap-3 mb-3 text-emerald-700">
                  <HeartHandshake className="w-6 h-6" />
                  <h3 className="font-bold font-sans text-sm sm:text-base uppercase tracking-wider">
                    {isId ? 'KOLABORASI TRIDHARMA BERSKALA INTERNASIONAL' : 'JOINT ACADEMIC TRANSLATION & OUTREACH'}
                  </h3>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {isId
                    ? 'Sebagai bagian utuh dari Tridharma Perguruan Tinggi, hilirisasi akademik dan sumbangsih sosial kemasyarakatan yang diampu PSD3BI FEB UNSOED tidak dibatasi sekat wilayah kedaulatan negara. Kami secara konsisten mengedepankan riset kolaboratif antardosen lintas benua dan pemberdayaan sosial inovatif bersama perhimpunan sipil global.'
                    : 'As an integral component of the Tridharma framework, our civic contribution and research translation know no borders. The PSD3BI community is continuously engaged in co-authoring scientific papers with global universities and executing impactful environmental and economic programs in collaboration with world-class non-profits.'}
                </p>
              </div>

              {/* Research & Pengabdian splits */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Joint Research */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 mb-2 text-emerald-600">
                    <FlaskConical className="w-5.5 h-5.5" />
                    <h4 className="font-extrabold text-slate-800 text-base">{isId ? 'Riset Kolaboratif (Joint Research)' : 'Joint Scientific Research'}</h4>
                  </div>
                  
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {isId
                      ? 'Dosen PSD3BI menjalin kolaborasi berkelanjutan dalam merumuskan karya ilmiah bereputasi, studi analisis kebijakan dagang, serta riset ekonomi pedesaan berbasis data makro bersama para peneliti terkemuka dari:'
                      : 'Our publishing tracks are backed by robust, peer-to-peer collaboration with acclaimed international research centers, investigating rural digitization, trade policy modeling, and regional circular economies alongside:'}
                  </p>

                  <div className="divide-y divide-slate-100 mt-2">
                    <div className="py-2.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        <a 
                          href="https://drive.google.com/drive/folders/1h9K7W4bPyl8dXWZtu-KLWp4mA3JN8Ltx" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1 transition-colors"
                        >
                          Universiti Teknologi MARA (UiTM)
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                      </span>
                      <span className="text-slate-400 font-mono text-[10px]">Malaysia</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        <a 
                          href="https://www.tandfonline.com/doi/epdf/10.1080/23311975.2023.2301137?needAccess=true" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1 transition-colors"
                        >
                          Curtin University
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                      </span>
                      <span className="text-slate-400 font-mono text-[10px]">Australia</span>
                    </div>
                    <div className="py-2.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">
                        <a 
                          href="https://drive.google.com/file/d/1BylFxQvsj9OaX9k58YC_u602qD6A7ESx/view?usp=sharing" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1 transition-colors"
                        >
                          University of Victoria
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                      </span>
                      <span className="text-slate-400 font-mono text-[10px]">Canada</span>
                    </div>
                  </div>
                </div>

                {/* International Community Service */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 mb-2 text-indigo-600">
                    <Users className="w-5.5 h-5.5" />
                    <h4 className="font-extrabold text-slate-800 text-base">{isId ? 'Pengabdian Masyarakat Global' : 'International Community Service'}</h4>
                  </div>
                  
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {isId
                      ? 'Sebagai agen perubahan nyata, kami bekerja sama dengan institusi nirlaba dan universitas regional untuk merealisasikan pemberdayaan masyarakat yang berdampak ekologis langsung:'
                      : 'We act as direct catalysts for ecological and socioeconomic empowerment, setting up hands-on conservation and municipal development programs directly alongside global civic groups:'}
                  </p>

                  <ul className="space-y-3.5 mt-2 text-xs">
                    <li className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex gap-2.5">
                      <span className="font-bold text-indigo-600">✓</span>
                      <div>
                        <a 
                          href="https://drive.google.com/file/d/1eWXlbpV4MsCA0ghrLe-TnDQvshVjTld2/view?usp=drive_link" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1 transition-colors animate-fadeIn"
                        >
                          <strong className="font-bold">Rotary Club Asahikawa (Jepang)</strong>
                          <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                        </a>
                        <p className="text-[11px] text-slate-550 mt-0.5">
                          {isId 
                            ? 'Pelaksanaan penanaman 10.000 bibit pohon produktif dan pelepasliaran benih ikan tawar guna mendukung ekosistem ketahanan hayati lokal.'
                            : 'Executed a 10,000-tree planting program and freshwater fish breeding dispersion to secure regional rivers and ecosystem stability.'}
                        </p>
                      </div>
                    </li>
                    <li className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex gap-2.5">
                      <span className="font-bold text-indigo-600">✓</span>
                      <div>
                        <strong>Universiti Malaysia Sarawak (UNIMAS)</strong>
                        <p className="text-[11px] text-slate-550 mt-0.5">
                          {isId 
                            ? 'Penyusunan tata kelola dan pendampingan sosialisasi ekoturisme terapan terpadu berbasis potensi lokal desa wisata.'
                            : 'Nurtured community-based ecotourism models, introducing green tourism management guides for village enterprises.'}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>

              </div>

            </div>
          )}

          {/* TAB 5: INTERNATIONAL CONFERENCES */}
          {activeTab === 'conferences' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* Introduction Card */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50/50 border border-blue-150 p-6 sm:p-8 rounded-3xl">
                <div className="flex items-center gap-3 mb-3 text-blue-700">
                  <Presentation className="w-6 h-6" />
                  <h3 className="font-bold font-sans text-sm sm:text-base uppercase tracking-wider">
                    {isId ? 'DISEMINASI RISET GLOBAL & FORUM DISKUSI' : 'RESEARCH DISSEMINATION & INTELLECTUAL PLATFORMS'}
                  </h3>
                </div>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {isId
                    ? 'FEB UNSOED memegang peran sentral dan aktif sebagai inisiator penyerbukan silang pemikiran ekonomi dengan menyelenggarakan forum diseminasi ilmiah berskala internasional. Kami mempertemukan praktisi kepabeanan, logistik, pengusaha kreatif, dan pemasar global.'
                    : 'Unlocking access to rigorous intellectual debates, FEB UNSOED plays a key role as an international host for research dissemination. By operating world-class conferences, we welcome custom experts, logistics officers, digital traders, and economic policy makers from across continents.'}
                </p>
              </div>

              {/* Main conferences list */}
              <div className="space-y-4">
                <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  <span>{isId ? 'Forum Ilmiah Unggulan & Seminar Rutin' : 'Elite Academic Symposia & Summits'}</span>
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* ICORE */}
                  <div className="bg-white border-l-4 border-[#F6C744] border-t border-r border-b border-slate-200 rounded-r-xl p-5 shadow-sm space-y-2">
                    <span className="text-[9px] font-mono font-bold text-indigo-650 tracking-wider uppercase bg-indigo-50 px-2 py-0.5 rounded">
                      JOINT REGIONAL SEMINAR
                    </span>
                    <h5 className="font-extrabold text-slate-800 text-sm sm:text-base">
                      <a 
                        href="https://drive.google.com/file/d/1_EmtjbICoZSq5nU6Yvq6H8VgcwAm2ylo/view?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                      >
                        ICORE (International Conference on Rural Development and Entrepreneurship)
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 inline-block" />
                      </a>
                    </h5>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {isId
                        ? 'Konferensi tahunan berskala global yang fokus mendiskusikan kedaulatan fiskal rural dan kewirausahaan mikro, diselenggarakan bekerja sama erat dengan Universiti Utara Malaysia (UUM) serta Hebei University (China).'
                        : 'A highly recognized annual summit mapping rural development indexes and micro-enterprise models, co-founded and co-organized with Universiti Utara Malaysia (UUM) and Hebei University (China).'}
                    </p>
                  </div>

                  {/* ISCA */}
                  <div className="bg-white border-l-4 border-indigo-600 border-t border-r border-b border-slate-200 rounded-r-xl p-5 shadow-sm space-y-2">
                    <span className="text-[9px] font-mono font-bold text-indigo-650 tracking-wider uppercase bg-indigo-50 px-2 py-0.5 rounded">
                      ANNUAL SUSTAINABLE FORUM
                    </span>
                    <h5 className="font-extrabold text-slate-800 text-sm sm:text-base">
                      <a 
                        href="https://drive.google.com/file/d/1I4t7KW-ODKYHYDXxoSUKstJFMbyP2CgN/view?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                      >
                        ISCA (International Sustainable and Competitive Advantage)
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 inline-block" />
                      </a>
                    </h5>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {isId
                        ? 'Agenda diskusi panel bergengsi tingkat dunia yang rutin memperdebatkan daya saing korporasi lintas negara berbasis ketaatan ESG (Environmental, Social, Governance) serta logistik maritim hijau.'
                        : 'An elite regional roundtable platform debating transnational corporate strategy, ESG compliance standards, environment protection models, and green maritime shipping routes.'}
                    </p>
                  </div>

                  {/* ICSEMA */}
                  <div className="bg-white border-l-4 border-purple-600 border-t border-r border-b border-slate-200 rounded-r-xl p-5 shadow-sm space-y-2">
                    <span className="text-[9px] font-mono font-bold text-purple-650 tracking-wider uppercase bg-purple-50 px-2 py-0.5 rounded">
                      ACCOUNTING & MANAGEMENT SUMMIT
                    </span>
                    <h5 className="font-extrabold text-slate-800 text-sm sm:text-base">
                      <a 
                        href="https://drive.google.com/file/d/1cArt5b3SeIXKiDVxa9QtJbobS7aU9g8t/view?usp=sharing" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-purple-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                      >
                        ICSEMA (International Conference on Sustainable Economics, Management, and Accounting)
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 inline-block" />
                      </a>
                    </h5>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {isId
                        ? 'Forum rujukan global tahunan yang menyatukan ratusan pemapar paper riset komprehensif dalam disiplin sirkulasi keuangan, audit digital makro, serta tata kelola akuntansi ramah lingkungan.'
                        : 'A premier green-economics symposium gathering hundreds of paper submissions and researchers charting micro-accounting patterns, digital trade models, and corporate tax compliance.'}
                    </p>
                  </div>

                  {/* Diploma International Conference */}
                  <div className="bg-white border-l-4 border-emerald-600 border-t border-r border-b border-slate-200 rounded-r-xl p-5 shadow-sm space-y-2">
                    <span className="text-[9px] font-mono font-bold text-emerald-650 tracking-wider uppercase bg-emerald-50 px-2 py-0.5 rounded">
                      VOCATIONAL DISSEMINATION
                    </span>
                    <h5 className="font-extrabold text-slate-800 text-sm sm:text-base">
                      <a 
                        href="https://drive.google.com/file/d/1aB49H2vrIrj2OKSifCNr_9Xj5JTJ9fc0/view?usp=drive_link" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="hover:text-emerald-600 hover:underline inline-flex items-center gap-1.5 transition-colors"
                      >
                        International Diploma Conference
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0 inline-block" />
                      </a>
                    </h5>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {isId
                        ? 'Wadah seminar khusus berkala bagi mahasiswa vokasi FEB UNSOED guna menyajikan hasil tugas akhir kreatif, rekayasa ekspor-impor terapan, dan publikasi bisnis terapan di hadapan dewan penguji internasional.'
                        : 'A specialized research platform tailored for applied science graduates of FEB UNSOED to defend their product thesis, international billing drafts, and logistics prototypes in front of international reviewers.'}
                    </p>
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
