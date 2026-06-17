import React from 'react';
import { Cpu, BarChart3, Layers, Smartphone } from 'lucide-react';

interface InfrastructureProps {
  language: 'id' | 'en';
}

export default function Infrastructure({ language }: InfrastructureProps) {
  const isId = language === 'id';

  const facilities = [
    {
      id: 'interactive-lab',
      titleId: 'Interactive Simulation Lab',
      titleEn: 'Interactive Simulation Lab',
      badgeId: 'Laboratorium Utama',
      badgeEn: 'Core Laboratory',
      descId: 'Pusat simulasi perdagangan modern berstandar ekspor-impor internasional. Dilengkapi komputer spesifikasi tinggi untuk pengoperasian dokumen ekspor-impor rill dan simulasi Digital Marketing langsung.',
      descEn: 'State-of-the-art simulator mimicking global trade floors. Equipped with enterprise software to process export-import clearance documents, cargo tracking, and dynamic Digital Marketing pipelines.',
      icon: <Cpu className="w-6 h-6 text-slate-700" />,
      featuresId: ['Registrasi & Kliring Kepabeanan', 'Simulasi Digital Marketing & SEO', 'Latihan Letter of Credit (L/C)', 'Aplikasi Freight Forwarding'],
      featuresEn: ['Customs Clearance Processing', 'Digital Marketing & SEO Labs', 'Letter of Credit (L/C) Filing', 'Freight Forwarding Software']
    },
    {
      id: 'galeri-investasi',
      titleId: 'Galeri Investasi FEB',
      titleEn: 'FEB Investment Gallery',
      badgeId: 'Kolaborasi Industri',
      badgeEn: 'Corporate Partner',
      descId: 'Galeri pasar modal resmi berkolaborasi langsung dengan Sinarmas Sekuritas dan Bursa Efek Indonesia (BEI). Mahasiswa dapat melakukan trading real-time dan menganalisis nilai saham global.',
      descEn: 'Direct trading floor established in premium partnership with Sinarmas Sekuritas and the Indonesia Stock Exchange (IDX) to learn stock valuation, portfolio analysis, and cross-border currency exchanges.',
      icon: <BarChart3 className="w-6 h-6 text-yellow-600" />,
      featuresId: ['Trading Real-Time Saham', 'Analisis Valuta Asing (Forex)', 'Pendidikan Pasar Modal Bersertifikasi', 'Mentorship Praktisi Sekuritas'],
      featuresEn: ['Real-Time Equity Trading', 'Foreign Exchange Analysis (Forex)', 'Certified Securities Coursework', 'Direct Securities Firm Mentoring']
    },
    {
      id: 'app-ecosystem',
      titleId: 'Integrated App Ecosystem',
      titleEn: 'Integrated App Ecosystem',
      badgeId: 'Digital Kampus',
      badgeEn: 'Digital Campus',
      descId: 'Layanan digital terpadu untuk menunjang kegiatan pembelajaran mandiri mahasiswa (LMS ELDIRU) serta pengawasan capaian akademis langsung oleh wali murid (Sistem Portal TERAVERSA).',
      descEn: 'A unified portal service driving transparent academics. Powered by ELDIRU LMS for modern digital learning modules and the TERAVERSA Parent Portal for direct grading transparency.',
      icon: <Layers className="w-6 h-6 text-slate-700" />,
      featuresId: ['ELDIRU Learning Management System', 'TERAVERSA Parent Portal', 'Akses Rapor & Presensi Real-Time', 'E-Library Perdagangan Dunia'],
      featuresEn: ['ELDIRU Learning Management System', 'TERAVERSA Parent Portal', 'Live Grading & Attendance Track', 'Global Digital Trade Library']
    }
  ];

  return (
    <section id="facilities" className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#252528]/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#F6C744]/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-full shadow-sm">
            <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
            <span>Campus Infrastructure</span>
          </div>
          <h2 id="infrastructure-heading" className="text-3xl sm:text-4xl font-semibold text-brand-gray-700">
            {isId ? 'Digital Campus Ecosystem & Fasilitas Laboratorium' : 'Digital Campus Ecosystem & Lab Facilities'}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-normal">
            {isId 
              ? 'Sarana prasarana penunjang praktikum modern terintegrasi ekosistem industri digital langsung.'
              : 'Empowering core learning capabilities through real-time industrial ecosystems and simulation applications.'}
          </p>
        </div>

        {/* Labs & Services Cards Grid */}
        <div id="facilities-grid" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch animate-fade-in relative z-10">
          {facilities.map((facility) => {
            return (
              <div
                key={facility.id}
                id={`facility-card-${facility.id}`}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-lg hover:border-blue-400 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group text-left relative"
              >
                {/* Accent indicator */}
                <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl bg-slate-105 group-hover:bg-[#F6C744] transition-colors"></div>

                <div>
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-blue-50 text-slate-800 rounded-xl group-hover:bg-[#252528] group-hover:text-white transition-all">
                      {facility.icon}
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md">
                      {isId ? facility.badgeId : facility.badgeEn}
                    </span>
                  </div>

                  {/* Title & Descriptors */}
                  <h3 className="text-xl font-semibold text-slate-800 mb-3 group-hover:text-slate-700 transition-all">
                    {isId ? facility.titleId : facility.titleEn}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {isId ? facility.descId : facility.descEn}
                  </p>

                  <div className="h-px bg-slate-100 my-5"></div>

                  {/* Bullet points mapping */}
                  <div className="space-y-2.5">
                    <span className="block text-[10px] font-semibold text-slate-400 mb-2">
                      {isId ? 'Spesifikasi Sistem:' : 'Ecosystem Features:'}
                    </span>
                    {(isId ? facility.featuresId : facility.featuresEn).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#F6C744] shrink-0"></div>
                        <span className="text-slate-700 text-xs font-semibold">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono">{isId ? 'Terverifikasi Mandiri' : 'Verified Hub'}</span>
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
