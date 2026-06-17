import React, { useState, useEffect } from 'react';
import { 
  Landmark, 
  Target, 
  ShieldCheck, 
  Award, 
  ArrowLeft, 
  CheckCircle, 
  History, 
  Eye, 
  Users, 
  Boxes,
  Zap,
  GraduationCap
} from 'lucide-react';

interface AboutPageProps {
  language: 'id' | 'en';
  activeSection: string;
  onBackToHome: () => void;
  onNavigate: (sectionId: string) => void;
}

type TabType = 'history' | 'vision' | 'accreditation';

export default function AboutPage({ 
  language, 
  activeSection, 
  onBackToHome, 
  onNavigate 
}: AboutPageProps) {
  const isId = language === 'id';
  const [activeTab, setActiveTab] = useState<TabType>('history');

  useEffect(() => {
    if (activeSection === 'about-history') {
      setActiveTab('history');
    } else if (activeSection === 'about-vision') {
      setActiveTab('vision');
    } else if (activeSection === 'about-accreditation') {
      setActiveTab('accreditation');
    } else {
      setActiveTab('history');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeSection]);

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    const sectionMapping = `about-${tabId}`;
    onNavigate(sectionMapping);
  };

  const tabsConfig = [
    { 
      id: 'history' as TabType, 
      labelId: 'Sejarah & Profil', 
      labelEn: 'History & Profile', 
      icon: History 
    },
    { 
      id: 'vision' as TabType, 
      labelId: 'Visi, Misi & Tujuan', 
      labelEn: 'Vision & Mission', 
      icon: Target 
    },
    { 
      id: 'accreditation' as TabType, 
      labelId: 'Akreditasi & Reputasi', 
      labelEn: 'Accreditation', 
      icon: ShieldCheck 
    },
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
              FEB UNSOED • GOVERNING IDENTITY
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {isId ? 'Kembali ke Beranda' : 'Back to Home'}
            </span>
          </div>
        </div>

        {/* Hero Jumbotron Section */}
        <div className="relative bg-teal-950 text-white rounded-3xl p-6 sm:p-10 mb-8 overflow-hidden shadow-2xl border border-teal-900">
          {/* Decorative shapes with warm yellow-amber and teal hues */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#F6C744]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative space-y-4 text-left max-w-4xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold rounded-full font-mono uppercase tracking-wider">
              <Landmark className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isId ? 'Tentang Kami' : 'About Us'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight font-sans text-slate-50">
              {isId ? 'Berwawasan Global, Berpijak Lokal' : 'Global Vision, Local Roots'}
            </h1>
            <p className="text-emerald-100/90 text-xs sm:text-sm md:text-base font-normal leading-relaxed">
              {isId 
                ? 'Selami draf profil komprehensif, sejarah panjang, landasan visi misi, capaian mutu unggul terakreditasi internasional, serta lingkungan sarana belajar progresif D3 Bisnis Internasional FEB UNSOED.'
                : 'Explore our legacy of high-fidelity vocational business programs, structural framework, vision 2034, international standards, and technology-rich academic facilities at FEB UNSOED.'}
            </p>
          </div>
        </div>

        {/* Sub Navigation Tabs */}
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

        {/* Dynamic Content Display */}
        <div className="transition-all duration-300">
          
          {/* TAB 1: HISTORY & PROFILE */}
          {activeTab === 'history' && (
            <div className="space-y-8 animate-fadeIn text-left">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-sky-50 border border-sky-150 text-sky-700 text-[10px] font-bold rounded-md font-mono uppercase">
                    {isId ? 'Tonggak Berdirinya Prodi' : 'Inception & Legacy'}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                    {isId ? 'Sejarah & Profil Program Studi' : 'Syllabus History & Study Program Profile'}
                  </h2>
                </div>

                <div className="prose max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-4">
                  <p>
                    {isId ? (
                      <>
                        Program Studi Diploma III Bisnis Internasional (PSD3BI) FEB UNSOED secara resmi dibuka pada <strong>tahun akademik 2001/2002</strong> berdasarkan <strong>Surat Keputusan Direktur Jenderal Pendidikan Tinggi Nomor 1851/D/T/2001</strong>. Berdirinya prodi ini didasarkan atas komitmen tinggi institusi untuk merespons dinamika perekonomian global dan pesatnya digitalisasi niaga dari hulu ke hilir.
                      </>
                    ) : (
                      <>
                        The Jenderal Soedirman University Diploma III Program in International Business was formally established starting in the <strong>academic year of 2001/2002</strong> under the authority of the <strong>Director General of Higher Education (DIKTI) Decree No. 1851/D/T/2001</strong>.
                      </>
                    )}
                  </p>
                  
                  <p>
                    {isId ? (
                      <>
                        Kurikulum program studi ini <strong>dirancang khusus untuk menghasilkan lulusan vokasi terampil</strong> yang siap diterjunkan langsung di garis depan <strong>praktik bisnis internasional, tata niaga perdagangan global, kepabeanan ekspor-impor, serta kemampuan negosiasi dan komunikasi lintas budaya</strong> yang andal.
                      </>
                    ) : (
                      <>
                        Our comprehensive practical curriculum is <strong>carefully calibrated to forge job-ready vocational graduates</strong> with high competency in <strong>applied international business operations, commercial global trade layouts, customs clearances, logistics management, and advanced cross-cultural communications</strong>.
                      </>
                    )}
                  </p>

                  <div className="my-6 p-4 sm:p-6 bg-amber-50/50 border border-amber-200 rounded-2xl flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <div className="p-3 bg-[#F6C744]/20 text-[#8F6A00] rounded-xl font-bold text-center shrink-0 min-w-[70px]">
                      <span className="block text-[10px] font-mono leading-none font-bold text-slate-500 uppercase">{isId ? 'TAHUN' : 'YEAR'}</span>
                      <span className="block text-lg font-extrabold mt-1 font-sans">2006</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                        {isId ? 'Inisiasi Penyelenggaraan Kelas Internasional' : 'Inauguration of International Classes'}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1">
                        {isId ? (
                          <>
                            Pada <strong>tahun akademik 2006/2007</strong>, prodi mempertebal komparasi globalnya melalui penyelenggaraan kelas internasional yang berorientasi global murni, yang disahkan melalui <strong>SK Rektor UNSOED Nomor 205/J23/KP/2006</strong>. Langkah strategis ini memperluas portofolio mobilitas mahasiswa bekerjasama dengan kampus elite dunia.
                          </>
                        ) : (
                          <>
                            During the <strong>academic year of 2006/2007</strong>, the department expanded its worldview by introducing custom International Classes, structured under <strong>UNSOED Rector Decree No. 205/J23/KP/2006</strong>.
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs sm:text-sm font-bold text-slate-800">{isId ? 'Lebih dari 20 Tahun Pengalaman' : '20+ Years Educational Legacy'}</span>
                      <span className="block text-xs text-slate-500">{isId ? 'Mencetak profesional ekspor impor siap kerja.' : 'Incubating ready-to-hire customs specialists.'}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs sm:text-sm font-bold text-slate-800">{isId ? 'Adaptasi Multi Budaya Nyata' : 'Real-world Cultural Integration'}</span>
                      <span className="block text-xs text-slate-500">{isId ? 'Bimbingan intensif korespondensi bisnis global' : 'Bilingual trade models and foreign correspondence'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VISION & MISSION */}
          {activeTab === 'vision' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* Dual block layout: Vision and Mission */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                
                {/* Vision (verbatim requirement) */}
                <div className="bg-[#1b2b2b] text-white p-6 sm:p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden border border-teal-900 shadow-lg">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-[#F6C744]/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="space-y-4 relative z-10">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-bold rounded-full font-mono uppercase">
                      <Eye className="w-3.5 h-3.5 text-amber-400" />
                      <span>{isId ? 'Visi Terbuka Verbatim 2034' : 'Verbatim Vision 2034'}</span>
                    </div>
                    
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-50">
                      {isId ? 'Visi Program Studi' : 'Program Study Vision'}
                    </h3>

                    <blockquote className="text-sm sm:text-base md:text-lg font-medium leading-relaxed italic text-teal-50 border-l-2 border-[#F6C744] pl-4 py-1">
                      {isId ? (
                        '"Pada tahun 2034 menjadi program yang diakui dunia dalam kualitas pendidikan, proses penyelenggaraan, dan mampu menciptakan lulusan yang memiliki kompetensi aplikasi bisnis dan bahasa asing yang mampu memberdayakan potensi daerah."'
                      ) : (
                        '"By the year 2034, to be a globally recognized program in the quality of education and administrative delivery, capable of producing graduates possessing international business applications and foreign language competencies to empower regional potential."'
                      )}
                    </blockquote>
                  </div>

                  <div className="pt-6 mt-6 border-t border-teal-900 text-xs text-emerald-300/80 font-mono">
                    {isId ? '• Target Realisasi: Rentang Waktu 2034' : '• Target Realisation Roadmap: 2034 Horizon'}
                  </div>
                </div>

                {/* Mission (verbatim requirement) */}
                <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-xs">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 border border-teal-150 text-teal-800 text-[10px] font-bold rounded-full font-mono uppercase">
                      <Target className="w-3.5 h-3.5 text-teal-600" />
                      <span>{isId ? 'Misi Resmi Verbatim' : 'Verbatim Mission Statement'}</span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-slate-800">
                      {isId ? 'Misi Program Studi' : 'Program Strategic Missions'}
                    </h3>

                    <div className="text-slate-600 text-xs sm:text-sm leading-relaxed border-l-2 border-emerald-500 pl-4 py-1 font-medium">
                      {isId ? (
                        '"Menyelenggarakan pendidikan vokasi berstandar internasional yang berorientasi pada penguasaan aplikasi bisnis global, etika profesional, kompetensi digital, dan komunikasi lintas budaya guna memberdayakan potensi daerah serta menghasilkan lulusan berdaya saing global."'
                      ) : (
                        '"To organize international-standard vocational education oriented towards mastery of global business applications, professional ethics, digital competency, and cross-cultural communication in order to empower regional potential and yield graduates with global competitiveness."'
                      )}
                    </div>
                  </div>

                  <div className="pt-4 mt-4 text-[10.5px] text-slate-400 font-bold font-mono uppercase tracking-wider">
                    {isId ? '• Komitmen Akademik Terintegrasi' : '• Academic Commitment to Local Agribusiness'}
                  </div>
                </div>

              </div>

              {/* Program Objectives Section */}
              <div className="bg-white border border-slate-200 p-6 sm:p-8 rounded-3xl space-y-6">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-indigo-600 shrink-0" />
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    {isId ? 'Tujuan Strategis Program Studi (Objectives)' : 'Primary Strategic Program Objectives'}
                  </h3>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {isId 
                    ? 'Bertolak dari visi dan misi mulia di atas, prodi merangkum 3 garis tujuan taktis sebagai parameter keberhasilan:' 
                    : 'Governed by our vision and mission, we translate our core academic directives into three transparent action points:'}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  {/* Goal 1 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 font-bold flex items-center justify-center font-mono text-xs">
                      1
                    </div>
                    <h4 className="font-bold text-slate-800 text-xs sm:text-sm">
                      {isId ? 'Lulusan Profesional Adaptif' : 'Adaptive Professionals'}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {isId 
                        ? 'Menghasilkan lulusan yang adaptif, beretika luhur, dan piawai dlm mengoperasikan fungsional sistem bisnis ekspor impor modern.'
                        : 'Graduating responsive experts holding recognized custom brokers credentials ready to join international boards.'}
                    </p>
                  </div>

                  {/* Goal 2 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center font-mono text-xs">
                      2
                    </div>
                    <h4 className="font-bold text-slate-800 text-xs sm:text-sm">
                      {isId ? 'Riset Terapan Bisnis' : 'Applied Business Research'}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {isId 
                        ? 'Menghasilkan karya riset terapan inovatif di bidang tata bisnis internasional yang memberikan sumbangsih industri nyata.'
                        : 'Producing practical applied studies focused on micro-export operations and customs policy simulations.'}
                    </p>
                  </div>

                  {/* Goal 3 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-3">
                    <div className="w-8 h-8 rounded-lg bg-[#F6C744]/25 text-slate-700 font-bold flex items-center justify-center font-mono text-xs">
                      3
                    </div>
                    <h4 className="font-bold text-slate-800 text-xs sm:text-sm">
                      {isId ? 'Pemberdayaan Ekonomi Lokal' : 'Regional Empowerment'}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {isId 
                        ? 'Melaksanakan program pengabdian kepada masyarakat yang fokus mementori UMKM / komoditas agro menuju akses pasar internasional.'
                        : 'Initiating structured workshops to mentor regional small enterprises and farm producers into global buyer chains.'}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: ACCREDITATION & GLOBAL REPUTATION */}
          {activeTab === 'accreditation' && (
            <div className="space-y-8 animate-fadeIn text-left">
              
              {/* National and International Accreditations */}
              <div className="bg-gradient-to-tr from-teal-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-teal-900 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative max-w-4xl space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 text-[#F6C744] text-[10px] font-bold rounded-lg font-mono uppercase tracking-widest">
                    <Award className="w-3.5 h-3.5 text-[#F6C744]" />
                    <span>{isId ? 'JAMINAN MUTU AKADEMIK TERTINGGI' : 'ACADEMIC EXCELLENCE GUARANTEED'}</span>
                  </div>

                  <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                    {isId ? 'Akreditasi Unggul & Reputasi Global Terpercaya' : 'Excellent Accreditation & Trusted Global Reputations'}
                  </h2>

                  <p className="text-teal-100/90 text-xs sm:text-sm leading-relaxed">
                    {isId 
                      ? 'Mutu penyelenggaraan akademis kami didukung penuh oleh status kualifikasi nasional terbaik serta keanggotaan formal di jejaring akreditasi bisnis ternama lintas negara.'
                      : 'Our academic delivery is backed by premier domestic rankings and authoritative transnational accreditations, ensuring world-class business education.'}
                  </p>
                </div>
              </div>

              {/* Detail cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Card 1: BAN-PT UNGGUL */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-2xs">
                  <div className="space-y-3">
                    <div className="inline-block px-2 py-0.5 bg-emerald-50 border border-emerald-150 text-emerald-700 text-[10px] font-bold font-mono rounded-md">
                      {isId ? 'NASIONAL (BAN-PT / LAMEMBA)' : 'DOMESTIC BOARD'}
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                      {isId ? 'Peringkat Terakreditasi "Unggul"' : '"Unggul" Excellent Grade'}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {isId 
                        ? 'Mencerminkan performa tata kelola terbaik dan kontribusi kurikulum berdaya tinggi berdasarkan Surat Keputusan BAN-PT/LAMEMBA Nomor '
                        : 'Signifies the peak level of academic output under BAN-PT/LAMEMBA Decree No. '}
                      <strong>10010/SK/BAN-PT/Ak.KP/D3/11/2023</strong>.
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 text-[10px] font-mono text-emerald-600 font-bold">
                    ★ {isId ? 'Kualifikasi: UNGGUL' : 'Rank Status: EXCELLENT'}
                  </div>
                </div>

                {/* Card 2: FIBAA International */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-2xs">
                  <div className="space-y-3">
                    <div className="inline-block px-2 py-0.5 bg-sky-50 border border-sky-150 text-sky-700 text-[10px] font-bold font-mono rounded-md">
                      {isId ? 'INTERNASIONAL (FIBAA)' : 'TRANSNATIONAL ACCREDITATION'}
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                      {isId ? 'Akreditasi Internasional FIBAA 2024' : 'FIBAA International Acc. 2024'}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {isId 
                        ? 'Mutu kurikulum vokasional terapan dan tata kelola global prodi diakui resmi secara penuh melalui perolehan sertifikasi akreditasi dari lembaga penjaminan mutu internasional FIBAA pada tahun 2024.'
                        : 'Our vocational curriculum and internationalization are certified under international validation from Foundation for International Business Administration Accreditation (FIBAA) in 2024.'}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 text-[10px] font-mono text-sky-600 font-bold">
                    ✔ {isId ? 'Akreditasi Penuh FIBAA' : 'FIBAA Certified'}
                  </div>
                </div>

                {/* Card 3: AACSB & ABEST21 */}
                <div className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col justify-between shadow-2xs">
                  <div className="space-y-3">
                    <div className="inline-block px-2 py-0.5 bg-indigo-50 border border-indigo-150 text-indigo-700 text-[10px] font-bold font-mono rounded-md">
                      {isId ? 'KEANGGOTAAN MITRA KANCAH DUNIA' : 'GLOBAL NETWORKS'}
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                      {isId ? 'Anggota AACSB & ABEST21' : 'AACSB & ABEST21 Members'}
                    </h4>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {isId 
                        ? 'FEB UNSOED merupakan bagian tak terpisahkan dari lembaga penilai sekolah bisnis bergengsi internasional terkemuka seperti AACSB (Amerika Serikat) dan ABEST21 (Asia).'
                        : 'Faculty of Economics and Business UNSOED is actively affiliated as a recognized member of international business associations AACSB and ABEST21.'}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 text-[10px] font-mono text-indigo-600 font-bold">
                    🗐 {isId ? 'Jejaring Bisnis Global' : 'Affiliation Networks'}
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
