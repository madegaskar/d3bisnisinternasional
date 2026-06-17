import React from 'react';
import { ArrowUpRight, GraduationCap, Award, Compass, Sparkles, BookOpen } from 'lucide-react';

interface HeroProps {
  language: 'id' | 'en';
}

export default function Hero({ language }: HeroProps) {
  const isId = language === 'id';

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center bg-white pt-24 pb-16 overflow-hidden"
    >
      {/* Dynamic Background Graphics */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/40 -skew-x-12 transform translate-x-32"></div>
        <div className="absolute top-12 left-10 w-96 h-96 bg-[#F6C744]/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl"></div>
        
        {/* Subtle executive grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Message Block - 7 Cols */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Accreditation Highlighting Ribbon */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-slate-700 text-xs font-medium tracking-wide mb-4 md:mb-6">
              <Award className="w-4 h-4 text-emerald-500" />
              <span>{isId ? 'Akreditasi UNGGUL - BAN-PT' : 'Accredited EXCELLENT - BAN-PT'}</span>
            </div>

            {/* Headline */}
            <h1 id="hero-headline" className="text-4xl sm:text-5xl md:text-[66px] font-semibold text-slate-800 leading-tight md:leading-[80.3px]">
              {isId ? (
                <>
                  Pendidikan Vokasi <span className="text-slate-700 border-b-4 border-yellow-450">Berdaya Saing Global</span>, Berbasis Potensi Daerah.
                </>
              ) : (
                <>
                  Global-Quality <span className="text-slate-700 border-b-4 border-yellow-450">Vocational Education</span>, Grounded in Local Strengths.
                </>
              )}
            </h1>

            {/* Subheadline */}
            <p id="hero-subheadline" className="text-slate-600 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mt-4 sm:mt-5 md:mt-6">
              {isId 
                ? 'Program Studi Diploma III Bisnis Internasional - Fakultas Ekonomi dan Bisnis Universitas Jenderal Soedirman.'
                : 'Diploma III Program in International Business - Faculty of Economics and Business, Jenderal Soedirman University.'}
            </p>

            {/* Dynamic Badges / Logos for International Recognition */}
            <div className="mt-6 md:mt-8">
              <span className="block text-slate-500 text-xs font-medium mb-3">
                {isId ? 'Pengakuan Rekognisi Internasional' : 'International Recognitions & Affiliations'}
              </span>
              <div className="flex flex-wrap gap-3">
                {/* FIBAA Accredited */}
                <a href="https://drive.google.com/file/d/1X3ATG7nwEyUw4OAMsolAaVRmIsRgRFDt/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm hover:border-slate-300 transition-all font-medium">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
                  <span className="text-xs text-slate-800 font-sans">FIBAA Accredited</span>
                </a>

                {/* ABEST21 */}
                <a href="https://www.abest21.org/accreditation/reports2021/febujspi/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm hover:border-slate-300 transition-all font-medium">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#F6C744]"></div>
                  <span className="text-xs text-slate-800 font-sans">ABEST21 Member</span>
                </a>

                {/* AACSB Member */}
                <a href="https://drive.google.com/file/d/1sKYu1R_ZtFrhF0MIr0wri-TEfP9WZhD1/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm hover:border-slate-300 transition-all font-medium">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-600"></div>
                  <span className="text-xs text-slate-800 font-sans">AACSB Member</span>
                </a>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="https://pendaftaran.admisi.unsoed.ac.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#212124] hover:bg-[#252528] text-white font-medium text-sm rounded-lg transition-all shadow-sm cursor-pointer"
              >
                <span>{isId ? 'Daftar Sekarang / Portal Pendaftaran' : 'Apply Now / Admission Portal'}</span>
                <ArrowUpRight className="w-4 h-4 text-white" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 font-medium text-sm rounded-lg border border-slate-200 transition-all cursor-pointer shadow-sm"
              >
                <span>{isId ? 'Pelajari Visi' : 'Explore Vision'}</span>
              </a>
            </div>

          </div>

          {/* Interactive Graphic Illustration - 5 Cols */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="absolute inset-0 bg-[#F6C744]/20 rounded-3xl -rotate-3 transform scale-102"></div>
            <div className="relative bg-[#252528] text-white p-8 rounded-3xl shadow-xl overflow-hidden">
              {/* Abstract decorative graphic elements */}
              <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-[#F6C744]/10 rounded-full blur-2xl"></div>

              {/* Decorative dynamic world map or elements */}
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 border border-white/10 bg-white/5 rounded-full px-3 py-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-medium text-slate-300">Global Connectivity</span>
                  </div>
                  <Compass className="w-5 h-5 text-[#F6C744] animate-spin-slow" />
                </div>

                <div className="border-t border-white/10 pt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">{isId ? 'Pusat Studi' : 'Study Hub'}</span>
                    <span className="font-semibold text-white">Purwokerto, Indonesia</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">{isId ? 'Akreditasi' : 'Accreditation'}</span>
                    <span className="font-semibold text-emerald-400">UNGGUL (Excellent)</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">{isId ? 'Kurikulum' : 'Curriculum'}</span>
                    <span className="font-semibold text-white">Outcome-Based Education</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">{isId ? 'Gelar Kelulusan' : 'Graduate Degree'}</span>
                    <span className="font-semibold text-[#F6C744]">Ahli Madya (A.Md.B.I.)</span>
                  </div>
                </div>

                <div className="bg-white/5 p-4 rounded-xl border border-white/10 text-xs space-y-2">
                  <div className="flex items-center gap-2 text-[#F6C744]">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span className="font-semibold">{isId ? 'Fokus Utama Unggulan' : 'Core Focus'}</span>
                  </div>
                  <p className="text-white/70 leading-relaxed font-normal">
                    {isId 
                      ? 'Lulusan dibekali sertifikasi ahli Kepabeanan (PPJK), keahlian dokumen L/C, SCM logistik laut/udara, serta kefasihan bahasa Mandarin, Jepang, dan Inggris.'
                      : 'Equipped with custom clearance credentials, global logistics strategy, and multilingual fluent communications in English, Mandarin, or Japanese.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Section 3: Statistic & Highlight Ribbon (Counter metrics cards) */}
        <div 
          id="statistic-ribbon"
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 w-full backdrop-blur-md bg-white border border-slate-200 shadow-sm rounded-2xl p-6 text-slate-800"
        >
          {/* Card 1 */}
          <div className="flex flex-col items-center p-3 text-center border-r border-slate-200/50 col-span-1">
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-blue-600">60% : 40%</span>
            <span className="text-slate-800 text-xs sm:text-sm font-medium mt-1">{isId ? 'Praktik / Teori' : 'Practice / Theory'}</span>
            <span className="text-slate-500 text-[11px] leading-snug mt-1 max-w-[170px]">
              {isId ? 'Kurikulum terapan berbasis aksi' : 'Hands-on applied curriculum'}
            </span>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center p-3 text-center lg:border-r border-slate-200/50 col-span-1">
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-emerald-600">100%</span>
            <span className="text-slate-800 text-xs sm:text-sm font-medium mt-1">{isId ? 'Kelulusan Tepat Waktu' : 'On-Time Graduation'}</span>
            <span className="text-slate-500 text-[11px] leading-snug mt-1 max-w-[170px]">
              {isId ? 'Lulus 3 tahun terjamin sistematis' : 'Sistematic 3-year study completion'}
            </span>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center p-3 text-center border-r border-slate-200/50 col-span-1 text-center">
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-amber-500">62.5%</span>
            <span className="text-slate-800 text-xs sm:text-sm font-medium mt-1">{isId ? 'Serapan Kerja' : 'Multinational Placements'}</span>
            <span className="text-slate-500 text-[11px] leading-snug mt-1 max-w-[170px]">
              {isId ? 'Kerja di korporasi ekspor-impor' : 'Employed in global logistics'}
            </span>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col items-center p-3 text-center col-span-1">
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-rose-600">110 SKS</span>
            <span className="text-slate-800 text-xs sm:text-sm font-medium mt-1">{isId ? 'Total Beban SKS' : 'Core Total Credits'}</span>
            <span className="text-slate-500 text-[11px] leading-snug mt-1 max-w-[170px]">
              {isId ? 'Sesuai SN-Dikti program vokasional' : 'Fully aligned with vocational standards'}
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
