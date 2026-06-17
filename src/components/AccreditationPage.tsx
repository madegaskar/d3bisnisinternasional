import React from 'react';
import { 
  ArrowLeft, Award, ShieldCheck, FileText, Calendar, 
  Compass, Shield, Users, UserCheck, Landmark, BookOpen, 
  Database, ChevronRight, FileX2, RefreshCw, Layers,
  Globe, AlertTriangle, CheckCircle2, TrendingUp, Target,
  Briefcase, GraduationCap, ClipboardCheck, ExternalLink,
  X, Eye
} from 'lucide-react';

const SINTA_PROFILES: Record<string, string> = {
  'Prof. Wiwiek R. Adawiyah, M.Sc., Ph.D.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6001011',
  'Dr. Dian Purnomo Jati, S.E., M.Sc': 'https://sinta.kemdiktisaintek.go.id/authors/profile/5975621',
  'Dr. E. Rio Dhani Laksana, S.E., M.Sc': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6108776',
  'Dr. Ratno Purnomo, S.E., M.Si': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6143027',
  'Dr. Ade Irma Anggraeni, S.E., M.Si': 'https://sinta.kemdiktisaintek.go.id/authors/profile/5979001',
  'Filda Khoirun Nikmah, S.E., M.Si': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6819740',
  'Filda Khoirun Nikmah, SE., M.B.A.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6819740',
  'Dr. Aldila Dinanti, S.E, M.Si., Ak.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6033067',
  'Bagas Gumintang, S.M., M.B.A.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6818265',
  'Bambang Triyono, S.Pd., M.Pd': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6790550',
  'Chandra Suparno, SE., M.Si.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6026793',
  'Chandra Suparno, SE., M.Si': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6026793',
  'Dr. Aldila Krisnaresanti, S.Pd., M.Pd.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6143117',
  'Dr. Aldila Krisnaresanti, S.Pd., M.Pd': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6143117',
  'Ekaningtyas Widiastuti, SE., M.Si': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6152351',
  'Dwi Astarani, S.Pd., M.Pd.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6745517',
  'Dwi Astarani, S.Pd., M.Pd': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6745517',
  'Dr. Alisa Tri Nawarini, SE., M.Si': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6107404',
  'Dr. Lina Rifda Naufalin, S.Pd., M.Pd': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6031994',
  'Tiladela Luhita, SE., M.Si.': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6033186',
  'Tiladela Luhita, SE., M.Si': 'https://sinta.kemdiktisaintek.go.id/authors/profile/6033186'
};

const getSintaUrl = (name: string): string | undefined => {
  const clean = name.trim().replace(/\.$/, '');
  if (SINTA_PROFILES[name]) return SINTA_PROFILES[name];
  if (SINTA_PROFILES[clean]) return SINTA_PROFILES[clean];
  
  const keys = Object.keys(SINTA_PROFILES);
  for (const k of keys) {
    const kClean = k.trim().replace(/\.$/, '').toLowerCase();
    const cleanLower = clean.toLowerCase();
    if (kClean === cleanLower || kClean.includes(cleanLower) || cleanLower.includes(kClean)) {
      return SINTA_PROFILES[k];
    }
  }
  return undefined;
};

interface AccreditationPageProps {
  language: 'id' | 'en';
  activeSection?: string;
  onBackToHome: () => void;
  onNavigate?: (id: string) => void;
}

export default function AccreditationPage({ 
  language, 
  activeSection = 'accreditation', 
  onBackToHome, 
  onNavigate 
}: AccreditationPageProps) {
  const isId = language === 'id';
  const [showSkPreview, setShowSkPreview] = React.useState(false);

  // Core 7 Accreditation criteria mapping with respective icons and themes
  const accreditationSections = [
    {
      id: 'acc-orientasi',
      titleId: 'Orientasi Strategis',
      titleEn: 'Strategic Orientation',
      descId: 'Mencakup visi, misi, tujuan, strategi peningkatan standar mutu akademik, serta keselarasan arah pengembangan Bisnis Internasional di bawah FEB UNSOED.',
      descEn: 'Covers the vision, mission, objectives, strategies to improve academic quality standards, and alignment of the International Business division.',
      icon: Compass,
      colorClass: 'amber',
      iconClass: 'text-amber-600 bg-amber-50 border-amber-200'
    },
    {
      id: 'acc-tata-pamong',
      titleId: 'Tata Pamong dan Tata Kelola',
      titleEn: 'Governance and Management',
      descId: 'Sistem tata pamong yang menjamin konsistensi, transparansi, serta akuntabilitas penyelenggaraan program studi secara sistematis.',
      descEn: 'Governance systems that guarantee consistency, transparency, and accountability of program operations systematically.',
      icon: Shield,
      colorClass: 'blue',
      iconClass: 'text-blue-600 bg-blue-50 border-blue-200'
    },
    {
      id: 'acc-mahasiswa',
      titleId: 'Pengelolaan Mahasiswa',
      titleEn: 'Student Management',
      descId: 'Sistem seleksi, layanan kemahasiswaan, pengembangan minat-bakat nasional-internasional, bimbingan karir, serta pendataan alumni (tracer study).',
      descEn: 'Selection processes, student services, development of interest-talent, career counselling, and alumni tracer studies.',
      icon: Users,
      colorClass: 'indigo',
      iconClass: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      id: 'acc-dosen',
      titleId: 'Pengelolaan Dosen dan Tenaga Kependidikan',
      titleEn: 'Lecturer and Staff Management',
      descId: 'Kualifikasi dosen dengan reputasi praktisi/akademisi global, rasio dosen-mahasiswa, serta sertifikasi kompetensi keahlian tenaga penunjang.',
      descEn: 'Lecturer qualifications, teacher-student ratios, and skill certifications of administrative support staff.',
      icon: UserCheck,
      colorClass: 'emerald',
      iconClass: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    },
    {
      id: 'acc-keuangan',
      titleId: 'Keuangan dan Sarana Prasarana',
      titleEn: 'Finance and Infrastructure',
      descId: 'Alokasi anggaran operasional, sarana lab ekosistem pembelajaran digital, investasi teknologi, serta pemeliharaan lab inovasi.',
      descEn: 'Operational budget allocation, digital learning ecosystem laboratory infrastructure, technology investments, and lab maintenance.',
      icon: Landmark,
      colorClass: 'rose',
      iconClass: 'text-rose-600 bg-rose-50 border-rose-200'
    },
    {
      id: 'acc-pendidikan',
      titleId: 'Pendidikan dan Pembelajaran',
      titleEn: 'Education and Learning',
      descId: 'Kurikulum berbasis OBE (Outcome-Based Education), metode pembelajaran berbasis proyek riil kolaboratif, serta sistem evaluasi kelulusan matang.',
      descEn: 'OBE-aligned curriculum, project-based teaching in collaboration with industries, and strict graduation standards.',
      icon: BookOpen,
      colorClass: 'violet',
      iconClass: 'text-violet-600 bg-violet-50 border-violet-200'
    },
    {
      id: 'acc-penelitian',
      titleId: 'Penelitian dan PKM',
      titleEn: 'Research and Community Service',
      descId: 'Dampak output karya jurnal ilmiah internasional terindeks, program pengabdian masyarakat (Abdimas), serta hilirisasi kajian bisnis.',
      descEn: 'Scientific output index, community empowerment programs (Abdimas), and translation of business case studies to micro-SMEs.',
      icon: Database,
      colorClass: 'cyan',
      iconClass: 'text-cyan-600 bg-cyan-50 border-cyan-200'
    },
    {
      id: 'acc-tim-ded',
      titleId: 'Tim Penyusun DED',
      titleEn: 'DED Compiler Team',
      descId: 'Struktur tim ahli dan dosen penyusun Dokumen Evaluasi Diri (DED) Akreditasi D3 Bisnis Internasional FEB UNSOED.',
      descEn: 'The academic structures, expert committees, and team members compiling the DED for D3 International Business accreditation.',
      icon: Users,
      colorClass: 'purple',
      iconClass: 'text-purple-600 bg-purple-50 border-purple-200'
    }
  ];

  // Since we removed 'tinjauan umum akreditasi' (the overview hub page), 
  // we will default to 'acc-orientasi' if the activeSection is not a specific criterion subpage.
  const currentSection = (activeSection && activeSection.startsWith('acc-')) ? activeSection : 'acc-orientasi';
  const matchedSubPage = accreditationSections.find(s => s.id === currentSection) || accreditationSections[0];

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
          
          <span className="text-slate-500 font-bold">
            {isId ? 'Akreditasi' : 'Accreditation'}
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-slate-350" />
          <span className="text-slate-800 font-semibold">
            {isId ? matchedSubPage?.titleId : matchedSubPage?.titleEn}
          </span>
        </div>

        {/* Render Rich Orientasi Strategis Content or Blank State for Individual Criteria in full-width */}
        <div className="w-full">
          {currentSection === 'acc-orientasi' ? (
                /* ======================================================================
                   DETAILED STRATEGIC ORIENTATION (ORIENTASI STRATEGIS) COMPONENT
                   ====================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-blue-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-semibold rounded-full font-mono">
                        <Target className="w-3.5 h-3.5 text-amber-400" />
                        <span>Kriteria 1 • Orientasi Strategis</span>
                      </div>

                      <h1 className="text-2xl sm:text-3xl font-semibold leading-tight font-sans">
                        {isId ? 'Menatap Masa Depan Bisnis Global Melalui Orientasi Strategis' : 'Shaping Global Futures Through Strategic Orientation'}
                      </h1>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans">
                        {isId 
                          ? 'Komitmen Program Studi D3 Bisnis Internasional FEB UNSOED dalam mengintegrasikan visi vokasional berkelas dunia dengan standar mutu tridharma perguruan tinggi berlandaskan kearifan lokal.'
                          : 'The core commitment of FEB UNSOED D3 International Business Study Program to align a world-class vocational business education with the high values of local heritage.'}
                      </p>
                    </div>
                  </div>                  {/* KONTEN BAGIAN 1: Visi & Standar Kinerja (Visi 2034) */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '1. Visi Kelembagaan & Standar Mutu Kinerja' : '1. Institutional Vision & Quality Standards'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Wajah Unggul Visi Kompetisi Terarah Tahun 2034' : 'Elite Vision Roadmaps Towards Year 2034'}
                        </p>
                      </div>
                    </div>

                    {/* Golden Circle Visi Statement Card */}
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 p-6 rounded-2xl relative overflow-hidden">
                      <div className="absolute right-0 bottom-0 translate-x-8 translate-y-8 opacity-5 text-amber-900 font-mono font-semibold text-7xl select-none">
                        2034
                      </div>
                      <div className="space-y-2">
                        <span className="text-[9px] bg-amber-500 text-white font-mono font-semibold px-2 py-0.5 rounded-full">
                          {isId ? 'Pernyataan Visi Resmi' : 'Official Vision Statement'}
                        </span>
                        <h3 className="text-xs md:text-sm font-semibold text-amber-900 leading-relaxed font-sans italic">
                          "{isId 
                            ? 'Pada tahun 2034, menjadi program studi vokasi bisnis internasional yang unggul, bereputasi global, dan adaptif terhadap dinamika ekosistem perdagangan digital dengan tetap berpijak pada kearifan lokal nilai-nilai Panglima Besar Jenderal Soedirman.'
                            : 'By 2034, to become an elite, globally-reputed, and adaptive international business vocational study program, shaping digital commerce ecosystems while upholding the regional values of General Soedirman.'}"
                        </h3>
                      </div>
                    </div>

                    {/* Breakdown & Differentiation Pillars */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl space-y-1.5 font-mono">
                        <span className="text-[11px] font-semibold text-slate-700 block">🎯 {isId ? 'FOKUS VISI' : 'VISION FOCUS'}</span>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-sans">
                          {isId 
                            ? 'Menitikberatkan pada kompetensi praktis supply chain, e-commerce lintas negara, regulas ekspor impor, serta negosiasi bisnis hibrida.'
                            : 'Focus on supply chain competence, digital customs, cross-border e-commerce, and trade negotiations.'}
                        </p>
                      </div>

                      <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl space-y-1.5 font-mono">
                        <span className="text-[11px] font-semibold text-slate-700 block">⚡ {isId ? 'DIFERENSIASI' : 'DIFFERENTIATION'}</span>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-sans">
                          {isId 
                            ? 'Penerapan kurikulum berbasis OBE multibahasa, proyek industri skala ril berbasis case, serta sertifikasi keahlian khusus BNSP.'
                            : 'Implementation of OBE curriculum, multi-language labs, case-method projects, and professional BNSP credentials.'}
                        </p>
                      </div>

                      <div className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl space-y-1.5 font-mono">
                        <span className="text-[11px] font-semibold text-slate-700 block">📊 {isId ? 'KREDIBILITAS TERUKUR' : 'MEASURABLE METRICS'}</span>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-sans">
                          {isId 
                            ? 'Alumni terserap industri global <3 bulan (>85%), standarisasi sertifikasi kompetensi FIBAA, dan peningkatan publikasi.'
                            : 'High graduate employment rate of <3 months wait-time (>85%), global FIBAA certifications, and international publications.'}
                        </p>
                      </div>
                    </div>

                    {/* Outcomes Block */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono">
                        {isId ? 'Estimasi Outcome Nyata Bagi Pemangku Kepentingan' : 'Measurable Outcomes for Stakeholders'}
                      </h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-slate-50/70 p-4 border border-slate-200/40 rounded-xl flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-slate-700 shrink-0 border border-blue-150">
                            <GraduationCap className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-400 font-semibold font-mono">MAHASISWA</span>
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed font-sans">
                              {isId 
                                ? 'Peluang karier global di mnc, serta rekognisi kompetensi global prestisius seperti YISF & WSEEC.'
                                : 'Direct avenues to global MNC recruitment and excellence in international research arrays like YISF & WSEEC.'}
                            </p>
                          </div>
                        </div>

                        <div className="bg-slate-50/70 p-4 border border-slate-200/40 rounded-xl flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-900 shrink-0 border border-emerald-150">
                            <UserCheck className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-400 font-semibold font-mono">DOSEN</span>
                            <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed font-sans">
                              {isId 
                                ? 'Rekognisi global melalui publikasi Scopus/SINTA, riset kolaborasi transnasional, sertifikasi kompetensi keahlian dan asesor.'
                                : 'Global recognition via Scopus/SINTA indexes, transnational joint research, and practitioner assessor panels.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 2: Misi & Keterlibatan Pemangku Kepentingan */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '2. Misi Utama & Sinergi Pemangku Kepentingan' : '2. Mission & Stakeholder Synergy'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Penyelarasan Misi & Rekognisi Vokasi Internasional' : 'Mission Alignment & International Vocational Standing'}
                        </p>
                      </div>
                    </div>

                    {/* Comparative Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 space-y-3">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5">
                          {isId ? 'MISI FEB UNSOED' : 'FEB UNSOED MISSION'}
                        </span>
                        <ul className="text-xs text-slate-600 space-y-2 leading-relaxed list-disc pl-4 font-sans">
                          <li>{isId ? 'Menyelenggarakan pendidikan berkualitas internasional untuk menghasilkan lulusan berakhlak mulia.' : 'Deliver internationally standard higher education to produce graduates of noble character.'}</li>
                          <li>{isId ? 'Mengembangkan riset terapan yang diakui global guna kemajuan ilmu ekonomi dan bisnis.' : 'Advance translation-focused research recognized globally for community economic growth.'}</li>
                          <li>{isId ? 'Melaksanakan pengabdian masyarakat inovatif berbasis kearifan lokal.' : 'Conduct innovative community empowerment grounded firmly on regional wisdom.'}</li>
                        </ul>
                      </div>

                      <div className="bg-amber-50/40 p-5 rounded-2xl border border-amber-200/60 space-y-3">
                        <span className="text-[10px] text-amber-805 font-semibold font-mono block border-b border-amber-100 pb-1.5">
                          {isId ? 'MISI D3 BISNIS INTERNASIONAL' : 'D3 INTERNATIONAL BUSINESS MISSION'}
                        </span>
                        <ul className="text-xs text-slate-700 space-y-2 leading-relaxed list-disc pl-4 font-sans">
                          <li><strong>{isId ? 'Keunikan Vokasi Global:' : 'Global Vocation:'}</strong> {isId ? 'Fokus praktik ekspor-impor, regulasi pabean, dan perdagangan internasional berbasis teknologi digital.' : 'Focus on hands-on export-import practice, custom regulations, and digital commerce.'}</li>
                          <li><strong>{isId ? 'Inklusi Internasional:' : 'International Inclusion:'}</strong> {isId ? 'Penyelarasan program IISMA Vokasi serta magang terstruktur di jaringan industri multinasional multinegara.' : 'Curriculum mapping for IISMA Vocational awards and global internships in trade corporations.'}</li>
                          <li><strong>{isId ? 'Mutu Akademik:' : 'Academic Standards:'}</strong> {isId ? 'Melahirkan lulusan berdaya saing global tersertifikasi BNSP dengan pemahaman lintas budaya.' : 'Nurture BNSP-certified professional graduates with profound cross-cultural literacy.'}</li>
                        </ul>
                      </div>
                    </div>

                    {/* Stakeholders Involvement Timeline */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono">
                        {isId ? 'Proses Penyusunan & Keterlibatan Pemangku Kepentingan' : 'Formulation Process & Stakeholder Engagement'}
                      </h3>
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/60 text-xs text-slate-600 leading-relaxed font-sans space-y-3">
                        <p>
                          {isId 
                            ? 'Misi dirumuskan secara partisipatif melalui siklus berkala dwi-tahunan lokakarya kurikulum melibatkan:' 
                            : 'Our mission is periodically structured every two years through curricular workshops involving:'}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 font-mono text-[10px] font-bold text-center">
                          <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                            <span className="text-slate-700 block font-semibold">ALUMNI</span>
                            <span className="text-slate-400 font-medium block mt-0.5">{isId ? 'Tracer feedback' : 'Tracer feedback'}</span>
                          </div>
                          <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                            <span className="text-slate-700 block font-semibold">{isId ? 'MITRA INDUSTRI' : 'INDUSTRY PARTNERS'}</span>
                            <span className="text-slate-400 font-medium block mt-0.5">KADIN & Asosiasi Ekspor</span>
                          </div>
                          <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                            <span className="text-slate-700 block font-semibold">{isId ? 'AKADEMISI MITRA' : 'ACADEMIC PARTNERS'}</span>
                            <span className="text-slate-400 font-medium block mt-0.5">Furtwangen & MSU Malaysia</span>
                          </div>
                          <div className="p-2.5 bg-white rounded-xl border border-slate-200">
                            <span className="text-slate-700 block font-semibold">MAHASISWA Aktif</span>
                            <span className="text-slate-400 font-medium block mt-0.5">Himpunan & BEM</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 3: Tujuan & Sasaran Strategis */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
                        <Compass className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '3. Tujuan Utama & 7 Bidang Sasaran Strategis' : '3. Goals & 7 Strategic Fields'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Matriks Capaian Kurikuler & Peta Vokasi' : 'Pillars of Curricular Accomplishment & Vocational Track'}
                        </p>
                      </div>
                    </div>

                    {/* 4 Goals */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono">
                        {isId ? '4 (Empat) Tujuan Utama Pendidikan Vokasi PSD3BI' : '4 (Four) Core Goals of Vocational Education'}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {[
                          { no: '01', idText: 'Menghasilkan ahli madya bisnis internasional profesional bersertifikat BNSP yang berdaya saing global.', enText: 'Produce professional BNSP-certified associate experts in global business setups.' },
                          { no: '02', idText: 'Mengembangkan penelitian bisnis terapan berkualitas internasional untuk memecahkan problem industri.', enText: 'Advance international translation research arrays addressing logistics and digital customs issues.' },
                          { no: '03', idText: 'Melaksanakan pengabdian masyarakat (PKM) berdaya guna dalam asis UMKM Go-Global.', enText: 'Carry out innovative community service programs preparing local micro-SMEs to enter global exports.' },
                          { no: '04', idText: 'Mewujudkan tata kelola program studi yang akuntabel, adaptif, serta berjejaring internasional kuat.', enText: 'Achieve systematic academic governance with a strong networks footprint across the globe.' }
                        ].map((g) => (
                          <div key={g.no} className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl flex gap-3 items-start hover:border-blue-900 transition-colors font-sans">
                            <span className="text-slate-700 font-mono font-semibold text-sm pt-0.5">{g.no}.</span>
                            <p className="text-xs text-slate-705 leading-relaxed font-semibold">
                              {isId ? g.idText : g.enText}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 7 Strategic Fields */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono">
                        {isId ? '7 Bidang Sasaran Strategis Capaian Indikator Kinerja' : '7 Strategic Target Fields & Target Performance Indicators'}
                      </h3>
                      <div className="space-y-2">
                        {[
                          { title: 'A. Keunggulan Akademik', desc: 'Kurikulum berbasis Outcome-Based Education (OBE) & studi kasus industri nyata.', p: '92%' },
                          { title: 'B. Pengembangan Keterampilan Lunak', desc: 'Kemampuan negosiasi lintas budaya, team-building, dan kepemimpinan adaptif.', p: '88%' },
                          { title: 'C. Jejaring & Kemitraan Industri', desc: 'Aparatus link-and-match korporasi dagang, Bea Cukai, serta provider e-commerce.', p: '90%' },
                          { title: 'D. Internasionalisasi Eksposur', desc: 'Internship internasional, program pertukaran IISMA Vokasi, dan kuliah umum global.', p: '85%' },
                          { title: 'E. Fasilitas & Lab Ekosistem Digital', desc: 'Pengembangan Laboratorium Ekspor Impor Digital & Penjaminan Mutu Software Dagang.', p: '94%' },
                          { title: 'F. Reputasi Riset, Publikasi & Dosen', desc: 'Peningkatan publikasi terakreditasi nasional/Scopus & praktisi dosen residen.', p: '86%' },
                          { title: 'G. Keberlanjutan Finansial Terpadu', desc: 'Model pembiayaan hibrida inovatif, dana hibah eksternal, dan pengelolaan optimal.', p: '89%' }
                        ].map((f, index) => (
                          <div key={index} className="p-3 bg-slate-50/80 hover:bg-slate-50 rounded-xl border border-slate-200/50 flex items-center justify-between gap-4 font-mono">
                            <div className="min-w-0">
                              <span className="text-xs font-semibold text-slate-800 block truncate">{f.title}</span>
                              <span className="text-[10px] text-slate-400 font-sans mt-0.5 block leading-tight">{f.desc}</span>
                            </div>
                            <div className="shrink-0 flex items-center gap-2">
                              {/* Small simulated progress badge */}
                              <span className="text-[10px] text-slate-700 bg-blue-50 border border-blue-150 px-2 py-0.5 rounded-full font-semibold">
                                {f.p}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 4: Strategi & Manajemen Risiko */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '4. Strategi Holistik & Manajemen Risiko Terkendali' : '4. Strategic Framework & Robust Risk Management'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Mitigasi Risiko Akademis, Finansial & Operasional' : 'Comprehensive Academic, Financial & Operations Controls'}
                        </p>
                      </div>
                    </div>

                    {/* Input - Proses - Output - Outcome */}
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-center text-[10px]">
                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                        <span className="w-6 h-6 bg-[#252528] text-white rounded-full flex items-center justify-center font-semibold mx-auto mb-2 text-xs">I</span>
                        <span className="text-slate-700 block font-semibold">INPUT</span>
                        <p className="text-slate-400 text-[9px] font-sans mt-1 leading-snug">
                          {isId ? 'Mahasiswa terseleksi, dosen praktisi tersertifikasi, kurikulum mutakhir.' : 'Rigorous selection, global faculties, and updated courses.'}
                        </p>
                      </div>

                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                        <span className="w-6 h-6 bg-[#252528] text-white rounded-full flex items-center justify-center font-semibold mx-auto mb-2 text-xs">P</span>
                        <span className="text-slate-700 block font-semibold">PROSES</span>
                        <p className="text-slate-400 text-[9px] font-sans mt-1 leading-snug">
                          {isId ? 'Pembelajaran hibrida, magang MBKM 1-2 semester, lokakarya khusus.' : 'Hybrid digital labs, full-semester corporate internship.'}
                        </p>
                      </div>

                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                        <span className="w-6 h-6 bg-[#252528] text-white rounded-full flex items-center justify-center font-semibold mx-auto mb-2 text-xs">O</span>
                        <span className="text-slate-700 block font-semibold">OUTPUT</span>
                        <p className="text-slate-400 text-[9px] font-sans mt-1 leading-snug">
                          {isId ? 'Lulusan tepat waktu, publikasi riset bereputasi, sertifikasi BNSP.' : 'Competent graduates, Scopus papers, and BNSP licenses.'}
                        </p>
                      </div>

                      <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                        <span className="w-6 h-6 bg-[#252528] text-white rounded-full flex items-center justify-center font-semibold mx-auto mb-2 text-xs">C</span>
                        <span className="text-slate-700 block font-semibold">OUTCOME</span>
                        <p className="text-slate-400 text-[9px] font-sans mt-1 leading-snug">
                          {isId ? 'Waktu tunggu kerja singkat (<3 bln), pencapaian IKU-6 optimal.' : 'Immediate job absorption, excellent international tracer ratings.'}
                        </p>
                      </div>
                    </div>

                    {/* Table Mitigasi Risiko */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                        {isId ? 'Matriks Klasifikasi & Rencana Mitigasi Risiko Strategis' : 'Strategic Classification & Risk Mitigation Matrix'}
                      </h3>
                      
                      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-left border-collapse text-[10px] sm:text-[11px] font-mono">
                          <thead>
                            <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                              <th className="p-3.5">{isId ? 'JENIS RISIKO' : 'RISK TYPE'}</th>
                              <th className="p-3.5">{isId ? 'TINGKAT' : 'LEVEL'}</th>
                              <th className="p-3.5">{isId ? 'STRATEGI MITIGASI' : 'MITIGATION ACTION'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-slate-700">
                            <tr>
                              <td className="p-3.5 font-bold">
                                {isId ? 'Risiko Akademik (Kurikulum tak relevan)' : 'Academic Risk'}
                              </td>
                              <td className="p-3.5 shrink-0">
                                <span className="px-2 py-0.5 bg-yellow-50 text-yellow-700 border border-yellow-200 rounded font-semibold text-[9px]">
                                  {isId ? 'SEDANG' : 'MEDIUM'}
                                </span>
                              </td>
                              <td className="p-3.5 leading-relaxed font-sans text-xs">
                                {isId 
                                  ? 'Peninjauan dan kustomisasi kurikulum berkala bersama LJM UNSOED dan mitra asosiasi dwi-tahunan.' 
                                  : 'Regular curriculum review every two years with trade associations.'}
                              </td>
                            </tr>
                            <tr>
                              <td className="p-3.5 font-bold">
                                {isId ? 'Risiko Operasional (Dosen Praktisi Terbatas)' : 'Operational Risk'}
                              </td>
                              <td className="p-3.5 shrink-0">
                                <span className="px-2 py-0.5 bg-green-50 text-emerald-700 border border-emerald-200 rounded font-semibold text-[9px]">
                                  {isId ? 'RENDAH' : 'LOW'}
                                </span>
                              </td>
                              <td className="p-3.5 leading-relaxed font-sans text-xs">
                                {isId 
                                  ? 'Program Practitioner-in-Residence dengan menghadirkan alumni mapan & praktisi ekspor lewat modul hibrida.' 
                                  : 'Deploy hybrid lectures pulling global alumni and export practitioners directly.'}
                              </td>
                            </tr>
                            <tr>
                              <td className="p-3.5 font-bold">
                                {isId ? 'Risiko Finansial (Sewa Perangkat Lunak PREMIUM)' : 'Financial Risk'}
                              </td>
                              <td className="p-3.5 shrink-0">
                                <span className="px-2 py-0.5 bg-rose-50 text-rose-700 border border-rose-200 rounded font-semibold text-[9px]">
                                  {isId ? 'TINGGI' : 'HIGH'}
                                </span>
                              </td>
                              <td className="p-3.5 leading-relaxed font-sans text-xs">
                                {isId 
                                  ? 'Mengajukan hibah vokasi kementerian & co-branding kerja sama lisensi dengan provider logistik.' 
                                  : 'Compete for government vocational development grants & trade industry funding co-sponsorship.'}
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Keterlibatan Monev */}
                    <div className="bg-slate-50 border border-slate-200/60 p-5 rounded-2xl space-y-2.5 font-mono">
                      <div className="flex items-center gap-1.5 text-[9px] font-semibold text-slate-700">
                        <ClipboardCheck className="w-3.5 h-3.5 text-slate-700" />
                        <span>{isId ? 'SISTEM MONITORING & PENJAMINAN MUTU BERKALA' : 'PERIODIC MONITORING & AUDITING SYSTEMS'}</span>
                      </div>
                      
                      <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                        {isId
                          ? 'Dwi-orientasi penjaminan mutu dimonitoring secara transparan melingkupi AMI (Audit Mutu Internal) Universitas Jenderal Soedirman secara ketat guna pemenuhan akreditasi eksternal BAN-PT dwi-tahunan serta sertifikasi internasional berstandar FIBAA Jerman secara komprehensif.'
                          : 'Our educational guidelines undergo recursive external monitoring which merges UNSOED internal AMI audit sequences alongside preparation models of Germany-based FIBAA and BAN-PT standards.'}
                      </p>
                    </div>
                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="tracking-widest">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : currentSection === 'acc-tata-pamong' ? (
                /* ======================================================================
                   DETAILED TATA PAMONG & TATA KELOLA COMPONENT
                   ====================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-blue-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-semibold rounded-full font-mono">
                        <Shield className="w-3.5 h-3.5 text-amber-400" />
                        <span>Kriteria 2 • {isId ? 'Tata Pamong & Tata Kelola' : 'Governance & Management'}</span>
                      </div>

                      <h1 className="text-2xl sm:text-3.5xl font-semibold leading-tight font-sans">
                        {isId ? 'Tata Pamong, Tata Kelola, dan Penjaminan Mutu PSD3BI' : 'Governance, Management, & Quality Assurance of PSD3BI'}
                      </h1>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl font-sans">
                        {isId 
                          ? 'Menerapkan prinsip Good University Governance (GUG) yang kredibel, transparan, akuntabel, bertanggung jawab, dan adil untuk mendukung kualitas pendidikan tinggi vokasi yang berstandar internasional.'
                          : 'Applying the principles of Good University Governance (GUG) to be credible, transparent, accountable, responsible, and fair to support international standard vocational education.'}
                      </p>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 1: TATA PAMONG & MEKANISME PENGAWASAN */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
                        <Landmark className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '1. Sistem Tata Pamong & Mekanisme Pengawasan' : '1. Governance System & Monitoring Mechanisms'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Struktur Organisasi, Dasar Pengawasan Hukum, & Sinergi Lintas Sektor' : 'Organizational Org, Statutory Audit, & Cross-Sector Synergy'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Struktur Organisasi & Dasar Regulasi */}
                      <div className="bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Landmark className="w-3.5 h-3.5 text-slate-700" />
                          {isId ? 'STRUKTUR & DASAR REGULASI TATA PAMONG' : 'GOVERNANCE STRUCTURE & REGULATORY BASE'}
                        </span>
                        
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {isId 
                            ? 'Sistem tata pamong PSD3BI FEB UNSOED menjamin efisiensi fungsi kelembagaan berdasarkan kerangka hukum kredibel, termasuk UU No. 12 Tahun 2012 tentang Pendidikan Tinggi, Statuta Universitas Jenderal Soedirman, serta Peraturan Organisasi dan Tata Kerja (OTK) UNSOED No. 28 Tahun 2021.'
                            : 'The PSD3BI FEB UNSOED governance system guarantees institutional efficacy based on a robust regulatory framework, including Law No. 12/2012 on Higher Education, UNSOED Statutes, and UNSOED Org & Governance Regulations (OTK) No. 28/2021.'}
                        </p>

                        <div className="space-y-2 pt-2">
                          {[
                            { name: 'Dekanat FEB UNSOED', descId: 'Pimpinan puncak fakultas pengambil kebijakan strategis, pengarsipan keuangan, dan alokasi makro harian.', descEn: 'Top-level faculty authority taking strategic policies, and macro budget allocations.' },
                            { name: 'Unit Laboratorium Terpadu FEB', descId: 'Pusat implementasi praktikum ekstensif (Logistik Internasional, Kepabeanan, Dagang Digital).', descEn: 'Main hub for trade simulation labs, customs practice, and international export logistics.' },
                            { name: 'Gugus Penjaminan Mutu (GPM)', descId: 'Unit pengendali mutu akademik tingkat fakultas yang memonitor standar kurikulum dan silabus terpadu.', descEn: 'Faculty-level quality assurance body auditing curriculum standards and academic processes.' },
                            { name: 'Gugus Kendali Mutu (GKM)', descId: 'Tim penjamin mutu di tingkat program studi yang mengawal kesesuaian mengajar dosen secara reguler.', descEn: 'Program-level quality management team reviewing lecturer outputs and course execution.' }
                          ].map((item, idx) => (
                            <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-3">
                              <span className="text-xs font-mono font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-250 shrink-0">0{idx+1}</span>
                              <div className="space-y-0.5 text-left">
                                <span className="text-xs font-semibold text-slate-800 block">{item.name}</span>
                                <span className="text-[10px] text-slate-550 block font-sans leading-snug">
                                  {isId ? item.descId : item.descEn}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Blok Pengawasan Modern */}
                      <div className="bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4 flex flex-col justify-between">
                        <div className="space-y-4">
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <Shield className="w-3.5 h-3.5 text-slate-700" />
                            {isId ? 'BLOK PENGAWASAN MODERN (DIGITAL CONTROLS)' : 'MODERN MONITORING PLOTS'}
                          </span>
                          
                          <p className="text-xs text-slate-600 leading-relaxed font-sans">
                            {isId
                              ? 'Pengawasan operasional program studi didukung penuh oleh pemanfaatan jaringan teknologi informasi terpusat guna menjamin transparansi data dan bebas dari penyimpangan.'
                              : 'Operational supervision of the program is fully bolstered by centralised digital applications to assert real-time transparency and zero discrepancies.'}
                          </p>

                          <div className="grid grid-cols-1 gap-3">
                            {[
                              { title: 'SIA (Sistem Informasi Akademik)', descId: 'Portal otentik pemantauan KRS mahasiswa, penjadwalan kuliah hibrida, penginputan nilai UTS/UAS secara berkala, dan rekapitulasi IPK.', descEn: 'Authentic student tracking for transcripts, hybrid class scheduling, and centralized grade collection.' },
                              { title: 'Faceprint Portal Attendance', descId: 'Pengawasan kehadiran fisik dosen presisi menggunakan face recognition biometrik terikat rekapitulasi data remunerasi.', descEn: 'Biometric face recognition system tracking lecturer attendance to assure strict pedagogical integrity.' },
                              { title: 'eLdiru (Learning Management System)', descId: 'Pengawasan mutu ajar, kedalaman kajian modul kuliah, konsistensi penyampaian tugas, serta interaksi akademik daring.', descEn: 'Monitors lecture quality, completeness of teaching modules, online assignments, and virtual classes.' }
                            ].map((ctrl, i) => (
                              <div key={i} className="bg-white p-3 rounded-xl border border-slate-200/80 hover:border-blue-400 transition-colors">
                                <span className="text-xs font-semibold text-slate-700 block font-mono">{ctrl.title}</span>
                                <span className="text-[10px] text-slate-500 font-sans leading-snug block mt-1">{isId ? ctrl.descId : ctrl.descEn}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-105 p-3.5 rounded-xl text-[10px] text-blue-800 leading-relaxed mt-4 font-sans">
                          {isId 
                            ? '💡 Sinergi pengawasan ini menjamin keselarasan antara program pembelajaran dengan akuntabilitas kehadiran fisik pengajar di ruang kelas mencapai angka >98% setiap semester.'
                            : '💡 This monitoring synergy guarantees academic alignment with a high lecture compliance rate reaching >98% every single academic semester.'}
                        </div>
                      </div>
                    </div>

                    {/* Sinergi Lintas Organisasi: Internal & Internasional */}
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono text-left">
                        {isId ? 'Sinergi Lintas Mutu: Internal Unsoed & Eksternal Internasional' : 'Cross-Quality Synergy: Internal & International Partnerships'}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Internal GUG Unsoed */}
                        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 space-y-3 text-left">
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 font-mono">
                            {isId ? 'SINERGI INTERNAL JARINGAN UNSOED' : 'INTERNAL UNSOED MULTI-AGENCY NETWORKS'}
                          </span>
                          
                          <div className="divide-y divide-slate-200/50 font-mono text-[10px] space-y-2.5">
                            {[
                              { label: 'Jurusan Manajemen FEB', scopeId: 'Koordinasi pemetaan standar kurikulum bisnis dan distribusi tenaga pendidik professional.', scopeEn: 'Direct coordination of business curricula and placement of professional lecturers.' },
                              { label: 'LPPM (Lembaga Penelitian & Pengabdian)', scopeId: 'Peringkat arah serta fasilitator penyaluran dana hibah riset terapan ekspor-impor internasional.', scopeEn: 'Grants administration and global research framework alignment.' },
                              { label: 'LPMPP (Pengembangan Pembelajaran & Mutu)', scopeId: 'Sertifikasi kompetensi pedagogi secara berkala serta monitoring berkas PPEPP.', scopeEn: 'Periodic pedagogical certifications and quality standard auditing (PPEPP).' },
                              { label: 'LPTSI (Teknologi Sistem Informasi)', scopeId: 'Pemeliharaan hosting, database server terpusat, dan integrasi API seluruh sistem digital.', scopeEn: 'Hosting, servers management, and system-wide API integration parameters.' },
                              { label: 'IRO (International Relation Office)', scopeId: 'Pengawal utama mobilitas mahasiswa internasional, beasiswa pertukaran, dan perizinan dosen asing.', scopeEn: 'Facilitators for students global mobility, scholarship tracking, and foreign visas.' }
                            ].map((elem, idx) => (
                              <div key={idx} className="pt-2.5 flex items-start gap-2 text-left">
                                <span className="bg-blue-105 text-slate-700 px-1.5 py-0.5 rounded font-semibold text-[9px] shrink-0 font-mono">{elem.label}</span>
                                <p className="text-[10px] font-sans text-slate-500 leading-snug">{isId ? elem.scopeId : elem.scopeEn}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Eksternal Internasional GUG */}
                        <div className="bg-amber-50/20 p-5 rounded-2xl border border-amber-250/50 space-y-3 text-left">
                          <span className="text-[10px] text-amber-800 font-semibold font-mono block border-b border-amber-200/60 font-mono">
                            {isId ? 'SINERGI EKSTERNAL & OUTBOUND INTERNASIONAL' : 'OUTBOUND GLOBAL & ACADEMIC OUTREACH'}
                          </span>

                          <div className="divide-y divide-amber-200/40 font-mono text-[10px] space-y-2.5">
                            {[
                              { event: 'Scientific Conferences Delegate', descId: 'Partisipasi aktif melahirkan rujukan riset berkualitas internasional terindeks di forum global seperti ICORE (Rural Development), ISCA (Accounting), dan ICSEMA (Sustainable Economics).', descEn: 'Active publication in high index global venues including ICORE, ISCA, and ICSEMA conferences.' },
                              { event: 'Rotary Club Japan Ecological Collaboration', descId: 'Keterlibatan nyata dalam kemandirian aksi sosial penanaman pohon berbasis ekologis ramah lingkungan bersama Rotary Club Jepang.', descEn: 'Collaborative eco-friendly tree planting campaigns partnered alongside Rotary Club Japan.' },
                              { event: 'PMI Malaysia Community Welfare', descId: 'Pengabdian masyarakat transnasional menyasar peningkatan taraf literasi bisnis pelaku UMKM luar negeri bermitra dengan Persatuan Makcik Indonesia di Malaysia.', descEn: 'Cross-border educational workshop programs for migrant workers in Malaysia (PMI Malaysia).' },
                              { event: 'Visiting Lecturers Exchange Network', descId: 'Kuliah umum interaktif terjadwal berkala mengundang dosen berlisensi mumpuni dari Teikyo University Jepang, MSU Malaysia, dan Debrecen University Hungaria.', descEn: 'Routine guest-lecture delivery by top academics of Teikyo University Japan, MSU, and Debrecen University.' }
                            ].map((intl, idx) => (
                              <div key={idx} className="pt-2.5 flex flex-col gap-1 text-left">
                                <span className="text-amber-800 font-semibold text-[10px] flex items-center gap-1 font-mono">🌐 {intl.event}</span>
                                <p className="text-[10px] font-sans text-slate-600 leading-relaxed pl-4">{isId ? intl.descId : intl.descEn}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 2: TATA KELOLA SIKLUS POAC & 7 PRINSIP */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
                        <Database className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '2. Akuntabilitas Tata Kelola Berbasis POAC & Ekosistem Digital' : '2. POAC Operational Framework & Integrated Digital Ecosystem'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Implementasi Rencana Strategis, Portal Terpadu, & 7 Pilar Good University Governance' : 'Renstra Roadmaps, Centralized Softwares, & 7 Principles of GUG'}
                        </p>
                      </div>
                    </div>

                    {/* Siklus POAC */}
                    <div className="space-y-3">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono text-left">
                        {isId ? 'Struktur POAC: Rencana Bisnis Anggaran (RBA) & Rencana Strategis (Renstra)' : 'POAC Flow: Budgeting (RBA) & Strategic Planning (Renstra)'}
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed font-sans text-left">
                        {isId
                          ? 'Tata kelola operasional rutin di PSD3BI sepenuhnya bersandar pada rumusan Rencana Strategis (Renstra) jangka panjang Fakultas Ekonomi dan Bisnis UNSOED, yang kemudian dijabarkan secara pragmatis dalam rencana anggaran tahunan berbasis RBA guna menjamin sustainabilitas pendanaan pendidikan.'
                          : 'Our daily operational directives are mapped sequentially according to the long-term FEB UNSOED Strategic Plan (Renstra), which is meticulously codified into yearly financial programs via RBA schemas.'}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                        {[
                          { step: '01', title: 'PLANNING', descId: 'Penyusunan indikator sasaran mutu operasional, seleksi riset internasional, target lulusan tepat waktu, dan kuota penerimaan mahasiswa.', descEn: 'Setting operational quality metrics, research selection paths, on-time graduation milestones, and intake quotas.' },
                          { step: '02', title: 'ORGANIZING', descId: 'Pembagian deskripsi tugas tendik & dosen, perumusan beban ajar berbasis SOP, pelantikan panitia monitoring bertingkat.', descEn: 'Assigning staff portfolios, balancing curricular loads based on SOPs, and commissioning quality panels.' },
                          { step: '03', title: 'ACTUATING', descId: 'Eksekusi program belajar berbasis digital lab, kuliah tamu ekspor multinasional, magang MBKM, dan bimbingan karir.', descEn: 'Deploying digital lab course modules, international business guest forums, MBKM internships, and career drives.' },
                          { step: '04', title: 'CONTROLLING', descId: 'Audit kinerja internal teratur harian dan triwulanan terkait realisasi anggaran operasional, evaluasi mahasiswa, dan kuesioner LJM.', descEn: 'Supervising budget absorption, compiling student feedback indices, and processing university audit reports.' }
                        ].map((poac) => (
                          <div key={poac.step} className="p-4 bg-slate-50 border border-slate-205 hover:border-amber-300 transition-colors rounded-2xl flex flex-col justify-between text-left">
                            <span className="text-amber-600 font-mono font-semibold text-xs block mb-1">STEP {poac.step}</span>
                            <span className="text-xs font-semibold text-slate-800 block font-mono border-b border-slate-200 pb-1 mb-2">{poac.title}</span>
                            <p className="text-[10.5px] text-slate-500 font-sans leading-relaxed flex-grow">{isId ? poac.descId : poac.descEn}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Integrated Digital Platforms Table */}
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 font-mono text-left">
                        <Database className="w-4 h-4 text-slate-700" />
                        <span>{isId ? 'Ekosistem Sistem Informasi & Tata Kelola Digital' : 'Digitally Integrated Academic & Resource Platforms'}</span>
                      </div>
                      
                      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-left border-collapse text-[10px] sm:text-[11px] font-mono">
                          <thead>
                            <tr className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                              <th className="p-3 bg-slate-100/50 w-1/4">{isId ? 'SISTEM INFORMASI' : 'SYSTEM NAME'}</th>
                              <th className="p-3">{isId ? 'FUNGSI UTAMA DALAM TATA KELOLA' : 'CORE FUNCTIONALITY'}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 text-slate-700">
                            {[
                              { sys: 'Teraversa', descId: 'Verifikasi ijazah digital dan portofolio alumni demi validasi integritas rekrutmen kerja.', descEn: 'Digitised graduation verification and graduate credentials checks.' },
                              { sys: 'eLdiru (LMS)', descId: 'Penyelenggaraan e-learning, pembagian silabus, rekaman kelas, interaksi forum diskusi online.', descEn: 'Learning management system hosting tasks, materials, and discussion rooms.' },
                              { sys: 'Sinelitabmas', descId: 'Sistem pengajuan, pengkajian, dan pendataan output riset & pengabdian masyarakat (PKM) dosen.', descEn: 'Research management portal for scholarly proposals and publication indexes.' },
                              { sys: 'Elfina', descId: 'Portal monitoring laporan arus kas keuangan, draf RBA, dan realisasi serapan operasional.', descEn: 'Central budget management tracking operational cash absorptions.' },
                              { sys: 'E-Kinerja', descId: 'Evaluasi berkala laporan Sasaran Kinerja Pegawai (SKP) dosen & tendik secara transparan.', descEn: 'Online appraisal portal scoring teacher and administrative performance indices.' },
                              { sys: 'Sikerma', descId: 'Perekaman dan validasi implementasi kerja sama internasional (MoU/MoA) dengan mitra industri.', descEn: 'Collaboration tracker auditing foreign academic/industrial agreements.' },
                              { sys: 'HRU (Kepegawaian)', descId: 'Manajemen basis data kepegawaian internal mencakup kepangkatan, kompetensi, & penugasan.', descEn: 'Human resources console tracking rank promotion and academic profiles.' },
                              { sys: 'Sister (Kementerian)', descId: 'Sinkronisasi profil Tri Dharma dosen nasional terintegrasi langsung dengan database Dikti.', descEn: 'National integrated portal aligning teacher data directly with Ministry servers.' },
                              { sys: 'Siremun', descId: 'Perhitungan transparan kompensasi remunerasi dosen berbasis beban kerja nyata Tri Dharma.', descEn: 'Performance-based remuneration tracker computing real-time teacher bonuses.' },
                              { sys: 'Lumira', descId: 'Dashboard monitoring sebaran alumni, instansi serapan kerja, dan rekap data tracer study.', descEn: 'Comprehensive tracer study module recording graduate wait times and hirings.' },
                              { sys: 'Bima (Kementerian)', descId: 'Penyusunan usulan hibah proposal pendanaan penelitian dan inovasi berskala nasional.', descEn: 'National research funding application hub mapped directly to Dikti grants.' }
                            ].map((row, i) => (
                              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                <td className="p-3 bg-slate-50/40 font-semibold text-slate-700 border-r border-slate-100 font-mono text-left">{row.sys}</td>
                                <td className="p-3 font-sans text-xs leading-relaxed text-slate-600 text-left">{isId ? row.descId : row.descEn}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* 7 Prinsip Tata Kelola (Good University Governance) */}
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 font-mono text-left">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{isId ? 'Implementasi 7 Prinsip Good University Governance' : '7 Core Principles of Good University Governance'}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                        {[
                          { no: '1', titleId: 'EFEKTIF', titleEn: 'EFFECTIVE', descId: 'Semua program kerja dirancang spesifik untuk menyukseskan program prioritas nasional (IKU universitas) dan peta jalan FIBAA Jerman.', descEn: 'Strategic operations strictly target key governmental criteria (university IKUs) and international criteria.' },
                          { no: '2', titleId: 'EFISIEN', titleEn: 'EFFICIENT', descId: 'Pengelolaan anggaran secara matang & rasional lewat digital budgeting Elfina guna memaksimalkan dampak per rupiah.', descEn: 'Strict financial optimization via Elfina digital modules ensuring maximum quality returns per rupiah spent.' },
                          { no: '3', titleId: 'AKUNTABEL', titleEn: 'ACCOUNTABLE', descId: 'Pelaporan menyeluruh, terukur, dan lulus audit keuangan secara terpusat oleh Satuan Pengawas Internal (SPI) universitas.', descEn: 'Systematic disclosures and auditing run centrally under the University Internal Auditor command.' },
                          { no: '4', titleId: 'BERTANGGUNG JAWAB', titleEn: 'RESPONSIBLE', descId: 'Kepatuhan mutlak terhadap UU No. 12 Tahun 2012 tentang Pendidikan Tinggi dan Statuta Universitas.', descEn: 'Full legal conformity and absolute compliance with Law No. 12/2012 and statutory college charters.' },
                          { no: '5', titleId: 'TRANSPARAN', titleEn: 'TRANSPARENT', descId: 'Segala aturan teknis perkuliahan, alokasi anggaran operasional, & evaluasi dosen dapat diakses mandiri via portal web.', descEn: 'Open student frameworks, operational budgets, and performance records are accessible online.' },
                          { no: '6', titleId: 'ADIL (REWARD & PUNISHMENT)', titleEn: 'JUST & BALANCED', descId: 'Perlindungan kesetaraan hak hak pegawai, insentif objektif berbasis Siremun, dan penegakan tata tertib seimbang.', descEn: 'Guarantees employee rights alongside objective bonuses via Siremun and unbiased compliance.' },
                          { no: '7', titleId: 'BEBAS KONFLIK KEPENTINGAN', titleEn: 'CONFLICT-FREE', descId: 'Pengurangan unsur nepotisme lewat audit pihak ketiga, penilai independen, dan pemilihan pengurus harian berbasis e-voting rahasia.', descEn: 'Risk reduction via proxy audits, external assessors, and e-voting for key administrators.' }
                        ].map((p) => {
                          const num = p.no;
                          return (
                            <div key={num} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between hover:shadow-sm transition-all text-left">
                              <div className="space-y-1">
                                <span className="text-[10px] text-zinc-400 font-bold font-mono block">PRINCIPLE 0{num}</span>
                                <span className="text-xs font-semibold text-slate-800 block">{isId ? p.titleId : p.titleEn}</span>
                                <p className="text-[10px] text-slate-550 leading-relaxed font-sans">{isId ? p.descId : p.descEn}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* E-Voting Block callout */}
                      <div className="bg-amber-50 border border-amber-200/65 p-4 rounded-2xl flex items-start gap-3 mt-4 text-left">
                        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-amber-800 block font-mono">{isId ? 'STUDI KASUS BEBAS KONFLIK: SISTEM E-VOTING KORPRODI' : 'CONFLICT PREVENTATIVE ACTION: KORPRODI E-VOTING'}</span>
                          <p className="text-xs text-amber-700 leading-relaxed font-sans">
                            {isId
                              ? 'Sebagai bentuk implementasi nyata penegakan Good University Governance (GUG) tanpa bias kepentingan, penentuan suksesi Koordinator Program Studi (Korprodi) di lingkungan FEB UNSOED menggunakan mekanisme pemungutan suara elektronik (e-voting) yang rahasia, independen, dan terdokumentasi akurat untuk meminimalisasi potensi intervensi subjektif.'
                              : 'As a concrete demonstration of Good University Governance (GUG) containing zero partiality, the selection process for the Study Program Coordinator (Korprodi) incorporates an e-voting platform. This system ensures direct, secret, and independent ballots which completely eliminates administrative partiality.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 3: SISTEM PENJAMINAN MUTU (SPMI/SPME) */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                        <ClipboardCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '3. Penjaminan Mutu & Rekognisi Kredibilitas Internasional' : '3. Quality Frameworks & International Recognition'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Siklus PPEPP, Alur Audit Mutu Internal (AIMA) via JELITA, & Trust Badges Global' : 'PPEPP Quality Loops, Internal Audits with JELITA Portal, & Global Trust Badges'}
                        </p>
                      </div>
                    </div>

                    {/* Siklus PPEPP */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-purple-600" />
                          {isId ? 'SIKLUS PPEPP BERKELANJUTAN' : 'PERSISTENT PPEPP QUALITY CYCLE'}
                        </span>

                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {isId
                            ? 'Mekanisme peningkatan standar dilakukan melalui siklus PPEPP (Penetapan, Pelaksanaan, Evaluasi, Pengendalian, Peningkatan). Koordinasi berkelanjutan antara Gugus Penjaminan Mutu (GPM) Fakultas Ekonomi dan Bisnis dan Gugus Kendali Mutu (GKM) tingkat Program Studi mengawal proses validasi mutu ajar, penilaian naskah soal UAS, evaluasi kurikulum berkala, dan evaluasi kepuasan mahasiswa secara objektif.'
                            : 'Continuous quality improvement runs on a tight PPEPP loop (Penetapan, Pelaksanaan, Evaluasi, Pengendalian, Peningkatan). Coordinated team-ups between the Faculty Quality Assurance Group (GPM) and Program Quality Circle (GKM) routinely review teaching syllabi, examine course papers, and assess student feedbacks.'}
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-center font-mono text-[9px] font-bold">
                          {[
                            { step: 'P', title: 'PENETAPAN', descId: 'Menaruh target standar kompetensi.', descEn: 'Establish initial metrics.' },
                            { step: 'P', title: 'PELAKSANAAN', descId: 'Eksekusi program kurikulum.', descEn: 'Execute academic program.' },
                            { step: 'E', title: 'EVALUASI', descId: 'AMI regular triwulanan.', descEn: 'Monthly audit review.' },
                            { step: 'P', title: 'PENGENDALIAN', descId: 'Penyusunan koreksi deviasi.', descEn: 'Formulate correction paths.' },
                            { step: 'P', title: 'PENINGKATAN', descId: 'Penaikan level parameter.', descEn: 'Upgrade target parameters.' }
                          ].map((step, index) => (
                            <div key={index} className="p-1 bg-white border border-slate-200 rounded-lg flex flex-col justify-between">
                              <span className="w-5 h-5 bg-purple-600 text-white font-semibold rounded-full flex items-center justify-center text-[10px] mx-auto mb-1">{step.step}</span>
                              <span className="text-slate-800 text-[8px] leading-tight font-semibold block">{step.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Alur AIMA & JELITA */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 space-y-3 flex flex-col justify-between text-left">
                        <div className="space-y-3">
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                            <ClipboardCheck className="w-3.5 h-3.5 text-purple-600" />
                            {isId ? 'ALUR PENJAMINAN MUTU AIMA SEED ENGINE' : 'AIMA INTEGRATED MANAGEMENT FLOW'}
                          </span>

                          <p className="text-xs text-slate-600 leading-relaxed font-sans">
                            {isId
                              ? 'Audit Mutu Internal Akademik (AIMA) secara dwi-semesteran merekam seluruh luaran kurikulum lewat sistem digital JELITA (Jaringan Evaluasi Layanan Terintegrasi Akademik). Hasil audit diverifikasi, di-cross check, dan ditindaklanjuti secara demokratis dalam Rapat Tinjauan Manajemen (RTM) tingkat fakultas untuk menghasilkan draf perbaikan operasional konkret.'
                              : 'The Internal Academic Quality Audit (AIMA) twice a year processes scholarly curricula achievements through the JELITA portal. Audited assets are cross-checked and addressed within Faculty Management Reviews (RTM) to trigger continuous remedial steps.'}
                          </p>
                        </div>

                        {/* Visual sequence indicator */}
                        <div className="bg-white p-3.5 rounded-xl border border-slate-250 flex items-center justify-between text-center font-mono text-[9px] font-semibold text-slate-700 gap-1 mt-2">
                          <div className="bg-slate-50/80 p-1.5 rounded border border-slate-200 shrink-0">
                            <div>Step 01</div>
                            <div className="text-slate-405 font-bold text-[7px] mt-0.5">AIMA Audit (JELITA)</div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-350 shrink-0" />
                          <div className="bg-slate-50/80 p-1.5 rounded border border-slate-200 shrink-0">
                            <div>Step 02</div>
                            <div className="text-slate-405 font-bold text-[7px] mt-0.5">Analysis & Verification</div>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-350 shrink-0" />
                          <div className="bg-slate-50/80 p-1.5 rounded border border-slate-200 shrink-0">
                            <div>Step 03</div>
                            <div className="text-slate-405 font-bold text-[7px] mt-0.5">RTM Decision Matrix</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Trust Badges - Penyaluran Internasional / SPME */}
                    <div className="space-y-4 pt-4 border-t border-slate-100 flex flex-col items-center">
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono text-center font-mono">
                        {isId ? 'REKOGNISI MUTU EKSTERNAL INTERNASIONAL (TRUST BADGES)' : 'INTERNATIONAL QUALITY SEALS & CERTIFICATIONS'}
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full text-left">
                        {[
                          { title: 'FIBAA Accreditation', tag: 'GERMANY / EUROPE', descId: 'Sertifikasi kurikulum vokasi bisnis berstandar operasional Uni Eropa, memberikan rekognisi tinggi terhadap mobilitas global alumni PSD3BI.', descEn: 'European-standard business qualification vetting high vocational alignment with top EU corporations.' },
                          { title: 'ABEST21 Membership', tag: 'TOKYO / JAPAN', descId: 'Pengakuan formal tata kelola pembelajaran pendidikan bisnis kontemporer tingkat Asia-Pasifik, mengutamakan jaminan riset strategis unggul.', descEn: 'Tokyo-based business accreditation validating dynamic institutional management across APAC campus structures.' },
                          { title: 'AACSB Alignment', tag: 'GLOBAL ACCREDITATION ROADMAP', descId: 'Selaras dengan peta jalan integrasi akreditasi internasional terbaik di dunia, memacu program studi mencapai level puncak performa global.', descEn: 'Aligned with the world-class collegiate standards, guiding study program frameworks towards global peak rankings.' }
                        ].map((badge, idx) => (
                          <div key={idx} className="bg-gradient-to-br from-blue-950 to-slate-900 text-white p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between border border-blue-800 shadow-md">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
                            <div>
                              <div className="flex items-center justify-between border-b border-blue-800/80 pb-2 mb-3 font-mono">
                                <span className="font-mono text-[9px] font-semibold text-amber-500 font-mono bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">{badge.tag}</span>
                                <Award className="w-5 h-5 text-amber-500 animate-pulse" />
                              </div>
                              <h4 className="text-sm font-semibold font-sans text-amber-100 leading-snug">{badge.title}</h4>
                              <p className="text-[11px] font-sans text-slate-300 leading-relaxed mt-2">{isId ? badge.descId : badge.descEn}</p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-blue-900/60 flex items-center justify-between text-[9px] font-mono text-slate-400">
                              <span>QUALIFIED STATUS</span>
                              <span className="text-emerald-400 font-bold flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                {isId ? 'VERIFIKASI TERPENUHI' : 'VERIFIED'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="tracking-widest">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : currentSection === 'acc-mahasiswa' ? (
                /* ======================================================================
                   DETAILED PENGELOLAAN MAHASISWA COMPONENT
                   ====================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-indigo-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-[10px] font-semibold rounded-full font-mono">
                        <Users className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Kriteria 3 • {isId ? 'Pengelolaan Mahasiswa' : 'Student Management'}</span>
                      </div>

                      <h1 className="text-2xl sm:text-3.5xl font-semibold leading-tight font-sans">
                        {isId ? 'Layanan, Kinerja, dan Kesejahteraan Mahasiswa PSD3BI' : 'Student Services, Performance, and Wellbeing of PSD3BI'}
                      </h1>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl font-sans">
                        {isId 
                          ? 'Membangun ekosistem pendidikan tinggi inklusif, humanis, dan berdaya saing global yang menjamin kesejahteraan lahir batin serta mendorong prestasi akademis dan non-akademis tertinggi.'
                          : 'Building an inclusive, humanistic, and globally competitive higher education ecosystem that asserts holistic student wellbeing while nurturing peak academic and extracurricular achievements.'}
                      </p>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 1: PENERIMAAN MAHASISWA BARU (ADMISSION) & INKLUSIVITAS */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '1. Penerimaan Mahasiswa Baru & Inklusivitas Akses' : '1. New Student Admissions & Inclusivity of Access'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Jalur Masuk Kompetitif, Kebijakan Afirmatif Nasional, & Keragaman Lintas Batas' : 'Competitive Entrances, National Affirmative Rules, & Cross-Border Diversity'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Timeline Jalur Seleksi */}
                      <div className="lg:col-span-7 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-indigo-900" />
                          {isId ? 'JALUR SELEKSI & TIMELINE PENDAFTARAN' : 'ADMISSION PATHWAYS & TIMELINE'}
                        </span>

                        <div className="space-y-3.5 relative pl-4 border-l-2 border-indigo-200">
                          {[
                            { title: 'SNBP (Seleksi Nasional Berdasarkan Prestasi)', descId: 'Jalur undangan berbasis akumulasi nilai rapor semester 1-5 dan sertifikat prestasi kredibel skala nasional.', descEn: 'Invitational pathway processing academic grades of semesters 1-5 alongside verified high achievements.' },
                            { title: 'SNBT (Seleksi Nasional Berdasarkan Tes)', descId: 'Ujian Tulis Berbasis Komputer (UTBK) serentak nasional guna mengukur kapasitas kognitif, penalaran matematika, & literasi.', descEn: 'Nationally unified computerized written test measuring core cognitive capacities and mathematical logic.' },
                            { title: 'Seleksi Mandiri (SPMB Unsoed)', descId: 'Jalur seleksi minat bakat mandiri komprehensif tertulis lokal guna menyaring keunikan talenta daerah dan diversifikasi maba.', descEn: 'Comprehensive university-specific screening tests prioritizing diverse potentials and regional representation.' },
                            { title: 'Alih Jenjang RPL (Rekognisi Pembelajaran Lampau)', descId: 'Rekognisi portofolio kerja profesional dan sertifikat kepakaran terdahulu untuk konversi masa studi secara legal.', descEn: 'Accredited professional workplace portfolios conversion directly into university academic credits.' }
                          ].map((jalur, jIdx) => (
                            <div key={jIdx} className="relative group text-left">
                              {/* Timeline dot */}
                              <div className="absolute -left-[23px] top-1 w-2.5 h-2.5 bg-indigo-600 rounded-full border border-white group-hover:scale-125 transition-transform" />
                              <span className="text-xs font-semibold text-slate-800 block font-mono">{jalur.title}</span>
                              <p className="text-[10px] text-slate-550 leading-relaxed font-sans mt-0.5">{isId ? jalur.descId : jalur.descEn}</p>
                            </div>
                          ))}
                        </div>

                        {/* Call to action button */}
                        <div className="pt-3">
                          <a 
                            href="https://pendaftaran.admisi.unsoed.ac.id/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10.5px] font-bold font-mono shadow-sm transition-all duration-150"
                          >
                            <span>{isId ? 'Portal Pendaftaran Terpadu' : 'Unified Admission Portal'}</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Inklusivitas & Blok Afirmatif */}
                      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-indigo-900" />
                            {isId ? 'DIMENSI AFIRMATIF & INKLUSIVITAS' : 'AFFIRMATIVE DIMENSIONS & INCLUSIVITY'}
                          </span>

                          <div className="space-y-3.5 pt-3 text-left">
                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-3">
                              <span className="text-[10px] font-mono font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-250 shrink-0">MIN 20%</span>
                              <div className="space-y-0.5">
                                <span className="text-xs font-semibold text-slate-800 block">{isId ? 'Kuota KIP Kuliah / Bidikmisi' : 'KIP-K State Welfare Quota'}</span>
                                <span className="text-[10.5px] text-slate-500 block font-sans leading-snug">
                                  {isId 
                                    ? 'Apresiasi penuh keadilan sosial berupa kuota bantuan dana kuliah minimum 20% bagi mahasiswa berprestasi dari latar belakang ekonomi kurang beruntung.'
                                    : 'A firm minimum 20% social mobility quota offering secure education state grants for brilliant talents originating from underprivileged households.'}
                                </span>
                              </div>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-3">
                              <span className="text-[10px] font-mono font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-250 shrink-0">9 COUNTRIES</span>
                              <div className="space-y-0.5">
                                <span className="text-xs font-semibold text-slate-800 block">{isId ? 'Kehadiran Mahasiswa Asing' : 'Global Student Footprints'}</span>
                                <span className="text-[10.5px] text-slate-500 block font-sans leading-snug">
                                  {isId 
                                    ? 'Kehadiran aktif 9 mahasiswa asing dari berbagai negara asal memperkaya pluralitas budaya, sudut pandang lintas batas, serta interaksi ruang kelas modern.'
                                    : 'The on-campus presence of international students representing 9 countries of origin optimizes intercultural understanding and enriches comparative class dialogues.'}
                                </span>
                              </div>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-3">
                              <span className="text-[10px] font-mono font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded border border-indigo-250 shrink-0">ACEH • PAPUA</span>
                              <div className="space-y-0.5">
                                <span className="text-xs font-semibold text-slate-800 block">{isId ? 'Sebaran Geografis Nusantara' : 'Nation-Wide Geographic Outreach'}</span>
                                <span className="text-[10.5px] text-slate-500 block font-sans leading-snug">
                                  {isId 
                                    ? 'Mahasiswa aktif PSD3BI berasal secara representatif memanjang dari provinsi Aceh hingga ujung Papua untuk merayakan perbedaan tradisi nusantara.'
                                    : 'Student cohorts are geographically distributed across the archipelago from Aceh to Papua, preserving traditional Indonesian multi-heritage.'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Grid untuk Sistem Beasiswa (Scholarships Grid) */}
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono text-left">
                        {isId ? 'Ekosistem Beasiswa Pendukung Studi (Card Grid)' : 'Comprehensive Student Fellowship Ecosystem'}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                        {[
                          { name: 'KIP Kuliah / Bidikmisi', cat: 'EMPOWERMENT', descId: 'Kompensasi penuh SPP kuliah gratis dilengkapi tunjangan bulanan tunai langsung dari pemerintah RI.', descEn: 'Fully funded tuition waiver coupled with monthly subsistence cash transfers managed by the Ministry.' },
                          { name: 'Beasiswa Bank Indonesia', cat: 'LEADERSHIP', descId: 'Dukungan finansial berkala, pembekalan eksklusif, serta akses jaringan komunitas elit nasional GenBI.', descEn: 'Sustained study funds, elite leadership courses, and membership access to the prestigious GenBI networks.' },
                          { name: 'Beasiswa Djarum Foundation', cat: 'CHARACTER BUILDING', descId: 'Program kepemimpinan prestisius, pelatihan kecintaan tanah air, penanaman karakter, dan rekam jejaring.', descEn: 'A coveted program providing character building, nationalist leadership seminars, and professional circles.' },
                          { name: 'Beasiswa Adaro / Swasta', cat: 'CORPORATE SEEDS', descId: 'Pemberian apresiasi beasiswa prestasi khusus industri menyasar mahasiswa vokasi berjiwa wirausaha.', descEn: 'Industrial appreciation grants targeting vocational students possessing high business initiative.' },
                          { name: 'Beasiswa transmigrasi', cat: 'REGIONAL EQUALITY', descId: 'Asosiasi beasiswa pemerintah menyasar pemerataan kualitas keahlian bisnis strategis demi pembangunan kawasan.', descEn: 'Special government schemes promoting trade skills for underdeveloped or frontier transmigrated sectors.' },
                          { name: 'Beasiswa KNB (Pemerintah)', cat: 'INTERNATIONAL', descId: 'Skema prestisius dana hibah internasional mewujudkan sarana inklusif pendidikan tinggi bagi belahan dunia selatan.', descEn: 'Multi-year ministerial foreign fellowship hosting talented global scholars from developing countries.' },
                          { name: 'Jenderal Soedirman Scholarship', cat: 'UNIVERSITY ELITE', descId: 'Skema internal pembebasan pembiayaan pendidikan unsoed untuk menarik kandidat juara olimpiade internasional.', descEn: 'Exclusively funded institutional support waivers targeting top-ranked global competition entrants.' }
                        ].map((sch, sIdx) => (
                          <div key={sIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 flex flex-col justify-between hover:border-indigo-400 transition-colors text-left">
                            <div className="space-y-1">
                              <span className="text-[8.5px] font-mono font-semibold text-indigo-600 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded-full">{sch.cat}</span>
                              <span className="text-xs font-semibold text-slate-800 block pt-1.5">{sch.name}</span>
                              <p className="text-[10px] text-slate-500 font-sans leading-relaxed">{isId ? sch.descId : sch.descEn}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 2: LAYANAN AKADEMIK & EXPOSURE INTERNASIONAL */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '2. Layanan Akademik Komprehensif & Exposure Internasional' : '2. Integrated Academic Services & Global Exposure'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Ekosistem Bimbingan Digital Mandiri, Vokasi Berbasis Praktik, & Mobilitas Lintas Batas' : 'Self-Service Digital Advising, Practical Class Pedagogy, & Outbound Internships'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Sistem Layanan & Dukungan Pembelajaran */}
                      <div className="bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Database className="w-3.5 h-3.5 text-orange-600" />
                          {isId ? 'PORTAL DIGITALLY-ASSISTED SERVICES' : 'DIGITAL STUDENT SUPPORT PLATFORMS'}
                        </span>

                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {isId
                            ? 'PSD3BI menggunakan jejaring operasional digital terintegrasi melahirkan efisiensi pelayanan administrasi bimbingan akademik rutin harian.'
                            : 'PSD3BI utilizes a variety of digital self-services ensuring high-accuracy counseling and structural transparency.'}
                        </p>

                        <div className="space-y-2.5">
                          {[
                            { name: 'Kori Unsoed (SSO)', link: 'https://kori.unsoed.ac.id/', descId: 'Single Sign-On pintu gerbang utama mengamankan akses otentifikasi akun mahasiswa di seluruh layanan akademik.', descEn: 'Single Sign-On central gateway validating student identities across university tools securely.' },
                            { name: 'SIA (Sistem Informasi Akademik)', link: 'https://sia.akademik.unsoed.ac.id/', descId: 'Aplikasi rekam jejak akademik, perancangan mata kuliah (KRS), perbaikan nilai, dan monitoring bimbingan dosen wali.', descEn: 'Academic record tracker managing class registration, parent consults, and grades rekap.' },
                            { name: 'SAC (Student Advisory Center)', descId: 'Layanan konsultasi psikologis, pendampingan kesehatan emosional, bimbingan masalah akademis, dan asasi perilaku mahasiswa.', descEn: 'Mental and academic counseling center optimizing emotional well-being and life advice.' },
                            { name: 'teraversa.unsoed.ac.id', link: 'https://teraversa.unsoed.ac.id/', descId: 'Pangkalan data verifikasi validitas kelulusan, draf ijazah digital nasional paska kelulusan terintegrasi.', descEn: 'Digital registry assertion securing certified graduation assets and verification checkouts.' },
                            { name: 'eldiru.unsoed.ac.id (LMS)', link: 'https://eldiru.unsoed.ac.id/', descId: 'Kombinasi materi digital modular, rekaman praktikum interaktif ekspor-impor, forum diskusi, serta kuis komprehensif.', descEn: 'Learning management system providing online trade lectures, exam uploads, and modular study packs.' }
                          ].map((item, idx) => (
                            <div key={idx} className="bg-white p-3 rounded-xl border border-slate-200 text-left flex flex-col justify-between gap-1.5">
                              <div>
                                <span className="text-xs font-semibold text-slate-700 block font-mono">{item.name}</span>
                                <span className="text-[10px] text-slate-550 block font-sans leading-snug mt-1">
                                  {isId ? item.descId : item.descEn}
                                </span>
                              </div>
                              {item.link && (
                                <div className="text-right mt-1">
                                  <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cursor-pointer inline-flex items-center gap-1 text-[9px] font-mono font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                                  >
                                    <span>{isId ? 'Kunjungi Portal' : 'Visit Portal'}</span>
                                    <ExternalLink className="w-2.5 h-2.5" />
                                  </a>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Vokasi Berbasis Praktik & Internasionalisasi */}
                      <div className="bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                        <div className="space-y-4">
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <Globe className="w-3.5 h-3.5 text-orange-600" />
                            {isId ? 'PEDAGOGI PRAKTIK & EKSPOSUR GLOBAL' : 'CLASS PEDAGOGY & GLOBAL NETWORKS'}
                          </span>

                          <div className="space-y-3">
                            <span className="text-xs font-semibold text-slate-800 block">{isId ? 'PEDAGOGI PROYEK AKTIF (CBL, PBL, PJBL)' : 'EXPERIENTIAL CASE INSTRUCTIONS'}</span>
                            <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                              {isId
                                ? 'Pembelajaran vokasi didorong aktif lewat Case-Based Learning (CBL), Project-Based Learning (PjBL), dan Problem-Based Learning (PBL). Mahasiswa mempelajari kasus operasional kepabeanan riil, mendesain simulasi ekspor-impor mandiri, serta mengeksekusi proyek logistik taktis.'
                                : 'Our professional instructions emphasize Case-Based Learning (CBL), Project-Based Learning (PjBL), and Problem-Based Learning (PBL) formats to help student teams tackle real global market barriers.'}
                            </p>
                          </div>

                          <div className="space-y-3 border-t border-slate-200 pt-3">
                            <span className="text-xs font-semibold text-slate-800 block">{isId ? 'PROGRAM GELAR GANDA & PERTUKARAN PELAJAR' : 'DOUBLE DEGREE & DYNAMIC OUTBOUNDS'}</span>
                            <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                              {isId
                                ? 'PSD3BI membuka kesempatan kolaborasi pertukaran mahasiswa tingkat internasional (seperti skema IISMA) hingga rintisan program Gelar Ganda (Double Degree) yang berjejaring harmonis dengan mitra universitas ternama dunia antara lain Management and Science University (MSU) Malaysia, Pukyong National University (PKNU) Korea Selatan, serta National Yunlin University of Science and Technology (Yuntech) Taiwan.'
                                : 'Students are provided state-sponsored pathways under the IISMA schemas, leading up to Double Degree initiatives structured jointly with global institutional partners such as Management and Science University (MSU) Malaysia, Pukyong National University Korea, and National Yunlin University Taiwan.'}
                            </p>
                          </div>
                        </div>

                        <div className="bg-amber-50 border border-amber-205 p-3.5 rounded-xl text-[10.5px] text-amber-900 leading-relaxed font-sans flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <span className="font-semibold block text-[10px] font-mono">{isId ? 'AKSES E-JOURNAL PREMIUM KREDIBEL' : 'ACCESS TO PREMIUM KNOWLEDGE'}</span>
                            <span className="block font-sans">
                              {isId
                                ? 'Seluruh mahasiswa aktif mendapatkan hak unduh pustaka hasil digital akademik gratis internasional mencakup Ebsco, Cambridge Core, ProQuest yang berlangganan rutin di bawah UPT Perpustakaan Unsoed.'
                                : 'All enrolled cohorts enjoy free-of-charge remote access to premium publisher databases including Ebsco, Cambridge Core, and ProQuest via the Central University Library subscription channels.'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 3: KINERJA AKADEMIK, PRESTASI, & REKAM JEJAK MAGANG */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '3. Kinerja Akademik, Prestasi Internasional, & Magang MBKM' : '3. Academic Performance, Global Medals, & MBKM Apprenticeships'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Statistik Kelulusan Tepat Waktu, Kurikulum Magang Narita Japan, & Sertifikasi Uji Kompetensi' : 'On-Time Graduation, Internships in Narita Airport Japan, & Competency Benchmarks'}
                        </p>
                      </div>
                    </div>

                    {/* Statistik Kinerja & Poin Keaktifan */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-slate-50 border border-slate-200/60 p-4.5 rounded-2xl text-center flex flex-col justify-between">
                        <span className="text-[10px] font-mono font-semibold text-zinc-400 block">{isId ? 'TINGKAT KELULUSAN' : 'GRADUATION COMPLIANCE'}</span>
                        <div className="py-2">
                          <span className="text-3.5xl font-semibold text-indigo-600 block leading-none">100%</span>
                          <span className="text-[10.5px] text-emerald-600 font-bold block mt-1.5 font-mono">✓ LULUS TEPAT WAKTU</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-sans leading-normal">
                          {isId ? 'Seluruh mahasiswa menyelesaikan rangkaian studi terprogram tepat waktu.' : 'All students secure completion within target study parameters.'}
                        </p>
                      </div>

                      <div className="bg-slate-50 border border-slate-200/60 p-4.5 rounded-2xl text-center flex flex-col justify-between">
                        <span className="text-[10px] font-mono font-semibold text-zinc-400 block">{isId ? 'RATA-RATA IPK' : 'AVERAGE GRADE INDEX (GPA)'}</span>
                        <div className="py-2">
                          <span className="text-3.5xl font-semibold text-slate-800 block leading-none">3.34</span>
                          <span className="text-[10px] text-indigo-600 font-semibold block mt-1.5 font-mono">IPK LULUSAN SEMESTER (2025)</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-sans leading-normal">
                          {isId ? 'Rerata tingkat pemahaman dan pencapaian kompetensi teoretis-praktis tinggi.' : 'A reflection of robust curriculum assimilation across general classes.'}
                        </p>
                      </div>

                      <div className="bg-slate-50 border border-slate-200/60 p-4.5 rounded-2xl text-center flex flex-col justify-between">
                        <span className="text-[10px] font-mono font-semibold text-zinc-400 block">{isId ? 'STANDAR AKTIVITAS' : 'STUDENT INVOLVEMENT CREDENCY'}</span>
                        <div className="py-2">
                          <span className="text-3.5xl font-semibold text-amber-600 block leading-none">Min 75</span>
                          <span className="text-[10px] text-amber-700 font-semibold block mt-1.5 font-mono">POIN KEAKTIFAN ORGANISASI</span>
                        </div>
                        <p className="text-[10px] text-slate-500 font-sans leading-normal">
                          {isId ? 'Sistem Poin Organisasi komprehensif sebagai prasyarat wajib kelulusan.' : 'Required participation in student unions or global scientific events.'}
                        </p>
                      </div>
                    </div>

                    {/* Sinergi Magang MBKM & Mitra */}
                    <div className="bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4 text-left">
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-indigo-900" />
                        {isId ? 'MATA RANTAI MAGANG MBKM (20 SKS PENUH)' : 'MBKM INTEGRATED PROFESSIONAL INTERNSHIPS'}
                      </span>

                      <p className="text-xs text-slate-600 leading-relaxed font-sans">
                        {isId
                          ? 'Sinergi kurikulum dibentuk sistematis melingkupi Teori Praktik Lapangan (TPL) pada Semester 3 sebagai modal teori, dilanjutkan magang industri penuh waktu (full-time) berbobot 20 SKS ekstensif selama 1 semester pada Semester 5.'
                          : 'Our industry-immersion tracks link initial local fieldwork (TPL) during Semester 3 to fully-fledged professional work placements during Semester 5 yielding a massive 20 credits.'}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Mitra Prestisius */}
                        <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col justify-between gap-3">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                              <span className="text-[9px] font-mono font-semibold text-indigo-700 block">{isId ? 'DAFTAR MITRA KERJA MAGANG REPRESENTATIF' : 'AFFILIATED PRESTIGIOUS CORPORATE SITES'}</span>
                              <a
                                href="https://drive.google.com/drive/folders/1-EeHm3WxSs5wULEW2AN47jDhMUip3M4L"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cursor-pointer inline-flex items-center gap-1 text-[9px] font-mono font-bold text-amber-600 hover:text-amber-700 transition-colors"
                              >
                                <span>{isId ? 'Lihat Semua Mitra' : 'View All Partners'}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            </div>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {[
                                'At Narita International Airport Japan',
                                'PPN Bappenas',
                                'Bank Indonesia (BI)',
                                'Adhi Persada Beton',
                                'Kementerian Luar Negeri',
                                'PT Pelindo',
                                'PT Sucofindo'
                              ].map((mit, mIdx) => (
                                <span key={mIdx} className="bg-slate-100 hover:bg-slate-200/80 transition-colors border border-slate-200 text-slate-700 text-[10px] px-2 py-0.5 rounded font-medium">{mit}</span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Luaran Wajib Magang */}
                        <div className="bg-linear-to-br from-indigo-950 to-slate-900 text-white p-4 rounded-xl flex flex-col justify-between">
                          <div className="space-y-1">
                            <span className="text-[9.5px] font-mono font-semibold text-amber-500 block">🎓 LUARAN WAJIB AKADEMIK</span>
                            <span className="text-xs font-semibold block pt-1">{isId ? 'Draft Artikel Prosding Ilmiah' : 'Drafted Scholarly Publications'}</span>
                            <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
                              {isId
                                ? 'Mahasiswa magang wajib mengumpulkan rumusan draf kajian teoretik hasil riset industri guna dipublikasikan dalam prosiding konferensi bereputasi seperti Diploma International Conference.'
                                : 'Every student is required to draft an academic paper using their industrial project findings, targeting the Diploma International Conference series.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Sertifikasi Profesi & Medali Kompetisi Internasional */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
                      {/* Sertifikasi Ahli Sebelum Lulus */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-210 space-y-4 text-left flex flex-col justify-between">
                        <div className="space-y-3.5">
                          <span className="text-[10px] text-zinc-455 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            {isId ? 'SERTIFIKASI KEAHLIAN LAIK KERJA' : 'UNDERGRAD PROFESSIONAL CREDENTIALS'}
                          </span>

                          <div className="divide-y divide-slate-200 font-mono text-[10.5px] space-y-2.5">
                            {[
                              { name: 'Desktop Application Training (DAT)', descId: 'Verifikasi kecakapan penguasaan teknologi aplikasi perkantoran mutakhir terstandardisasi.', descEn: 'Competency testing verifying advanced office productivity tool integrations.' },
                              { name: 'STEP (Standard English Proficiency) / TOEFL', descId: 'Sertifikasi tingkat kefasihan komunikasi bahasa Inggris pendukung negosiasi lintas negara.', descEn: 'Formal language certificates assuring dynamic business articulation in global environments.' },
                              { name: 'Digital Marketing Professional License', descId: 'Kelayakan profesi keahlian pemasaran modern, manajemen branding digital, & search optimization terakreditasi.', descEn: 'Certified marketing expertise backing global export promotion planning and campaigns.' }
                            ].map((cert, cIdx) => (
                              <div key={cIdx} className="pt-2.5 flex items-start gap-2 text-left">
                                <span className="bg-indigo-100 text-indigo-900 font-semibold text-[9px] px-1.5 py-0.5 rounded shrink-0 font-mono">VERIFIED</span>
                                <div className="space-y-0.5">
                                  <span className="text-xs font-semibold text-slate-800 block">{cert.name}</span>
                                  <span className="text-[10px] font-sans text-slate-550 leading-relaxed block">{isId ? cert.descId : cert.descEn}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200">
                          <a
                            href="https://drive.google.com/drive/folders/1XX4sGiFECiKBcH8fxlCXDnTle-FxJ8Cp"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10.5px] font-bold font-mono shadow-sm transition-all duration-150"
                          >
                            <span>{isId ? 'Sertifikat Keahlian (Drive)' : 'Skill Certificates (Drive)'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Medali Inovasi Internasional */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-210 space-y-4 text-left flex flex-col justify-between">
                        <div className="space-y-3">
                          <span className="text-[10px] text-zinc-455 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                            <Award className="w-3.5 h-3.5 text-amber-600" />
                            {isId ? 'ETALASE EMAS PRESTASI INOVASI MAHASISWA' : 'INTERNATIONAL MEDALS SHOWCASE'}
                          </span>

                          <div className="space-y-3 pt-1">
                            <div className="bg-white p-3.5 rounded-xl border border-slate-220 text-left">
                              <div className="flex items-center justify-between font-mono text-[9px] mb-1.5">
                                <span className="text-amber-700 bg-amber-50 px-2 py-0.5 border border-amber-200 rounded font-semibold">BRONZE MEDAL</span>
                                <span className="text-slate-400 font-bold">KAOHSIUNG EXPO TAIWAN</span>
                              </div>
                              <span className="text-xs font-semibold text-slate-800 block">Deo Moringa (Deodoran Daun Kelor)</span>
                              <span className="text-[10px] text-slate-500 font-sans leading-relaxed block mt-1">
                                {isId
                                  ? 'Produk kosmetik deodoran alami berbahan dasar daun kelor kelolaan mahasiswa, menyabet penghargaan bergengsi Kaohsiung International Invention & Design EXPO di Taiwan.'
                                  : 'Cooperative natural body deodorant formulated using organic moringa leaves, acquiring bronze honors at Taiwan Inventor showcase.'}
                              </span>
                            </div>

                            <div className="bg-white p-3.5 rounded-xl border border-slate-220 text-left">
                              <div className="flex items-center justify-between font-mono text-[9px] mb-1.5">
                                <span className="text-slate-700 bg-slate-100 px-2 py-0.5 border border-slate-200 rounded font-semibold">SILVER MEDAL</span>
                                <span className="text-slate-400 font-bold">GLOBAL INVENTION COMET</span>
                              </div>
                              <span className="text-xs font-semibold text-slate-800 block">Sabun Antiseptik Ampas Nanas</span>
                              <span className="text-[10px] text-slate-500 font-sans leading-relaxed block mt-1">
                                {isId
                                  ? 'Inovasi pengolahan limbah organik kulit dan ampas nanas lokal menjadi sabun mandi antiseptik higienis murni, dianugerahi medali perak kompetisi teknologi.'
                                  : 'Creative extraction of pineapples fiber and citric pulp wastes into organic anti-infective hand wash, bagging silver award honors.'}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200">
                          <a
                            href="https://drive.google.com/drive/folders/10_E_maobMdzaVYTaUXYGW64aKSlFW2rr"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[10.5px] font-bold font-mono shadow-sm transition-all duration-150"
                          >
                            <span>{isId ? 'Etalase Emas Prestasi (Drive)' : 'Gold Achievements (Drive)'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 4: KESEJAHTERAAN & KAMPUS AMAN */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                        <ShieldCheck className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '4. Kesejahteraan Mahasiswa & Kebijakan Kampus Aman' : '4. Student Wellbeing & Safe Campus Protections'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Akses Kesehatan Rumah Sakit Unsoed, Aksesibilitas Difabel Lab Terpadu, & Satgas PPKS' : 'Free Health Clinics, Wheelchair Elevator Infrastructures, & Sexual Harassment Prevention Core taskforce'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {/* Kesehatan, Olahraga, & Disabilitas */}
                      <div className="bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                          {isId ? 'KESEHATAN, OLAHRAGA, & AKSES DIFABEL' : 'HEALTH, SPORTS, & ACCESSIBILITY WIDGETS'}
                        </span>

                        <div className="space-y-3 text-left">
                          <div className="bg-white p-3.5 rounded-xl border border-slate-205">
                            <span className="text-xs font-semibold text-purple-800 block font-mono">RSGMP & Klinik Pratama</span>
                            <p className="text-[10.5px] text-slate-600 font-sans leading-relaxed mt-1">
                              {isId
                                ? 'Mahasiswa aktif berhak mendapatkan pemeriksaan medis kesehatan fisik gratis dwi-bulanan di Rumah Sakit Gigi dan Mulut Pendidikan (RSGMP) Unsoed serta Klinik Pratama Unsoed.'
                                : 'Full-time student cards cover complimentary treatment and wellness visits across the Dental Hospital (RSGMP Unsoed) and Pratama General Clinics.'}
                            </p>
                          </div>

                          <div className="bg-white p-3.5 rounded-xl border border-slate-205">
                            <span className="text-xs font-semibold text-purple-800 block font-mono">Unsoed Sport Center</span>
                            <p className="text-[10.5px] text-slate-600 font-sans leading-relaxed mt-1">
                              {isId
                                ? 'Penyediaan lapangan olahraga indor lengkap untuk menjaga vitalitas dan kesenangan jasmaniah mahasiswa melingkupi bulu tangkis, futsal, tarung derajat, & tenis meja.'
                                : 'Central university facilities offer badminton halls, indoor futsal fields, gymnastics zones, and physical fitness centers.'}
                            </p>
                          </div>

                          <div className="bg-white p-3.5 rounded-xl border border-slate-205">
                            <span className="text-xs font-semibold text-purple-800 block font-mono">{isId ? 'Gedung Ramah Disabilitas (Lift & Ramp)' : 'Wheelchair Inclusivity (Lift & Ramp Structures)'}</span>
                            <p className="text-[10.5px] text-slate-600 font-sans leading-relaxed mt-1">
                              {isId
                                ? 'Konstruksi fisik gedung baru Laboratorium Terpadu FEB Unsoed dilengkapi lift khusus berukuran ramah kursi roda, serta ramp landai di setiap tikungan koridor demi keadilan mobilitas.'
                                : 'The newly inaugurated Integrated Business Laboratory incorporates automated elevator units designed explicitly for wheelchair support, coupled with anti-slip corridor ramps.'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Kebijakan Safe Campus PPKS */}
                      <div className="bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                        <div className="space-y-4">
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                            {isId ? 'SKELETON JARINGAN SAFE CAMPUS (ANTI DISKRIMINASI)' : 'SAFE CAMPUS NETWORKS (ZERO SHAME)'}
                          </span>

                          <p className="text-xs text-slate-600 leading-relaxed font-sans">
                            {isId
                              ? 'Lingkungan belajar yang bebas dari perundungan, pelecehan seksual, maupun kekerasan verbal dijamin kuat lewat dasar payung regulasi formal nasional dan internal universitas.'
                              : 'PSD3BI implements zero-tolerance directives against any visual or physical harassment, backed by rigorous statutory frameworks and institutional code bodies.'}
                          </p>

                          <div className="grid grid-cols-1 gap-2.5 font-sans text-[10.5px] text-slate-700">
                            <div className="flex items-start gap-2">
                              <span className="text-amber-500 shrink-0">⚖️</span>
                              <div>
                                <span className="font-bold">{isId ? 'Undang-Undang Payung PPKS' : 'Statutory Safety Acts'}</span>
                                <p className="text-[10px] text-slate-505 leading-relaxed mt-0.5">{isId ? 'Implementasi patuh terhadap Permendikbud Ristek No. 30 Tahun 2021 dan Peraturan Rektor No. 38/221.' : 'Rigorous alignment under Permendikbud No. 30/2021 and UNSOED Rectorate Charter No. 38/2021.'}</p>
                              </div>
                            </div>

                            <div className="flex items-start gap-2">
                              <span className="text-amber-500 shrink-0">🛡️</span>
                              <div>
                                <span className="font-bold">{isId ? 'Satgas PPKS Unsoed Terpusat' : 'Central PPKS Taskforce Command'}</span>
                                <p className="text-[10px] text-slate-505 leading-relaxed mt-0.5">{isId ? 'Satuan tugas penanganan kasus independen yang menjaga kerahasiaan identitas korban serta memberikan pendampingan hukum.' : 'An independent counseling taskforce protecting victims, securing identities, and deploying physical protection.'}</p>
                              </div>
                            </div>

                            <div className="flex items-start gap-2">
                              <span className="text-amber-500 shrink-0">🤝</span>
                              <div>
                                <span className="font-bold">{isId ? 'Konseling Sebaya Mahasiswa' : 'Peer Counselling Programs'}</span>
                                <p className="text-[10px] text-slate-505 leading-relaxed mt-0.5">{isId ? 'Konseling curhat santai dan rahasia sesama mahasiswa terbiasa menghadapi kendala emosional.' : 'Confidential, relaxed peer-to-peer discussions for student emotional stress relief.'}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-purple-50 border border-purple-105 p-3.5 rounded-xl text-[10px] text-purple-800 leading-relaxed font-sans">
                          {isId
                            ? '💡 Kebijakan ini meneguhkan iklim belajar yang aman, inklusif, dan adil bagi seluruh sivitas akademika tanpa memandang perbedaan suku, gender, maupun fisik.'
                            : '💡 These protections ensure a healthy, respectful, and safe campus context promoting academic concentration for all elements.'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 5: PENGEMBANGAN KARIER */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                        <Briefcase className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '5. Transisi Menuju Dunia Kerja & Inkubasi Karier' : '5. Career Nesting & Professional Workplace Transition'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Unsoed Career Portal, Pelatihan CV Profesional FEB, & Campus Hiring Industri Lintas Negara' : 'Central Career Directories, Professional Resumee Clinics, & Transnational Recruiting Conferences'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                      {/* Career Portal */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <span className="text-xs font-mono font-semibold text-indigo-700 block">🌐 UNSOED CAREER PORTAL</span>
                          <p className="text-xs text-slate-650 leading-relaxed font-sans">
                            {isId
                              ? 'Portal kemandirian karir alumni terintegrasi penuh yang menyajikan ribuan pendaftaran loker aktif, seleksi penyaluran rekrutmen magang pascasarjana, dan pemetaan data digital tracer study.'
                              : 'Direct electronic listings and digital job boards compiling verified entries for trainee, associate, and executive positions across industry circles.'}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-slate-200/60 mt-auto">
                          <a
                            href="https://scc.unsoed.ac.id/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10.5px] font-bold font-mono shadow-sm transition-all duration-155"
                          >
                            <span>{isId ? 'Akses Unsoed Career Portal' : 'Access Unsoed Career'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>

                      {/* Lab Career FEB */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between gap-4">
                        <div className="space-y-3">
                          <span className="text-xs font-mono font-semibold text-indigo-700 block">🏢 LAB PENGEMBANGAN KARIR & ALUMNI FEB</span>
                          <p className="text-xs text-slate-650 leading-relaxed font-sans">
                            {isId
                              ? 'Fasilitas bimbingan karir yang secara reguler mengadakan pelatihan penulisan riwayat hidup (CV) berstandar internasional, simulasi wawancara kerja (mock interview), serta mengundang rekruter multinasional lewat skema tahunan Campus Hiring.'
                              : 'Dedicated office hosting routine resume tailoring masterclasses, simulated job interviews, and recruiting workshops partnering directly with transnational organizations.'}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-slate-200/60 mt-auto">
                          <a
                            href="https://www.instagram.com/lab.career.alumni/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-indigo-800 hover:bg-indigo-900 text-white rounded-xl text-[10.5px] font-bold font-mono shadow-sm transition-all duration-155"
                          >
                            <span>{isId ? 'Kunjungi Instagram Lab Karir' : 'Visit Lab Career Instagram'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="tracking-widest">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : currentSection === 'acc-dosen' ? (
                /* ======================================================================
                   DETAILED DOSEN & TENDIK MANAGEMENT COMPONENT
                   ====================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-indigo-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold rounded-full font-mono">
                        <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Kriteria 4 • {isId ? 'Dosen & Tenaga Kependidikan' : 'Faculty & Staff Management'}</span>
                      </div>

                      <h1 className="text-2xl sm:text-3.5xl font-semibold leading-tight font-sans">
                        {isId ? 'Kecukupan, Kualifikasi, dan Pengelolaan SDM Unggul PSD3BI' : 'Faculty Sufficiency, Qualifications, and Elite HR Management'}
                      </h1>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl font-sans">
                        {isId 
                          ? 'Komitmen penuh dalam pemenuhan standar nasional pendidikan tinggi (SN-Dikti) dan Permendikbudristek No. 44 Tahun 2024 guna menyediakan tenaga pendidik serta kependidikan yang kredibel, bersertifikat kompetensi, dan berkiprah global.'
                          : 'Our absolute commitment to compliance with national higher education standards (SN-Dikti) & Ministerial Regulation No. 44/2024, providing globally active certified educators and executive admin staff.'}
                      </p>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 1: KECUKUPAN & REKOGNISI INTERNASIONAL DOSEN */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '1. Kecukupan, Kualifikasi, & Rekognisi Global Dosen Tetap' : '1. Sufficiency, Qualifications, & Global Academic Recognitions'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Distribusi Gelar S3/Doktor Pascasarjana, Sertifikasi Industri, & Pangkalan Publikasi 3 Tahun' : 'Doctorate Allocations, Professional Credentials, & 3-Year Research Output Repositories'}
                        </p>
                      </div>
                    </div>

                    {/* Visual Stats of Faculty Degrees & Functional Rank */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Pendidikan Kualifikasi */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-4 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-emerald-600" />
                          {isId ? 'KUALIFIKASI PENDIDIKAN DOSEN TETAP (18 DOSEN)' : 'EDUCATION DEGREES (18 FULL-TIME FACULTY)'}
                        </span>

                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                              <span>{isId ? 'S3 / Doktor Pascasarjana' : 'Doctorate / Ph.D Degree'}</span>
                              <span className="text-indigo-600 font-mono">11 {isId ? 'Dosen' : 'Faculty'} (61.11%)</span>
                            </div>
                            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                              <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: '61.11%' }} />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs font-semibold text-slate-800 mb-1">
                              <span>{isId ? 'S2 / Magister Pascasarjana' : 'Master Degree'}</span>
                              <span className="text-indigo-600 font-mono">7 {isId ? 'Dosen' : 'Faculty'} (38.89%)</span>
                            </div>
                            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                              <div className="bg-indigo-500 h-full rounded-full transition-all duration-500" style={{ width: '38.89%' }} />
                            </div>
                          </div>
                        </div>

                        <div className="bg-white p-3.5 rounded-xl border border-slate-220 text-[10px] font-mono space-y-1">
                          <span className="text-slate-400 block font-bold">{isId ? 'DASAR PENJAMINAN MUTU HUKUM' : 'REGULATORY QUALITY BASE'}</span>
                          <span className="text-slate-800 block font-bold">UU No. 14/2005 (Guru & Dosen) & UU No. 12/2012 (Pendidikan Tinggi)</span>
                          <p className="text-slate-500 font-sans leading-relaxed pt-1">
                            {isId 
                              ? 'Seluruh dosen tetap memiliki kualifikasi pascasarjana minimum Magister (S2), dengan mayoritas doktor (S3) lulusan nasional serta internasional.'
                              : 'All active full-time personnel maintain supreme post-graduate degrees complying tightly with statutory higher education provisions.'}
                          </p>

                          <div className="border-t border-slate-200 pt-3 mt-3 space-y-2">
                            <span className="text-slate-400 block font-bold uppercase tracking-wider text-[9px] mb-1">
                              {isId ? 'SK / Lampiran Pedoman Penjaminan Mutu' : 'Quality Assurance Directives & Appendices'}
                            </span>
                            <div className="grid grid-cols-1 gap-1.5 font-sans">
                              {[
                                { name: 'Undang-Undang Nomor 14 Tahun 2005', url: 'https://drive.google.com/file/d/1pUOYljtQ3fvceN0fuc5lmuS5F1P4l1Q5/view?usp=sharing' },
                                { name: 'Undang-Undang Nomor 12 Tahun 2012', url: 'https://drive.google.com/file/d/1BAlrUwUbYrSWGd4mApbv7YJxVSi8raRb/view?usp=drive_link' },
                                { name: 'Permendikbudristek Nomor 44 Tahun 2024', url: 'https://drive.google.com/file/d/1X6TaeV9rgPUIU-03KipD_64nRUY5gJPO/view?usp=drive_link' },
                                { name: 'Permenristekdikti Nomor 28 Tahun 2017', url: 'https://drive.google.com/file/d/1dpQViy3DlUizac-l4kh-ve4p08DXORHV/view?usp=sharing' },
                                { name: 'Peraturan Rektor Unsoed No 35 Tahun 2023', url: 'https://drive.google.com/file/d/1QikvRnuS--s_JJJjpM-gA_HD6HoMeuc0/view?usp=sharing' }
                              ].map((item, idx) => (
                                <a
                                  key={idx}
                                  href={item.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded hover:bg-emerald-50/20 text-slate-700 hover:text-emerald-950 transition-colors"
                                >
                                  <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                  <span className="text-[10px] font-semibold truncate flex-1">{item.name}</span>
                                  <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                                </a>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Jabatan Fungsional Akademik */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-4 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-emerald-600" />
                          {isId ? 'DISTRIBUSI JABATAN FUNGSIONAL DOSEN (JAFUNG)' : 'ACADEMIC FUNCTIONAL RANKINGS'}
                        </span>

                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { rank: isId ? 'Guru Besar (Prof.)' : 'Full Professor', count: '1', pct: '5.56%', color: 'from-amber-500 to-yellow-400' },
                            { rank: isId ? 'Lektor Kepala' : 'Associate Prof.', count: '9', pct: '50.00%', color: 'from-emerald-600 to-teal-500' },
                            { rank: isId ? 'Lektor' : 'Assistant Prof.', count: '7', pct: '38.89%', color: 'from-indigo-600 to-blue-500' },
                            { rank: isId ? 'Asisten Ahli' : 'Instructor Lecturer', count: '1', pct: '5.56%', color: 'from-slate-600 to-slate-500' }
                          ].map((f, fIdx) => (
                            <div key={fIdx} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col justify-between">
                              <span className="text-[10px] font-semibold text-slate-800 block truncate leading-none mb-1">{f.rank}</span>
                              <div className="flex items-baseline gap-1 mt-1">
                                <span className="text-lg font-semibold text-slate-900 leading-none">{f.count}</span>
                                <span className="text-[10px] font-mono text-zinc-400 font-bold">({f.pct})</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Professional Certifications Bar */}
                        <div className="bg-emerald-50 border border-emerald-205 p-3 rounded-xl">
                          <span className="text-[9px] font-mono font-semibold text-emerald-800 block">{isId ? 'LISENSI & SERTIFIKASI PROFESIONAL DOSEN' : 'PROFESSIONAL COMPETENCY CERTIFICATES'}</span>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {['CPMA', 'Certified Human Capital Professional', 'CSRS', 'CSME'].map((badge, bIdx) => (
                              <span key={bIdx} className="bg-white border border-emerald-200 text-emerald-700 text-[8.5px] font-mono px-2 py-0.5 rounded font-semibold">{badge}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Rekognisi Global & Kontribusi Intelektual Dosen */}
                    <div className="space-y-3 pt-3 border-t border-slate-100 text-left">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono flex items-center gap-1.5">
                        <Globe className="w-4 h-4 text-emerald-600 animate-pulse" />
                        {isId ? 'Daftar Panel Rekognisi Global & Kontribusi Akademik Dosen' : 'Global Faculty Recognitions & Intellect Contributor Portfolio'}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                        {[
                          { name: 'Dr. Hijroh Rokhayati', role: isId ? 'Hibah Riset IRC Internasional / Kepakaran' : 'IRC International Grants Winner', descId: 'Terpilih mengawal draf riset kolaboratif internasional bersama mitra universitas terpandang.', descEn: 'Awarded overseas grants leading state investigation on global commodities trade.' },
                          { name: 'Kiky Srirejeki Ph.D', role: isId ? 'Publikasi Jurnal Scopus Q1' : 'Scopus Q1 Editor / Author', descId: 'Mempublikasikan hasil riset akuntansi dagang di jurnal bereputasi tinggi Q1 Scopus.', descEn: 'Active reviewer and lead author of accounting records in prestigious Q1 journals.' },
                          { name: 'Agung Praptapa Ph.D', role: isId ? 'Praktisi Bisnis & Konsultan Industri' : 'Executive Business Consultant', descId: 'Aktif mengampu lokakarya bisnis korporas, perbaikan manajemen, serta kepemimpinan.', descEn: 'Conducts regular executive trainings and corporate organizational turnarounds.' },
                          { name: 'Prof. Ade Banani', role: isId ? 'Guru Besar & Ahli Negosiasi Dagang' : 'Distinguished Professor', descId: 'Mengeksplorasi strategi regulasi bisnis makro internasional di forum strategis nasional.', descEn: 'Drives national regulatory and macro-economic policy frameworks.' },
                          { name: 'Dr. Weni Novandari', role: isId ? 'Hibah Penelitian Nasional LPPM' : 'National Research Grant Recipient', descId: 'Mendapatkan pendanaan riset strategis dari LPPM untuk mendesain model UMKM ekspor.', descEn: 'Empowered local export-oriented SME models funded under LPPM national schemes.' },
                          { name: 'Dr. Poppy Dian Indira', role: isId ? 'Asesor LAMEMBA Terakreditasi' : 'Accredited LAMEMBA National Assessor', descId: 'Menjalankan fungsi pengawasan mutu perguruan tinggi ekonomi mandiri seluruh Indonesia.', descEn: 'Appointed assessor auditing institutional quality metrics across economic campuses.' },
                          { name: 'Dr. Dian Purnomo Jati', role: isId ? 'Visiting Lecturer Internasional' : 'International Visiting Lecturer', descId: 'Menyelenggarakan kuliah tamu di berbagai kampus regional Asia-Pasifik secara hibrid.', descEn: 'Deploys guest lecture blocks in trade and global supply chains.' },
                          { name: 'Dr. Ade Irma Anggraeni', role: isId ? 'Koordinator Riset CulTa Project' : 'CulTa Project Principal Lead', descId: 'Proyek kultural berbasis integrasi wirausaha lokal dengan pasar komoditas ekspor.', descEn: 'Intercultural project aligning traditional agricultural output for cross-border export.' },
                          { name: 'Bagas Gumintang', role: isId ? 'Reviewer Scopus Q2 Internasional' : 'Active Scopus Q2 Peer Reviewer', descId: 'Melaksanakan peninjauan artikel ilmiah pada draf jurnal ekonomi bisnis internasional.', descEn: 'Regularly reviews newly-submitted paper drafts for international trade indexes.' },
                          { name: 'Filda Khoirun Nikmah', role: isId ? 'Dosen Muda Inisiator Riset Digital' : 'Junior Faculty / Digital Innovator', descId: 'Mengembangkan model simulasi platform logistik hibrida laboratorium perdagangan.', descEn: 'Coordinates trade simulation environments and laboratory exercises.' }
                        ].map((doc, dIdx) => (
                          <div key={dIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between">
                            <div className="space-y-1">
                              <span className="text-[8.5px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">{doc.role}</span>
                              <span className="text-xs font-semibold text-slate-800 block pt-1.5">{doc.name}</span>
                              <p className="text-[10px] text-slate-500 font-sans leading-relaxed">{isId ? doc.descId : doc.descEn}</p>
                            </div>

                            {/* Additional verified document links requested */}
                            {(() => {
                              let docLink = null;
                              let btnText = '';
                              if (doc.name.includes('Kiky')) {
                                docLink = 'https://drive.google.com/file/d/1h3uWMdsV6-8DvJ8i5XRWH11LyneBSqfL/view?usp=sharing';
                                btnText = isId ? 'Visiting Lecturer UUM' : 'UUM Visiting Lecturer Doc';
                              } else if (doc.name.includes('Agung')) {
                                docLink = 'https://drive.google.com/file/d/1y5YZfDm_94v9VoPMDnuf2M1Z4uL-OQ0D/view?usp=sharing';
                                btnText = isId ? 'Visiting Lecture Teikyo' : 'Teikyo Visiting Lecture Doc';
                              } else if (doc.name.includes('Ade Banani') || doc.name.includes('Weni')) {
                                docLink = 'https://drive.google.com/file/d/1r-evvm7irq__EI6X6crNPkchJh-XrjNN/view?usp=sharing';
                                btnText = isId ? 'Co-Teaching Class Vietnam' : 'Vietnam Co-Teaching Doc';
                              } else if (doc.name.includes('Poppy')) {
                                docLink = 'https://drive.google.com/drive/folders/1idR2RBj8bLXAY9UWfzkzSA0f0Y6P3GtH?usp=sharing';
                                btnText = isId ? 'Guest Lecture KIET Pakistan' : 'KIET Pakistan Guest Lecture';
                              }

                              if (!docLink) return null;
                              return (
                                <a
                                  href={docLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 hover:text-emerald-950 text-[9px] font-bold rounded transition-colors uppercase font-mono tracking-wide"
                                >
                                  <FileText className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                                  <span>{btnText}</span>
                                  <ExternalLink className="w-2.5 h-2.5 shrink-0 ml-1 opacity-70" />
                                </a>
                              );
                            })()}

                            <div className="mt-3 pt-2.5 border-t border-slate-200/50 flex justify-between text-[8px] font-mono text-slate-400">
                              <span>QUALIFIED STATUS</span>
                              <span className="text-emerald-600 font-bold flex items-center gap-0.5">
                                <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                                {isId ? 'AKTIF' : 'ACTIVE'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Ringkasan Performa Publikasi Tridharma Dosen (Last 3 Years) */}
                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-left space-y-4">
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        {isId ? 'PANGKALAN DATA & STATISTIK PUBLIKASI DOSEN (3 TAHUN TERAKHIR)' : '3-YEAR SCHOLARLY PUBLICATION DATABASES'}
                      </span>

                      <p className="text-xs text-slate-600 leading-relaxed font-sans">
                        {isId
                          ? 'Dosen Tetap PSD3BI berkomitmen menghasilkan luaran ilmiah berkualitas tinggi yang terpublikasi di berbagai kancah konferensi, prosiding, serta jurnal bereputasi tinggi.'
                          : 'Our full-time faculty maintain high research intensity, resulting in a large collection of journal publications and expert proceedings.'}
                      </p>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5 font-mono text-center">
                        {[
                          { count: '24', typeId: 'Jurnal Int. Bereputasi', typeEn: 'Reputable Int. Journal' },
                          { count: '24', typeId: 'Jurnal Int. Mandiri', typeEn: 'Int. Non-Scopus Journal' },
                          { count: '56', typeId: 'Jurnal Nas. Terakreditasi', typeEn: 'Accredited Nat. Journal' },
                          { count: '21', typeId: 'Nasional Tidak Terred', typeEn: 'Non-Accredited Journal' },
                          { count: '92', typeId: 'Seminar Internasional', typeEn: 'Int. Seminar Papers' },
                          { count: '9', typeId: 'Seminar Nasional', typeEn: 'Nat. Seminar Papers' }
                        ].map((pub, pIdx) => (
                          <div key={pIdx} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col justify-between hover:scale-105 transition-transform">
                            <span className="text-2xl font-semibold text-emerald-600 block leading-none">{pub.count}</span>
                            <span className="text-[8.5px] font-semibold text-slate-500 block leading-tight pt-1">{isId ? pub.typeId : pub.typeEn}</span>
                          </div>
                        ))}
                      </div>

                      <div className="bg-emerald-50 border border-emerald-150 p-3 rounded-xl text-[10px] text-emerald-900 leading-relaxed font-sans">
                        {isId
                          ? '💡 Catatan Publikasi PkM (Pengabdian Masyarakat): Selain luaran teoretik murni, dosen tetap secara kontinu memublikasikan draf hasil hilirisasi program pengabdian pelaku usaha mikro kecil dan koperasi ekspor banyumas.'
                          : '💡 Community Engagement (PkM) Output: In addition to scholarly papers, our team publishes direct translations of local micro-trade coaching logs and export advisory projects.'}
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 2: BEBAN KERJA & SISTEM EVALUASI KINERJA DOSEN */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
                        <ClipboardCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '2. Beban Kerja & Sistem Evaluasi Kinerja Penugasan Dosen' : '2. Quality Assured Workloads & Digitized Performance Evaluations'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Rapat Tinjauan Manajemen (RTM), Batas Proposal LPPM 2025, & Integrasi e-Kinerja SISTER' : 'Management Review Protocols, Max 2 Research Proposals Limit, & Integrated SISTER Sync'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
                      {/* Mekanisme Penugasan & RTM */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                          <CheckCircle2 className="w-3.5 h-3.5 text-orange-600" />
                          {isId ? 'MEKANISME PENUGASAN PORPOSIONAL & MONITORING' : 'BALANCED TASK ALLOCATION & MONITORING'}
                        </span>

                        <div className="space-y-3.5 font-sans text-xs">
                          <div className="space-y-1">
                            <span className="font-semibold text-slate-800 block font-mono">{isId ? 'Rapat Tinjauan Manajemen (RTM)' : 'Management Review Sessions (RTM)'}</span>
                            <p className="text-slate-600 leading-relaxed">
                              {isId
                                ? 'Pembagian penugasan Tri Dharma (Pendidikan, Penelitian, Pengabdian) diatur proporsional sebelum semester berjalan lewat forum formal RTM FEB UNSOED selaras dengan Peraturan Rektor No. 35 Tahun 2023.'
                                : 'Academic credits distribution is allocated transparently through the RTM assembly prior to class sessions according to Rectorate Resolution No. 35/2023.'}
                            </p>
                          </div>

                          <div className="border-t border-slate-200 pt-3 space-y-1">
                            <span className="font-semibold text-slate-800 block font-mono">{isId ? 'Batasan Proposal Hibah Pendanaan' : 'Active Proposal Restrictions'}</span>
                            <p className="text-slate-600 leading-relaxed">
                              {isId
                                ? 'Guna menjaga konsentrasi serta keadilan hak kelayakan hibah riset eksternal, dosen tetap dibatasi mengirimkan maksimum 2 proposal aktif per tahun di bawah Panduan LPPM 2025.'
                                : 'To preserve academic output quality, faculty leads are restricted to a maximum of 2 active research submissions per cycle under the LPPM 2025 guidebooks.'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Integrasi Pelaporan SISTER & e-Kinerja */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                            <Database className="w-3.5 h-3.5 text-orange-600" />
                            {isId ? 'INKUBASI DIGITALISASI BEBAN KERJA DOSEN (BKD)' : 'SISTER & DIGITIZED BKD PORTALS'}
                          </span>

                          <div className="space-y-3 pt-3">
                            <p className="text-xs text-slate-600 leading-relaxed font-sans">
                              {isId
                                ? 'PSD3BI telah bertransisi penuh ke pelaporan beban kerja dosen (BKD) berbasis digital secara transparan sesuai standar nasional beban mengajar yaitu 12 hingga 16 SKS ekuivalen per semester.'
                                : 'The study program ensures comprehensive compliance of the national BKD quotas (12-16 credits per semester) utilizing integrated public cloud infrastructures.'}
                            </p>

                            <div className="space-y-2 font-mono text-[10.5px]">
                              <div className="bg-white p-3 rounded-xl border border-slate-200 text-left">
                                <span className="text-xs font-semibold text-orange-800 block">SISTER (Sistem Informasi Sumberdaya Terintegrasi)</span>
                                <span className="text-[10px] text-slate-500 font-sans block leading-normal mt-1">
                                  {isId ? 'Sinkronisasi profil akademik dosen, riwayat hibah eksternal, dan dokumen sertifikat BNSP nasional.' : 'Synchronizes lecturer credentials, validated certificates, and grant allocations directly.'}
                                </span>
                              </div>

                              <div className="bg-white p-3 rounded-xl border border-slate-200 text-left">
                                <span className="text-xs font-semibold text-orange-800 block">Aplikasi e-Kinerja & PKP/SKP</span>
                                <span className="text-[10px] text-slate-500 font-sans block leading-normal mt-1">
                                  {isId ? 'Evaluasi kerja aparatur sipil negara terintegrasi dengan kementerian diatur patuh di bawah Peraturan Menteri PANRB No. 6 Tahun 2022.' : 'Evaluates civil servant performance targets compliant under PANRB Ministerial Ordinance No. 6/2022.'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 3: SINERGI PRAKTISI INDUSTRI (LINK AND MATCH) */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '3. Link and Match: Sinergi Praktisi Industri & Dosen Tamu' : '3. Link and Match: Industry Expert Synergy & Guest Faculties'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Kolaborasi Pembelajaran Praktisi, Dosen Kemitraan Luar Negeri, & Aliansi Sektor Makro' : 'Experiential Industrial Classes, Allied Global Instructors, & Strategic Agency Affiliations'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Daftar Dosen Praktisi Profesional */}
                      <div className="lg:col-span-7 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-3 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                          <UserCheck className="w-3.5 h-3.5 text-indigo-900" />
                          {isId ? 'ETALASE DOSEN PRAKTISI PROFESIONAL (LOKAL & SEKTOR GLOBAL)' : 'ALLIED INDUSTRIAL PRACTITIONERS & GLOBAL GUEST LEADS'}
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {[
                            { name: 'Chandra Hadi Prayoga', tag: 'MARKPLUS', classId: 'Pemasaran Digital & Ekspor Inovatif', classEn: 'Digital Trade Marketing' },
                            { name: 'Dr. Astri Rumondang', tag: 'CORPORATE LEADER', classId: 'E-Commerce & Logistik Internasional', classEn: 'Export E-Commerce Logistics' },
                            { name: 'Galih Pratiknyo', tag: 'FINANCIAL INDUSTRY', classId: 'Studi Regulasi Valas & Transaksi Dagang', classEn: 'Forex & International Trade Settlements' },
                            { name: 'Dr. Sakinah Shukri', tag: 'MSU MALAYSIA', classId: 'Dosen Tamu Internasional / Cross-Cultural', classEn: 'Intercultural Business Negotiations', link: 'https://www.instagram.com/p/DBl1ehYv8v4/' },
                            { name: 'Prof. Bulent Esiyok', tag: 'GLOBAL SCHOLAR', classId: 'Analisis Bisnis Sektor Komoditas Global', classEn: 'Global Macro Trade Analysis', link: 'https://www.instagram.com/p/DDdTnQnTt6P/?img_index=1' },
                            { name: 'Dr. Aidi Ahmi', tag: 'UUM MALAYSIA', classId: 'Pemodelan Sistem Akuntansi Ekspor Impor', classEn: 'Simulated Trade & Customs Accounting', link: 'https://drive.google.com/drive/folders/1ciFC69enL2Kqq34vkF7NjlsgS5oEFEww?usp=sharing' }
                          ].map((prak, pIdx) => (
                            <div key={pIdx} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col justify-between">
                              <div>
                                <span className="text-[8px] font-mono font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded">{prak.tag}</span>
                                <span className="text-xs font-semibold text-slate-800 block pt-1.5 font-sans">
                                  {prak.link ? (
                                    <a 
                                      href={prak.link} 
                                      target="_blank" 
                                      rel="noopener noreferrer" 
                                      className="hover:text-indigo-600 hover:underline inline-flex items-center gap-1 transition-colors"
                                    >
                                      {prak.name}
                                      <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                                    </a>
                                  ) : (
                                    prak.name
                                  )}
                                </span>
                                <span className="text-[10px] text-slate-500 font-sans block leading-normal mt-0.5">{isId ? prak.classId : prak.classEn}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Daftar Institusi/Korporasi yang terlibat dalam Praktisi Mengajar */}
                      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                            <Landmark className="w-3.5 h-3.5 text-indigo-900" />
                            {isId ? 'DAFTAR MITRA KORPORAT & INSTITUSI NASIONAL' : 'AFFILIATED DOMESTIC CORPORATE & AGENCY BRANDS'}
                          </span>

                          <p className="text-xs text-slate-600 leading-relaxed font-sans pt-3">
                            {isId
                              ? 'PSD3BI berjejaring erat dengan berbagai institusi nasional dan multinasional untuk membiayai program magang, mensponsori sertifikasi, dan memberikan kuliah praktis:'
                              : 'We align curriculum outcomes with dominant domestic entities and state planning offices, offering student mentorships and expert evaluations:'}
                          </p>

                          <div className="flex flex-wrap gap-2 pt-4">
                            {[
                              'PNM', 'Bappenas', 'BRIN', 'DJPB', 'Bank Indonesia (BI)', 
                              'HIPMI', 'Kementerian Perdagangan', 'MarkPlus', 'PT Tambi', 'BRI'
                            ].map((part, pIdx) => (
                              <span key={pIdx} className="bg-white border border-slate-250 text-slate-700 text-[10px] font-bold px-2 py-1 rounded-lg font-mono shadow-xs hover:border-slate-400 transition-colors">{part}</span>
                            ))}
                          </div>
                        </div>

                        <div className="bg-amber-50 border border-amber-205 p-3 rounded-xl text-[10px] text-amber-900 font-sans mt-2">
                          {isId
                            ? '💡 Sinergi Link-and-Match ini menjamin materi pembelajaran di kelas senantiasa relevan dengan tantangan rill pasar ekspor-impor di lapangan korporat terdepan.'
                            : '💡 Experiential link-and-match operations assert high readiness of graduating cohorts targeting multinational trade roles.'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 4: KUALIFIKASI & PENGEMBANGAN TENAGA KEPENDIDIKAN (TENDIK) */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '4. Kualifikasi, Rekrutmen, & Pengembangan Tenaga Kependidikan' : '4. Staff Qualifications, Transparant Recruitment, & Global Upskilling'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Pemandangan 28 Tendik, Skema Seleksi CAT-SKB, Benchmarking Internasional, & Ekosistem SSO KORI' : 'Auditing team of 28 Personnel, Objective CAT Screening, Global Benchmarking, & SSO KORI Platforms'}
                        </p>
                      </div>
                    </div>

                    {/* Kualifikasi Tendik & Layanan */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Struktur Kecukupan Tendik */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 text-slate-800">
                          <Users className="w-3.5 h-3.5 text-purple-600" />
                          {isId ? 'STRUKTUR KECUKUPAN & TUGAS FUNGSIONAL (28 TENDIK)' : 'STAFF ROSTER & ROLES (28 REPRESENTATIVE PERSONNELS)'}
                        </span>

                        <div className="space-y-2 font-sans text-xs">
                          <p className="text-slate-600 leading-relaxed">
                            {isId
                              ? 'FEB UNSOED mengalokasikan unit dukungan administrasi luhur berkekuatan 28 Tenaga Kependidikan (Tendik) terbagi ke dalam berbagai tugas penunjang operasional:'
                              : 'FEB UNSOED distributes a robust back-office roster of 28 civil-service administrative support personnel across strategic operational sectors:'}
                          </p>

                          <div className="grid grid-cols-2 gap-2 text-[10.5px] font-mono">
                            <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                              <span className="text-purple-800 block font-semibold">{isId ? 'Administrasi Akademik' : 'Academic Registrar'}</span>
                              <span className="text-[10px] text-slate-400 font-sans block mt-0.5">{isId ? 'Verifikasi draf KRS & Yudisium' : 'KRS audits & degree checkout logs'}</span>
                            </div>

                            <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                              <span className="text-purple-800 block font-semibold">{isId ? 'Urusan Keuangan' : 'Finance & Budgeting'}</span>
                              <span className="text-[10px] text-slate-400 font-sans block mt-0.5">{isId ? 'Pembukuan tagihan & kas harian' : 'Student fee checkouts'}</span>
                            </div>

                            <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                              <span className="text-purple-800 block font-semibold">{isId ? 'Pengelola Laboratorium' : 'Laboratory Officers'}</span>
                              <span className="text-[10px] text-slate-400 font-sans block mt-0.5">{isId ? 'Perawatan IT & Lisensi Impor' : 'System backups & software licenses'}</span>
                            </div>

                            <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                              <span className="text-purple-800 block font-semibold">{isId ? 'Unit Sistem Informasi' : 'Digital Infrastructure'}</span>
                              <span className="text-[10px] text-slate-400 font-sans block mt-0.5">{isId ? 'Keamanan data & siber portal' : 'SaaS server uptime maintenance'}</span>
                            </div>
                          </div>
                        </div>

                        {/* Certification stat */}
                        <div className="bg-purple-50 border border-purple-150 p-3 rounded-xl flex items-center justify-between font-mono">
                          <span className="text-[10px] font-semibold text-purple-900">{isId ? 'SERTIFIKASI KOMPETENSI TENDIK' : 'CERTIFIED SKILLSET RATE'}</span>
                          <span className="text-sm font-semibold text-purple-700">45.71%</span>
                        </div>
                      </div>

                      {/* Alur Seleksi Rekrutmen & Pengembangan Tendik */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                          {isId ? 'REKRUTMEN TRANSPARAN & BEASISWA LANJUT STUDI' : 'STAFF SELECTIONS & ACADEMIC UPGRADES'}
                        </span>

                        <div className="space-y-3 font-sans text-xs">
                          <div className="space-y-1">
                            <span className="font-bold text-slate-800 block font-mono">{isId ? 'Saringan CAT-SKB Transparan' : 'CAT merit evaluations'}</span>
                            <p className="text-slate-600 leading-normal">
                              {isId
                                ? 'Penerimaan tendik baru dijalankan selaras sistem kementerian berbasis Computer Assisted Test (CAT) menyaring kompetensi dasar (TWK, TIU, TKP) serta Seleksi Kompetensi Bidang (SKB) tertulis.'
                                : 'All newly admitted operational personnel pass governmental standards using the CAT platform (testing TWK, TIU, TKP) combined with practical writing tests (SKB).'}
                            </p>
                          </div>

                          <div className="border-t border-slate-220 pt-2.5 space-y-1">
                            <span className="font-bold text-slate-800 block font-mono">{isId ? 'Skema Pendanaan Studi Lanjut' : 'Sponsored Degree Upgrades'}</span>
                            <p className="text-slate-600 leading-normal">
                              {isId
                                ? 'Unsoed memfasilitasi beasiswa studi lanjut pendukung jenjang karir tendik formal diatur kredibel berdasarkan payung hukum Peraturan Rektor No. 27 Tahun 2025 dan No. 3 Tahun 2020.'
                                : 'Academic tuition funding is provided seamlessly for tendik staff upgrading their formal ranks under UNSOED Rectorate Rules No. 27/2025 and No. 3/2020.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Spotlight Benchmarking Internasional Tendik */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-3 border-t border-slate-100 text-left">
                      {/* Spotlight Profile */}
                      <div className="lg:col-span-6 bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
                        <span className="text-[9.5px] font-mono font-semibold text-amber-700 bg-amber-50 border border-amber-205 px-2.5 py-1 rounded inline-block">INTERNATIONAL BENCHMARKING SPOTLIGHT</span>
                        <h4 className="text-xs font-semibold text-slate-800 font-mono pt-1">Yuniasih Septi Wardani, S.H.</h4>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {isId
                            ? 'Sebagai representasi keunggulan tata pamong FEB UNSOED, Ibu Yuniasih Septi Wardani, S.H. ditunjuk melangsungkan lokakarya benchmarking eksekutif internasional ke sejumlah universitas berkelas dunia guna menyelaraskan rekam sistem registrasi mahasiswa di berbagai penjuru dunia.'
                            : 'As a prime model of administrative mastery, Yuniasih Septi Wardani, S.H. successfully engaged in global benchmarking programs across world-leading campuses, mapping advanced global education systems directly.'}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-2 font-mono text-[9px] text-slate-550">
                          {['Selcuk University Turkey', 'MSU Malaysia', 'Maria Curie Poland', 'Furtwangen University Germany'].map((u, ui) => (
                            <span key={ui} className="bg-white border border-slate-200 px-2 py-0.5 rounded font-semibold">{u}</span>
                          ))}
                        </div>
                      </div>

                      {/* Ekosistem Integrasi Digital SSO Kori */}
                      <div className="lg:col-span-6 bg-slate-900 border border-slate-800 text-slate-300 p-5 rounded-2xl flex flex-col justify-between">
                        <div className="space-y-2">
                          <span className="text-[9.5px] font-mono font-semibold text-amber-500 block">🔒 INTEGRATED DIGITAL ECOSYSTEM • SSO KORI</span>
                          <span className="text-xs font-semibold block pt-1 text-white">{isId ? 'SSO KORI UNSOED (Satu Pintu Layanan)' : 'SSO KORI UNSOED SINGLE SIGN-ON PLATFORM'}</span>
                          <p className="text-[10.5px] text-slate-400 leading-normal font-sans">
                            {isId
                              ? 'Di bawah naungan Unit LPTIK, seluruh tata pamong tendik menguasai penuh ekosistem layanan digital terintegrasi satu pintu menghemat durasi birokrasi harian.'
                              : 'Under university LPTIK guidelines, administrative units operate an all-inclusive single sign-on cloud system ensuring zero paperwork delays:'}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-4 font-mono text-[9px] text-slate-400">
                          {['SIA (Akademik)', 'ELDIRU (LMS)', 'SIKD (Surat Dinas)', 'SIINTAN (Inventaris)', 'SIREMUN (Keuangan)', 'SIKERMA (Kerjasama)'].map((p, pidx) => (
                            <span key={pidx} className="bg-slate-850 border border-indigo-950/50 text-indigo-200 px-2 py-1 rounded font-semibold">{p}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="font-bold">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : currentSection === 'acc-keuangan' ? (
                /* ======================================================================
                   DETAILED FINANCE & INFRASTRUCTURE COMPONENT
                   ====================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-indigo-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[10px] font-semibold rounded-full font-mono">
                        <Landmark className="w-3.5 h-3.5 text-amber-400" />
                        <span>Kriteria 5 • {isId ? 'Keuangan, Sarana, dan Prasarana' : 'Finance & Physical Resources'}</span>
                      </div>

                      <h1 className="text-2xl sm:text-3.5xl font-semibold leading-tight font-sans">
                        {isId ? 'Transparansi Keuangan dan Akuntabilitas Sarana Prasarana PSD3BI' : 'Financial Transparency & Asset Accountability of PSD3BI'}
                      </h1>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl font-sans">
                        {isId 
                          ? 'Mewujudkan keberlanjutan mutu Tridharma melalui perencanaan anggaran berbasis partisipasi aktif, optimalisasi fasilitas fisik termutakhir, serta pemenuhan ekosistem virtual satu pintu yang andal.'
                          : 'Ensuring absolute Tridharma quality excellence backed by multi-channel participatory budgeting models, world-class physical labs, and a resilient, fully integrated virtual campus.'}
                      </p>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 1: TATA KELOLA KEUANGAN & ANGGARAN BLU */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                        <Database className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '1. Perencanaan, Pengelolaan Keuangan, & Laporan Akuntabilitas' : '1. Financial Planning, Budget Administrations, & Audit Transparencies'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Alur Penganggaran Musrenbang SIMAPAN, Sistem Kas ELFINA, & Audit KAP' : 'Musrenbang Budget Proposals, Digitized ELFINA Payments, & External KAP Audit Certification'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Sirkular Penganggaran Partisipatif */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <RefreshCw className="w-3.5 h-3.5 text-indigo-900" />
                          {isId ? 'ALUR SIKLUS PENGANGGARAN PARTISIPATIF' : 'PARTICIPATORY BUDGET CYCLE'}
                        </span>

                        <div className="space-y-3 relative pl-4 border-l-2 border-indigo-200 text-xs">
                          {[
                            { title: isId ? 'Usulan Rencana Kerja Prodi' : 'Program Work Plan Proposed', descId: 'Penyusunan anggaran berangkat dari usulan detail tiap laboratorium, dosen pembina, dan himpunan kemahasiswaan.', descEn: 'Curriculum requirements, student councils, and laboratory upgrades formulate basic lists.' },
                            { title: 'Musrenbang & RBA Definitif', descId: 'Diskusi Rencana Bisnis & Anggaran (RBA) inter-fakultas melalui forum Musyawarah Perencanaan Pembangunan (Musrenbang).', descEn: 'Inter-faculty planning checks and adjusts targets to generate official Business & Budget Sheets (RBA).' },
                            { title: 'Sistem Informasi SIMAPAN', descId: 'Perekaman terpadu usulan kerja bersumber dari sistem perencanaan anggaran dan pelaporan terpusat.', descEn: 'Consolidates all targets online to maintain budget allocation validity across activities.' },
                            { title: 'Sistem Perbendaharaan ELFINA', descId: 'Eksekusi transaksi pembayaran non-tunai realtime, penandatanganan SPP digital, and monitoring arus kas harian.', descEn: 'Runs real-time cashless accounting, digital billing assertions, and ledger management.' }
                          ].map((step, sIdx) => (
                            <div key={sIdx} className="relative group text-left">
                              <div className="absolute -left-[23px] top-1 w-2 h-2 bg-indigo-650 rounded-full border border-white group-hover:scale-125 transition-transform" />
                              <span className="text-xs font-semibold text-slate-800 block font-mono">{step.title}</span>
                              <p className="text-[10px] text-slate-500 leading-relaxed font-sans">{isId ? step.descId : step.descEn}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Profil Keuangan & Audit Berkala */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-indigo-900" />
                            {isId ? 'PROFIL KEUANGAN & PENGAWASAN AUDIT BERKALA' : 'REVENUE PROFILES & MULTI-RAIL INDEPENDENT AUDITS'}
                          </span>

                          <div className="space-y-3 pt-3">
                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-3">
                              <div className="space-y-1">
                                <span className="text-xs font-semibold text-slate-800 block">{isId ? 'Pendapatan UPPS (Rata-rata TS-2 ke TS)' : 'Avg. Faculty Revenue Profile (UPPS)'}</span>
                                <span className="text-lg font-semibold text-indigo-650 block leading-none font-mono">Rp59,3 Miliar</span>
                                <span className="text-[10px] text-slate-400 block font-sans">
                                  {isId ? 'Rerata akumulasi pembiayaan operasional tahunan di tingkat fakultas.' : 'Represents robust operational scale supporting large infrastructural works.'}
                                </span>
                              </div>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-3">
                              <div className="space-y-1">
                                <span className="text-xs font-semibold text-slate-800 block">{isId ? 'Pendapatan Khusus PSD3BI' : 'Avg. PSD3BI Program Allocations'}</span>
                                <span className="text-lg font-semibold text-emerald-650 block leading-none font-mono">Rp4,6 Miliar</span>
                                <span className="text-[10px] text-slate-400 block font-sans">
                                  {isId ? 'Alokasi khusus operasional pendidikan, gaji dosen, tendik, kemahasiswaan.' : 'Guarantees comprehensive funding of modern trade labs and student internships.'}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-amber-50 border border-amber-205 p-3.5 rounded-xl text-[10px] text-amber-900 leading-relaxed font-sans">
                          <span className="font-semibold block text-[10px] font-mono mb-1">⚖️ REGULASI HUKUM & AUDIT BEBAS TEMUAN</span>
                          {isId
                            ? 'Kebijakan diatur di bawah payung Peraturan Rektor No. 19/2018 dan No. 35/2018. Laporan LAKIP secara tahunan diaudit ketat oleh SPI (Satuan Pengawas Internal), Kantor Akuntan Publik (KAP) Arnestesa, serta BPK RI.'
                            : 'All operations strictly align with Rectorate Rules No. 19/2018 & No. 35/2018. Integrated LAKIP records undergo audit checks by the institutional SPI, KAP Arnestesa, and the supreme state BPK.'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 2: DEBERLANJUTAN FINANSIAL & DIVERSIFIKASI */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '2. Keberlanjutan Finansial & Diversifikasi Pendapatan' : '2. Financial Sustainability & Revenue Diversification'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? '4 Arus Penerimaan Utama, Inkubasi RGU, & Ekosistem Hibah Kompetitif PKKM' : '4 Dominant Value Inflows, Brevet Revenues, & National PKKM Innovation Grants'}
                        </p>
                      </div>
                    </div>

                    {/* 4 Arus Penerimaan Utama */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {[
                        { title: isId ? 'ALOKASI PEMERINTAH' : 'GOVERNMENT STATE AID', cat: 'APBN / BLU', descId: 'Kompensasi belanja gaji pegawai aparatur sipil negara dan pendanaan riset formal nasional.', descEn: 'Secures permanent faculty compensation and standard state-sponsored project funds.' },
                        { title: isId ? 'KEMITRAAN MAHASISWA' : 'STUDENT TUITION TUITION', cat: 'UKT SEST-REGULAR', descId: 'Pembiayaan kuliah berkala terukur didesain proporsional berbasis kelompok latar belakang ekonomi.', descEn: 'Calculated and sliding tuition metrics safeguarding equal educational entry rules.' },
                        { title: isId ? 'PENDAPATAN PROFESIONAL' : 'PROFESSIONAL INGINS', cat: 'CONSULTANCY SERVICES', descId: 'Kajian studi kebijakan dagang regional, riset aksi bisnis, serta pelatihan pakar industri.', descEn: 'Advisory contracts drafted for regional export companies and macro border policy makers.' },
                        { title: isId ? 'LAYANAN RGU MANDIRI' : 'REVENUE GENERATED (RGU)', cat: 'COMMERCE OUTLETS', descId: 'Inkubasi klinik Brevet Pajak terakreditasi, kursus bahasa perdagangan STEP, & kantin digital.', descEn: 'Includes accredited Tax Brevet registries and certified trade language clinics of FEB.' }
                      ].map((item, idx) => (
                        <div key={idx} className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col justify-between text-left">
                          <div className="space-y-1">
                            <span className="text-[8.5px] font-mono font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">{item.cat}</span>
                            <span className="text-xs font-semibold text-slate-800 block pt-2 leading-tight">{item.title}</span>
                            <p className="text-[10px] text-slate-505 font-sans leading-relaxed pt-1">{isId ? item.descId : item.descEn}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Hibah Kemendikbudristek (PKKM) */}
                    <div className="bg-slate-55/80 border border-slate-200/50 p-5 rounded-2xl text-left space-y-4">
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                        <Award className="w-3.5 h-3.5 text-amber-600" />
                        {isId ? 'DANA HIBAH KOMPETITIF NASIONAL (PKKM & PROGRAM STRATEGIS)' : 'COVETED NATIONAL STRATEGIC FUNDS (PKKM PROGRAM COHORTS)'}
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                          <span className="text-xs font-semibold text-slate-800 block font-mono">{isId ? 'Alokasi Hibah Kompetitif Kinerja' : 'Successful Competency Grants'}</span>
                          <span className="text-[10px] text-slate-500 font-sans block leading-relaxed">
                            {isId
                              ? 'UPPS FEB UNSOED secara konsisten mengantongi hibah kompetitif PKKM bernilai prestisius dari kementerian untuk mengakselerasi sarana logistik modern:'
                              : 'We regularly secure national competitive funding to fast-track on-site trading technologies and software capabilities:'}
                          </span>
                          <div className="space-y-1.5 pt-1.5">
                            <div className="flex justify-between items-center text-[10.5px] font-mono border-b border-slate-105 pb-1">
                              <span className="font-semibold text-slate-700">Hibah PKKM S1 Manajemen (2023)</span>
                              <span className="text-indigo-650 font-semibold">Rp529 Juta</span>
                            </div>
                            <div className="flex justify-between items-center text-[10.5px] font-mono border-b border-slate-105 pb-1">
                              <span className="font-semibold text-slate-700">Hibah PKKM S1 Manajemen (2024)</span>
                              <span className="text-indigo-650 font-semibold">Rp1,1 Miliar</span>
                            </div>
                            <div className="flex justify-between items-center text-[10.5px] font-mono pb-0.5">
                              <span className="font-semibold text-slate-700">Hibah S1 Eko Pembangunan (2024)</span>
                              <span className="text-indigo-650 font-semibold">Rp609 Juta</span>
                            </div>
                          </div>
                        </div>

                        {/* Mitra Hibah & Pihak Ketiga */}
                        <div className="bg-linear-to-br from-indigo-950 to-slate-900 text-white p-4.5 rounded-xl flex flex-col justify-between">
                          <div className="space-y-1">
                            <span className="text-[9px] font-mono font-semibold text-amber-400 block">🤝 MULTI-TIER COOPERATIVE NETWORKS</span>
                            <span className="text-xs font-semibold block pt-1">{isId ? 'Pengembangan Dana Investasi Non-UKT' : 'Collaborative Infrastructural Investments'}</span>
                            <p className="text-[10px] text-slate-300 leading-relaxed font-sans pt-1">
                              {isId
                                ? 'PSD3BI sukses mengamankan pagu modal kemitraan melampaui Rp7,4 Miliar didukung aliansi institusi eksternal bergengsi:'
                                : 'The study program is supported by third-party capital ventures exceeding Rp7.4 Billion allocated entirely across asset updates:'}
                            </p>
                          </div>
                          
                          <div className="flex flex-wrap gap-1.5 pt-3">
                            {['Bappenas', 'Kemkomdigi', 'BPKH', 'Bank Indonesia (BI)', 'OJK', 'PT KAI', 'Rotary Club'].map((mit, mi) => (
                              <span key={mi} className="bg-white/10 border border-white/20 text-white text-[8.5px] px-2 py-0.5 rounded font-mono font-semibold">{mit}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 3: SARANA FISIK & 11 LABORATORIUM TERPADU */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '3. Fasilitas Fisik Unggul & Ekosistem Laboratorium Terpadu' : '3. Advanced Physical Asset Portfolios & Integrated Laboratories'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Gedung G Internasional, Cyber Park, Galeri Investasi, & 11 Lab Sektor Bisnis Terapan' : 'G Building Class Integration, Cyber Parks, Investment Galleries, & 11 Applied Laboratories'}
                        </p>
                      </div>
                    </div>

                    {/* Makro Fasilitas Fisik */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col md:flex-row gap-6 text-left">
                      <div className="md:w-1/2 space-y-3">
                        <span className="text-[10.5px] font-mono font-semibold text-indigo-700 block">🎓 PILING MACRO-FACILITIES • GEDUNG G FEB</span>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {isId
                            ? 'Proses belajar mengajar PSD3BI dipusatkan di Gedung G FEB UNSOED yang menaungi 25 Ruang Kelas Standardisasi Internasional lengkap dengan AC, proyektor nirkabel, dan tata cahaya ramah retina. Kompleks juga terintegrasi Auditorium eksekutif, Cyber Park terbuka untuk diskusi santai, serta Perpustakaan Mini Bank berteknologi sistem Security Gate RFID.'
                            : 'All operations center directly in G Building FEB UNSOED hosting 25 Standardized Smart Classrooms outfitted with wireless screen-shares, smart cooling, and dual-output projection walls combined with an executive Auditorium and Cyber Park zones.'}
                        </p>
                      </div>

                      {/* Software Riset */}
                      <div className="md:w-1/2 bg-white p-4.5 rounded-xl border border-slate-200 flex flex-col justify-between">
                        <div className="space-y-1">
                          <span className="text-[9px] font-mono font-semibold text-indigo-800 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded">STATISTICAL & PLAGIARISM APPLICATIONS</span>
                          <span className="text-xs font-semibold text-slate-800 block pt-1.5">{isId ? 'Lisensi Software Riset Mahasiswa' : 'Student Research Software Tools'}</span>
                          <p className="text-[10px] text-slate-500 font-sans leading-relaxed">
                            {isId
                              ? 'Mahasiswa secara mandiri dibekali akses instalasi gratis siber riset berlisensi resmi universitas:'
                              : 'We provide remote multi-user server licenses ensuring access to highly utilized software packages:'}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5 pt-3 font-mono text-[9px]">
                          {['SmartPLS', 'SPSS', 'AMOS', 'Turnitin', 'Grammarly', 'QuillBot'].map((soft, si) => (
                            <span key={si} className="bg-slate-100 border border-slate-250 text-slate-700 px-2.5 py-0.5 rounded font-semibold">{soft}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Pemetaan 11 Laboratorium Terpadu FEB UNSOED */}
                    <div className="space-y-3 pt-3">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono text-left flex items-center gap-1.5">
                        <Landmark className="w-4 h-4 text-indigo-700 animate-pulse" />
                        {isId ? 'Etalase 11 Urutan Laboratorium Terpadu FEB UNSOED' : 'Unified Roster of 11 Applied Laboratories'}
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
                        {[
                          { name: '1. Laboratorium Perpajakan (Tax Center)', descId: 'Pusat simulasi pelaporan surat pemberitahuan tahunan (SPT), penghitungan restitus, pajak kepabeanan ekspor.', descEn: 'Implements practical tax filing computations and international import customs reporting.' },
                          { name: '2. Galeri Investasi SimInvest', descId: 'Fasilitas bursa saham digital hibrida berjejaring broker pasar sekuritas SimInvest mendukung simulasi portofolio.', descEn: 'A real-time hybrid equity terminal powered by SimInvest for stock and derivative trading simulations.' },
                          { name: '3. Laboratorium Mini Bank', descId: 'Penyediaan replika sistem perbankan utama (core banking) lengkap teller konter, otorisasi transaksi valuta asing.', descEn: 'A replica core banking infrastructure simulating foreign exchange swaps and payment ledgers.' },
                          { name: '4. CPA & CBE Center', descId: 'Pusat sertifikasi akuntan publik terakreditasi nasional bekerja sama dengan IAPI untuk menguji standar kecakapan kognitif.', descEn: 'An integrated testing venue certified by the national auditing association (IAPI).' },
                          { name: '5. Laboratorium Komputer dan Statistik', descId: 'Inkubasi siber menguji pengolahan data regresi linear, riset pasar global, analisis statistik instrumen dagang.', descEn: 'A computer lab managing regression equations, trade flows, and large business datasets.' },
                          { name: '6. Laboratorium Akuntansi Manual', descId: 'Sarana pemahaman dasar pembukuan jurnal ganda dagang, penyusunan neraca lajur fisik sebelum otomatisasi komputer.', descEn: 'Builds raw competencies in double-entry bookkeeping systems prior to soft digitizations.' },
                          { name: '7. Laboratorium Bisnis Digital & E-Commerce', descId: 'Praktek rancang bangun platform toko online, perumusan kampanye SEO/SEM komoditas di marketplace ekspor.', descEn: 'Optimizes search indexing and checkout integrations targeting trans-boundary exports.' },
                          { name: '8. Lab Manajemen Operasional & Supply Chain', descId: 'Simulasi sistem pelacakan kontainer logistik, pergudangan pelabuhan, dan pemantauan rantai pasok global.', descEn: 'Tracks ocean freight vessel logs, yard storage, and international logistics networks.' },
                          { name: '9. Lab Bahasa & Negosiasi Internasional', descId: 'Ruang interaktif audio taktis melatih kecakapan komunikasi, mediasi, sengketa niaga, pameran dagang bahasa asing.', descEn: 'Simulates mock global dispute negotiations and trade exhibition verbal pitches.' },
                          { name: '10. Lab Hubungan Internasional & Kebijakan Dagang', descId: 'Pusat kajian teoritis analisis kebijakan tarif bea masuk, sanksi anti-dumping, regulasi lintas batas dunia.', descEn: 'Deliberates on foreign import tariff regulations and regional bilateral trade acts.' },
                          { name: '11. Lab Inkubator Bisnis (Penguatan Ekosistem UMKM)', descId: 'Inkubasi hilirisasi inovasi, mendampingi UMKM lokal mengemas legalitas, pengemasan, siap bersaing ekspor global.', descEn: 'A startups incubator helping local farmers package goods and secure global exports.' }
                        ].map((lab, li) => (
                          <div key={li} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between hover:border-indigo-400 transition-colors">
                            <div className="space-y-1.5">
                              <span className="text-xs font-semibold text-slate-800 block line-clamp-1">{lab.name}</span>
                              <p className="text-[10px] text-slate-500 font-sans leading-relaxed">{isId ? lab.descId : lab.descEn}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Corporate Partnership Aset */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4 text-xs font-mono">
                      <span className="text-[10px] text-slate-400 font-semibold">{isId ? 'KEMITRAAN MEREK CORPORATE SENSOR' : 'INTEGRATED BRAND PARTNERSHIPS'}</span>
                      <div className="flex flex-wrap gap-2">
                        {['BTN Zone', 'SimInvest', 'Pringsewu', 'IAPI', 'Grab', 'Food Corner'].map((corp, ci) => (
                          <span key={ci} className="bg-slate-150 text-slate-700 text-[9.5px] font-bold px-2.5 py-0.5 rounded border border-slate-200">{corp}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 4: DIGITAL ECOSYSTEM & KAMPUS INKLUSIF BERSTANDAR K3 */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                        <CheckCircle2 className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '4. Infrastruktur Virtual KORI & Komitmen K3 Inklusif' : '4. Virtual SSO KORI Architecture & Safe Campus Inclusivity'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Roster 25+ Aplikasi Digital Satu Pintu LPTIK, Proteksi Kebakaran, & Jalur Disabilitas' : 'Unified 25+ Software Hub, Fire Safety Hydrant Networks, & Wheelchair Elevator Access'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
                      {/* Pusat Kendali Virtual KORI SSO */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Database className="w-3.5 h-3.5 text-purple-600" />
                          {isId ? 'PUSAT KENDALI 25+ APLIKASI DIGITAL SINGLE SIGN ON' : 'SSO KORI VIRTUAL CONTROL (25+ APPLICATIONS)'}
                        </span>

                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {isId
                            ? 'LPTIK UNSOED menyatukan seluruh tata pamong layanan komprehensif ke dalam sistem KORI SSO satu pintu untuk akurasi data maksimum:'
                            : 'LPTIK unifies all campus tools into a single cloud directory, lowering human data input errors and boosting security:'}
                        </p>

                        <div className="grid grid-cols-2 gap-2 text-[10.5px] font-mono">
                          <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                            <span className="text-indigo-805 block font-semibold">{isId ? 'Akademik & LMS' : 'Lectures & LMS'}</span>
                            <span className="text-[10px] text-slate-400 block mt-1 leading-snug">SIA, eLdiru, OBE, MBKM, TERAVERSA, TRACER STUDY, UPedia, SIKI, KEP</span>
                          </div>

                          <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                            <span className="text-indigo-805 block font-semibold">{isId ? 'Keuangan & Perencanaan' : 'Budgets & Treasury'}</span>
                            <span className="text-[10px] text-slate-400 block mt-1 leading-snug">SIMAPAN, ELFINA, SIREMUN, SIKERMA, JOS, LITERA</span>
                          </div>

                          <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                            <span className="text-indigo-805 block font-semibold">{isId ? 'Urusan Umum & SDM' : 'Admin & Staffing'}</span>
                            <span className="text-[10px] text-slate-400 block mt-1 leading-snug">HRU, SIKD, SKP, SIPETIF</span>
                          </div>

                          <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                            <span className="text-indigo-850 block font-semibold">{isId ? 'Riset & LPPM' : 'Research & LPPM'}</span>
                            <span className="text-[10px] text-slate-400 block mt-1 leading-snug">SIDAMAS, AKADMAS, SINELITABMAS, KKN, KERISMAS, BIDADARI</span>
                          </div>
                        </div>
                      </div>

                      {/* Komitmen Standar Kampus Aman & Inklusif (K3) */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-purple-600" />
                            {isId ? 'KEMURNIAN LINGKUNGAN, STANDAR K3, & DIFABEL' : 'PHYSICAL WORKPLACE SAFETY TRUST BADGES (K3 & DISBILITY)'}
                          </span>

                          <div className="space-y-3 pt-3 text-xs font-sans">
                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2.5">
                              <span className="text-emerald-500 font-bold">✓</span>
                              <div>
                                <span className="font-semibold block text-slate-800">{isId ? 'Sistem Proteksi Kebakaran Aktif' : 'Fire Suppression Standards'}</span>
                                <span className="text-[10.5px] text-slate-500 leading-relaxed block">{isId ? 'Penyediaan ratusan unit Alat Pemadam Api Ringan (APAR) bertekanan berkala, rangkaian Hydrant air eksternal, and alarm siber.' : 'Systematic pressurized extinguishers (APAR), outdoor fire hydrant stations, and active alarms code compliance.'}</span>
                              </div>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2.5">
                              <span className="text-emerald-500 font-bold">✓</span>
                              <div>
                                <span className="font-semibold block text-slate-800">{isId ? 'Inklusivitas Lansia & Kursi Roda' : 'Wheelchair Accessibility'}</span>
                                <span className="text-[10.5px] text-slate-500 leading-relaxed block">{isId ? 'Fasilitas lift lift elektrik, ramp berlereng landai antiselip di koridor, toilet disabilitas terpisah berpasangan handrail.' : 'Access elevators inside Lab Terpadu FEB, anti-slip outdoor concrete ramps, and custom grab bars.'}</span>
                              </div>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-start gap-2.5">
                              <span className="text-emerald-500 font-bold">✓</span>
                              <div>
                                <span className="font-semibold block text-slate-800">{isId ? 'Layanan Kesehatan & Sanitasi' : 'Uptime Medical & CCTV Care'}</span>
                                <span className="text-[10.5px] text-slate-500 leading-relaxed block">{isId ? 'Uptime pengawasan inter CCTV 24 jam. Rujukan darurat dekat menuju RSGMP Unsoed and Klinik Pratama.' : 'Uptime round-the-clock CCTV cameras. Direct emergency referrals to RSGMP Dental Hospital and Pratama Clinics.'}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="font-bold">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : currentSection === 'acc-penelitian' ? (
                /* ======================================================================
                   DETAILED RESEARCH & COMMUNITY SERVICE (ABDIMAS) COMPONENT
                   ====================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-indigo-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-[10px] font-semibold rounded-full font-mono">
                        <Database className="w-3.5 h-3.5 text-cyan-450" />
                        <span>Kriteria 7 • {isId ? 'Penelitian, PkM, & Keberlanjutan' : 'Research, Community Service, & Sustainability'}</span>
                      </div>

                      <h1 className="text-2xl sm:text-3.5xl font-semibold leading-tight font-sans">
                        {isId ? 'Penelitian, Pengabdian Masyarakat, dan Strategi Keberlanjutan PSD3BI' : 'Research, Community Services, & Global Sustainability of PSD3BI'}
                      </h1>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl font-sans">
                        {isId 
                          ? 'Perwujudan kearifan lokal menuju inovasi global melalui riset ilmiah bereputasi tinggi, hilirisasi abdimas yang berdampak rill pada UMKM ekspor, serta peta keberlanjutan mutu jangka panjang 2017-2034.'
                          : 'Channeling regional agrarian wisdom into global economic innovations through reputable publications, impactful community coaching programs, and long-term sustainability frameworks.'}
                      </p>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 1: EKOSISTEM & KOLABORASI PENELITIAN GLOBAL */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-600">
                        <Globe className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '1. Ekosistem & Kolaborasi Penelitian Internasional' : '1. Innovation Research Ecosystems & Cross-Border Academic Networks'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Penyelarasan RIP LPPM UNSOED, Kolaborasi Dosen & Mahasiswa, serta Aliansi Kampus Top Global' : 'LPPM RIP Alignment, Student Academic Co-Authorships, & International University Alliances'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Penyelarasan Roadmap Riset */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5 text-cyan-600" />
                          {isId ? 'ROADMAP PENELITIAN & PENCAIRAN STANDAR LPPM' : 'SDM ROADMAP & STATE RESEARCH CRITERIA'}
                        </span>

                        <div className="space-y-3 font-sans text-xs">
                          <p className="text-slate-600 leading-relaxed font-sans">
                            {isId
                              ? 'Penyusunan peta jalan (roadmap) riset PSD3BI secara kokoh menyelaraskan diri terhadap draf 7 Bidang Unggulan Rencana Induk Penelitian (RIP) LPPM UNSOED.'
                              : 'The core research trajectories of our study program are strategically aligned with the 7 Key Pillars of the LPPM UNSOED Master Research Plan (RIP).'}
                          </p>

                          <div className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1">
                            <span className="text-slate-400 block font-mono font-bold text-[8.5px]">{isId ? 'EKOSISTEM RISET KOLABORATIF' : 'COLLABORATIVE RESEARCH LOOPS'}</span>
                            <span className="text-slate-805 block font-bold text-xs">{isId ? 'Peneliti Utama (Dosen) & Asisten Peneliti (Mahasiswa)' : 'Principal Investigators (Faculty) & Co-Authors (Students)'}</span>
                            <p className="text-slate-500 font-sans leading-relaxed pt-1 text-[10.5px]">
                              {isId 
                                ? 'Mahasiswa dilibatkan aktif sebagai asisten peneliti atau rekan penulis (co-author) dalam penyusunan artikel ilmiah, skripsi, serta publikasi prosiding bursa pasar regional.'
                                : 'Our students are heavily Integrated as research assistants and co-authors in high-tier publications, enhancing their academic credentials before graduation.'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Jaringan Kolaborasi Kampus Internasional */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <RefreshCw className="w-3.5 h-3.5 text-cyan-600" />
                            {isId ? 'MITRA JARINGAN RISET UNIVERSITAS DUNIA' : 'WORLD-CLASS UNIVERSITY ALLIED PATHWAYS'}
                          </span>

                          <p className="text-xs text-slate-600 leading-relaxed pt-3 font-sans">
                            {isId
                              ? 'Riset kolaborasi internasional dikokohkan secara berkala bersama jejaring kampus-kampus kelas dunia untuk pertukaran draf paper, survei hibrid, serta joint publications:'
                              : 'We nurture long-term joint-investigations and shared academic data registries alongside renowned global institutions:'}
                          </p>

                          <div className="flex flex-wrap gap-2 pt-4">
                            {[
                              'UUM (Universiti Utara Malaysia)', 'MSU Malaysia', 'UiTM Malaysia', 'Hebei University China', 
                              'Debrecen University Hungaria', 'De Montfort University Kazakhstan', 'Burapha University Thailand', 
                              'Istanbul Gelisim University Turki', 'Selcuk University Turki'
                            ].map((uni, ui) => (
                              <span key={ui} className="bg-white border border-slate-250 text-slate-700 text-[9.5px] font-bold px-2 py-1 rounded-lg font-mono hover:border-slate-400 transition-colors">{uni}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 2: TRANSPARANSI OUTPUT RISET & SISTEM MONEV TERINTEGRASI */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-orange-50 border border-orange-200 text-orange-600">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '2. Transparansi Output Riset & Sistem Monev Terintegrasi' : '2. Scientific Research Outputs & Objective Evaluation Processes'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Sensus Capaian Jurnal Scopus & Sinta, Produk "CulTa Project", & Monev Sinelitabmas SISTER' : 'Complete Audit of Indexed Articles, Dynamic CulTa Products, & Systematic Sinelitabmas Monitors'}
                        </p>
                      </div>
                    </div>

                    {/* Visual Stats of Indexed Research Journals */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                      {/* Jurnal Internasional Bereputasi */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <TrendingUp className="w-3.5 h-3.5 text-orange-600" />
                          {isId ? 'SEBARAN JURNAL INTERNASIONAL BEREPUTASI SCOPUS (3 TAHUN)' : 'SCOPUS REPUTABLE INDEXINGS (3-YEAR RECOLLECTIONS)'}
                        </span>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                          {[
                            { index: 'Scopus Q1', count: '3', label: 'Very Prestigious' },
                            { index: 'Scopus Q2', count: '3', label: 'Highly Reviewed' },
                            { index: 'Scopus Q3', count: '7', label: 'Well Registered' },
                            { index: 'Scopus Q4', count: '11', label: 'Standardized' }
                          ].map((item, idx) => (
                            <div key={idx} className="bg-white p-3 rounded-xl border border-slate-205">
                              <span className="text-lg font-semibold text-orange-750 block font-mono">{item.count}</span>
                              <span className="text-[9px] font-semibold text-slate-650 block pt-0.5">{item.index}</span>
                            </div>
                          ))}
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-slate-200 text-[10px] leading-relaxed">
                          <span className="font-semibold text-slate-800 text-[10.5px] block font-mono">{isId ? 'REKOGNISI DOSEN & PEER-REVIEWERS INTERNASIONAL' : 'VETTED HIGHLY CITED PEER REVIEWERS'}</span>
                          <p className="text-slate-550 pt-1">
                            {isId
                              ? 'Dosen tetap aktif berkiprah sebagai reviewer/kolaborator global, di antaranya: Hijroh Rokhayati (UiTM Malaysia - Scopus Q2), Kiky Sri Rejeki (Burapa Business School Thailand & University of Debrecen Hungaria), Dr. Weni Novandari, Dr. Dian Purnomo Jati, Dr. Daryono (Reviewer Scopus Q2/Q3/Q4), serta Prof. Dr. Najmudin (Reviewer Sinta 2 & Q3).'
                              : 'Our faculty leads act as active global reviewers and research collaborators: Hijroh Rokhayati (UiTM Malaysia - Scopus Q2), Kiky Sri Rejeki (Burapa Business School Thailand & University of Debrecen Hungaria), Dr. Weni Novandari, Dr. Dian Purnomo Jati, Dr. Daryono (Reviewer Scopus Q2/Q3/Q4), and Prof. Dr. Najmudin (Sinta 2 & Q3 journals).'}
                          </p>
                        </div>
                      </div>

                      {/* Jurnal Nasional Terakreditasi SINTA & Lainnya */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-orange-600" />
                          {isId ? 'PUBLIKASI NASIONAL SINTA, SEMINAR, & INTERNASIONAL UMUM' : 'SINTA INDEXES, SEMINARS, & ADDITIONAL JOURNALS'}
                        </span>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                          {[
                            { sinta: 'Sinta 2', count: '6' },
                            { sinta: 'Sinta 3', count: '12' },
                            { sinta: 'Sinta 4', count: '26' },
                            { sinta: 'Sinta 5', count: '12' }
                          ].map((s, si) => (
                            <div key={si} className="bg-white p-2.5 rounded-xl border border-slate-205">
                              <span className="text-base font-semibold text-indigo-700 block font-mono">{s.count}</span>
                              <span className="text-[9px] font-bold text-slate-500 block">{s.sinta}</span>
                            </div>
                          ))}
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-slate-200 flex justify-between items-center text-[10px] font-mono text-slate-600 text-left">
                          <div>
                            <span className="block font-bold">{isId ? 'LUARAN SEMINAR & JURNAL UMUM (ICMA-SURE, ICSCA, ICORE, DLL)' : 'SEMINAR PAPERS & OTHER PLATFORMS'}</span>
                            <p className="text-[9.5px] text-slate-450 leading-relaxed font-sans pt-0.5">
                              {isId
                                ? '• 24 Jurnal Internasional Umum • 21 Jurnal Nasional Biasa • 92 Prosiding Seminar Internasional • 9 Prosiding Seminar Nasional. Diseminasikan aktif di forum bergengsi: ICMA-SURE, ICSCA, ICORE 2024 (Kuching, Malaysia), Diploma International Conference, dan MYIC.'
                                : '• 24 General International Journals • 21 Non-accredited Journals • 92 International Seminars • 9 National Proceedings. Shared across prominent forums: ICMA-SURE, ICSCA, ICORE 2024 (Kuching, Malaysia), Diploma International Conference, and MYIC.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Spotlight Karya Inovatif "CulTa Project" */}
                    <div className="bg-orange-50/50 border border-orange-200 p-5 rounded-2xl text-left space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-semibold text-orange-850 bg-orange-100 border border-orange-300 px-2.5 py-0.5 rounded-full">SPOTLIGHT CULTA PROJECT</span>
                        <span className="text-xs text-orange-800 font-bold">({isId ? 'Karya Inovatif & Hilirisasi Riset Terapan' : 'Innovative Engineering & Applied Discoveries'})</span>
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed font-sans">
                        {isId
                          ? 'Di bawah koordinasi Dr. Ade Irma Anggraeni (CulTa Project Principal), program hilirisasi riset dosen dipetakan secara terpadu menghasilkan hak kekayaan intelektual (HKI) serta produk fungsional komersial:'
                          : 'Under the supervision of Dr. Ade Irma Anggraeni (CulTa Project Principal), on-site studies successfully generate direct Patents, intellectual properties, and consumer-fit market packaging:'}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {[
                          { title: isId ? 'Model Bisnis Pengolahan Pertunjukan' : 'Show Business Management Models', descId: 'Hilirisasi tata seni & event pengolahan panggung ekspor komoditas lokal Banyumas.', descEn: 'A structured model assisting regional tourism board design cross-border events.' },
                          { title: isId ? 'Produk Sabun Kulit Nanas' : 'Organic Pineapple soap', descId: 'Ekstraksi kimia organik dari limbah perkebunan dikemas cantik siap dipasarkan secara ekspor.', descEn: 'Eco-friendly soap targeting domestic organic cosmetic retail chains and export avenues.' },
                          { title: isId ? 'Modul Digital Startup Ekonomi' : 'Startup Economic Digital Modules', descId: 'Modifikasi kurikulum pendirian badan usaha rintisan khusus bagi koperasi ekspor kreatif.', descEn: 'Special training handbooks supporting SME groups draft bankable enterprise briefs.' }
                        ].map((prod, pi) => (
                          <div key={pi} className="bg-white p-3 rounded-xl border border-orange-150">
                            <span className="text-xs font-semibold text-orange-900 block leading-tight font-sans">{prod.title}</span>
                            <p className="text-[10px] text-slate-500 font-sans leading-relaxed pt-1">{isId ? prod.descId : prod.descEn}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mekanisme Monitoring Evaluasi Internal Riset */}
                    <div className="bg-slate-900 border border-slate-800 text-slate-300 p-5 rounded-2xl flex flex-col md:flex-row gap-6 text-left">
                      <div className="md:w-1/2 space-y-2">
                        <span className="text-[9.5px] font-mono font-semibold text-orange-400 block">🔒 INTEGRATED DIGITAL MONITORING AND GOVERNANCE</span>
                        <span className="text-xs font-semibold block pt-0.5 text-white">{isId ? 'Sistem Manajemen Evaluasi Riset UNSOED' : 'Systematic Multi-Rail Sinelitabmas Monitors'}</span>
                        <p className="text-[10px] text-slate-450 leading-relaxed font-sans pt-1">
                          {isId
                            ? 'Mekanisme proposal diatur wajib sinkron ke dalam sistem online Sinelitabmas UNSOED secara berkala, kemudian dimonitor secara real-time melalui integrasi API ke platform nasional SISTER serta e-Kinerja.'
                            : 'All project updates process through the centralized Sinelitabmas portal, ensuring fast API pipelines updating SISTER and civil servant e-Kinerja targets automatically.'}
                        </p>
                      </div>

                      <div className="md:w-1/2 bg-slate-850 p-4.5 rounded-xl border border-indigo-950/50 flex flex-col justify-between font-mono text-[10.5px]">
                        <span className="text-orange-300 block font-semibold text-[9.5px]">{isId ? 'PROTOKOL PENJAMINAN MUTU PEKETAT' : 'COMPLIANCE AUDIT RULES'}</span>
                        <span className="block font-bold text-white pt-1">{isId ? 'Siklus Penilaian 2 Kali Semasa Berjalan' : 'Double Assessment Intervals per Cycle'}</span>
                        <p className="text-slate-400 font-sans text-[10px] leading-relaxed pt-2">
                          {isId
                            ? 'Diatur patuh berdasarkan Peraturan Rektor No. 8 Tahun 2018. Evaluasi dilangsungkan 2 kali sebelum semester berakhir. Sanksi pembekuan pengusulan hibah baru akan dikenakan otomatis jika luaran penelitian tidak dituntaskan.'
                            : 'In compliance with Rectorate Resolution No. 8/2018. Assessments occur twice locally. Automated administrative freezes hit accounts whose output targets fail verification benchmarks.'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 3: STRATEGI & HASIL PKM BERDAMPAK */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-600">
                        <Users className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '3. Strategi & Hasil Pengabdian kepada Masyarakat (PkM)' : '3. Community Engagements (PkM) & Local Economic Coaching'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? '6 Klaster Bidang Unggulan PkM, Hilirisasi Luaran Buku Ajar, & Hasil Penerimaan Mitra' : '6 Allied Abdimas Priorities, Curriculum Hilirisations, & Dynamic Partner Recognitions'}
                        </p>
                      </div>
                    </div>

                    {/* 6 Klaster Bidang Unggulan PkM Grid */}
                    <div className="space-y-3 text-left">
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-cyan-600" />
                        {isId ? '6 BIDANG FOKUS UNGGULAN PKM (ABDIMAS) PSD3BI' : '6 CORE CHANNELS OF COMMUNITY EMPOWERMENT (ABDIMAS)'}
                      </span>

                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {[
                          { title: 'Koperasi & UMKM', icon: Briefcase, descId: 'Koperasi ekspor & perdagangan digital banyumas.', descEn: 'Export cooperatives and digital local marketing.' },
                          { title: 'Pemberdayaan', icon: Users, descId: 'Peningkatan taraf ekonomi kelompok wanita tani.', descEn: 'Eco-agricultural livelihoods and small enterprise credits.' },
                          { title: 'TEKNOLOGI/IPTEKS', icon: Database, descId: 'Otomatisasi software pembukuan pelabuhan.', descEn: 'Digitizing ledger checkouts for regional logistics warehouses.' },
                          { title: 'HKI & Kepakaran', icon: Award, descId: 'Sertifikasi kemurnian madu alam & paten produk.', descEn: 'Securing patents and certified organic trade standards.' },
                          { title: 'Desa Binaan', icon: Compass, descId: 'Inkubator logistik hibrid ekspor kreatif.', descEn: 'Lighthouse villages managing direct export commodities.' },
                          { title: 'Kerjasama Strategis', icon: Globe, descId: 'Aliansi institusi swasta & kementerian.', descEn: 'Public-private sector collaborations and joint-funding.' }
                        ].map((item, idx) => (
                          <div key={idx} className="bg-slate-50 border border-slate-201 p-3 rounded-xl flex flex-col justify-between hover:border-cyan-400 transition-colors">
                            <item.icon className="w-5 h-5 text-cyan-600 mb-2" />
                            <span className="text-[11px] font-semibold text-slate-800 block font-mono leading-none mb-1">{item.title}</span>
                            <span className="text-[9.5px] text-slate-500 font-sans block leading-snug">{isId ? item.descId : item.descEn}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Hilirisasi Riset ke Bahan Ajar */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-202 space-y-3 flex flex-col justify-between">
                        <div>
                          <span className="text-[9.5px] font-mono font-semibold text-cyan-800 bg-cyan-100 border border-cyan-150 px-2 py-0.5 rounded inline-block mb-2">CURRICULUM HILIRISATIONS & EXPORT MANUALS</span>
                          <h4 className="text-xs font-semibold text-slate-800 font-mono pb-1">{isId ? 'Integrasi Hasil PkM ke Buku & Modul Ajar' : 'Integrating Abdimas Outcomes into Export Syllabi'}</h4>
                          <p className="text-xs text-slate-650 leading-relaxed font-sans">
                            {isId
                              ? 'Agar hasil pengabdian di lapangan tidak terhenti di arsip, data rill keberhasilan UMKM dikompresi matang menjadi Buku Ajar Pemasaran Digital Internasional serta Modul Digital Startup yang terdaftar resmi berlisensi ISBN.'
                              : 'To prevent community findings from becoming dead records, real case studies are compiled into copyrighted booklets, such as the International Digital Marketing Handbook and the Startup Development Manuals.'}
                          </p>
                        </div>
                      </div>

                      {/* Capaian Diseminasi Publikasi PkM */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-202 space-y-3">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" />
                          {isId ? 'SENSUS DISEMIDASI PUBLIKASI AKTI PKM (3 TAHUN)' : 'ACTIVE ABDIMAS DISSEMINATION STATS'}
                        </span>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                          {[
                            { title: isId ? 'Artikel Nas. Bebas' : 'Nat. Articles', count: '12', label: 'Unaccredited' },
                            { title: isId ? 'Artikel Terakred.' : 'Accred. Papers', count: '6', label: 'Sinta Indexed' },
                            { title: isId ? 'Seminar Nas.' : 'Nat. Seminars', count: '16', label: 'Proceedings' },
                            { title: isId ? 'Seminar Int.' : 'Int. Conferences', count: '6', label: 'Global Forums' }
                          ].map((pubKey, pik) => (
                            <div key={pik} className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col justify-between">
                              <span className="text-xl font-semibold text-cyan-650 block leading-none">{pubKey.count}</span>
                              <span className="text-[8px] font-semibold text-slate-500 block pt-1.5 line-clamp-1">{pubKey.title}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Hasil & Rekognisi Kemitraan PkM (Nasional & Internasional) */}
                    <div className="space-y-3 pt-3 border-t border-slate-100 text-left">
                      <h3 className="text-xs font-semibold text-slate-800 font-mono flex items-center gap-1.5">
                        <Globe className="w-4 h-4 text-cyan-600 animate-pulse" />
                        {isId ? 'Daftar Panel Kemitraan Strategis & Dampak Kemasyarakatan' : 'Allied Agency Engagements & Strategic Partners Portfolio'}
                      </h3>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                        {[
                          { name: 'Kemitraan Rotary Club Japan & Omagari Akita', role: isId ? 'Program Sosial Kursi Roda Disabilitas' : 'Wheelchair Aids & Fish Seed Distributions', descId: 'Penyaluran bantuan kursi roda bagi kaum difabel banyumas serta penebaran ribuan bibit ikan hibrid dukung ketahanan pangan.', descEn: 'Collaborative campaigns with Rotary groups distributing wheelchair units and stocking inland aquaculture reservoirs.' },
                          { name: 'PT Kereta Api Indonesia (KAI) Persero', role: isId ? 'Studi Kajian Optimalisasi Rute Baru' : 'Route Network Engineering Studies', descId: 'Kajian empiris kelayakan pembukaan gerbong logistik komoditas dagang lintas kulon karesidenan banyumas.', descEn: 'Delivered dynamic business case reports studying feasibility of agricultural freight lines.' },
                          { name: 'Aliansi Kementerian & Lembaga Makro', role: isId ? 'Rujukan Kebijakan & Pendanaan Abdimas' : 'Supreme Institutional Sponsors', descId: 'Evaluasi program penanggulangan kemiskinan berbasis zakat bekerja sama dengan Bappenas-Zakat, BI Purwokerto, Kemendes, BPKH, DJPb, dan Pemerintah Kabupaten Banyumas, Banjarnegara, serta Brebes.', descEn: 'Continuous research-action programs sponsored directly by national banks, Bappenas, and district planning offices.' }
                        ].map((mitra, mIdx) => (
                          <div key={mIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col justify-between hover:border-cyan-300 transition-all">
                            <div className="space-y-1">
                              <span className="text-[8.5px] font-mono font-semibold text-cyan-700 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded-full">{mitra.role}</span>
                              <span className="text-xs font-semibold text-slate-800 block pt-1.5">{mitra.name}</span>
                              <p className="text-[10px] text-slate-500 font-sans leading-relaxed">{isId ? mitra.descId : mitra.descEn}</p>
                            </div>
                            <div className="mt-3 pt-2.5 border-t border-slate-200/50 flex justify-between text-[8px] font-mono text-slate-450">
                              <span>ABDIMAS STATUS</span>
                              <span className="text-cyan-600 font-bold flex items-center gap-0.5">
                                <CheckCircle2 className="w-3 h-3 text-cyan-500" />
                                {isId ? 'REKOGNISI PENUH' : 'RECOGNIZED'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 4: ANALISIS SWOT & STRATEGI KEBERLANJUTAN MUTU */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                        <Target className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '4. Analisis SWOT Strategis & Keberlanjutan Mutu' : '4. Strategic SWOT Analyses & Quality Sustainability'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Peta Penilaian Akreditasi Internasional FIBAA & Target Renstra Unsoed 2017-2034' : 'Certified FIBAA Global Quality Benchmarks & Long-Term Strategic Plan Indicators'}
                        </p>
                      </div>
                    </div>

                    {/* SWOT Table Layout */}
                    <div className="space-y-3 text-left">
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-purple-600" />
                        {isId ? '4 KUADRAN ANALISIS SWOT PASCA AKREDITASI INTERNASIONAL FIBAA' : '4-QUADRANT SWOT MATRIX UNDER ACCREDITED FIBAA PROTOCOLS'}
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* STRENGTHS */}
                        <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl">
                          <span className="text-xs font-semibold text-emerald-800 bg-white border border-emerald-250 px-2.5 py-0.5 rounded font-mono">S • STRENGTHS (KEKUATAN)</span>
                          <ul className="text-xs text-slate-700 leading-relaxed font-sans pt-3.5 space-y-1.5 list-disc pl-4">
                            <li><strong>{isId ? 'Sertifikasi FIBAA Premium' : 'Premium FIBAA Accreditations'}</strong>: {isId ? 'Rekognisi mutu tata kelola internasional berkelas Eropa.' : 'Secures solid compliance on curriculum outcomes across EU blocks.'}</li>
                            <li><strong>{isId ? 'Kualifikasi Elite Dosen' : 'Elite Academic Qualifications'}</strong>: {isId ? 'Rerata kepemilikan gelar doktor pascasarjana melampaui 61.11%.' : 'Over 61.11% of full-time personnel hold active terminal Ph.D records.'}</li>
                            <li><strong>{isId ? 'Ekosistem Lab Digital' : 'World-Class Lab Architectures'}</strong>: {isId ? 'Memiliki 11 Laboratorium terpadu siap pakai mendukung kurikulum ekspor.' : 'Host 11 highly simulated operations centers directly mimicking market terminals.'}</li>
                          </ul>
                        </div>

                        {/* WEAKNESSES */}
                        <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
                          <span className="text-xs font-semibold text-amber-800 bg-white border border-amber-250 px-2.5 py-0.5 rounded font-mono">W • WEAKNESSES (KELEMAHAN)</span>
                          <ul className="text-xs text-slate-705 leading-relaxed font-sans pt-3.5 space-y-1.5 list-disc pl-4">
                            <li><strong>{isId ? 'Dana Komersial Non-UKT' : 'Dependency on State UKT Inflows'}</strong>: {isId ? 'Mayoritas dana operasional makro bersandar dari tarif UKT reguler mahasiswa.' : 'Low relative proportion of independent equity yields from commercial licensing.'}</li>
                            <li><strong>{isId ? 'Paten & HKI Internasional' : 'EU/US Patent Registrations'}</strong>: {isId ? 'Draf penemuan inovatif masih didominasi HKI paten nasional lingkup kementerian.' : 'Research findings are heavily registered locally before getting international cover.'}</li>
                            <li><strong>{isId ? 'Rasio Bahasa Internasional' : 'Conversational English Usage'}</strong>: {isId ? 'Dukungan verbal bahasa inggris mahasiswa vokasi memerlukan pembiasaan.' : 'Requires persistent lab hours building student confidence in direct bilingual negotiations.'}</li>
                          </ul>
                        </div>

                        {/* OPPORTUNITIES */}
                        <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl">
                          <span className="text-xs font-semibold text-blue-800 bg-white border border-blue-250 px-2.5 py-0.5 rounded font-mono">O • OPPORTUNITIES (PELUANG)</span>
                          <ul className="text-xs text-slate-700 leading-relaxed font-sans pt-3.5 space-y-1.5 list-disc pl-4">
                            <li><strong>{isId ? 'Ekosistem Trade Global' : 'Booming Asian-Pacific Trade'}</strong>: {isId ? 'Tingginya permintaan konsultan logistik hibrid lintas wilayah ASEAN.' : 'High domestic industries demand for skilled logistics professionals.'}</li>
                            <li><strong>{isId ? 'Beasiswa Pendanaan Luar Negeri' : 'Bilateral Grant Allocations'}</strong>: {isId ? 'Terbuka lebar pendanaan aksi penelitian sosial didukung sponsor donor multilateral.' : 'Active multi-million aids for environmental, agrarian and cooperative reforms.'}</li>
                            <li><strong>{isId ? 'Kemitraan Praktisi Industri' : 'Active Guest Speaker Cohorts'}</strong>: {isId ? 'Pelibatan mendalam narasumber praktisi dari berbagai korporat bappenas dan perbankan.' : 'Easy integration of corporate leaders on real credit-bearing classroom blocks.'}</li>
                          </ul>
                        </div>

                        {/* THREATS */}
                        <div className="bg-rose-50 border border-rose-200 p-5 rounded-2xl">
                          <span className="text-xs font-semibold text-rose-800 bg-white border border-rose-250 px-2.5 py-0.5 rounded font-mono">T • THREATS (ANCAMAN)</span>
                          <ul className="text-xs text-slate-700 leading-relaxed font-sans pt-3.5 space-y-1.5 list-disc pl-4">
                            <li><strong>{isId ? 'Kekompetitifan Kampus Swasta' : 'aggressive Private Competitors'}</strong>: {isId ? 'Persaingan prodi bisnis digital baru di berbagai wilayah karesidenan.' : 'Aggressive digital branding and rapid program offerings on private campuses.'}</li>
                            <li><strong>{isId ? 'Regulasi Fleksibilitas Vokasi' : 'Changing Higher Education Ordinances'}</strong>: {isId ? 'Penyesuaian cepat kurikulum pasca lahirnya Permendikbudristek No. 44 Tahun 2024.' : 'Tightly managing swift changes demanded under newer ministerial ordinances.'}</li>
                            <li><strong>{isId ? 'Kualifikasi Mutu Global' : 'Post-graduation Readiness Checks'}</strong>: {isId ? 'Kebutuhan standar penyerapan lulusan bekerja cepat dalam waktu maksimum 6 bulan.' : 'Maintaining placement records of cohorts finding international work under 6 months.'}</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* 4 Pilar Jangka Panjang Strategi I-P-O-OC */}
                    <div className="bg-slate-50 border border-slate-205 p-5 rounded-2xl text-left space-y-4">
                      <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5 font-mono">
                        <Target className="w-3.5 h-3.5 text-purple-600" />
                        {isId ? '4 PILAR STRATEGI I-P-O-OC DOKUMEN RENSTRA FEB 2017–2034' : '4 PILLAR STRATEGIC I-P-O-OC LONG-TERM PLAN (RENSTRA 2017-2034)'}
                      </span>

                      <p className="text-xs text-slate-650 leading-relaxed font-sans">
                        {isId
                          ? 'Draf sasaran strategis jangka panjang dirumuskan secara bertahap menuju target World Class Civic University yang andal:'
                          : 'Our comprehensive milestones are mapped onto 4 systematic steps to secure supreme and reliable outcomes:'}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                        {[
                          { step: 'INPUT (I) STRATEGY', bg: 'bg-white', text: 'text-purple-800', descId: 'Merekrut dosen bertaraf narasumber global, meningkatkan kualifikasi 28 tendik, serta menyaring mahasiswa berprestasi.', descEn: 'Onboarding globally certified lecturers, upskilling active staff, and caching premium student cohorts.' },
                          { step: 'PROCESS (P) STRATEGY', bg: 'bg-white', text: 'text-purple-800', descId: 'Pengembangan kurikulum OBE (Outcome-Based Education) diuji pakar, otomatisasi sistem KORI SSO, serta simulasi riil k3.', descEn: 'Formulating OBE classes designed alongside stakeholders, running full KORI single-sign-on systems.' },
                          { step: 'OUTPUT (O) STRATEGY', bg: 'bg-white', text: 'text-purple-800', descId: 'Diseminasi rutin puluhan artikel Scopus Q1-Q4 & Sinta 2-5, produk sabun kulit nanas, serta modul ajar ber-ISBN.', descEn: 'Publishing articles across Scopus Q1-Q4 libraries and printing copyrighted business training manuals.' },
                          { step: 'OUTCOMES (OC) STRATEGY', bg: 'bg-indigo-950 text-white', text: 'text-amber-400', descId: 'Terwujudnya akreditasi internasional FIBAA, penyerapan kerja di bawah 6 bulan, serta kemurnian daya saing regional.', descEn: 'Securing FIBAA global seals, ensuring fast student job entries, and scaling regional competitiveness.' }
                        ].map((pilar, plidx) => (
                          <div key={plidx} className={`${pilar.bg} p-4 rounded-xl border border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow text-left`}>
                            <span className={`text-[10px] font-mono font-semibold ${pilar.text} block`}>{pilar.step}</span>
                            <p className="text-[10px] leading-relaxed pt-2.5 font-sans opacity-90">{isId ? pilar.descId : pilar.descEn}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="font-bold">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : currentSection === 'acc-pendidikan' ? (
                /* ======================================================================
                   DETAILED EDUCATION & CURRICULUM COMPONENT
                   ====================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-indigo-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold rounded-full font-mono">
                        <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Kriteria 6 • {isId ? 'Pendidikan & Kurikulum' : 'Academic Programs & Curriculum'}</span>
                      </div>

                      <h1 className="text-2xl sm:text-3.5xl font-semibold leading-tight font-sans">
                        {isId ? 'Pendidikan dan Pembelajaran Berstandar Internasional PSD3BI' : 'World-Class Academic Programs & Curriculum of PSD3BI'}
                      </h1>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl font-sans">
                        {isId 
                          ? 'Komitmen teguh untuk melahirkan lulusan vokasional ahli madya bisnis global yang adaptif, inovatif, berdaya saing tinggi, didukung kerangka kerja Outcome-Based Education (OBE) dan bimbingan digital terpadu.'
                          : 'Our continuous engineering of curricula guarantees resilient, adaptive, and highly employable global trade associates backed by modern digitized learning monitors and international university pipelines.'}
                      </p>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 1: SISTEM KURIKULUM & PENJAMINAN MUTU GLOBAL */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '1. Kurikulum Berbasis OBE & Standar Penjaminan Mutu Internasional' : '1. Outcome-Based Education & Global Quality Standards'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Adopsi OBE Sejak 2024, Penjaminan Mutu GKM & RPS, serta Kiblat Akreditasi FIBAA, AACSB, ABEST 21' : 'OBE Formulation, Curricular GKM Audits, & International Accreditations Alignment'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      {/* Sistem Kurikulum OBE */}
                      <div className="lg:col-span-7 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4 text-left">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          {isId ? 'KERANGKA MUTU NASIONAL & STANDAR OBE' : 'NATIONAL QUALIFICATION MATRIX & OBE COHORT STANDARDS'}
                        </span>

                        <p className="text-xs text-slate-600 leading-relaxed font-sans">
                          {isId
                            ? 'Mulai tahun akademik 2024, PSD3BI mengadopsi secara utuh kurikulum berbasis Outcome-Based Education (OBE) yang selaras dengan Kerangka Kualifikasi Nasional Indonesia (KKNI) dan Standar Nasional Pendidikan Tinggi (SN-Dikti). Struktur ini diaudit secara ketat oleh Gugus Kendali Mutu (GKM) Program Studi melalui peninjauan Rencana Pembelajaran Semester (RPS) harian.'
                            : 'Starting from the 2024 academic cycle, PSD3BI fully deploys the Outcome-Based Education (OBE) model, matching the Kerangka Kualifikasi Nasional Indonesia (KKNI) and national SN-Dikti criteria. Operational deliverables are actively audited by the GKM Board via detailed Semester Lesson Plans (RPS).'}
                        </p>

                        <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                          <span className="text-[9px] font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-150 px-2.5 py-0.5 rounded inline-block">{isId ? 'MONEV MUTU BERKALA MEI & OKTOBER 2025' : 'ACADEMIC MONITORING AND REVIEW COHORTS'}</span>
                          <p className="text-[10.5px] text-slate-505 font-sans leading-relaxed">
                            {isId
                              ? 'Evaluasi eksternal RPS dilaksanakan dua kali setahun (Monev Mei dan Oktober 2025) melibatkan narasumber ahli kurikulum vokasi dari Malaysia serta tim penilai Politeknik Negeri Bandung (Polban) untuk menjamin kurikulum aplikatif.'
                              : 'Curriculum oversight reviews take place semi-annually (May and October 2025 audits), bringing together vocational education experts from Malaysia and the Politeknik Negeri Bandung (Polban) advisory panel.'}
                          </p>
                        </div>
                      </div>

                      {/* Benchmarking Global */}
                      <div className="lg:col-span-5 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4 text-left">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <Globe className="w-3.5 h-3.5 text-emerald-600" />
                            {isId ? 'BENCHMARKING KAMPUS & BADAN AKREDITASI' : 'EXTERNAL EUROPEAN & GLOBAL QUALITY MONITORS'}
                          </span>

                          <p className="text-[10px] text-slate-500 font-sans leading-relaxed pt-2">
                            {isId 
                              ? 'RPS dan ekosistem perkuliahan dirumuskan berkelanjutan mengiblat pada standar akreditasi internasional bergengsi:'
                              : 'Our training models align with strict development criteria established by prominent international agencies:'}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-3">
                            {['FIBAA', 'AACSB', 'ABEST 21'].map((inst, inidx) => (
                              <span key={inidx} className="bg-white border border-slate-250 text-indigo-700 text-[10px] font-mono font-semibold px-3 py-1 rounded shadow-xs">{inst}</span>
                            ))}
                          </div>

                          <p className="text-[10px] text-slate-500 font-sans leading-relaxed pt-3">
                            {isId
                              ? 'Melakukan benchmarking kurikulum serta joint lecture secara reguler dengan institusi papan atas dunia:'
                              : 'Undergoing systematic syllabus evaluations alongside elite world partners:'}
                          </p>

                          <ul className="text-[10px] text-slate-700 leading-relaxed font-mono pt-2 space-y-0.5 list-disc pl-4">
                            <li>Furtwangen University, Germany</li>
                            <li>Maria Curie-Sklodowska University, Poland</li>
                            <li>Management & Science University (MSU), Malaysia</li>
                            <li>Selcuk University, Turkey</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 2: STRUCTURE PEMINATAN & MATA KULIAH STRATEGIS */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                        <Layers className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '2. Struktur Peminatan Baru & Mata Kuliah Strategis' : '2. Adaptive Career Path Specializations & Modern Courseworks'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Peminatan Manajemen Ekspor Impor, HOSPITALITY & TOURISM, Serta Penguatan Kurikulum Praktis' : 'Export-Import focus, Hospitality Pathways, & Technique of International Trade Coursework'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                      {/* Peminatan 1: Export-Import Management */}
                      <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-indigo-400 transition-colors">
                        <div className="space-y-3">
                          <span className="text-[9px] font-mono font-semibold text-indigo-750 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full inline-block">PATHWAY I • EXPORT-IMPORT MANAGEMENT</span>
                          <h3 className="text-sm font-semibold text-slate-800 font-sans">
                            {isId ? 'Manajemen Ekspor-Impor Dan Logistik Transnasional' : 'Sovereign Export-Import Operations & Customs'}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed font-sans">
                            {isId
                              ? 'Konsentrasi mutakhir untuk mencetak teknokrat perdagangan internasional. Lulusan diprogram menguasai regulasi pabean lintas batas, proses penerbitan Letter of Credit, deklarasi ekspor barang, serta manajemen forwarder kapal logistik pelabuhan.'
                              : 'Specifically designed to model executive trade operators. Students gain intense training in customs procedures, Letters of Credit issuances, trans-boundary compliance tracking, and naval shipping agency administrations.'}
                          </p>
                        </div>
                        <div className="mt-4 pt-3.5 border-t border-slate-200/50 flex justify-between items-center text-[10px] font-mono text-slate-600">
                          <span>COGNITIVE FOCUS:</span>
                          <span className="font-bold text-indigo-700">{isId ? 'PROSEDUR & LOGISTIK GLOBAL' : 'GLOBAL FREIGHT TRADE PROCEDURES'}</span>
                        </div>
                      </div>

                      {/* Peminatan 2: Hospitality and Tourism */}
                      <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col justify-between hover:border-indigo-400 transition-colors">
                        <div className="space-y-3">
                          <span className="text-[9px] font-mono font-semibold text-emerald-750 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full inline-block">PATHWAY II • HOSPITALITY AND TOURISM</span>
                          <h3 className="text-sm font-semibold text-slate-800 font-sans">
                            {isId ? 'Manajemen Perhotelan Dan Tata Kelola Pariwisata' : 'International Hospitality & Tourism Administrations'}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed font-sans">
                            {isId
                              ? 'Dirancang sinergis merespons cerahnya pasar pariwisata global. Fokus mengkaji keramahtamahan internasional, operasional perhotelan mewah berbasis standar global, pengolahan event korporat besar, and teknik pelayanan pelanggan multikultural.'
                              : 'Designed in response to the booming cross-cultural travel industry. Offers intense exposure to premium resort management, corporate event hosting (MICE), and multi-lingual service protocols conforming to elite European standards.'}
                          </p>
                        </div>
                        <div className="mt-4 pt-3.5 border-t border-slate-200/50 flex justify-between items-center text-[10px] font-mono text-slate-650">
                          <span>COGNITIVE FOCUS:</span>
                          <span className="font-bold text-emerald-700">{isId ? 'LAYANAN & EVENT GLOBAL' : 'GLOBAL HOSPITALITY EXPERTISE'}</span>
                        </div>
                      </div>
                    </div>

                    {/* Integrated Strategic Core Courses Spotlight */}
                    <div className="bg-linear-to-br from-indigo-950 to-slate-900 text-white p-5 rounded-2xl text-left space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-mono font-semibold text-amber-400 bg-white/10 border border-white/20 px-2 py-0.5 rounded">STRATEGIC COURSE WORK INTEGRATIONS</span>
                        <span className="text-xs text-slate-300 font-bold">({isId ? 'Mata Kuliah Inti Kurikulum Baru' : 'Core Curricular Subjects'})</span>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed font-sans">
                        {isId
                          ? 'Guna menjamin keterserapan tinggi di bursa kemitraan industri, kurikulum mengintegrasikan deretan mata kuliah strategis bernilai vokasi penuh:'
                          : 'To guarantee direct application across trading networks, we embed dedicated multi-disciplinary credits:'}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-1">
                          <span className="text-amber-400 block font-mono font-semibold text-xs">Hospitality Management</span>
                          <p className="text-[10px] text-slate-300 leading-relaxed">
                            {isId 
                              ? 'Praktik langsung tata krama pelayanan, negosiasi perhotelan global, pengelolaan katering bisnis, serta operasional kantor depan (front-office).'
                              : 'Hands-on practice in professional etiquette, corporate client reception, luxury hospitality operations, and front office management.'}
                          </p>
                        </div>

                        <div className="bg-white/5 p-4 rounded-xl border border-white/10 space-y-1">
                          <span className="text-amber-400 block font-mono font-semibold text-xs">Technique of International Trade</span>
                          <p className="text-[10px] text-slate-300 leading-relaxed">
                            {isId 
                              ? 'Simulasi rill rancang kontrak dagang bilingual, eksaminasi dokumen ekspor seperti Bill of Lading, serta perhitungan tarif bea ekspor-impor barang eksternal.'
                              : 'Actual bilingual drafting of global trade agreements, examination of Bills of Lading, and computation of complex import tariff structures.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 3: EKOSISTEM PEMBELAJARAN & DIGITAL PEDAGOGY */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                        <Database className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '3. Metode Pembelajaran Vokasi Aktif & Digital Pedagogy' : '3. Applied Vocational Pedagogies & Centralized Digital Platforms'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Penerapan Metode CBL, PBL, PjBL, Serta Panel Monitoring eLdiru & TERAVERSA' : 'Case-Based, Problem-Based, & Project Learning Guided with Cloud Student Portals'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-left">
                      {/* Metode Pembelajaran Vokasi */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5 text-purple-600" />
                          {isId ? 'METODE PEMBELAJARAN AKTIF GUNA PENINGKATAN DAYA KRITIS' : 'ACTIVE COGNITIVE VOCATIONAL TRAININGS'}
                        </span>

                        <p className="text-xs text-slate-650 leading-relaxed font-sans">
                          {isId
                            ? 'Untuk memastikan mahasiswa tidak sekadar menghafal modul teoritis, dosen menerapkan metode berpusat pada pemecahan kasus praktis secara kolaboratif:'
                            : 'Ensuring students build real problem-solving habits rather than just memorizing theoretical slides:'}
                        </p>

                        <div className="space-y-3 text-xs font-sans">
                          <div className="bg-white p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                            <span className="text-purple-600 font-semibold font-mono">CBL</span>
                            <div>
                              <span className="font-semibold block text-slate-800">Case-Based Learning</span>
                              <span className="text-[10.5px] text-slate-500 leading-relaxed block">{isId ? 'Analisis mendalam terhadap draf sengketa niaga ekspor dan mitigasi resiko keuangan komoditas.' : 'Deep analysis of actual international trade legal disputes and crop commerce financial risks.'}</span>
                            </div>
                          </div>

                          <div className="bg-white p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                            <span className="text-purple-600 font-semibold font-mono">PBL</span>
                            <div>
                              <span className="font-semibold block text-slate-800">Problem-Based Learning</span>
                              <span className="text-[10.5px] text-slate-500 leading-relaxed block">{isId ? 'Pencarian solusi atas hambatan penumpukan kontainer pelabuhan serta keterlambatan rantai pasok.' : 'Finding operational solutions for port terminal congestions and supply chain delays.'}</span>
                            </div>
                          </div>

                          <div className="bg-white p-3 rounded-xl border border-slate-205 flex items-start gap-2.5">
                            <span className="text-purple-600 font-semibold font-mono">PjBL</span>
                            <div>
                              <span className="font-semibold block text-slate-800">Project-Based Learning / Pembelajaran Berbasis Proyek</span>
                              <span className="text-[10.5px] text-slate-500 leading-relaxed block">{isId ? 'Rancang bangun terpadu toko online internasional (e-commerce) siap pakai, dan manual ekspor kemitraan.' : 'Comprehensive design and launch of live international e-commerce stores and export checklists.'}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Sistem Layanan Monitoring Digital */}
                      <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/50 flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <Database className="w-3.5 h-3.5 text-purple-600" />
                            {isId ? 'PORTAL DIGITAL MONITORING & MITIGASI DROP-OUT' : 'CLOUD STUDENT RETENTION & TRANSCRIPT MONITORS'}
                          </span>

                          <p className="text-xs text-slate-600 leading-relaxed pt-3 font-sans">
                            {isId
                              ? 'Layanan pendidikan PSD3BI terintegrasi erat dengan pangkalan digital penilai guna melacak progress harian serta mencegah risiko putus kuliah:'
                              : 'We deploy proactive centralized monitoring systems to track course progress, ensure student retention, and support academic advisors:'}
                          </p>

                          <div className="space-y-3.5 pt-4">
                            <div className="bg-white p-3 rounded-xl border border-slate-200">
                              <div className="flex justify-between items-center pb-1">
                                <span className="text-xs font-semibold text-slate-800 font-mono">eLdiru (MyUnsoed LMS)</span>
                                <span className="text-[9px] font-mono bg-indigo-50 border border-indigo-200 text-indigo-700 px-2 py-0.5 rounded-full">eldiru.unsoed.ac.id/my/</span>
                              </div>
                              <p className="text-[10px] text-slate-500 leading-relaxed font-sans">
                                {isId
                                  ? 'Learning Management System terpadu berisi draf RPS, penyerahan kuis nirkabel, video ajar interaktif, serta ujian digital terpusat harian.'
                                  : 'Centralized virtual learning portal hosting weekly syllabi, assignment submission grids, and online mid-term tests.'}
                              </p>
                            </div>

                            <div className="bg-white p-3 rounded-xl border border-slate-200">
                              <div className="flex justify-between items-center pb-1">
                                <span className="text-xs font-semibold text-slate-800 font-mono">TERAVERSA Portal</span>
                                <span className="text-[9px] font-mono bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full">teraversa.unsoed.ac.id</span>
                              </div>
                              <p className="text-[10px] text-slate-500 leading-relaxed font-sans">
                                {isId
                                  ? 'Panel khusus untuk melacak capaian pembelajaran mahasiswa harian berdasarkan RPS. Mengirimkan sinyal otomatis kepada bimbingan akademik jika mendeteksi nilai merah.'
                                  : 'Interactive tracker capturing student mastery of course outcomes. Warns academic advisors early if attendance or scores slip below standards.'}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* KONTEN BAGIAN 4: OUTCOME NYATA: ETALASE PRESTASI DAN MAGANG INDUSTRI */}
                  <div className="bg-white rounded-3xl border border-slate-205 shadow-sm p-6 md:p-8 space-y-6">
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                      <div className="p-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-base font-semibold text-slate-800">
                          {isId ? '4. Outcome Nyata: Prestasi Mahasiswa & Magang Industri Global' : '4. Student Trajectories: Prestasi Akademik & World-Class Internships'}
                        </h2>
                        <p className="text-[10px] font-mono text-slate-400 font-bold">
                          {isId ? 'Medali YISF, Kaohsiung EXPO, WSEEC, Awardee IISMA Thailand, & Daftar Mitra Magang Industri' : 'Global Laurels, IISMA Prince of Songkla Scholarships, & Certified Enterprise Partners'}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
                      {/* Swiper Slider Mock / Prestasi Grid */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl space-y-4">
                        <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                          {isId ? 'REKAM JEJAK PRESTASI AKADEMIK MAHASISWA' : 'COMPREHENSIVE STUDENT LAURELS & MILESTONES'}
                        </span>

                        <div className="space-y-2.5">
                          {/* Internasional */}
                          <div className="bg-indigo-950 text-white p-3.5 rounded-xl border border-indigo-900 space-y-2">
                            <span className="text-[8px] font-mono font-semibold text-amber-300 bg-white/10 border border-white/20 px-2 py-0.5 rounded">COMPETENCY LEAGUE • INTERNATIONAL</span>
                            <ul className="text-[10.5px] leading-relaxed font-sans space-y-1 list-disc pl-4 opacity-90">
                              <li><strong>Youth International Science Fair (YISF)</strong>: {isId ? 'Sabet Medali Emas karya sains terapan dagang.' : 'Gold Medal for agricultural trade science systems.'}</li>
                              <li><strong>Kaohsiung International Invention & Design EXPO</strong>: {isId ? 'Penghargaan perunggu inovasi logistik kreatif.' : 'Bronze award recognizing innovative shipping frameworks.'}</li>
                              <li><strong>World Science, Environment and Engineering Competition (WSEEC)</strong>: {isId ? 'Prestasi inovasi lingkungan berkelanjutan.' : 'Special design prize for green supply chain formulations.'}</li>
                              <li><strong>IISMA Student Exchange Awardee</strong>: {isId ? 'Beasiswa penuh pertukaran mahasiswa di Prince of Songkla University, Thailand.' : 'Fully-funded study cohort abroad at Prince of Songkla University, Thailand.'}</li>
                            </ul>
                          </div>

                          {/* Nasional */}
                          <div className="bg-white p-3.5 rounded-xl border border-slate-250 space-y-2">
                            <span className="text-[8px] font-mono font-semibold text-indigo-700 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded">COMPETENCY LEAGUE • NATIONAL & SOCIO-CULTURE</span>
                            <div className="grid grid-cols-2 gap-2 text-[10px] font-sans text-slate-650">
                              <div className="bg-slate-50 p-2 rounded">
                                <span className="font-semibold text-slate-800 block">Business Plan Competition</span>
                                <span>Juara 1 & 2 perancangan proposal usaha digital startup.</span>
                              </div>
                              <div className="bg-slate-50 p-2 rounded">
                                <span className="font-semibold text-slate-800 block">Karya Tulis & Esai</span>
                                <span>Medali nasional gagasan ilmiah penataan ekonomi logistik.</span>
                              </div>
                              <div className="bg-slate-50 p-2 rounded">
                                <span className="font-semibold text-slate-800 block">Seni, Vokal & Futsal</span>
                                <span>Kejuaraan medali emas vokal kelompok, dan turnamen futsal regional.</span>
                              </div>
                              <div className="bg-slate-50 p-2 rounded">
                                <span className="font-semibold text-indigo-700 block font-mono">SKPI CERTIFICATION</span>
                                <span>Surat Keterangan Pendamping Ijazah mencatat soft-skills harian.</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Mitra Magang Industri */}
                      <div className="lg:col-span-6 bg-slate-50/80 border border-slate-200/50 p-5 rounded-2xl flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] text-zinc-400 font-semibold font-mono block border-b border-slate-200 pb-1.5 flex items-center gap-1.5">
                            <Briefcase className="w-3.5 h-3.5 text-amber-600" />
                            {isId ? 'Daftar Panel Mitra Magang Kerja Industri' : 'AFFILIATED PROFESSIONAL INTERNSHIP OUTLETS'}
                          </span>

                          <p className="text-xs text-slate-600 leading-relaxed pt-3 font-sans">
                            {isId
                              ? 'Mahasiswa akhir diprogram wajib menyelesaikan praktik kerja lapangan (magang) berlisensi resmi di berbagai instansi mitra kredibel:'
                              : 'All final-year candidates undergo certified field projects simulating international commerce at pre-vetted corporate and institutional offices:'}
                          </p>

                          <div className="grid grid-cols-2 gap-2.5 pt-4">
                            {[
                              { name: 'PT Antronative Media Semesta', focus: 'Digital Creative & E-Commerce' },
                              { name: 'PT Shakran Kreasi', focus: 'Brand Consultancy & Export Packaging' },
                              { name: 'KPU (Komisi Pemilihan Umum)', focus: 'Public Relations & Data Administrations' },
                              { name: 'BSI (Bank Syariah Indonesia)', focus: 'Core Islamic Banking Operations' },
                              { name: 'BNI (Bank Negara Indonesia)', focus: 'Foreign Exchange Swaps & Corporate Lines' },
                              { name: 'PT KAI (Kereta Api Indonesia)', focus: 'Trans-Banyumas Freight Cargo Studies' },
                              { name: 'DPMPTSP', focus: 'Foreign Investment Licensing Panel' }
                            ].map((mitr, mIdx) => (
                              <div key={mIdx} className="bg-white p-2.5 rounded-lg border border-slate-200 text-left">
                                <span className="text-[10.5px] font-semibold text-slate-800 block leading-tight">{mitr.name}</span>
                                <span className="text-[8.5px] text-slate-400 block font-mono font-semibold pt-0.5">{mitr.focus}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="font-bold">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : currentSection === 'acc-tim-ded' ? (
                /* ======================================================================
                   DETAILED DED COMPILER TEAM (TIM PENYUSUN DED) COMPONENT
                   ===================================================================== */
                <div className="w-full space-y-8 animate-fadeIn text-left">
                  {/* Hero Header Section */}
                  <div className="bg-gradient-to-br from-purple-950 to-slate-900 rounded-3xl p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="relative space-y-4">
                      {/* Badge / Indicator */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[10px] font-semibold rounded-full font-mono">
                        <Users className="w-3.5 h-3.5 text-purple-400" />
                        <span>SAT-DED • {isId ? 'Tim Penyusun Dokumen Evaluasi Diri (DED)' : 'Self-Evaluation Document Compilation Team'}</span>
                      </div>
                      
                      <div className="max-w-3xl space-y-2">
                        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-white">
                          {isId ? 'Tim Penyusun Dokumen Evaluasi Diri' : 'DED Compilation Task Force'}
                        </h1>
                        <p className="text-slate-300 text-sm leading-relaxed max-w-2xl font-medium">
                          {isId 
                            ? 'Struktur formal serta komite ahli yang bertanggung jawab atas pengumpulan data, analisis kinerja, penyusunan narasi DED, dan persiapan akreditasi Program Studi D3 Bisnis Internasional FEB UNSOED.'
                            : 'The formal committee and expert board responsible for data collection, performance analysis, compilation of DED narratives, and audit preparation for the D3 International Business program.'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Core Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left & Middle Column: Organizational Roles */}
                    <div className="lg:col-span-2 space-y-6">
                      
                      {/* Section Title */}
                      <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
                        <h3 className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-purple-600" />
                          {isId ? 'Struktur Kepengurusan Utama' : 'Main Executive Structure'}
                        </h3>
                        <span className="text-[10px] font-mono bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-bold">LJM & UPM FEB</span>
                      </div>

                      {/* Advisory & Leadership Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* Advisor / Pengarah */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden md:col-span-2">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
                          <span className="text-[9px] font-mono font-bold text-purple-600 block uppercase tracking-wider mb-2">
                            {isId ? 'Pengarah / Advisors' : 'Advisors'}
                          </span>
                          <div className="space-y-3 font-sans">
                            <div>
                              <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between gap-2 flex-wrap">
                                <span>Prof. Wiwiek R. Adawiyah, M.Sc., Ph.D.</span>
                                <a 
                                  href="https://sinta.kemdiktisaintek.go.id/authors/profile/6001011"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-mono font-bold rounded hover:bg-emerald-100 transition-colors"
                                >
                                  <span>SINTA Profile</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              </h4>
                              <p className="text-slate-500 text-xs mt-0.5">{isId ? 'Dekan Fakultas Ekonomi dan Bisnis UNSOED' : 'Dean of the Faculty of Economics and Business UNSOED'}</p>
                            </div>
                            <div className="pt-2 border-t border-slate-100">
                              <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between gap-2 flex-wrap">
                                <span>Dr. Dian Purnomo Jati, S.E., M.Sc</span>
                                <a 
                                  href="https://sinta.kemdiktisaintek.go.id/authors/profile/5975621"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-mono font-bold rounded hover:bg-emerald-100 transition-colors"
                                >
                                  <span>SINTA Profile</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              </h4>
                              <p className="text-slate-500 text-xs mt-0.5">{isId ? 'Wakil Dekan I Bidang Akademik FEB UNSOED' : 'Vice Dean I of Academic Affairs FEB UNSOED'}</p>
                            </div>
                            <div className="mt-2.5 p-3 bg-purple-50/50 rounded-xl border border-purple-100">
                              <p className="text-[11px] text-slate-600 leading-relaxed font-sans">
                                <strong>{isId ? 'Tanggung Jawab: ' : 'Responsibilities: '}</strong>
                                {isId 
                                  ? 'Margarahkan penyusunan Dokumen Evaluasi Diri dan proses akreditasi PSD3BI agar selaras dengan visi, misi, tujuan, dan kebijakan Fakultas Ekonomi dan Bisnis serta Universitas Jenderal Soedirman.'
                                  : 'Directing the compilation of the Self-Evaluation Document and the PSD3BI accreditation process to align with the vision, mission, objectives, and policies of the Faculty of Economics and Business and Jenderal Soedirman University.'}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Penanggung Jawab */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 rounded-full blur-xl" />
                          <span className="text-[9px] font-mono font-bold text-purple-600 block uppercase tracking-wider mb-2">
                            {isId ? 'Penanggung Jawab' : 'Person in Charge'}
                          </span>
                          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between gap-1 flex-wrap">
                            <span>Dr. E. Rio Dhani Laksana, S.E., M.Sc</span>
                            <a 
                              href="https://sinta.kemdiktisaintek.go.id/authors/profile/6108776"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-mono font-bold rounded hover:bg-emerald-100 transition-colors"
                            >
                              <span>SINTA</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </h4>
                          <div className="mt-2 p-2.5 bg-slate-50 rounded-xl border border-slate-150 text-[10.5px] text-slate-600 leading-normal font-sans">
                            <strong>{isId ? 'Tanggung Jawab: ' : 'Responsibilities: '}</strong>
                            {isId 
                              ? 'Bertanggung jawab secara keseluruhan terhadap perencanaan, pelaksanaan, dan tersusunnya Dokumen Evaluasi Diri PSD3BI sesuai dengan ketentuan akreditasi LAMEMBA.'
                              : 'Overall responsible for the planning, implementation, and compilation of the PSD3BI Self-Evaluation Document in accordance with LAMEMBA accreditation guidelines.'}
                          </div>
                        </div>

                        {/* Reviewer */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 rounded-full blur-xl animate-pulse" />
                          <span className="text-[9px] font-mono font-bold text-purple-600 block uppercase tracking-wider mb-2">
                            {isId ? 'Reviewer' : 'Reviewer / Auditor'}
                          </span>
                          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between gap-1 flex-wrap">
                            <span>Dr. Ratno Purnomo, S.E., M.Si</span>
                            <a 
                              href="https://sinta.kemdiktisaintek.go.id/authors/profile/6143027"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-mono font-bold rounded hover:bg-emerald-100 transition-colors"
                            >
                              <span>SINTA</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </h4>
                          <div className="mt-2 p-2.5 bg-slate-50 rounded-xl border border-slate-150 text-[10.5px] text-slate-600 leading-normal font-sans">
                            <strong>{isId ? 'Tanggung Jawab: ' : 'Responsibilities: '}</strong>
                            {isId 
                              ? 'Melakukan reviu, koreksi, dan memberikan masukan terhadap substansi, konsistensi, serta kelengkapan Dokumen Evaluasi Diri PSD3BI.'
                              : 'Conducting reviews, corrections, and providing input on the substance, consistency, and completeness of the PSD3BI Self-Evaluation Document.'}
                          </div>
                        </div>

                        {/* Chairperson / Ketua Tim Pelaksana */}
                        <div className="bg-gradient-to-br from-purple-50/70 to-slate-50 border border-purple-200 p-5 rounded-2xl md:col-span-2 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
                          <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                            <div className="flex-1">
                              <span className="text-[9px] font-mono font-bold text-purple-700 block uppercase tracking-wider mb-1">
                                {isId ? 'Ketua Tim Pelaksana' : 'Chairperson of the DED Committee'}
                              </span>
                              <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2 flex-wrap mb-1.5">
                                <span>Dr. Ade Irma Anggraeni, S.E., M.Si</span>
                                <a 
                                  href="https://sinta.kemdiktisaintek.go.id/authors/profile/5979001"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-mono font-bold rounded hover:bg-emerald-100 transition-colors"
                                >
                                  <span>SINTA Profile</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              </h4>
                              <p className="text-slate-600 text-xs mt-1.5 leading-relaxed max-w-xl font-sans">
                                <strong>{isId ? 'Tanggung Jawab: ' : 'Responsibilities: '}</strong>
                                {isId 
                                  ? 'Memimpin dan mengoordinasikan seluruh anggota tim dalam penyusunan Dokumen Evaluasi Diri (DED) dan dokumen pendukung (DKPS), serta memastikan keterpaduan dan ketepatan waktu penyusunan.'
                                  : 'Leading and coordinating all team members in compiling the Self-Evaluation Document (DED) and supporting documents (DKPS), ensuring integration and timely delivery.'}
                              </p>
                            </div>
                            <div className="shrink-0 bg-white border border-purple-200 p-3 rounded-xl shadow-inner font-mono text-[10px] text-purple-800 text-center font-bold">
                              {isId ? 'PIMPINAN UTAMA' : 'EXECUTIVE LEADER'}
                            </div>
                          </div>
                        </div>

                        {/* Secretary / Sekretaris Tim */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden md:col-span-2">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 rounded-full blur-xl" />
                          <span className="text-[9px] font-mono font-bold text-purple-600 block uppercase tracking-wider mb-2">
                            {isId ? 'Sekretaris Tim' : 'Task Force Secretary'}
                          </span>
                          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between gap-1 flex-wrap">
                            <span>Filda Khoirun Nikmah, S.E., M.Si</span>
                            <a 
                              href="https://sinta.kemdiktisaintek.go.id/authors/profile/6819740"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[9px] font-mono font-bold rounded hover:bg-emerald-100 transition-colors"
                            >
                              <span>SINTA Profile</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </h4>
                          <div className="mt-2.5 p-3 bg-purple-50/30 rounded-xl border border-purple-100 text-[11px] text-slate-600 leading-relaxed font-sans space-y-1">
                            <p><strong>{isId ? 'Tanggung Jawab: ' : 'Responsibilities: '}</strong></p>
                            <p>{isId ? '1) Mendokumentasikan Dokumen Evaluasi Diri dan seluruh dokumen pendukung yang terkait.' : '1) Documenting the Self-Evaluation Document and all related supporting files.'}</p>
                            <p>{isId ? '2) Mengadministrasikan seluruh kegiatan dan kebutuhan teknis yang berhubungan dengan penyusunan Dokumen Evaluasi Diri PSD3BI.' : '2) Managing all activities and technical requirements related to the compilation of the PSD3BI Self-Evaluation Document.'}</p>
                          </div>
                        </div>

                      </div>

                      {/* Kelompok Kerja Detail Grid */}
                      <div className="border-t border-slate-200 pt-6 space-y-4">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                          {isId ? 'Sub-Tim / Kelompok Kerja (POKJA)' : 'Operational Sub-Teams (Task Forces)'}
                        </h3>
                        
                        <div className="grid grid-cols-1 gap-3 font-sans">
                          {[
                            {
                              id: 'pokja-vmt',
                              nameId: 'Kriteria 1: Visi, Misi, Tujuan, dan Strategi',
                              nameEn: 'Criteria 1: Vision, Mission, Objectives, and Strategy',
                              roleId: 'Kriteria 1',
                              roleEn: 'Criteria 1',
                              members: ['Dr. Ade Irma Anggraeni, S.E., M.Si', 'Dr. Aldila Dinanti, S.E, M.Si., Ak.'],
                              descId: '1) Menyusun Profil Unit Pengelola Program Studi (UPPS), Ringkasan Eksekutif, serta analisis strategi pengembangan PSD3BI. 2) Menyusun kata pengantar, ringkasan eksekutif, analisis, dan penutup Dokumen Evaluasi Diri.',
                              descEn: '1) Compiling the profile of UPPS, Executive Summary, and strategic analysis of PSD3BI development. 2) Compiling the preface, executive summary, analysis, and conclusion of the Self-Evaluation Document.'
                            },
                            {
                              id: 'pokja-tata',
                              nameId: 'Kriteria 2: Tata Pamong, Tata Kelola, dan Kerja Sama',
                              nameEn: 'Criteria 2: Governance, Management, and Cooperation',
                              roleId: 'Kriteria 2',
                              roleEn: 'Criteria 2',
                              members: ['Bagas Gumintang, S.M., M.B.A.'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Tata Pamong, Tata Kelola, dan Kerja Sama PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Governance, Management, and Cooperation criteria of PSD3BI.'
                            },
                            {
                              id: 'pokja-mahasiswa',
                              nameId: 'Kriteria 3: Kemahasiswaan',
                              nameEn: 'Criteria 3: Student Services',
                              roleId: 'Kriteria 3',
                              roleEn: 'Criteria 3',
                              members: ['Bambang Triyono, S.Pd., M.Pd', 'Chandra Suparno, SE., M.Si.'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Kemahasiswaan PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Student Affairs criteria of PSD3BI.'
                            },
                            {
                              id: 'pokja-sdm',
                              nameId: 'Kriteria 4: Sumber Daya Manusia',
                              nameEn: 'Criteria 4: Human Resources',
                              roleId: 'Kriteria 4',
                              roleEn: 'Criteria 4',
                              members: ['Dr. Aldila Krisnaresanti, S.Pd., M.Pd.'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Sumber Daya Manusia PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Human Resources criteria of PSD3BI.'
                            },
                            {
                              id: 'pokja-keuangan',
                              nameId: 'Kriteria 5: Keuangan, Sarana, dan Prasarana',
                              nameEn: 'Criteria 5: Financial Assets & Physical Infrastructures',
                              roleId: 'Kriteria 5',
                              roleEn: 'Criteria 5',
                              members: ['Ekaningtyas Widiastuti, SE., M.Si'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Keuangan, Sarana, dan Prasarana PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Finance, Infrastructure, and Facilities criteria of PSD3BI.'
                            },
                            {
                              id: 'pokja-pendidikan',
                              nameId: 'Kriteria 6: Pendidikan',
                              nameEn: 'Criteria 6: Education and Learning',
                              roleId: 'Kriteria 6',
                              roleEn: 'Criteria 6',
                              members: ['Filda Khoirun Nikmah, SE., M.B.A.', 'Dwi Astarani, S.Pd., M.Pd.'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Pendidikan PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Education criteria of PSD3BI.'
                            },
                            {
                              id: 'pokja-penelitian',
                              nameId: 'Kriteria 7: Penelitian',
                              nameEn: 'Criteria 7: Scientific Research',
                              roleId: 'Kriteria 7',
                              roleEn: 'Criteria 7',
                              members: ['Dr. Alisa Tri Nawarini, SE., M.Si', 'Dr. Lina Rifda Naufalin, S.Pd., M.Pd'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Penelitian PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Research criteria of PSD3BI.'
                            },
                            {
                              id: 'pokja-pkm',
                              nameId: 'Kriteria 8: Pengabdian kepada Masyarakat',
                              nameEn: 'Criteria 8: Community Service',
                              roleId: 'Kriteria 8',
                              roleEn: 'Criteria 8',
                              members: ['Tiladela Luhita, SE., M.Si.'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Pengabdian kepada Masyarakat PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Community Service criteria of PSD3BI.'
                            },
                            {
                              id: 'pokja-luaran',
                              nameId: 'Kriteria 9: Luaran dan Capaian Tridharma',
                              nameEn: 'Criteria 9: Tridharma Outputs and Achievements',
                              roleId: 'Kriteria 9',
                              roleEn: 'Criteria 9',
                              members: ['Dr. Alisa Tri Nawarini, SE., M.Si', 'Tiladela Luhita, SE., M.Si'],
                              descId: 'Menyusun Dokumen Evaluasi Diri pada Kriteria Luaran dan Capaian Tridharma PSD3BI.',
                              descEn: 'Compiling the Self-Evaluation Document for the Tridharma Outputs and Achievements criteria of PSD3BI.'
                            }
                          ].map((pok, idx) => (
                            <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 hover:border-purple-300 transition-all shadow-sm">
                              <div className="flex justify-between items-start flex-wrap gap-2 mb-2 pb-2 border-b border-slate-100">
                                <h4 className="text-[12px] font-bold text-purple-950">{isId ? pok.nameId : pok.nameEn}</h4>
                                <span className="text-[9px] font-mono bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-semibold">{isId ? pok.roleId : pok.roleEn}</span>
                              </div>
                              <p className="text-[11px] text-slate-500 leading-relaxed font-sans">{isId ? pok.descId : pok.descEn}</p>
                              <div className="mt-2.5 pt-2.5 border-t border-slate-50 flex items-center gap-2">
                                <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wide">{isId ? 'PERSONEL AKREDITASI' : 'FACULTY INVOLVED'}:</span>
                                <div className="flex flex-wrap gap-1.5">
                                  {pok.members.map((mem, mIdx) => {
                                    const sintaUrl = getSintaUrl(mem);
                                    if (sintaUrl) {
                                      return (
                                        <a 
                                          key={mIdx} 
                                          href={sintaUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-[9.5px] font-semibold bg-emerald-50/80 hover:bg-emerald-100/90 text-emerald-900 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1 transition-all hover:scale-[1.03] active:scale-95 shadow-sm font-sans"
                                          title={`View ${mem} SINTA Profile`}
                                        >
                                          <span>{mem}</span>
                                          <ExternalLink className="w-2.5 h-2.5 text-emerald-600 shrink-0" />
                                        </a>
                                      );
                                    }
                                    return (
                                      <span key={mIdx} className="text-[9.5px] font-semibold bg-slate-50 border border-slate-200 px-2 py-0.5 rounded text-slate-700 font-sans">
                                        {mem}
                                      </span>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ======================================================================
                         ADDITIONAL QUALITY ASSURANCE & STAKEHOLDER SECTIONS
                         ====================================================================== */}
                      <div className="border-t border-slate-200 pt-8 space-y-8">
                        
                        {/* 1. Stakeholders Involvement Section */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <Layers className="w-5 h-5 text-purple-700" />
                            <h3 className="text-base sm:text-lg font-bold text-slate-800">
                              {isId ? '1. Keterlibatan Pemangku Kepentingan (Stakeholders)' : '1. Stakeholder Engagement Panel'}
                            </h3>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed font-sans">
                            {isId 
                              ? 'Keterlibatan aktif dari elemen internal, industri eksternal, dan mitra internasional dalam penelaahan serta penyelarasan mutu kurikulum program studi.'
                              : 'Active participation of internal entities, external industry partners, and global academic networks in reviewing and aligning program curriculum standards.'}
                          </p>

                          <div className="overflow-x-auto rounded-xl border border-slate-205 shadow-sm bg-white font-sans">
                            <table className="w-full text-left border-collapse text-xs">
                              <thead>
                                <tr className="bg-slate-50 border-b border-slate-200">
                                  <th className="p-3 font-semibold text-slate-700 uppercase tracking-wider w-[25%]">{isId ? 'Pemangku Kepentingan' : 'Stakeholder Group'}</th>
                                  <th className="p-3 font-semibold text-slate-700 uppercase tracking-wider w-[30%]">{isId ? 'Unsur Yang Terlibat' : 'Involved Elements'}</th>
                                  <th className="p-3 font-semibold text-slate-700 uppercase tracking-wider w-[45%]">{isId ? 'Mekanisme & Kontribusi / Bentuk Keterlibatan' : 'Mechanism & Key Involvement'}</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 text-[11px] text-slate-600">
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                  <td className="p-3 font-bold text-slate-800 bg-slate-50/30 font-sans">
                                    {isId ? 'Pemangku Kepentingan Internal' : 'Internal Stakeholders'}
                                  </td>
                                  <td className="p-3 space-y-1">
                                    <div className="font-semibold text-slate-700">FEB UNSOED</div>
                                    <ul className="list-disc pl-3 text-[10px] space-y-0.5 text-slate-500">
                                      <li>{isId ? 'Dosen & Tenaga Kependidikan' : 'Lecturers & Support Staff'}</li>
                                      <li>{isId ? 'Gugus Kendali Mutu (GKM)' : 'Quality Control Group (GKM)'}</li>
                                      <li>{isId ? 'Unit Penjaminan Mutu (UPM)' : 'Quality Assurance Unit (UPM)'}</li>
                                    </ul>
                                  </td>
                                  <td className="p-3 leading-relaxed">
                                    {isId 
                                      ? 'Melakukan evaluasi diri terhadap proses Tridharma Perguruan Tinggi, pengisian LKPS, sinkronisasi data SPMI secara digital, serta memastikan akurasi data portofolio akademik dosen.'
                                      : 'Conducting self-evaluation on Tridharma processes, completing the LKPS parameters, synchronizing SPMI database systems, and verifying the accuracy of lecturer portfolios.'}
                                  </td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                  <td className="p-3 font-bold text-slate-800 bg-slate-50/30 font-sans">
                                    {isId ? 'Pemangku Kepentingan Eksternal' : 'External Stakeholders'}
                                  </td>
                                  <td className="p-3 space-y-1">
                                    <div className="font-semibold text-slate-700">{isId ? 'Mitra Industri & Profesi' : 'Industry & Alumni'}</div>
                                    <ul className="list-disc pl-3 text-[10px] space-y-0.5 text-slate-500">
                                      <li>Bank Syariah Indonesia</li>
                                      <li>Asosiasi Pengelola Pariwisata Banyumas</li>
                                      <li>{isId ? 'Alumni & Pengguna Lulusan' : 'Alumni & Graduate Recruiters'}</li>
                                    </ul>
                                  </td>
                                  <td className="p-3 leading-relaxed">
                                    {isId 
                                      ? 'Memberikan masukan berbasis pasar (market-driven input) via instrumen Tracer Study mengenai kompetensi ekspor-impor, relevansi kurikulum D3 Bisnis Internasional, evaluasi magang, serta serapan industri.'
                                      : 'Providing market-driven feedback through formal Tracer Study instruments regarding export-import skills, curriculum alignment, internship reviews, and industrial employer satisfaction indices.'}
                                  </td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                  <td className="p-3 font-bold text-slate-800 bg-slate-50/30 font-sans">
                                    {isId ? 'Mitra Internasional' : 'International Partners'}
                                  </td>
                                  <td className="p-3 space-y-1">
                                    <div className="font-semibold text-slate-700">{isId ? 'Mitra Akademik Global' : 'Global Academic Allies'}</div>
                                    <ul className="list-disc pl-3 text-[10px] space-y-0.5 text-slate-500">
                                      <li>Prince of Songkla University</li>
                                      <li>{isId ? 'Lembaga Pendidikan Mancanegara' : 'Overseas Academic Bodies'}</li>
                                    </ul>
                                  </td>
                                  <td className="p-3 leading-relaxed">
                                    {isId 
                                      ? 'Melakukan benchmarking akademis internasional secara komparatif, sinkronisasi struktur mata kuliah bisnis global, pelaksanaan guest lectures pembanding, serta perumusan kompetensi berorientasi ekspor global.'
                                      : 'Performing comparative international benchmarking, aligning global business syllabi configurations, conducting joint foreign guest lectures, and standardizing export-oriented learning competencies.'}
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* 2. Legalitas Section */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-purple-700" />
                            <h3 className="text-base sm:text-lg font-bold text-slate-800">
                              {isId ? '2. Legalitas Tim Penyusun DED PSD3BI' : '2. Legal Mandates of the DED Task Force'}
                            </h3>
                          </div>
                          
                          <div className="bg-gradient-to-r from-purple-900 to-indigo-950 text-white rounded-2xl p-5 md:p-6 shadow-md relative overflow-hidden font-sans">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
                            <div className="relative space-y-4 text-left font-sans">
                              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-purple-600/30 border border-purple-400/30 text-[10px] font-mono font-bold rounded">
                                {isId ? 'KERANGKA REGULASI RESMI' : 'OFFICIAL DECREE DELEGATION'}
                              </div>
                              <h4 className="text-sm font-extrabold tracking-wide text-purple-100 flex items-center gap-1.5">
                                <Landmark className="w-4 h-4 text-purple-400" />
                                {isId ? 'Surat Tugas Dekan FEB UNSOED' : 'Dean of FEB UNSOED Directive Decree'}
                              </h4>
                              <div className="bg-purple-950/75 p-4 rounded-xl border border-purple-800 space-y-3">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-purple-800/50 pb-2.5">
                                  <span className="text-zinc-100 text-xs font-mono font-semibold">
                                    {isId ? 'Nomor: 4844/UN23.7/JM.01.00/2025' : 'Decree Number: 4844/UN23.7/JM.01.00/2025'}
                                  </span>
                                  <span className="text-[10px] font-mono text-purple-300">
                                    {isId ? 'Disahkan FEB UNSOED' : 'Certified FEB UNSOED'}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setShowSkPreview(true)}
                                    className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-[11px] font-bold rounded-lg shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer border border-purple-500/30"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                    <span>{isId ? 'Pratinjau Dokumen (Live)' : 'Preview Document (Live)'}</span>
                                  </button>
                                  
                                  <a 
                                    href="https://drive.google.com/file/d/1T78jZag2p16XdKsCTRO1j2Tz7OKdzxPL/view?usp=drive_link"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-2 bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 hover:text-white text-[11px] font-bold rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer border border-purple-800/60"
                                    title={isId ? "Buka di Google Drive Baru" : "Open in New Google Drive Tab"}
                                  >
                                    <span>{isId ? 'Buka Google Drive' : 'Google Drive'}</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                </div>
                              </div>
                              <div className="text-[11px] text-purple-200 leading-relaxed font-sans space-y-1.5">
                                <p>
                                  {isId 
                                    ? 'Surat Tugas formal ini memberikan dasar hukum yang mengikat bagi Tim Penyusun DED untuk menginisiasi penjaminan mutu komprehensif, menginventarisasi seluruh pangkalan data, dan berkoordinasi secara lintas kriteria di FEB UNSOED.'
                                    : 'This formal decree serves as a binding mandate, authorizing the taskforce to implement intensive quality diagnostics, leverage university databases, and govern cross-criteria documentation duties.'}
                                </p>
                                <p className="text-[10px] text-purple-400 italic font-mono font-semibold">
                                  {isId 
                                    ? '* Disahkan oleh Dekan Fakultas Ekonomi dan Bisnis Universitas Jenderal Soedirman untuk kelancaran akreditasi LAMEMBA.'
                                    : '* Signed and officialized by the Dean of the Faculty of Economics & Business UNSOED to support the LAMEMBA accreditation preparation.'}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 3. Mekanisme Kerja Section */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2">
                            <ClipboardCheck className="w-5 h-5 text-purple-700" />
                            <h3 className="text-base sm:text-lg font-bold text-slate-800">
                              {isId ? '3. Mekanisme Kerja Penyusunan DED' : '3. DED Quality Assurance Workflow'}
                            </h3>
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed font-sans">
                            {isId 
                              ? 'Metodologi sistematis penjaminan mutu dalam penyusunan borang akreditasi, menjamin akurasi dan keselarasan kurikulum kriteria 1 hingga 9.'
                              : 'Highly structured procedural milestones in compiling accreditation documents, certifying exactness and curriculum alignment from Criteria 1 directly to 9.'}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2 font-sans text-left">
                            {[
                              {
                                step: '01',
                                titleId: 'Pengumpulan Data',
                                titleEn: 'Data Collection',
                                descId: 'Membaca dan memuat pangkalan data universitas, Tracer Study, luaran Tridharma, instrumen SPMI, hasil kuesioner AIMA, dan log GKM.',
                                descEn: 'Compiling database assets, Tracer Study tables, student reports, GKM findings, and AIMA student evaluation archives.'
                              },
                              {
                                step: '02',
                                titleId: 'Verifikasi & Validasi',
                                titleEn: 'Verification & Audit',
                                descId: 'Melakukan uji otentisitas dokumen fisik pendukung, keselarasan angka borang di LKPS, data dosen-mahasiswa, sertifikat kompetensi, serta MoUs magang.',
                                descEn: 'Conducting double-pass audit on physical evidence, verifying figures, lecturer certificate items, and company internship MoUs.'
                              },
                              {
                                step: '03',
                                titleId: 'Analisis Kinerja',
                                titleEn: 'Performance Diagnosis',
                                descId: 'Merumuskan analisis SWOT matrix komparatif berbasis kriteria, mengevaluasi standar kurikulum, tata kelola kemitraan, serta tingkat kepuasan pengguna lulusan.',
                                descEn: 'Delineating SWOT diagnostics parameters over academic delivery, standard curriculum limits, and employer satisfaction markers.'
                              },
                              {
                                step: '04',
                                titleId: 'Rekomendasi & Submit',
                                titleEn: 'Reporting & Upload',
                                descId: 'Penyusunan narasi DED, perumusan rekomendasi pengembangan jangka panjang, persetujuan penjaminan mutu, dan pengiriman ke portal SAPTO LAMEMBA.',
                                descEn: 'Finalizing self-evaluation scripts, submitting progress updates for university boards approval, and final publishing to SAPTO.'
                              }
                            ].map((w, idx) => (
                              <div key={idx} className="bg-slate-50 hover:bg-white border hover:border-purple-300 rounded-2xl p-4 transition-all hover:shadow-md relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-2 font-mono text-3xl font-extrabold text-slate-200/50 group-hover:text-purple-100 transition-colors pointer-events-none">{w.step}</div>
                                <h4 className="text-xs font-bold text-purple-950 pr-5">{isId ? w.titleId : w.titleEn}</h4>
                                <p className="text-[10px] text-slate-500 leading-relaxed mt-2">{isId ? w.descId : w.descEn}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>

                    {/* Right column: Action checklist, documents, timeline */}
                    <div className="space-y-6">
                      
                      {/* Timeline */}
                      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                        <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-bold font-mono font-semibold">TIMELINE ACCOMPLISHMENTS</span>
                        <h4 className="text-zinc-800 font-bold text-sm">{isId ? 'Rencana Kerja & Audit Lapangan' : 'Workplan & Field Auditing timeline'}</h4>
                        
                        <div className="space-y-4 relative pl-4 border-l border-slate-100 font-sans mt-3">
                          {[
                            { date: 'Q1 2026', titleId: 'Konsolidasi Data Pokja', titleEn: 'Sub-team Consolidation', descId: 'Peta jalan LKPS, perolehan SK Dekan, penentuan pimpinan pokja.', descEn: 'Establishing LKPS roadmaps, Dean decrees, and choosing pokja heads.' },
                            { date: 'Q2 2026', titleId: 'Input SIKADO & Penulisan Narasi', titleEn: 'SIKADO Inputs & Narrative Drafts', descId: 'Input borang keuangan, sarpras, portofolio tendik-dosen.', descEn: 'Finance grids, logistics, and staff qualifications audit drafts.' },
                            { date: 'Q3 2026', titleId: 'Review Internal Penjamin Mutu', titleEn: 'Quality Board Internal Review', descId: 'Penyamaan standar mutu, koreksi deskripsi kriteria 1-9.', descEn: 'Cross-checking with standard BAN-PT Rubrics and rules.' },
                            { date: 'Q4 2026', titleId: 'Submit BAN-PT SAPTO Portal', titleEn: 'Portal Upload (SAPTO)', descId: 'Proses sinkronisasi dan pengiriman dokumen final DED-LKPS.', descEn: 'Final upload of full DED and LKPS folders to SAPTO portal.' }
                          ].map((t, idx) => (
                            <div key={idx} className="relative group">
                              <span className="absolute -left-[21.5px] top-1.5 w-3 h-3 bg-purple-600 rounded-full border-2 border-white group-hover:scale-125 transition-transform" />
                              <span className="text-[9px] font-mono text-purple-600 font-bold block leading-none">{t.date}</span>
                              <h5 className="text-[11.5px] font-bold text-slate-800 mt-1">{isId ? t.titleId : t.titleEn}</h5>
                              <p className="text-[10.5px] text-slate-500 mt-0.5 leading-normal">{isId ? t.descId : t.descEn}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* SK Official and Download Files checklist */}
                      <div className="bg-slate-900 text-white p-5 rounded-3xl relative overflow-hidden shadow-md">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl" />
                        <span className="text-[8px] font-mono font-bold tracking-wider text-purple-400 block uppercase mb-1">OFFICIAL BOARD REPORT</span>
                        <h4 className="text-sm font-bold">{isId ? 'Surat Keputusan (SK) Tim' : 'Official Committee Decrees'}</h4>
                        <p className="text-slate-400 text-[10.5px] font-sans mt-1.5 leading-relaxed">
                          {isId 
                            ? 'SK Dekan Fakultas Ekonomi dan Bisnis Universitas Jenderal Soedirman secara legal memayungi kewenangan, tanggung jawab, dan susunan formal Tim Penyusun DED.'
                            : 'Dean Decree from the Faculty of Economics & Business legally protects the authority, responsibilities and structure of the DED Committee.'}
                        </p>
                        
                        <div className="mt-4 pt-4 border-t border-slate-800 space-y-2">
                          <a
                            href="https://drive.google.com/file/d/1QikvRnuS--s_JJJjpM-gA_HD6HoMeuc0/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60 hover:border-purple-500/50 transition-all group cursor-pointer"
                          >
                            <FileText className="w-4 h-4 text-purple-400 shrink-0" />
                            <div className="flex-1 text-left min-w-0">
                              <span className="text-[10px] font-bold block text-white truncate">{isId ? 'SK Dekan Tim Penyusun DED' : 'Dean Decree - DED Task Force'}</span>
                              <span className="text-[8px] font-mono block text-purple-400 font-bold">PDF HEALTH CHECK • UNSOED</span>
                            </div>
                            <ExternalLink className="w-3.5 h-3.5 text-slate-500 shrink-0 group-hover:text-purple-400 transition-colors" />
                          </a>
                        </div>
                      </div>

                    </div>

                  </div>

                  {/* Footnote card */}
                  <div className="text-center pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-[9px] text-slate-400">
                    <span className="font-bold">PRODI D3 BISNIS INTERNASIONAL FEB UNSOED</span>
                    <button
                      onClick={onBackToHome}
                      className="hover:text-slate-700 font-semibold transition-colors flex items-center gap-1 cursor-pointer font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>
                </div>
              ) : (
                /* ======================================================================
                   ORIGINAL ELEGANT BLANK / 404 STATE FOR OTHER PILLARS
                   ====================================================================== */
                <div className="w-full bg-white rounded-3xl border border-slate-205 shadow-xl p-8 md:p-12 text-center flex flex-col justify-between h-full relative overflow-hidden min-h-[460px]">
                  
                  {/* Visual indicators to indicate the empty/maintenance/404 premium status */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/5 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />

                  <div className="my-auto relative space-y-6">
                    {/* Outer glowing icon container */}
                    <div className="mx-auto w-20 h-20 bg-rose-50/70 border border-rose-100 rounded-full flex items-center justify-center text-rose-500 mb-6 shadow-inner relative animate-pulse">
                      <FileX2 className="w-10 h-10 stroke-[1.5]" />
                    </div>

                    {/* 404 Technical Codes for UI interest */}
                    <div className="inline-flex items-center gap-2 px-2.5 py-0.5 bg-slate-100 border border-slate-205 text-slate-600 rounded text-[9px] font-mono font-mono">
                      <span>STATUS: DRAFT_BLANK_EMPTY_404</span>
                      <span className="w-1 h-1 bg-rose-500 rounded-full" />
                    </div>

                    {/* Criteria details */}
                    <div className="space-y-2 text-center">
                      <h2 className="text-xl sm:text-2xl font-semibold text-slate-800 leading-snug">
                        {isId ? matchedSubPage?.titleId : matchedSubPage?.titleEn}
                      </h2>
                      
                      <p className="text-xs font-mono text-zinc-400 font-bold max-w-lg mx-auto leading-relaxed font-sans">
                        {isId ? matchedSubPage?.descId : matchedSubPage?.descEn}
                      </p>
                    </div>

                    {/* Explanatory notes detailing why this particular page is empty */}
                    <div className="bg-slate-50 border border-slate-200/60 p-5 rounded-2xl text-left max-w-xl mx-auto space-y-2.5 mt-8 font-mono">
                      <div className="flex items-center gap-1.5 text-[9px] font-semibold text-rose-600">
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        <span>{isId ? 'INFORMASI AKADEMIK LJM FEB' : 'LJM FEB ACADEMIC REVISION'}</span>
                      </div>
                      
                      <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                        {isId
                          ? 'Halaman untuk kriteria ini masih kosong (atau bertipe 404). Dokumen Laporan Kinerja Program Studi (LKPS) serta Evaluasi Diri sedang disusun secara kolektif oleh Unit Penjaminan Mutu (UPM) Fakultas Ekonomi dan Bisnis Universitas Jenderal Soedirman untuk kelengkapan audit lapangan BAN-PT.'
                          : 'The document page for this criterion is currently blank (404 layout). The Study Program Performance Report (LKPS) and Self-Evaluation reports are being compiled by the FEB UNSOED Quality Assurance Unit pending formal field audits.'}
                      </p>
                    </div>

                  </div>

                  {/* Bottom interactive action button */}
                  <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between flex-wrap gap-4 text-xs font-mono">
                    <span className="text-[9px] text-slate-400 font-semibold">
                      SYSTEM AUDIT • FEB UNSOED
                    </span>

                    <button
                      onClick={onBackToHome}
                      className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-700 font-semibold transition-colors cursor-pointer text-[10px] font-bold"
                    >
                      <span>{isId ? 'KEMBALI KE BERANDA' : 'BACK TO HOME'}</span>
                      <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                    </button>
                  </div>

                </div>
              )}
        </div>

      </div>

      {showSkPreview && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-[9999] flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="bg-gradient-to-br from-indigo-950 to-slate-950 border border-purple-800/80 rounded-2xl w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden text-left shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="bg-purple-900/40 px-5 py-4 border-b border-purple-800/60 flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <span className="text-[9px] font-mono font-bold text-purple-300 block uppercase tracking-wider mb-0.5">
                  {isId ? 'PRATINJAU DOKUMEN SK' : 'IN-APP DOCUMENT PREVIEW'}
                </span>
                <h4 className="text-xs sm:text-sm font-extrabold text-white truncate font-sans">
                  {isId ? 'SK Dekan Tim Penyusun DED No. 4844/UN23.7/JM.01.00/2025' : 'Dean Directive Decree No. 4844/UN23.7/JM.01.00/2025'}
                </h4>
              </div>
              
              <div className="flex items-center gap-2 shrink-0">
                <a 
                  href="https://drive.google.com/file/d/1T78jZag2p16XdKsCTRO1j2Tz7OKdzxPL/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-purple-800/50 hover:bg-purple-700 hover:text-white border border-purple-700 px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-purple-200 transition-all flex items-center gap-1.5 cursor-pointer"
                  title={isId ? "Buka di Google Drive Baru" : "Open in New Google Drive Tab"}
                >
                  <span className="hidden sm:inline">{isId ? 'Drive Baru' : 'New Tab'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                
                <button 
                  type="button"
                  onClick={() => setShowSkPreview(false)}
                  className="p-1.5 bg-slate-900/80 border border-slate-700/60 hover:bg-rose-950 hover:border-rose-800/80 rounded-lg text-slate-300 hover:text-rose-100 transition-all cursor-pointer"
                  title={isId ? "Tutup" : "Close"}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Document Frame */}
            <div className="flex-1 bg-white relative">
              {/* Spinner loader layout before iframe loads fully */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900 text-slate-300 gap-3 z-0 pointer-events-none">
                <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin" />
                <p className="text-xs font-mono text-purple-400 font-semibold">{isId ? 'Memuat dokumen dari Google Drive...' : 'Buffering PDF stream from Google Drive...'}</p>
              </div>
              
              <iframe 
                src="https://drive.google.com/file/d/1T78jZag2p16XdKsCTRO1j2Tz7OKdzxPL/preview" 
                className="w-full h-full border-0 bg-white relative z-10" 
                allow="autoplay"
                title="Google Drive Document Preview Frame"
              />
            </div>
            
            {/* Modal Footer helper */}
            <div className="bg-slate-950/90 px-5 py-2.5 border-t border-purple-900/40 flex items-center justify-between text-[10px] text-purple-300 font-mono">
              <span>PRATINJAU INTEGRITAS AKADEMIK PSD3BI</span>
              <span className="hidden sm:inline">Ctrl + P / CMD + P inside to Print</span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
