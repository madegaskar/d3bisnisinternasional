import React, { useState } from 'react';
import { Search, Landmark, Award, ArrowLeft, ChevronRight, Globe, CheckCircle2, SlidersHorizontal } from 'lucide-react';

const PartnerLogos = {
  UUM: (
    <img
      src="https://www.uum.edu.my/images/logouum-small.png"
      alt="UUM"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  MSU: (
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjw0ZVYyTSEYwh0jhuzgJO52JuPVwff0iDMg&s"
      alt="Management and Science University"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  PSU: (
    <img
      src="https://www.psu.ac.th/img/logos/psu_en.png"
      alt="Prince of Songkla University"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Osaka: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/8/85/Osaka_University_Logo.png"
      alt="Osaka University"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Teikyo: (
    <img
      src="https://www.teikyo-u.ac.jp/application/files/3615/8985/8326/teikyo_noimage.jpg"
      alt="Teikyo University"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Hebei: (
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToORiz8OJ_DolNAgnuQq-7vIGU3e5OB34qIQ&s"
      alt="Hebei University"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Furtwangen: (
    <img
      src="https://www.hs-furtwangen.de/_assets/b171af707e733feaa1ac38ef4229b16c/img/logo/logo-gray.min.1776679264.svg"
      alt="Furtwangen University"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Debrecen: (
    <img
      src="https://edu.unideb.hu/elemek/fologo.png"
      alt="University of Debrecen"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Selcuk: (
    <img
      src="https://aday.selcuk.edu.tr/Content/assets/images/bg/logo-en.jpg"
      alt="Selcuk University"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  DHL: (
    <img
      src="https://www.dhl.com/content/dam/dhl/global/core/images/logos/dhl-logo.svg"
      alt="DHL"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  JICT: (
    <img
      src="https://media.licdn.com/dms/image/v2/C560BAQEBc2X66x7Fww/company-logo_200_200/company-logo_200_200/0/1630629688873/jictindonesia_logo?e=1782950400&v=beta&t=cbQgOg0aQHIVdxwAqBKG3YS504cW9WTYhSojMe34FFw"
      alt="JICT"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Shopee: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopee_logo.svg/960px-Shopee_logo.svg.png"
      alt="Shopee"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Astra: (
    <img
      src="https://www.astra.co.id/_nuxt/astra-logo-white-new.CVpy0axw.png"
      alt="Astra International"
      className="w-12 h-12 object-contain mx-auto bg-slate-900 rounded p-1"
      referrerPolicy="no-referrer"
    />
  ),
  Narita: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Narita_Airport_Logo.svg/3840px-Narita_Airport_Logo.svg.png"
      alt="Narita Airport"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  PosIndo: (
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUde2rd0WVTmwMAf-PJk-BrxsOdz-DzQCaGw&s"
      alt="Pos Indonesia"
      className="w-12 h-12 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  )
};

interface PartnerType {
  id: string;
  name: string;
  category: 'university' | 'corporate';
  locationId: string;
  locationEn: string;
  descId: string;
  descEn: string;
  scopeId: string;
  scopeEn: string;
  logo: React.ReactNode;
  popularityScore: number; // For sorting & most popular badges
}

interface PartnershipsPageProps {
  language: 'id' | 'en';
  onBackToHome?: () => void;
}

export default function PartnershipsPage({ language, onBackToHome }: PartnershipsPageProps) {
  const isId = language === 'id';
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'university' | 'corporate'>('all');
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);

  // Raw dataset based on DED official records & existing partners
  const partnerships: PartnerType[] = [
    {
      id: 'uum',
      name: 'Universiti Utara Malaysia (UUM)',
      category: 'university',
      locationId: 'Kedah, Malaysia',
      locationEn: 'Kedah, Malaysia',
      descId: 'Universitas manajemen terkemuka di Malaysia dengan akreditasi bisnis internasional prestisius.',
      descEn: 'A leading management university in Malaysia with prestigious international business accreditations.',
      scopeId: 'Transfer Kredit Mahasiswa, Kolaborasi Seminar Internasional, & Riset Perdagangan Bersama.',
      scopeEn: 'Student Credit Transfer, International Seminars Collaboration, & Joint Trade Research.',
      logo: PartnerLogos.UUM,
      popularityScore: 10
    },
    {
      id: 'msu',
      name: 'Management & Science University (MSU)',
      category: 'university',
      locationId: 'Shah Alam, Malaysia',
      locationEn: 'Shah Alam, Malaysia',
      descId: 'Universitas swasta elit Malaysia dengan spesialisasi kuat di manajemen bisnis dan logistik global.',
      descEn: 'Elite Malayan private university with rigorous tracks in business administration and global shipping.',
      scopeId: 'Penyelarasan Kurikulum OBE, Kuliah Umum Tamu, & Pertukaran Delegasi Pasca Diploma.',
      scopeEn: 'OBE Curriculum Alignment, Guest Lecturings, & Post-Diploma Student Transits.',
      logo: PartnerLogos.MSU,
      popularityScore: 9
    },
    {
      id: 'psu',
      name: 'Prince of Songkla University (PSU)',
      category: 'university',
      locationId: 'Hat Yai, Thailand',
      locationEn: 'Hat Yai, Thailand',
      descId: 'Pusat riset komprehensif ternama di Asia Tenggara, menjadi destinasi utama penerima beasiswa IISMA.',
      descEn: 'Renowned comprehensive research institution in SE Asia, acting as a primary hub for IISMA fellowship awardees.',
      scopeId: 'Program Pertukaran Mahasiswa IISMA, Transfer Kredit Vokasional, & Pertukaran Budaya.',
      scopeEn: 'IISMA Fellowship Placements, Vocational Credit Exchanges, & Cultural Exposure.',
      logo: PartnerLogos.PSU,
      popularityScore: 8
    },
    {
      id: 'osaka',
      name: 'Osaka University',
      category: 'university',
      locationId: 'Osaka, Jepang',
      locationEn: 'Osaka, Japan',
      descId: 'Salah satu universitas nasional terbaik Jepang dengan reputasi global di bidang hukum dan ekonomi bisnis.',
      descEn: 'One of Japans elite Imperial universities with formidable global reputation in business laws and trade economics.',
      scopeId: 'Benchmarking Sistem Pembelajaran, Lokakarya OBE Internasional, & Delegasi Riset Ekspor.',
      scopeEn: 'Learning Systems Benchmarking, International OBE Workshops, & Export Research Delegations.',
      logo: PartnerLogos.Osaka,
      popularityScore: 7
    },
    {
      id: 'teikyo',
      name: 'Teikyo University',
      category: 'university',
      locationId: 'Tokyo, Jepang',
      locationEn: 'Tokyo, Japan',
      descId: 'Universitas swasta terkemuka di Tokyo dengan program internasionalisasi tinggi bagi mahasiswa asing.',
      descEn: 'Prominent private university in central Tokyo featuring high-fidelity integration plans for foreign scholars.',
      scopeId: 'Kuliah Tamu Global, Kolaborasi Program Bahasa Niaga Terapan, & Kunjungan Lapangan.',
      scopeEn: 'Global Guest Lectures, Applied Business Linguistics Collaborations, & Technical Internships.',
      logo: PartnerLogos.Teikyo,
      popularityScore: 6
    },
    {
      id: 'hebei',
      name: 'Hebei University',
      category: 'university',
      locationId: 'Baoding, Tiongkok',
      locationEn: 'Baoding, China',
      descId: 'Universitas komprehensif di Tiongkok yang mendukung penuh literasi bisnis dan bahasa Mandarin komersial.',
      descEn: 'Comprehensive state university in China active in fueling international commerce and business Chinese fluency.',
      scopeId: 'Penyelarasan Kurikulum Logistik, Pelatihan Korespondensi Ekspor Mandarin, & Modul Bersama.',
      scopeEn: 'Shipping Curricula Alignment, Mandatory Corporate Chinese Writing, & Dual-Degree Frameworks.',
      logo: PartnerLogos.Hebei,
      popularityScore: 6
    },
    {
      id: 'furtwangen',
      name: 'Furtwangen University',
      category: 'university',
      locationId: 'Baden-Württemberg, Jerman',
      locationEn: 'Baden-Württemberg, Germany',
      descId: 'Universitas ilmu rujukan terapan Jerman dengan spesialisasi industri digital, ekonomi hijau, dan suplai kargo.',
      descEn: 'German public applied sciences university focusing heavily on digital operations, green logistics & cargo supplies.',
      scopeId: 'Magang Industri Global, Kerangka Kerja Metode Pelatihan Vokasional, & Studi Ekosistem Logistik.',
      scopeEn: 'Global Industrial Co-op, Advanced Vocational Methods, & Green Shipping Ecosystem Studies.',
      logo: PartnerLogos.Furtwangen,
      popularityScore: 8
    },
    {
      id: 'debrecen',
      name: 'University of Debrecen',
      category: 'university',
      locationId: 'Debrecen, Hungaria',
      locationEn: 'Debrecen, Hungary',
      descId: 'Institusi pendidikan tinggi terlama di Hungaria dengan kekuatan integrasi ke pasar tunggal Uni Eropa.',
      descEn: 'The oldest state university in continuous operation in Hungary, rendering great bridges to European Union markets.',
      scopeId: 'Kurikulum Internasional Bersertifikat, Transfer Akademis Pasca Diploma, & Kolaborasi Publikasi.',
      scopeEn: 'Certified Global Curriculum, Post-Diploma Academic Transits, & Scientific Exchange Programs.',
      logo: PartnerLogos.Debrecen,
      popularityScore: 5
    },
    {
      id: 'selcuk',
      name: 'Selcuk University',
      category: 'university',
      locationId: 'Konya, Turki',
      locationEn: 'Konya, Turkey',
      descId: 'Universitas riset komprehensif yang menjembatani jaringan logistik perdagangan antara Asia Barat dan Eropa.',
      descEn: 'Comprehensive research university acting as a vital network between Middle East and European Union maritime links.',
      scopeId: 'Studi Banding Manajemen Pelabuhan, Kajian Regulasi Kepabeanan Internasional, & Seminar Bersama.',
      scopeEn: 'Maritime Management Benchmarking, Transnational Customs Assessments, & Joint Professional Courses.',
      logo: PartnerLogos.Selcuk,
      popularityScore: 5
    },
    {
      id: 'dhl',
      name: 'DHL Global Forwarding',
      category: 'corporate',
      locationId: 'Singapura & Jakarta',
      locationEn: 'Singapore & Jakarta',
      descId: 'Perusahaan logistik kargo multinasional terbesar di dunia dengan jaringan rantai pasok terintegrasi komprehensif.',
      descEn: 'The worlds largest freight forwarding multinational corporation with robust integrated supply chains.',
      scopeId: 'Program Magang Internasional Satu Semester Penuh, Penggodokan Kompetensi Impor-Ekspor, & Hub Kerja.',
      scopeEn: 'Full-Semester International Internships, Practical Import-Export Drills, & Direct Recruitment Pipelines.',
      logo: PartnerLogos.DHL,
      popularityScore: 10
    },
    {
      id: 'shopee',
      name: 'Shopee Cross-Border Cargo Corp',
      category: 'corporate',
      locationId: 'Asia Tenggara & Jakarta',
      locationEn: 'Southeast Asia & Jakarta',
      descId: 'Raksasa platform e-commerce regional dengan volume arus distribusi perdagangan bebas lintas batas yang masif.',
      descEn: 'Regional e-commerce platform and cargo giant handling tremendous cross-border transactional trade flows.',
      scopeId: 'Praktek Manajemen Rantai Pasok Digital, Spesialis Kepabeanan E-Commerce, & Pembinaan Karir Aktif.',
      scopeEn: 'Digital Supply Chain Management Labs, Cross-Border E-Commerce Customs training, & Graduate Placements.',
      logo: PartnerLogos.Shopee,
      popularityScore: 9
    },
    {
      id: 'jict',
      name: 'Jakarta International Container Terminal (JICT)',
      category: 'corporate',
      locationId: 'Pelabuhan Tanjung Priok, Indonesia',
      locationEn: 'Tanjung Priok Port, Indonesia',
      descId: 'Terminal kontainer terbesar dan tersibuk di Indonesia yang menangani lalu lintas bongkar muat ekspor-impor utama nasional.',
      descEn: 'Indonesias largest and busiest container terminal managing primary national maritime export-import operations.',
      scopeId: 'Kunjungan Studi Operasional Pelabuhan, Inkubasi Sertifikasi Ahli Kepabeanan, & Pelatihan Bongkar Muat.',
      scopeEn: 'Port Operational Site Visits, Customs Associate Certification Courses, & Handling Management Classes.',
      logo: PartnerLogos.JICT,
      popularityScore: 8
    },
    {
      id: 'narita',
      name: 'Narita Airport Cargo Terminal',
      category: 'corporate',
      locationId: 'Chiba, Jepang',
      locationEn: 'Chiba, Japan',
      descId: 'Sektor kargo udara tersibuk di Jepang yang menghubungkan logistik udara trans-pasifik global.',
      descEn: 'Japans key aviation cargo terminal connecting trans-pacific air freight and customs ecosystems.',
      scopeId: 'Praktek Tata Cara Kargo Udara Global, Analisis Regulasi Karantina Bandara, & Prosedur Manifes.',
      scopeEn: 'Global Aviation Handling Systems, Airport Quarantine Regulations, & Manifest Entry Drills.',
      logo: PartnerLogos.Narita,
      popularityScore: 7
    },
    {
      id: 'astra',
      name: 'PT Astra International Tbk (Export-Import division)',
      category: 'corporate',
      locationId: 'Jakarta, Indonesia',
      locationEn: 'Jakarta, Indonesia',
      descId: 'Konglomerat manufaktur dan perdagangan nasional terbesar di Indonesia dengan portofolio ekspor otomotif global.',
      descEn: 'Indonesias largest conglomerate with high automotive export volumes to multiple continents.',
      scopeId: 'Penyaluran Lulusan Langsung, Praktek Administrasi L/C Terapan, & Magang Divisi Perdagangan.',
      scopeEn: 'Immediate Career Placements, Applied L/C Manifest Verification, & Trade Division Internships.',
      logo: PartnerLogos.Astra,
      popularityScore: 8
    },
    {
      id: 'posindo',
      name: 'PT Pos Indonesia (Persero) - Logistics & Cargo Sector',
      category: 'corporate',
      locationId: 'Bandung & Seluruh Indonesia',
      locationEn: 'Bandung & Nationwide',
      descId: 'Badan Usaha Milik Negara (BUMN) logistik tertua dengan jaringan distribusi terluas rujukan kurikulum vokasional.',
      descEn: 'The oldest state-owned logistics enterprise with the widest courier network, reinforcing practical learning.',
      scopeId: 'Magang Industri Terstruktur, Studi Ekosistem Pergudangan Digital, & Akses Sertifikasi Port-Kargo.',
      scopeEn: 'Structured Apprenticeships, Digital Warehousing System Audits, & Port-Cargo Professional Badges.',
      logo: PartnerLogos.PosIndo,
      popularityScore: 7
    }
  ];

  // Filtering Logic
  const filteredPartnerships = partnerships.filter(partner => {
    // Is category match
    if (activeCategory !== 'all' && partner.category !== activeCategory) {
      return false;
    }
    // Is query match
    const q = searchQuery.toLowerCase();
    const nameMatch = partner.name.toLowerCase().includes(q);
    const descMatch = (isId ? partner.descId : partner.descEn).toLowerCase().includes(q);
    const scopeMatch = (isId ? partner.scopeId : partner.scopeEn).toLowerCase().includes(q);
    const locMatch = (isId ? partner.locationId : partner.locationEn).toLowerCase().includes(q);
    return nameMatch || descMatch || scopeMatch || locMatch;
  });

  // Sorted list: Most popular first (higher popularityScore)
  const popularPartnership = filteredPartnerships.filter(p => p.popularityScore >= 8);
  const remainingPartnership = filteredPartnerships.filter(p => p.popularityScore < 8);

  const categories = [
    { id: 'all', labelId: 'Semua Kemitraan', labelEn: 'All Partnerships' },
    { id: 'university', labelId: 'Universitas Mitra', labelEn: 'University Partners' },
    { id: 'corporate', labelId: 'Korporasi & Logistik', labelEn: 'Corporate & Logistics' }
  ];

  return (
    <div className="relative pt-24 pb-20 bg-slate-50 min-h-screen">
      {/* Decorative gradient overlay to match user-provided HTML context */}
      <div className="absolute top-0 left-0 right-0 h-[450px] bg-gradient-to-b from-blue-900/10 via-slate-100 to-transparent z-0 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Navigation Breadcrumb back to main */}
        {onBackToHome && (
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6 text-left selection:bg-yellow-105 select-none">
            <button 
              onClick={onBackToHome}
              className="hover:text-slate-700 transition-colors flex items-center gap-1 cursor-pointer font-bold"
            >
              {isId ? 'Beranda' : 'Home'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <button 
              onClick={() => onBackToHome()}
              className="hover:text-slate-700 transition-colors cursor-pointer"
            >
              {isId ? 'Global Network' : 'Global Network'}
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-405" />
            <span className="text-slate-800 font-semibold">{isId ? 'Portal Kemitraan' : 'Alliances Hub'}</span>
          </div>
        )}

        {/* Page Header (Derived from User Provided HTML template layout) */}
        <div className="mx-auto flex max-w-5xl flex-col items-center pt-4 pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-50 text-yellow-805 text-xs font-bold rounded-lg mb-3">
            <Globe className="w-3.5 h-3.5 text-yellow-600 animate-spin-slow" />
            <span>GLOBAL ALUMNI & ALLIANCE DATABASE</span>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-800 sm:text-[50px] leading-tight">
            {isId ? 'Integrasi Kemitraan & Karir Global' : 'Global Alliances & Placements'}
          </h1>
          
          <p className="text-md mt-4 text-slate-650 max-w-3xl sm:text-base lg:text-lg leading-relaxed">
            {isId 
              ? 'D3 Bisnis Internasional FEB UNSOED menyelaraskan kurikulum berstandar industri dengan universitas terkemuka dunia dan operator rantai ekspor-impor guna mencetak lulusan berdaya saing global.'
              : 'Our International Business department systematically bridges trade studies with world-class academic nodes and transnational customs agencies to forge elite export executives.'}
          </p>
          <div className="h-1 w-24 bg-[#F6C744] rounded-full mt-5"></div>
        </div>

        {/* Filter and Search Section (Derived from User-provided markup template) */}
        <div className="mb-10 flex w-full flex-col items-center justify-between gap-4 sm:flex-row bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/70 shadow-sm relative">
          
          {/* Category Selector Buttons to match user class pattern */}
          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto text-left relative">
            <div className="relative inline-block text-left">
              <div>
                <button 
                  onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white hover:bg-slate-50 p-2.5 px-4 text-xs sm:text-sm font-bold text-slate-700 hover:text-slate-800 cursor-pointer shadow-sm focus:outline-none transition-all"
                  aria-expanded="expanded"
                  type="button"
                >
                  <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                  <span>
                    {isId ? 'Kategori Mitra: ' : 'Category: '}
                    <span className="text-slate-700 font-semibold">
                      {categories.find(c => p => false || c.id === activeCategory)?.labelId === undefined 
                        ? (isId ? 'Semua' : 'All')
                        : (isId 
                            ? categories.find(c => c.id === activeCategory)?.labelId 
                            : categories.find(c => c.id === activeCategory)?.labelEn)}
                    </span>
                  </span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="-mr-1 ml-1 h-4 w-4 flex-shrink-0 text-slate-400 group-hover:text-slate-500 transition-transform">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd"></path>
                  </svg>
                </button>
              </div>

              {categoryDropdownOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setCategoryDropdownOpen(false)}
                  ></div>
                  <div className="absolute left-0 mt-2 w-64 origin-top-left rounded-xl bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-50 p-1 divide-y divide-slate-55 border border-slate-200/60 animate-fadeIn">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setActiveCategory(cat.id as any);
                          setCategoryDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center justify-between cursor-pointer ${
                          activeCategory === cat.id 
                            ? 'bg-blue-50 text-slate-700 font-bold' 
                            : 'text-slate-650 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <span>{isId ? cat.labelId : cat.labelEn}</span>
                        {activeCategory === cat.id && <CheckCircle2 className="w-4 h-4 text-slate-700" />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Quick Horizontal Badges / Shortcuts */}
            <div className="hidden md:flex items-center gap-1 bg-slate-50 p-1 rounded-full border border-slate-200">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id as any)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#252528] text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {isId ? cat.labelId : cat.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Search Inputs block matching template */}
          <div className="mt-3 flex w-full max-w-[500px] justify-center sm:mt-0">
            <div className="relative w-full">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                <Search className="text-slate-400 w-5 h-5" />
              </div>
              <input
                id="alliances-search-input"
                type="text"
                className="block w-full rounded-xl border border-slate-200/80 bg-slate-50 focus:bg-white pl-11 pr-4 h-11 text-sm font-semibold text-slate-850 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all shadow-inner"
                placeholder={isId ? "Cari nama mitra, kota, atau kompetensi..." : "Search alliance names, cities, or scopes..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

        </div>

        {/* Results Sections */}
        <div className="-mx-4 sm:mx-0">
          
          {/* Segment 1: MOST POPULAR partnerships (Score >= 8) */}
          {popularPartnership.length > 0 && (
            <div className="mb-12 flex w-full flex-col rounded-3xl bg-white/70 p-5 sm:p-8 shadow-sm border border-slate-200/60 relative">
              <div className="pb-6 text-left border-b border-slate-100 mb-6">
                <span className="text-[10px] font-semibold text-yellow-800 bg-yellow-50 px-2.5 py-1 rounded-full border border-yellow-250 select-none">
                  {isId ? 'Mitra Utama Pilihan' : 'Core Key Alliances'}
                </span>
                <h2 className="text-2xl font-semibold text-slate-800 mt-2">
                  {isId ? 'Kolaborasi Tingkat Tinggi' : 'Elite Tier Integrations'}
                </h2>
                <div className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
                  {isId 
                    ? 'Institusi dan korporasi terpopuler yang terintegrasi secara intensif dengan operasional harian prodi.' 
                    : 'Partners in high-continuous collaboration carrying our interns and curriculum feedback.'}
                </div>
              </div>

              {/* Grid block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {popularPartnership.map((partner) => (
                  <div 
                    key={partner.id} 
                    className="overflow-hidden rounded-2xl border border-slate-200/70 group relative flex items-center bg-white shadow-sm transition-all duration-200 hover:shadow-md hover:border-blue-300"
                  >
                    <div className="h-full w-[105px] min-w-[105px] max-w-[105px] shrink-0 self-stretch">
                      <span className="border-0 border-r border-slate-150 bg-slate-50/60 inline-flex h-full w-full items-center justify-center p-3 select-none">
                        {partner.logo}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 text-left min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-semibold ${
                          partner.category === 'university' ? 'bg-blue-50 text-slate-700' : 'bg-yellow-50 text-yellow-805'
                        }`}>
                          {partner.category === 'university' ? (isId ? 'Universitas' : 'University') : (isId ? 'Korporasi' : 'Corporate')}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-400 font-mono truncate">{isId ? partner.locationId : partner.locationEn}</span>
                      </div>
                      
                      <h3 className="text-sm sm:text-base font-semibold leading-snug text-slate-800 mt-1.5 group-hover:text-slate-700 transition-colors truncate">
                        {partner.name}
                      </h3>
                      
                      <p className="mt-1 text-[11.5px] leading-relaxed text-slate-500 font-medium line-clamp-2">
                        {isId ? partner.descId : partner.descEn}
                      </p>

                      <div className="mt-2.5 pt-2 border-t border-slate-50 flex items-start gap-1">
                        <span className="text-[10px] font-semibold text-slate-400 shrink-0 mt-0.5">{isId ? 'Lingkup: ' : 'Scope: '}</span>
                        <span className="text-[10.5px] font-medium text-slate-600 line-clamp-1 leading-tight">{isId ? partner.scopeId : partner.scopeEn}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Segment 2: ALL / REMAINING Partnerships */}
          {remainingPartnership.length > 0 && (
            <div className="mb-12 flex w-full flex-col rounded-3xl bg-white/70 p-5 sm:p-8 shadow-sm border border-slate-200/60 relative">
              <div className="pb-6 text-left border-b border-slate-100 mb-6">
                <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full select-none">
                  {isId ? 'Jejaring Global Tambahan' : 'Extended Global Network'}
                </span>
                <h2 className="text-2xl font-semibold text-slate-800 mt-2">
                  {isId ? 'Jaringan Kemitraan Menyeluruh' : 'Extended Partnership Alliances'}
                </h2>
                <div className="mt-1 text-xs sm:text-sm text-slate-500 font-normal">
                  {isId 
                    ? 'Universitas dan perusahaan aliansi luar negeri yang memperkuat ekosistem pembelajaran FEB UNSOED.' 
                    : 'Global cooperative networks reinforcing vocational and academic study elements.'}
                </div>
              </div>

              {/* Grid block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {remainingPartnership.map((partner) => (
                  <div 
                    key={partner.id} 
                    className="overflow-hidden rounded-2xl border border-slate-200/70 group relative flex items-center bg-white shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-350"
                  >
                    <div className="h-full w-[105px] min-w-[105px] max-w-[105px] shrink-0 self-stretch">
                      <span className="border-0 border-r border-slate-150 bg-slate-50/60 inline-flex h-full w-full items-center justify-center p-3 select-none">
                        {partner.logo}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 text-left min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[8.5px] font-bold ${
                          partner.category === 'university' ? 'bg-slate-100 text-slate-700' : 'bg-amber-50 text-amber-800'
                        }`}>
                          {partner.category === 'university' ? (isId ? 'Akademik' : 'Academic') : (isId ? 'Industri' : 'Industry')}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400 font-mono truncate">{isId ? partner.locationId : partner.locationEn}</span>
                      </div>
                      
                      <h3 className="text-xs sm:text-sm font-semibold leading-snug text-blue-805 mt-1.5 group-hover:text-slate-700 transition-colors truncate">
                        {partner.name}
                      </h3>
                      
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-500 font-medium line-clamp-2">
                        {isId ? partner.descId : partner.descEn}
                      </p>

                      <div className="mt-2.5 pt-2 border-t border-slate-50 flex items-start gap-1">
                        <span className="text-[9.5px] font-bold text-slate-400 shrink-0 mt-0.5">{isId ? 'Lingkup: ' : 'Scope: '}</span>
                        <span className="text-[10px] font-medium text-slate-600 line-clamp-1 leading-tight">{isId ? partner.scopeId : partner.scopeEn}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fallback state when query yields zero items */}
          {filteredPartnerships.length === 0 && (
            <div className="text-center py-20 bg-white border border-slate-200 rounded-3xl p-8 space-y-4 max-w-lg mx-auto">
              <div className="p-4 bg-yellow-50 text-yellow-750 inline-block rounded-full">
                <Search className="w-8 h-8 mx-auto" />
              </div>
              <h3 className="text-base font-semibold text-slate-800">
                {isId ? 'Mitra Tidak Ditemukan' : 'No Alliances Matched'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-505 leading-relaxed max-w-sm mx-auto">
                {isId 
                  ? `Tidak ada mitra kerjasama untuk pencarian "${searchQuery}" pada kategori ini. Silakan ubah filter kata kunci Anda.` 
                  : `No results matching "${searchQuery}" within this filter. Please check your query or pick another filter.`}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-slate-800 cursor-pointer pt-2"
              >
                <span>Reset All Filters & Search</span>
              </button>
            </div>
          )}

        </div>

        {/* Back Link bottom */}
        {onBackToHome && (
          <div className="text-center mt-12 select-none">
            <button 
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-6 py-3 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm hover:shadow"
            >
              <ArrowLeft className="w-3.5 h-3.5 animate-pulse" />
              <span>{isId ? 'Kembali ke Beranda Utama' : 'Back to Main Portal'}</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
