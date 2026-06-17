import React from 'react';
import { Globe, School, GraduationCap, HeartHandshake, Presentation, ArrowRight } from 'lucide-react';

const PartnerLogos = {
  UUM: (
    <img
      src="https://www.uum.edu.my/images/logouum-small.png"
      alt="UUM"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  MSU: (
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjw0ZVYyTSEYwh0jhuzgJO52JuPVwff0iDMg&s"
      alt="Management and Science University"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  PSU: (
    <img
      src="https://www.psu.ac.th/img/logos/psu_en.png"
      alt="Prince of Songkla University"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Osaka: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/8/85/Osaka_University_Logo.png"
      alt="Osaka University"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Teikyo: (
    <img
      src="https://www.teikyo-u.ac.jp/application/files/3615/8985/8326/teikyo_noimage.jpg"
      alt="Teikyo University"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Hebei: (
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToORiz8OJ_DolNAgnuQq-7vIGU3e5OB34qIQ&s"
      alt="Hebei University"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Furtwangen: (
    <img
      src="https://www.hs-furtwangen.de/_assets/b171af707e733feaa1ac38ef4229b16c/img/logo/logo-gray.min.1776679264.svg"
      alt="Furtwangen University"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Debrecen: (
    <img
      src="https://edu.unideb.hu/elemek/fologo.png"
      alt="University of Debrecen"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Selcuk: (
    <img
      src="https://aday.selcuk.edu.tr/Content/assets/images/bg/logo-en.jpg"
      alt="Selcuk University"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  DHL: (
    <img
      src="https://www.dhl.com/content/dam/dhl/global/core/images/logos/dhl-logo.svg"
      alt="DHL"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  JICT: (
    <img
      src="https://media.licdn.com/dms/image/v2/C560BAQEBc2X66x7Fww/company-logo_200_200/company-logo_200_200/0/1630629688873/jictindonesia_logo?e=1782950400&v=beta&t=cbQgOg0aQHIVdxwAqBKG3YS504cW9WTYhSojMe34FFw"
      alt="JICT"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Shopee: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Shopee_logo.svg/960px-Shopee_logo.svg.png"
      alt="Shopee"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  Astra: (
    <img
      src="https://www.astra.co.id/_nuxt/astra-logo-white-new.CVpy0axw.png"
      alt="Astra International"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto bg-slate-900 rounded p-0.5"
      referrerPolicy="no-referrer"
    />
  ),
  Narita: (
    <img
      src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Narita_Airport_Logo.svg/3840px-Narita_Airport_Logo.svg.png"
      alt="Narita Airport"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  ),
  PosIndo: (
    <img
      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUde2rd0WVTmwMAf-PJk-BrxsOdz-DzQCaGw&s"
      alt="Pos Indonesia"
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto"
      referrerPolicy="no-referrer"
    />
  )
};

interface GlobalExposureProps {
  language: 'id' | 'en';
  activeSection?: string;
  onNavigate?: (sectionId: string) => void;
}

export default function GlobalExposure({ language, activeSection, onNavigate }: GlobalExposureProps) {
  const isId = language === 'id';

  const shortcuts = [
    { id: 'global-network', labelId: 'Hub Jejaring', labelEn: 'Alliances Hub', icon: Globe },
    { id: 'global-network-partners', labelId: 'Mitra Akademik', labelEn: 'Academic Partners', icon: School },
    { id: 'global-network-mobility', labelId: 'Mobilitas Global', labelEn: 'Staff & Student Mobility', icon: GraduationCap },
    { id: 'global-network-research', labelId: 'Riset & Pengabdian', labelEn: 'Research & Services', icon: HeartHandshake },
    { id: 'global-network-conferences', labelId: 'Konferensi', labelEn: 'Conferences', icon: Presentation }
  ];

  const handleShortcutClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    }
  };

  return (
    <section id="global-network" className="py-24 bg-white border-t border-slate-200 relative overflow-hidden">
      {/* Decorative background lights */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100/35 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-100/20 rounded-full blur-[80px] -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-full shadow-sm">
            <Globe className="w-3.5 h-3.5 text-[#F6C744]" />
            <span>{isId ? 'Jejaring Global PSD3BI' : 'PSD3BI Global Networks'}</span>
          </div>
          <h2 id="global-network-heading" className="text-3xl sm:text-4xl font-semibold text-brand-gray-700 tracking-tight">
            {isId ? 'Jejaring & Eksposur Global Strategis' : 'Global Network & Strategic Exposure'}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed font-normal">
            {isId 
              ? 'Mempersiapkan lulusan yang kompeten di kancah internasional melalui kemitraan global terintegrasi, riset transnasional, dan forum sains internasional.'
              : 'Empowering future-ready global leaders through cross-border partnerships, academic mobility, research publishing, and international forums.'}
          </p>
        </div>

        {/* Brand Logos / Partner Cards Area (Marquee Dynamic Slider Stay on Homepage) */}
        <div className="border-slate-150 bg-slate-50/40 overflow-x-hidden border border-slate-200/50 rounded-3xl py-10 px-4 sm:px-6 relative select-none">
          <div className="text-center mb-6">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">
              {isId ? 'ALIANSI STRATEGIS: AKADEMIS & INDUSTRI MULTINASIONAL' : 'STRATEGIC ALLIANCES: ACADEMIC & MULTINATIONAL PLACEMENTS'}
            </h3>
          </div>

          <div className="flex flex-col gap-5 py-2">
            {/* Slider 1: Left scrolling (University Networks) */}
            <div className="relative w-full overflow-hidden py-1">
              <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>
              
              <div className="flex w-max gap-4 animate-marquee-left">
                {[...Array(3)].map((_, loopIdx) => (
                  <React.Fragment key={`u-loop-${loopIdx}`}>
                    {/* Card 1 */}
                    <div className="shadow-sm hover:shadow-md hover:border-purple-300 group flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 border border-slate-100 transition-all duration-300 ease-in-out w-[270px] sm:w-[310px] shrink-0 text-left">
                      <div className="flex h-14 items-center justify-start gap-2.5">
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.UUM}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.MSU}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.PSU}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-slate-700 font-semibold text-xs sm:text-sm">ASEAN Academic Alliance</h4>
                        <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5 font-normal leading-tight">
                          {isId ? 'Pertukaran Kredit & Riset Bersama' : 'Credit Transfer & Collaborative Seminars'}
                        </p>
                      </div>
                    </div>

                    {/* Card 2 */}
                    <div className="shadow-sm hover:shadow-md hover:border-purple-300 group flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 border border-slate-100 transition-all duration-300 ease-in-out w-[270px] sm:w-[310px] shrink-0 text-left">
                      <div className="flex h-14 items-center justify-start gap-2.5">
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Osaka}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Teikyo}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Hebei}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-slate-700 font-semibold text-xs sm:text-sm">East Asia Cooperation</h4>
                        <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5 font-normal leading-tight">
                          {isId ? 'Studi Banding & Kuliah Umum' : 'Student Delegations & Cultural Seminars'}
                        </p>
                      </div>
                    </div>

                    {/* Card 3 */}
                    <div className="shadow-sm hover:shadow-md hover:border-purple-300 group flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 border border-slate-100 transition-all duration-300 ease-in-out w-[270px] sm:w-[310px] shrink-0 text-left">
                      <div className="flex h-14 items-center justify-start gap-2.5">
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Furtwangen}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Debrecen}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Selcuk}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-slate-700 font-semibold text-xs sm:text-sm">Euro-Mediterranean Link</h4>
                        <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5 font-normal leading-tight">
                          {isId ? 'Penyelarasan Kurikulum OBE' : 'OBE Curriculum Alignment & Guest Lectures'}
                        </p>
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Slider 2: Right scrolling (Industrial Placements/MNCs) */}
            <div className="relative w-full overflow-hidden py-1">
              <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none"></div>
              <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none"></div>

              <div className="flex w-max gap-4 animate-marquee-right">
                {[...Array(3)].map((_, loopIdx) => (
                  <React.Fragment key={`c-loop-${loopIdx}`}>
                    {/* Card 4 */}
                    <div className="shadow-sm hover:shadow-md hover:border-[#F6C744]/75 group flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 border border-slate-100 transition-all duration-300 ease-in-out w-[270px] sm:w-[310px] shrink-0 text-left">
                      <div className="flex h-14 items-center justify-start gap-2.5">
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.DHL}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Shopee}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.PosIndo}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-slate-700 font-semibold text-xs sm:text-sm">Cross-Border Logistics</h4>
                        <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5 font-normal leading-tight">
                          {isId ? 'Magang Industri & Penyaluran Kerja' : 'MNC Internship & Express Placements'}
                        </p>
                      </div>
                    </div>

                    {/* Card 5 */}
                    <div className="shadow-sm hover:shadow-md hover:border-[#F6C744]/75 group flex flex-col justify-between gap-3 rounded-2xl bg-white p-4 border border-slate-100 transition-all duration-300 ease-in-out w-[270px] sm:w-[310px] shrink-0 text-left">
                      <div className="flex h-14 items-center justify-start gap-2.5">
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.JICT}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Narita}
                        </div>
                        <div className="shadow-sm flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 border border-slate-100 p-0.5 shrink-0">
                          {PartnerLogos.Astra}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-slate-700 font-semibold text-xs sm:text-sm">Global Port & Supply Chain</h4>
                        <p className="text-slate-500 text-[10px] sm:text-xs mt-0.5 font-normal leading-tight">
                          {isId ? 'Spesialis Kargo & Kepabeanan Terpadu' : 'Elite Terminal Customs & Supply Chain'}
                        </p>
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
