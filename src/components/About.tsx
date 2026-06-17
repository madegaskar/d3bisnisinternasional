import React from 'react';
import { Landmark, Compass, Target, ShieldCheck, Mail, MapPin } from 'lucide-react';

interface AboutProps {
  language: 'id' | 'en';
}

export default function About({ language }: AboutProps) {
  const isId = language === 'id';

  return (
    <section id="about" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-full shadow-sm">
            <Landmark className="w-3.5 h-3.5 text-emerald-500" />
            <span>{isId ? 'Profil & Visi 2034' : 'Profile & Vision 2034'}</span>
          </div>
          <h2 id="about-section-heading" className="text-3xl sm:text-4xl font-semibold text-brand-gray-700">
            {isId ? 'Unggul dan Teruji dalam Vokasi Bisnis Internasional' : 'Leading the Way in International Business Vocational Education'}
          </h2>
        </div>

        {/* Clean dual-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Column 1: Profile & Descriptive Introduction - 6 Cols */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <h3 className="text-xl sm:text-2xl font-semibold text-slate-800">
              {isId ? 'Pendidikan Terapan Unggulan FEB UNSOED' : 'Elite Applied Education at FEB UNSOED'}
            </h3>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isId ? (
                'Program Studi Diploma III (D3) Bisnis Internasional Universitas Jenderal Soedirman didirikan khusus untuk menjawab kebutuhan revolusi industri logistik, perdagangan global, dan administrasi kepabeanan modern. Kami mengintegrasikan teori fundamental dengan praktik simulasi intensif untuk melahirkan tenaga ahli siap kerja.'
              ) : (
                'The Diploma III (D3) International Business Program at Jenderal Soedirman University is explicitly tailored to solve modern logistics, global trade compliance, and customs clearance challenges. We blend practical simulations with professional business strategy to launch careers with immediate global impact.'
              )}
            </p>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {isId ? (
                'Melalui ekosistem laboratorium simulasi modern, mahasiswa dibekali kemampuan teknis pengurusan jasa kepabeanan (PPJK), pengelolaan dokumen ekspor-impor, analisis rantai pasok global (SCM), serta penguasaan bahasa bisnis global (Inggris, Mandarin, dan Jepang).'
              ) : (
                'Through our advanced simulation environments, students master custom broker procedures (PPJK), fill real trans-border shipment documents, orchestrate supply chain routing, and develop commercial proficiency in foreign languages (English, Mandarin, and Japanese).'
              )}
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-start gap-3">
                <div className="p-2 rounded-lg bg-blue-50 text-slate-700 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-slate-800 text-sm font-semibold">{isId ? '60% Praktik' : '60% Practice'}</h4>
                  <p className="text-slate-500 text-xs mt-1">{isId ? 'Laboratorium simulator & studi lapangan' : 'Laboratory simulations & field studies'}</p>
                </div>
              </div>

              <div className="bg-white border border-slate-200 p-4 rounded-xl flex items-start gap-3">
                <div className="p-2 rounded-lg bg-yellow-50 text-yellow-805 shrink-0">
                  <Compass className="w-5 h-5 text-yellow-700" />
                </div>
                <div>
                  <h4 className="text-slate-800 text-sm font-semibold">{isId ? 'Siap Kerja' : 'Career Ready'}</h4>
                  <p className="text-slate-500 text-xs mt-1">{isId ? 'Sertifikasi profesi & jejaring industri' : 'Professional certs & direct corporate ties'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: 2034 Vision Card & Missions - 6 Cols */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* The 2034 Vision Box (Highlighted with beautiful yellow-accent borders) */}
            <div className="bg-[#252528] text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden text-left border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F6C744]/10 rounded-full blur-2xl"></div>
              
              <div className="flex items-center gap-3 text-[#F6C744] mb-4">
                <Target className="w-6 h-6 shrink-0" />
                <span className="text-xs sm:text-sm font-semibold">{isId ? 'VISI PRODI 2034' : 'DEPARTMENT VISION 2034'}</span>
              </div>

              <blockquote className="text-base sm:text-lg md:text-xl font-medium leading-relaxed italic text-slate-100">
                {isId ? (
                  '"Menjadi pusat pendidikan vokasi yang diakui dunia dalam menghasilkan profesional adaptif berkelas global, fasih berbahasa asing, dan ahli dalam aplikasi perdagangan internasional pada tahun 2034."'
                ) : (
                  '"To be a world-recognized vocational education center producing adaptive, world-class professionals fluent in foreign languages and experts in international trade applications by 2034."'
                )}
              </blockquote>
            </div>

            {/* Supporting Mission Steps */}
            <div className="space-y-4 text-left">
              <h4 className="text-slate-700 text-sm font-semibold pl-1">
                {isId ? 'Langkah Misi Utama Kami' : 'Our Core Strategic Missions'}
              </h4>

              <div className="space-y-3">
                {/* Mission 1 */}
                <div className="flex gap-3 bg-white border border-slate-200/80 p-4 rounded-xl shadow-sm hover:border-slate-350 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-blue-50 text-slate-700 border border-blue-100 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    1
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {isId 
                      ? 'Menyelenggarakan tata kelola pembelajaran vokasional inovatif berstandar OBE (Outcome-Based Education).'
                      : 'Delivering innovative, outcome-based vocational education aligned with top international accreditation parameters.'}
                  </p>
                </div>

                {/* Mission 2 */}
                <div className="flex gap-3 bg-white border border-slate-200/80 p-4 rounded-xl shadow-sm hover:border-slate-350 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-yellow-50 text-yellow-805 border border-yellow-105 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    2
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {isId 
                      ? 'Melatih kemandirian dan kecakapan berkomunikasi aktif di forum komersial berbahasa Inggris, Mandarin, atau Jepang.'
                      : 'Nurturing adaptive cross-border communication skills in Business English, corporate Mandarin, and commercial Japanese.'}
                  </p>
                </div>

                {/* Mission 3 */}
                <div className="flex gap-3 bg-white border border-slate-200/80 p-4 rounded-xl shadow-sm hover:border-slate-350 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-blue-50 text-slate-700 border border-blue-100 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                    3
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                    {isId 
                      ? 'Mengembangkan kemitraan strategis dengan institusi beacukai, jasa logistik, pelabuhan, dan universitas mitra dunia.'
                      : 'Forging deep ties with customs offices, global ports, shipping operators, and multinational educational institutions.'}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Identitas Resmi / Official Program Credentials Section from PDF */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="text-left mb-8 space-y-2">
            <h3 className="text-lg font-semibold text-slate-800 font-mono flex items-center gap-2">
              <span className="w-2.5 h-5 bg-[#F6C744] rounded-sm"></span>
              {isId ? 'Identitas Resmi & Legalitas Hukum' : 'Official Credentials & Legal Framework'}
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              {isId 
                ? 'Informasi hukum dan identitas formal Program Studi Diploma III Bisnis Internasional FEB Universitas Jenderal Soedirman.' 
                : 'Legal foundation and formal attributes of the Diploma III Program in International Business, FEB Jenderal Soedirman University.'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {/* Box 1 */}
            <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:border-blue-400">
              <span className="block text-[10px] font-semibold text-slate-400 font-mono mb-1.5">{isId ? 'PROGRAM STUDI' : 'STUDY PROGRAM'}</span>
              <span className="block font-semibold text-slate-800 text-sm leading-snug">{isId ? 'D3 Bisnis Internasional (PSD3BI)' : 'D3 International Business (PSD3BI)'}</span>
              <span className="block text-slate-500 text-xs mt-1">{isId ? 'Fakultas Ekonomi dan Bisnis, Universitas Jenderal Soedirman' : 'Faculty of Economics and Business, Jenderal Soedirman University'}</span>
            </div>
            
            {/* Box 2 */}
            <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:border-blue-400">
              <span className="block text-[10px] font-semibold text-slate-400 font-mono mb-1.5">{isId ? 'DASAR HUKUM PT' : 'UNIVERSITY FOUNDATION'}</span>
              <span className="block font-semibold text-slate-800 text-sm leading-snug">{isId ? 'SK Presiden RI No. 195 Tahun 1963' : 'Presidential Decree No. 195 Year 1963'}</span>
              <span className="block text-slate-500 text-xs mt-1">{isId ? 'Mulai 23 September 1963 oleh Ir. Soekarno (Presiden RI)' : 'September 23, 1963 by President Soekarno'}</span>
            </div>

            {/* Box 3 */}
            <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:border-blue-400">
              <span className="block text-[10px] font-semibold text-slate-400 font-mono mb-1.5">{isId ? 'IZIN PEMBUKAAN PRODI' : 'PROGRAM PERMIT'}</span>
              <span className="block font-semibold text-slate-800 text-sm leading-snug">{isId ? 'SK Dirjen Dikti No. 1851/D/T/2001' : 'DIKTI Permit No. 1851/D/T/2001'}</span>
              <span className="block text-slate-500 text-xs mt-1">{isId ? 'Mulai 29 Mei 2001 oleh Satryo Soemantri Brodjonegoro' : 'May 29, 2001 by Director General Satryo Soemantri Brodjonegoro'}</span>
            </div>

            {/* Box 4 */}
            <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:border-blue-400">
              <span className="block text-[10px] font-semibold text-slate-400 font-mono mb-1.5">{isId ? 'STATUS AKREDITASI' : 'ACCREDITATION STATUS'}</span>
              <span className="block font-semibold text-emerald-700 text-sm leading-snug">{isId ? 'Peringkat Terkini: UNGGUL' : 'Rank: UNGGUL (Excellent)'}</span>
              <span className="block text-slate-500 text-xs mt-1">{isId ? 'No. 10010/SK/BAN-PT/Ak.KP/D3/II/2023' : 'BAN-PT Decree No. 10010/SK/BAN-PT/Ak.KP/D3/II/2023'}</span>
            </div>

            {/* Box 5 */}
            <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:border-blue-400">
              <span className="block text-[10px] font-semibold text-slate-400 font-mono mb-1.5">{isId ? 'TAHUN INSEPSI OPERASIONAL' : 'INCEPTION YEAR'}</span>
              <span className="block font-semibold text-slate-800 text-sm leading-snug">{isId ? 'Berdiri & Menerima Mahasiswa Sejak 2001' : 'Active Intake Inception Since 2001'}</span>
              <span className="block text-slate-500 text-xs mt-1">{isId ? 'Lebih dari dua dasawarsa mengabdi mendukung ekspor-impor' : 'Over two decades of dedicated vocational trade training'}</span>
            </div>

            {/* Box 6 */}
            <div className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:border-blue-400">
              <span className="block text-[10px] font-semibold text-slate-400 font-mono mb-1.5">{isId ? 'ALAMAT & SEKR. UTAMA' : 'CAMPUS OFFICE ADDRESS'}</span>
              <span className="block font-semibold text-slate-800 text-sm leading-snug">{isId ? 'Jl. Prof. HR Boenyamin No. 708, Purwokerto' : 'Jl. Prof. HR Boenyamin No. 708, Purwokerto'}</span>
              <span className="block text-slate-500 text-xs mt-1">{isId ? 'Kode Pos 53122 | Telpon : (0281) 637970' : 'Postal Code 53122 | Tel: (0281) 637970'}</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
