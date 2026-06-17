import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  CheckCircle, 
  Tv, 
  Wifi, 
  Wind, 
  Monitor, 
  School,
  Building2,
  Globe2,
  BookOpen,
  Fingerprint,
  FileText,
  Dribbble,
  Shield,
  Heart,
  Accessibility,
  Database,
  Search,
  ChevronRight,
  GraduationCap,
  Compass,
  RotateCcw,
  Landmark,
  MonitorSmartphone,
  Trophy,
  Eye
} from 'lucide-react';

interface FacilitiesPageProps {
  language: 'id' | 'en';
  activeSection: string;
  onBackToHome: () => void;
  onNavigate: (sectionId: string) => void;
}

type TabType = 'classroom' | 'labs' | 'digital' | 'student' | 'virtual-tour';

export default function FacilitiesPage({ 
  language, 
  activeSection, 
  onBackToHome, 
  onNavigate 
}: FacilitiesPageProps) {
  const isId = language === 'id';
  const [activeTab, setActiveTab] = useState<TabType>('classroom');

  // Virtual Tour States and Data
  const [searchQuery, setSearchQuery] = useState('');
  const [activeBuildingIndex, setActiveBuildingIndex] = useState(11); // Default to outdoor area (index 11)

  const buildings = [
    { id: 'gedung-a', titleId: 'Gedung A', titleEn: 'Building A', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-a/index.html?s=90,-2.423076923076922,94.49999999999999,2247010,QkywRJlF7PvVeelpm6r7Yw87GN0FHc', descId: 'Pusat pelayanan akademik FEB dan ruang pimpinan.', descEn: 'Academic services and deans executive office.' },
    { id: 'gedung-b', titleId: 'Gedung B', titleEn: 'Building B', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-b/index.html?s=95,1.4615384615384615,108.15384615384615,2246995,pSgB4hDukZmLhQBK8GsMUYIGL8HV3i', descId: 'Ruang kelas teori dan perpustakaan vokasional.', descEn: 'Theory lecture halls and vocational library.' },
    { id: 'gedung-c', titleId: 'Gedung C', titleEn: 'Building C', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-c/index.html?s=89,0,0,2246972,QeLbdw1pw8QoVvt4AMFi2VjLj2c4r6', descId: 'Gedung kuliah bersama dilengkapi ruang himpunan.', descEn: 'Lecture halls and student union workspaces.' },
    { id: 'gedung-d', titleId: 'Gedung D', titleEn: 'Building D', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-d/index.html?s=90,0,0,2246922,OdtVSlRb80eQeAmozeAthvTTf9kjkx', descId: 'Fasilitas pembelajaran Program Doktor dan Pascasarjana.', descEn: 'Doctoral and postgraduate study centers.' },
    { id: 'gedung-f', titleId: 'Gedung F', titleEn: 'Building F', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-f/index.html?s=92,-6.686538461538461,84.15192307692308,2247065,67BAkNqbnX2dFPdnNo2rd0tBm1W9Mt', descId: 'Ruang kuliah dengan proyektor multimedia interaktif.', descEn: 'Lecture workspace with visual smart screen systems.' },
    { id: 'gedung-g', titleId: 'Gedung G', titleEn: 'Building G', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-g/index.html?s=90,6.75,122.65384615384613,2244886,kqEPtov4dt1RiS4JS1O0wbgmOSalv3', descId: 'Laboratorium komputer & pusat aktivitas kemahasiswaan.', descEn: 'Computer labs & active student society hubs.' },
    { id: 'gedung-mm', titleId: 'Gedung MM', titleEn: 'Building MM', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-mm/index.html?s=90,0,0,2244878,Lwgl020VLIrhYQtTKJV4oSNJA8wjow', descId: 'Gedung khusus Magister Manajemen FEB UNSOED.', descEn: 'Exclusive Master of Management sector campus.' },
    { id: 'gedung-lab', titleId: 'Gedung Lab', titleEn: 'Building Lab', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-lab/index.html?s=90,0,0,2247182,nsJdVwmhPygvIXtuczDQawJ0D8eGK1', descId: 'Laboratorium simulasi bisnis internasional dan ekspor impor.', descEn: 'International business trade & custom simulation lab.' },
    { id: 'perpustakaan', titleId: 'Perpustakaan', titleEn: 'Library', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-perpustakaan/index.html?s=90,0,183,2244853,5NwFxB70cS2xgoPzs6ywqUvPlrEgP4', descId: 'Perpustakaan utama rujukan literatur bisnis internasional.', descEn: 'Main references repository & trade library.' },
    { id: 'gedung-roediro', titleId: 'Gedung Roediro', titleEn: 'Roediro Building', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-roediro/index.html?s=90,1.5576923076923077,221.88461538461536,2247516,Nf75JLU3KAMSRDqriFarW58ADfVTTK', descId: 'Auditorium utama tempat seminar internasional & yudisium.', descEn: 'Primary grand assembly hall and global seminars.' },
    { id: 'gedung-ukm', titleId: 'Gedung UKM', titleEn: 'Building UKM', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-gedung-ukm/index.html?s=95,-5.298076923076923,201.69230769230768,2247503,EpytI5QtQupxAg0jQJ2xzyLANt3R6Q', descId: 'Sekretariat minat-bakat siswa serta unit kegiatan bersama.', descEn: 'Student extracurricular and activities headquarters.' },
    { id: 'outdoor-area', titleId: 'Outdoor Area', titleEn: 'Outdoor Area', url: 'https://tour.feb.unsoed.ac.id/360-unsoed-feb-outdoor-area/index.html?s=90,0,5,2244745,4zSevO0AtvJIC2tW9mvv0jgGVyVnig', descId: 'Rindangnya halaman luar kampus menunjang diskusi terbuka.', descEn: 'Lush green landscapes fueling dynamic open forums.' },
  ];

  const filteredBuildings = buildings.filter(building => {
    const textId = building.titleId.toLowerCase();
    const textEn = building.titleEn.toLowerCase();
    const descId = building.descId.toLowerCase();
    const descEn = building.descEn.toLowerCase();
    const query = searchQuery.toLowerCase();
    return textId.includes(query) || textEn.includes(query) || descId.includes(query) || descEn.includes(query);
  });

  const activeBuilding = buildings[activeBuildingIndex];

  useEffect(() => {
    if (activeSection === 'facilities-classroom') {
      setActiveTab('classroom');
    } else if (activeSection === 'facilities-labs') {
      setActiveTab('labs');
    } else if (activeSection === 'facilities-digital') {
      setActiveTab('digital');
    } else if (activeSection === 'facilities-student') {
      setActiveTab('student');
    } else if (activeSection === 'facilities-virtual-tour' || activeSection === 'virtual-tour') {
      setActiveTab('virtual-tour');
    } else {
      setActiveTab('classroom');
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeSection]);

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    const sectionMapping = `facilities-${tabId}`;
    onNavigate(sectionMapping);
  };

  const tabsConfig = [
    { 
      id: 'classroom' as TabType, 
      labelId: 'Ruang Kelas & Infrastruktur', 
      labelEn: 'Classrooms & Spaces', 
      icon: School 
    },
    { 
      id: 'labs' as TabType, 
      labelId: 'Laboratorium & Praktik', 
      labelEn: 'Vocational Labs', 
      icon: Building2 
    },
    { 
      id: 'digital' as TabType, 
      labelId: 'Ekosistem & Perpustakaan', 
      labelEn: 'Digital & Library', 
      icon: Globe2 
    },
    { 
      id: 'student' as TabType, 
      labelId: 'Fasilitas & Kampus Inklusif', 
      labelEn: 'Student Life & Inclusion', 
      icon: Accessibility 
    },
    { 
      id: 'virtual-tour' as TabType, 
      labelId: 'Virtual Tour 360', 
      labelEn: 'Virtual Tour 360', 
      icon: Compass 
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
              FEB UNSOED • INFRASTRUCTURE & ECOSYSTEM
            </span>
            <span className="text-xs font-semibold text-slate-500">
              {isId ? 'Kembali ke Beranda' : 'Back to Home'}
            </span>
          </div>
        </div>

        {/* Hero Jumbotron Section */}
        <div className="relative bg-gradient-to-br from-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 mb-8 overflow-hidden shadow-2xl border border-indigo-900/60">
          {/* Decorative shapes with cool indigo, cyan and violet tints */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative space-y-4 text-left max-w-4xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 text-indigo-305 text-[10px] font-bold rounded-full font-mono uppercase tracking-wider">
              <School className="w-3.5 h-3.5 text-indigo-450" />
              <span>{isId ? 'Fasilitas Kampus' : 'Campus Infrastructure'}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight tracking-tight font-sans text-slate-50">
              {isId ? 'Sarana Belajar Terintegrasi & Berstandar Global' : 'State-of-the-Art Global Academic Infrastructure'}
            </h1>
            <p className="text-indigo-100/90 text-xs sm:text-sm md:text-base font-normal leading-relaxed">
              {isId 
                ? 'Dukung akselerasi akademik Anda dengan 25 ruang kelas modern, lab simulasi ekspor-impor eksklusif, infrastruktur digital mutakhir, serta lingkungan inklusif ramah difabel di Fakultas Ekonomi dan Bisnis UNSOED.'
                : 'Accelerate your global competence with 25 hi-tech teaching spaces, custom shipping simulation suites, robust digital systems, and fully inclusive sports setups at FEB UNSOED.'}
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
                className={`flex items-center gap-2 px-4 py-2.5 rounded-[20px] text-xs transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? 'bg-white border-slate-200 text-slate-900 font-bold shadow-sm scale-[1.01]'
                    : 'bg-transparent border-transparent text-[#6C6F93] hover:text-slate-800 hover:bg-white/40'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-slate-950 font-bold' : 'text-[#6C6F93]'}`} />
                <span className={`text-xs tracking-wide font-semibold ${isActive ? 'text-slate-950 font-bold' : 'text-[#6C6F93]'}`}>
                  {isId ? tab.labelId : tab.labelEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Content Display */}
        <div className="transition-all duration-300">
          
          {/* TAB 1: CLASSROOMS & PRIMARY SPACES */}
          {activeTab === 'classroom' && (
            <div className="space-y-8 animate-fadeIn text-left">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-3">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-indigo-50 border border-indigo-150 text-indigo-700 text-[10px] font-bold rounded-md font-mono uppercase">
                        {isId ? 'Ruang Perkuliahan Representatif' : 'Classroom Layouts'}
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                        {isId ? 'Ruang Kelas & Infrastruktur Akademik' : 'Classrooms & Academic Spaces'}
                      </h2>
                    </div>

                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {isId ? (
                        <>
                          Penyelenggaraan proses pembelajaran Diploma III Bisnis Internasional didukung oleh ketersediaan <strong>25 ruang kelas memadai</strong> yang tersebar di wilayah strategis FEB UNSOED. Di antaranya, perkuliahan rutin prodi ini dialokasikan pada <strong>Gedung G Program Internasional</strong>, sebuah infrastruktur eksklusif yang dirancang khusus untuk memfasilitasi komunikasi lintas budaya dan pengajaran dwi-bahasa yang dinamis.
                        </>
                      ) : (
                        <>
                          The delivery of our International Business program is facilitated by <strong>25 fully functional classrooms</strong> across the FEB UNSOED campus. Most notably, standard classes are centered in the representative <strong>International Program G Building</strong>, an elite establishment tailored for cross-cultural bilingual dialog.
                        </>
                      )}
                    </p>

                    <div className="p-4 bg-slate-50 border border-slate-150 rounded-2xl">
                      <h4 className="font-bold text-slate-800 text-sm mb-3">
                        {isId ? 'Standar Kelengkapan Setiap Ruang Kelas:' : 'Standard Conveniences in Every Classroom:'}
                      </h4>
                      <div className="grid grid-cols-2 gap-3.5">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Wind className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700">{isId ? 'Pendingin Udara (AC)' : 'Air Conditioning (AC)'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Wifi className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700">{isId ? 'Wireless Wi-Fi Kencang' : 'High-Speed Wi-Fi'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Tv className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700">{isId ? 'Proyektor LCD Modern' : 'High-Res LCD Projector'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <Monitor className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-semibold text-slate-700">{isId ? 'Papan Tulis & Audio visual' : 'Whiteboard & Audio System'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column Visual/Promo Detail */}
                  <div className="lg:col-span-5 bg-gradient-to-tr from-indigo-950 to-slate-900 border border-indigo-900 text-white rounded-2xl p-6 flex flex-col justify-between shadow-md relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="space-y-4">
                      <GraduationCap className="w-10 h-10 text-emerald-400" />
                      <h3 className="font-bold text-base sm:text-lg text-slate-100">
                        {isId ? 'Kombinasi Teori & Vokasi' : 'Interplay of Theory & Practice'}
                      </h3>
                      <p className="text-xs text-indigo-150/90 leading-relaxed text-left">
                        {isId 
                          ? 'Tata ruang kelas kami dirancang fleksibel untuk mendukung pengerjaan tugas kelompok, presentasi simulasi bursa internasional, serta proses mentoring eksklusif bersama praktisi ekspor impor secara berkala.'
                          : 'Our classrooms are designed with high layouts flexibility to facilitate collaborative tasks, custom presentations, and interactive webinars with certified export consultants.'}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-indigo-900/80 text-[10px] font-mono text-emerald-300 uppercase tracking-wider font-bold">
                      {isId ? '✔ Kapasitas Nyaman Terstandar' : '✔ Standardised Ergonomic Furniture'}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: SPECIALIZED LABS */}
          {activeTab === 'labs' && (
            <div className="space-y-8 animate-fadeIn text-left">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 border border-emerald-150 text-emerald-700 text-[10px] font-bold rounded-md font-mono uppercase">
                    {isId ? 'Pembelajaran Vokasional Aplikatif' : 'Practical-Based Ecosystem'}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                    {isId ? 'Laboratorium Terpadu & Pusat Praktik Vokasi' : 'Integrated Laboratories & Vocational Practice Center'}
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed max-w-4xl">
                    {isId 
                      ? 'Salah satu kelebihan utama PSD3BI FEB UNSOED adalah ketersediaan Gedung Laboratorium Terpadu yang megah, nyaman, dan dirancang khusus untuk mewadahi model pembelajaran praktis (practical-based learning/vokasi) berdaya saing global.'
                      : 'The pinnacle of our vocational capabilities lies in the Faculty’s majestic Integrated Laboratory Building, engineered specifically to host mock operational units and trade simulations.'}
                  </p>
                </div>

                {/* Grid of Laboratories */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                  
                  {/* Lab 1 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                        1
                      </div>
                      <h4 className="font-extrabold text-[#252528] text-sm sm:text-base">
                        {isId ? 'Laboratorium Ekspor Impor' : 'Export & Import Lab'}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed text-left">
                        {isId 
                          ? 'Didedikasikan untuk mementori kepialangan dokumen pabean, simulasi platform kepabeanan (PPJK), negosiasi perdagangan, dan logistik internasional.'
                          : 'Teaches mock custom declarations, freight forwarding templates, and cargo distribution policies.'}
                      </p>
                    </div>
                  </div>

                  {/* Lab 2 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                        2
                      </div>
                      <h4 className="font-extrabold text-[#252528] text-sm sm:text-base">
                        {isId ? 'Galeri Investasi BEI' : 'BEI Investment Gallery'}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed text-left">
                        {isId 
                          ? 'Bekerjasama langsung dengan Bursa Efek Indonesia (BEI) dilengkapi real-time billing terminal simulasi trading bagi kenyamanan analisis pasar finansial.'
                          : 'Equipped with real trading terminals and analytics systems in direct partnership with Indonesia Stock Exchange.'}
                      </p>
                    </div>
                  </div>

                  {/* Lab 3 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                        3
                      </div>
                      <h4 className="font-extrabold text-[#252528] text-sm sm:text-base">
                        {isId ? 'Lab Multimedia & E-Marketing' : 'Multimedia & E-Marketing Lab'}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed text-left">
                        {isId 
                          ? 'Fokus pada teknik pemasaran elektronik komprehensif, desain grafis penawaran niaga ekspor, dsb.'
                          : 'Provides complete software suites for visual designing, digital trade offers and commercial editing.'}
                      </p>
                    </div>
                  </div>

                  {/* Lab 4 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                        4
                      </div>
                      <h4 className="font-extrabold text-[#252528] text-sm sm:text-base">
                        {isId ? 'Laboratorium Digital Marketing' : 'Digital Marketing Lab'}
                      </h4>
                      <p className="text-slate-505 text-xs leading-relaxed text-left">
                        {isId 
                          ? 'Simulasi pengiklanan berbayar, SEO (Search Engine Optimization), periklanan digital taktis b2b.'
                          : 'Dedicated to teaching search engine optimization, b2b commercial campaigns, and paid ads.'}
                      </p>
                    </div>
                  </div>

                  {/* Lab 5 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                        5
                      </div>
                      <h4 className="font-extrabold text-[#252528] text-sm sm:text-base">
                        {isId ? 'Laboratorium Komputer' : 'Computer Lab'}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed text-left">
                        {isId 
                          ? 'Mendukung pengolahan spreadsheet komputasi canggih untuk keuangan ekspor, logistik laut, dan asuransi.'
                          : 'Empowers statistical formulations, spreadsheets handling, sea cargo insurance calculations.'}
                      </p>
                    </div>
                  </div>

                  {/* Lab 6 */}
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                        6
                      </div>
                      <h4 className="font-extrabold text-[#252528] text-sm sm:text-base">
                        {isId ? 'Perbankan, Properti & Bahasa' : 'Banking, Property & Language'}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed text-left">
                        {isId 
                          ? 'Fasilitas praktik transaksi L/C, korespondensi diplomatik bisnis, TOEFL/TOEIC, dan simulasi pendanaan.'
                          : 'Enables real letter-of-credit drills, business translations, billing simulations, and TOEFL testing.'}
                      </p>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* TAB 3: DIGITAL ECOSYSTEM & LIBRARY */}
          {activeTab === 'digital' && (
            <div className="space-y-8 animate-fadeIn text-left">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                  
                  {/* Left Column Digital Platforms */}
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-indigo-50 border border-indigo-150 text-indigo-700 text-[10px] font-bold rounded-md font-mono uppercase">
                        Virtual Learning Environments
                      </div>
                      <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                        {isId ? 'Ekosistem Digital & Absensi Face-Print' : 'Digital Learning Ecosystem & Face-Prints'}
                      </h2>
                    </div>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-left font-normal">
                      {isId 
                        ? 'PSD3BI UNSOED memprakarsai penyelenggaraan kuliah modern nir-kertas (paperless) melalui penyediaan asisten virtual pendidikan digital dan absensi biometrik tercanggih:'
                        : 'We streamline our administrative tasks through various secure systems that maintain paperless goals and enforce punctuality:'}
                    </p>

                    <div className="space-y-4">
                      {/* LMS */}
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex gap-3.5 items-start">
                        <Monitor className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-xs sm:text-sm font-extrabold text-slate-800">eLDirU (Elearning Soedirman University)</span>
                          <span className="block text-xs text-slate-500 leading-relaxed mt-1">
                            {isId 
                              ? 'Portal Kuliah online satu atap untuk mengunduh studi kasus impor, mengumpulkan rancangan bisnis, dan forum diskusi dwi-bahasa.' 
                              : 'Unified virtual class portal housing digital cases, project dropboxes, and multi-language forums.'}
                          </span>
                        </div>
                      </div>

                      {/* SIA & Teraversa */}
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex gap-3.5 items-start">
                        <Database className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5 text-[#252528]" />
                        <div>
                          <span className="block text-xs sm:text-sm font-extrabold text-slate-800">SIA & Teraversa</span>
                          <span className="block text-xs text-slate-500 leading-relaxed mt-1">
                            {isId 
                              ? 'Sistem pendaftaran studi (KRS) andal serta monitoring perkuliahan dwi-bahasa terpadu secara end-to-end.' 
                              : 'Academic dashboard managing class admissions, marks reports, and integrated curriculum tracks.'}
                          </span>
                        </div>
                      </div>

                      {/* Face print */}
                      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex gap-3.5 items-start">
                        <Fingerprint className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-xs sm:text-sm font-extrabold text-slate-800">Face Print Biometrics</span>
                          <span className="block text-xs text-slate-505 leading-relaxed mt-1">
                            {isId 
                              ? 'Teknologi presensi cerdas pendeteksi kontur wajah mahasiswa secara instan dan aman guna menekan penyalahgunaan kehadiran.' 
                              : 'High-security biometrics checkpoints eliminating proxies and streamlining attendance validation.'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column Cyber-Library with Secure gate */}
                  <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden h-full border border-slate-800">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="space-y-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 border border-white/20 text-[#F6C744] text-[10px] font-bold rounded-lg font-mono uppercase tracking-widest">
                        <BookOpen className="w-3.5 h-3.5 text-[#F6C744]" />
                        <span>{isId ? 'PERPUSTAKAAN DIGITAL GLOBAL' : 'SIA SECURITY LIBRARY GATE'}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-50">
                        {isId ? 'Perpustakaan Digital FEB & Akses Jurnal Bereputasi' : 'Digital Library Hub & Global Subscriptions'}
                      </h3>

                      <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-normal text-left">
                        {isId ? (
                          <>
                            Mahasiswa PSD3BI memiliki akses istimewa penuh ke <strong>Perpustakaan Digital kontemporer</strong> yang diamankan khusus dengan <strong>security gate otomatis</strong> dan pemindaian <strong>finger scan biometrik</strong>. Di dalamnya, kami menggratiskan akses tanpa batas ke wadah referensi ilmiah dunia:
                          </>
                        ) : (
                          <>
                            Students gain instant full entrance to the campus <strong>Digital Library suites</strong> guarded with automated <strong>electronic security gates</strong> and <strong>biometric fingerprint scanners</strong>. Access premium databases:
                          </>
                        )}
                      </p>

                      <div className="space-y-2 pt-2 text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-slate-300"><strong>Jurnal Internasional:</strong> Scopus, Ebscohost, & Proquest.</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-slate-300"><strong>Alat Analisis/Riset:</strong> SmartPLS, SPSS, AMOS.</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span className="text-slate-300"><strong>Aplikasi Penulisan:</strong> Turnitin & Grammarly Premium.</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-550 font-mono text-left">
                      {isId ? '• Keamanan data terenkripsi dan ramah privasi.' : '• Biometric systems protect user privacy encryption.'}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* TAB 4: STUDENT LIFE, SPORTS & BARRIER-FREE CAMPUS */}
          {activeTab === 'student' && (
            <div className="space-y-8 animate-fadeIn text-left">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-8">
                
                {/* Visual Intro explaining disability adaptation and safety */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center border-b border-slate-100 pb-8">
                  <div className="space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-teal-50 border border-teal-150 text-teal-850 text-[10px] font-bold rounded-md font-mono uppercase">
                      Inclusivity & Safety Standards
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                      {isId ? 'Kampus Inklusif, Aman & Ramah Difabel' : 'Highly Secure, Disability-Friendly Campus'}
                    </h2>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal text-left">
                      {isId ? (
                        <>
                          FEB UNSOED menjunjung tinggi hak kesetaraan dalam berekspresi secara inklusif. Di <strong>Gedung Laboratorium Terpadu</strong>, sarana gerak mahasiswa dipermudah dengan tersedianya <strong>lift ramah disabilitas, jalur landai (ramp)</strong> di area krusial, toilet yang memperhatikan kesetaraan gender, serta kebebasan hambatan fisik bagi kursi roda.
                        </>
                      ) : (
                        <>
                          We believe in equal rights and accessibility. Inside our <strong>Integrated Laboratory Chambers</strong>, we feature <strong>wheelchair-friendly elevators, specialized entrance ramps</strong>, gender-equality restrooms, and clear passages for all.
                        </>
                      )}
                    </p>
                  </div>

                  {/* Safety systems */}
                  <div className="p-6 bg-slate-50 border border-slate-150 rounded-2xl space-y-4">
                    <div className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-emerald-600 shrink-0" />
                      <span className="font-extrabold text-slate-805 text-sm sm:text-base">{isId ? 'Manajemen Risiko & Keamanan' : 'Systemic Risk Management'}</span>
                    </div>
                    <p className="text-slate-550 text-xs leading-relaxed">
                      {isId 
                        ? 'Lingkungan kampus kami dipantau penuh dengan sistem perlindungan aktif guna memitigasi bahaya dari dini:'
                        : 'Rest easy knowing that our learning zones are constantly protected with rapid fire prevention systems:'}
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-1 text-xs font-bold text-slate-700">
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        <span>{isId ? 'Monitor CCTV 24/7' : '24/7 CCTV Monitor'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        <span>{isId ? 'Ketersediaan APAR' : 'Fire Extinguishers'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        <span>{isId ? 'Hydrant Gedung' : 'Built-in Hydrants'}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                        <span>{isId ? 'Sensor Asap Sensitif' : 'Active Smoke Sensors'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Grid for student lounge and sports center */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
                  
                  {/* Student Lounge and Secretariat */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 bg-amber-50 text-amber-700 rounded-xl shrink-0">
                        <Heart className="w-5 h-5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#252528]">
                        {isId ? 'Fasilitas Kenyamanan & Organisasi' : 'Student Lounge & Associations Support'}
                      </h3>
                    </div>

                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed text-left">
                      {isId ? (
                        <>
                          Demi kelancaran interaksi sosial dan asah kreativitas, mahasiswa difasilitasi dengan <strong>student lounge berpemberitahu cerdas</strong>, ruang belajar terbuka yang nyaman, kantin mahasiswa terdistribusi, serta unit belanja mandiri <strong>Koperasi Edumart</strong>. Penyelenggaraan aktivitas kesehatan dipantau prima melalui rujukan bekerjasama dengan <strong>Klinik Pratama Soedirman</strong> dan <strong>Rumah Sakit Gigi dan Mulut Pendidikan (RSGMP) UNSOED</strong>. Kegiatan organisasi kemahasiswaan pun terpusu di <strong>gedung sekretariat terpadu UKM</strong>.
                        </>
                      ) : (
                        <>
                          Social life and soft-skills build-ups thrive within creative spaces: <strong>co-working student lounges</strong>, green open study parks, canteens, and the <strong>Edumart cooperative shop</strong>. Immediate physical wellness is monitored via the <strong>Pratama Soedirman Clinic</strong> and the University’s <strong>RSGMP Dental & Oral Hospital</strong>. Executive boards meet in the centralized <strong>UKM Secretariat Building</strong>.
                        </>
                      )}
                    </p>
                  </div>

                  {/* Sports Facilities: Unsoed Sport Center */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-xl shrink-0">
                        <Dribbble className="w-5 h-5" />
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#252528]">
                        {isId ? 'Pusat Olahraga UNSOED Sport Center' : 'Eminent UNSOED Sport Center'}
                      </h3>
                    </div>

                    <p className="text-slate-605 text-xs sm:text-sm leading-relaxed text-left">
                      {isId ? (
                        <>
                          Pembinaan kebugaran jasmani mahasiswa dilayani secara maksimal melalui infrastruktur terpadu <strong>Unsoed Sport Center</strong>. Unit fasilitas olahraga berstandar tinggi yang dapat Anda akses bebas meliputi: <strong>GOR bulu tangkis indoor, lapangan tenis outdoor, lapangan basket, lapangan futsal, lapangan voli, area jogging-track teduh</strong>, serta fitness center / area gym yang didukung peralatan kebugaran mutakhir.
                        </>
                      ) : (
                        <>
                          Maintained physical fitness and athletics thrive at the dynamic <strong>Unsoed Sport Center</strong>, an inclusive hub of professional equipment: an <strong>indoor Badminton GOR, outdoor Tennis pitches, Basketball arena, Volleyball court, Futsal fields, a leafy shaded Jogging track</strong>, and our interactive cardiovascular and weights Fitness center area.
                        </>
                      )}
                    </p>
                  </div>

                </div>

              </div>
            </div>
          )}

          {/* TAB 5: VIRTUAL 360 TOUR INTEGRATION */}
          {activeTab === 'virtual-tour' && (
            <div className="space-y-8 animate-fadeIn text-left">
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6">
                
                {/* Page Heading Ribbon */}
                <div className="text-left space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-805 text-xs font-bold rounded-lg border border-yellow-200">
                    <Compass className="w-3.5 h-3.5 text-yellow-600 animate-spin-slow" />
                    <span>Interactive Virtual Experience 360°</span>
                  </div>
                  
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
                    Virtual Tour FEB UNSOED
                  </h2>
                  <p className="text-slate-605 text-xs sm:text-sm leading-relaxed max-w-4xl font-normal">
                    {isId 
                      ? 'Selamat datang di penjelajahan interaktif 360° yang imersif. Jelajahi ruangan teori, auditorium megah, perpustakaan bisnis terpadu, dan fasilitas laboratorium kami secara digital dari mana pun.'
                      : 'Welcome to our high-fidelity, immersive 360° interactive campus inspection. Explore the design showrooms, vocational libraries, simulation labs and grand auditoriums step-by-step.'}
                  </p>
                </div>

                {/* Core Virtual Tour Display Panel */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
                  
                  {/* Left Column (Selector and Search Engine) - 4 Cols */}
                  <div className="lg:col-span-4 bg-[#252528] border border-slate-800 rounded-2xl p-4 flex flex-col h-[520px] shadow-lg text-white font-sans">
                    
                    {/* Search Input block */}
                    <div className="relative mb-3.5">
                      <Search className="absolute left-3 top-3 text-slate-405 w-4 h-4" />
                      <input
                        id="virtual-search"
                        type="text"
                        placeholder={isId ? 'Cari gedung / ruangan...' : 'Search campus buildings...'}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-[#2D2D31] border border-slate-700 rounded-lg text-slate-100 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#F6C744] transition-all"
                      />
                    </div>

                    {/* List block */}
                    <div className="flex-1 overflow-y-auto pr-1 space-y-1.5 scrollbar-thin">
                      {filteredBuildings.length > 0 ? (
                        filteredBuildings.map((b) => {
                          const mainIndex = buildings.findIndex(item => item.id === b.id);
                          const isActive = activeBuildingIndex === mainIndex;

                          return (
                            <button
                              key={b.id}
                              onClick={() => setActiveBuildingIndex(mainIndex)}
                              className={`w-full flex items-center gap-2.5 p-2.5 rounded-lg border text-left transition-all group cursor-pointer ${
                                isActive
                                  ? 'bg-[#F6C744] border-yellow-400 text-[#252528] shadow-md font-bold'
                                  : 'bg-[#2D2D31]/40 border-slate-800 hover:border-slate-700 hover:bg-[#2D2D31]/80 text-slate-300'
                              }`}
                            >
                              <div className={`p-1.5 rounded-md shrink-0 transition-all ${
                                isActive ? 'bg-[#252528] text-white' : 'bg-slate-800 text-slate-400 group-hover:bg-[#252528]'
                              }`}>
                                <Building2 className="w-3.5 h-3.5" />
                              </div>
                              
                              <div className="min-w-0 flex-1 font-sans">
                                <span className={`block text-xs font-semibold truncate ${
                                  isActive ? 'text-[#252528]' : 'text-slate-100'
                                }`}>
                                  {isId ? b.titleId : b.titleEn}
                                </span>
                                <span className={`block text-[10px] truncate leading-tight mt-0.5 ${
                                  isActive ? 'text-[#3E3E43]' : 'text-slate-405'
                                }`}>
                                  {isId ? b.descId : b.descEn}
                                </span>
                              </div>

                              <div className={`p-1 rounded-md text-xs shrink-0 ${
                                isActive ? 'text-[#252528]' : 'text-slate-500 group-hover:text-slate-100'
                              }`}>
                                <Eye className="w-3 h-3" />
                              </div>
                            </button>
                          );
                        })
                      ) : (
                        <div className="text-center py-12 text-slate-500 space-y-3">
                          <Building2 className="w-8 h-8 mx-auto stroke-1" />
                          <p className="text-xs font-semibold">{isId ? 'Gedung tidak ditemukan' : 'No buildings found'}</p>
                          <button
                            onClick={() => setSearchQuery('')}
                            className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 hover:text-white cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Reset Search</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-slate-800 pt-2.5 mt-2.5 text-center">
                      <span className="text-[9px] font-semibold text-slate-500 font-mono">
                        © UNSOED FEB VIRTUAL CONSOLE
                      </span>
                    </div>

                  </div>

                  {/* Right Column: Dynamic 3D Viewer iframe - 8 Cols */}
                  <div className="lg:col-span-8 bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between h-[520px] shadow-sm">
                    
                    {/* Header description top info bar */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 border-b border-slate-150 pb-2.5 text-left">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-800 flex items-center gap-1.5 font-sans">
                          <Compass className="w-4.5 h-4.5 text-yellow-600" />
                          <span>{isId ? activeBuilding.titleId : activeBuilding.titleEn}</span>
                        </h3>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed mt-0.5">
                          {isId ? activeBuilding.descId : activeBuilding.descEn}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-[10px] font-semibold text-slate-500 font-sans">
                          {isId ? 'Siap' : 'Ready'}
                        </span>
                      </div>
                    </div>

                    {/* Immersive iframe display element */}
                    <div className="flex-1 bg-slate-900 rounded-xl relative overflow-hidden shadow-inner">
                      <iframe
                        id="tour-preview-iframe"
                        src={activeBuilding.url}
                        title={isId ? activeBuilding.titleId : activeBuilding.titleEn}
                        className="w-full h-full border-none rounded-xl relative z-10"
                        referrerPolicy="no-referrer"
                        allowFullScreen
                      ></iframe>

                      <div className="absolute inset-0 z-0 bg-slate-900 flex flex-col items-center justify-center text-slate-350 p-8 space-y-4">
                        <Compass className="w-10 h-10 text-[#F6C744]/30 animate-pulse" />
                        <p className="text-xs text-[#6C6F93] text-center max-w-sm font-semibold">
                          {isId 
                            ? 'Memuat rendering virtual 3D interaktif UNSOED...'
                            : 'Loading immersive virtual 3D rendering of FEB UNSOED...'}
                        </p>
                      </div>
                    </div>

                    {/* Guide line footer inside console */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-[10px] font-bold text-slate-400 pt-2.5 mt-2.5 border-t border-slate-100 gap-1.5 text-left font-sans">
                      <span>💡 {isId ? 'Gunakan mouse drag / sentuhan layar untuk memutar kamera 360°.' : 'Use mouse drag or finger touch to rotate 360° cameras.'}</span>
                      <span className="font-mono text-[9px] text-slate-400">Source: tour.feb.unsoed.ac.id</span>
                    </div>

                  </div>

                </div>

                {/* Benefits cards inside virtual tab */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 text-left font-sans">
                  
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-start">
                    <Landmark className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-extrabold text-slate-800">{isId ? '12 Titik Penjelajahan Imersif' : '12 Immersive Hotspots'}</span>
                      <span className="block text-xs text-slate-500 leading-relaxed mt-1">
                        {isId ? 'Mendukung visualisasi 360° ekosistem ruang rapat, perpustakaan, asisten digital, lab pabean, dll.' : 'Experience pristine 360° layouts detailing administrative units, labs, and main lecture chambers.'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-start">
                    <MonitorSmartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-extrabold text-slate-805">{isId ? 'Sinkronisasi Cepat Semua Gawai' : 'Cross-Device Fast Loading'}</span>
                      <span className="block text-xs text-slate-500 leading-relaxed mt-1">
                        {isId ? 'Akses responsif secepat kilat baik dari ponsel Android, Apple iOS, maupun layar iMac desktop.' : 'Responsive cloud servers ensure rapid frame rendering on phones, tabs, and large screens.'}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex gap-3 items-start">
                    <Trophy className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-extrabold text-slate-805">{isId ? 'Fasilitas Terakreditasi Unggulan' : 'Certified Premium Quality'}
                      </span>
                      <span className="block text-xs text-slate-500 leading-relaxed mt-1">
                        {isId ? 'Gedung modern dwi-bahasa mencerminkan status keunggulan BAN-PT dan sertifikasi FIBAA global.' : 'Modern facilities validate our Excellent domestic status and rigorous FIBAA accreditation.'}
                      </span>
                    </div>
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
