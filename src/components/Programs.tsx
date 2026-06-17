import React, { useState } from 'react';
import { BookOpen, ArrowRight, CheckCircle, Ship, Globe, Sparkles, Languages, Compass } from 'lucide-react';

interface ProgramsProps {
  language: 'id' | 'en';
  onNavigate?: (sectionId: string) => void;
}

interface Specialization {
  id: string;
  nameId: string;
  nameEn: string;
  focusId: string;
  focusEn: string;
  descId: string;
  descEn: string;
  highlightsId: string[];
  highlightsEn: string[];
  icon: React.ReactNode;
}

export default function Programs({ language, onNavigate }: ProgramsProps) {
  const isId = language === 'id';
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const specializations: Specialization[] = [
    {
      id: 'export-import',
      nameId: 'Export & Import Management',
      nameEn: 'Export & Import Management',
      focusId: 'Fokus: Logistics, Global Supply Chain, Custom Technique (Kepabeanan)',
      focusEn: 'Focus: Logistics, Global Supply Chain, Custom Technique',
      descId: 'Membekali mahasiswa dengan keahlian taktis mengelola rantai pasokan global, pengisian dokumen pabean ekspor-impor (L/C, PEB, PIB), serta persiapan sertifikasi ahli kepabeanan (PPJK).',
      descEn: 'Equipping students with practical skills in global shipping operations, filling custom declarations (PIB/PEB, Letters of Credit), and preparation for professional PPJK customs broker certification.',
      highlightsId: [
        'Sertifikasi Ahli Kelulusan Kepabeanan (PPJK)',
        'Manajemen Logistik & Rantai Pasok Global (SCM)',
        'Pengisian & Administrasi Dokumen Ekspor-Impor Riil',
        'Praktikum Sistem Informasi Bea Cukai Terpadu'
      ],
      highlightsEn: [
        'Custom Broker (PPJK) Exam & Certificate Prep',
        'Global Logistics & Supply Chain Management',
        'Direct Handling of Trans-national Billing Docs',
        'Simulation of Integrated Custom Network Services'
      ],
      icon: <Ship className="w-8 h-8 text-slate-700" />
    },
    {
      id: 'hospitality-tourism',
      nameId: 'Hospitality & Tourism Management',
      nameEn: 'Hospitality & Tourism Management',
      focusId: 'Fokus: International Services, Cross-Cultural Business',
      focusEn: 'Focus: International Services, Cross-Cultural Business',
      descId: 'Fokus pada pengembangan keterampilan pelayanan internasional, etika bisnis global, manajemen pariwisata internasional, serta keahlian komunikasi lintas budaya berbantuan bahasa asing.',
      descEn: 'Caters to developing premium global service hospitality, international tourist ecosystems, multinational business ethics, and fluent cross-cultural commercial negotiations.',
      highlightsId: [
        'Komunikasi Bisnis Internasional & Lintas Budaya',
        'Aplikasi Layanan Jasa Global & Etika Bisnis',
        'Manajemen Destinasi & Event Internasional',
        'Kefasihan Bahasa Asing (Mandarin, Jepang, Inggris)'
      ],
      highlightsEn: [
        'International Business & Cross-Cultural Communications',
        'Global Hospitality Standards & Corporate Etiquette',
        'Destination Management & Global Conventions Routing',
        'Foreign Languages Fluent Assembly (English, JP, CN)'
      ],
      icon: <Globe className="w-8 h-8 text-yellow-600" />
    }
  ];

  return (
    <section id="curriculum" className="py-24 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#F6C744]/5 rounded-full blur-3xl -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <button
            onClick={() => onNavigate && onNavigate('curriculum')}
            className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-full shadow-sm transition-all cursor-pointer hover:scale-105 active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>{isId ? 'Kurikulum Akademik Baru 2024' : 'New 2024 Academic Curriculum'} &rarr;</span>
          </button>
          
          <h2 id="curriculum-heading" className="text-2xl sm:text-3xl md:text-4xl font-semibold text-brand-gray-700">
            {onNavigate ? (
              <button
                onClick={() => onNavigate('curriculum')}
                className="hover:text-indigo-600 hover:underline transition-all duration-200 text-center font-bold text-slate-850 cursor-pointer"
              >
                {isId ? 'Kurikulum Berbasis OBE (Outcome-Based Education)' : 'OBE (Outcome-Based Education) Curriculum'}
              </button>
            ) : (
              isId ? 'Kurikulum Berbasis OBE (Outcome-Based Education)' : 'OBE (Outcome-Based Education) Curriculum'
            )}
          </h2>
          
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-normal">
            {isId 
              ? 'Kurikulum vokasional kami dirancang responsif terhadap kebutuhan dunia kerja global, mengedepankan sistem pengajaran berpusat pada hasil kerja nyata.'
              : 'Our vocational program focuses heavily on student-centered practical outcomes, making sure graduates are instantly absorbed by global export and services sectors.'}
          </p>

          {onNavigate && (
            <div className="pt-2">
              <button
                onClick={() => onNavigate('curriculum')}
                className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 hover:underline text-sm font-semibold transition-all group cursor-pointer"
              >
                <span>{isId ? 'Buka Detail Penulisan & Sebaran Mata Kuliah' : 'Explore Full Syllabus & Course Clusters'}</span>
                <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </div>

        {/* 2 Specialization Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {specializations.map((spec) => {
            const isHovered = activeCard === spec.id;
            return (
              <div
                key={spec.id}
                id={`curriculum-card-${spec.id}`}
                onMouseEnter={() => setActiveCard(spec.id)}
                onMouseLeave={() => setActiveCard(null)}
                className={`text-left bg-white rounded-3xl p-6 sm:p-8 border transition-all duration-300 relative group flex flex-col justify-between ${
                  isHovered 
                    ? 'border-blue-400 shadow-2xl ring-1 ring-blue-100 -translate-y-1.5' 
                    : 'border-slate-200 shadow-lg'
                }`}
              >
                {/* Visual accent top line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl bg-[#252528] group-hover:bg-[#F6C744] transition-colors"></div>

                <div>
                  {/* Icon Block */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-slate-50 text-slate-700 rounded-2xl border border-slate-100 group-hover:bg-[#212124] group-hover:text-white transition-all">
                      {spec.icon}
                    </div>
                    <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200">
                      {isId ? 'D3 Spesialisasi' : 'D3 Specialization'}
                    </span>
                  </div>

                  {/* Title & Focus */}
                  <div className="space-y-2 mb-4">
                    <h3 className="text-xl sm:text-2xl font-semibold text-slate-800">
                      {isId ? spec.nameId : spec.nameEn}
                    </h3>
                    <p className="text-xs font-medium text-slate-500">
                      {isId ? spec.focusId : spec.focusEn}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {isId ? spec.descId : spec.descEn}
                  </p>

                  <div className="h-px bg-slate-100 my-6"></div>

                  {/* Highlights Bullet Section */}
                  <div className="space-y-3.5">
                    <span className="block text-xs font-semibold text-slate-400 mb-1">
                      {isId ? 'Materi Utama OBE:' : 'Core OBE Targets:'}
                    </span>
                    {(isId ? spec.highlightsId : spec.highlightsEn).map((hl, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="text-slate-700 text-xs sm:text-sm font-semibold">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer and Interactive CTA inside card */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <Sparkles className="w-4 h-4 text-slate-400" />
                    <span>Outcome-Based</span>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition-colors hover:text-emerald-500"
                  >
                    <span>{isId ? 'Konsultasi Studi' : 'Study Inquiries'}</span>
                    <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
