import React from 'react';
import { Landmark, ChevronRight, Mail, Phone, MapPin, Award } from 'lucide-react';
// @ts-ignore
import logoPng from '@/assets/.aistudio/Logo FEB Unsoed.png';

interface FooterProps {
  language: 'id' | 'en';
  onNavigate?: (id: string) => void;
}

export default function Footer({ language, onNavigate }: FooterProps) {
  const isId = language === 'id';
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer id="footer" className="bg-[#212124] border-t border-white/10 pt-16 pb-8 text-left relative overflow-hidden">
      
      {/* Decorative accent colors */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#F6C744]/5 rounded-full blur-[80px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-blue-900/60">
          
          {/* Logo Brand Descriptor - 5 Cols */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-transparent p-0 flex items-center justify-center">
                <img
                  src={logoPng}
                  alt="Logo FEB Unsoed"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-white font-semibold text-sm sm:text-base block leading-tight">
                  {isId ? 'D3 BISNIS INTERNASIONAL' : 'D3 INTERNATIONAL BUSINESS'}
                </span>
                <span className="text-white/60 text-xs font-medium">
                  {isId ? 'Fakultas Ekonomi dan Bisnis UNSOED' : 'Faculty of Economics and Business UNSOED'}
                </span>
              </div>
            </div>

            <p className="text-white/60 text-xs sm:text-sm leading-relaxed max-w-sm font-normal">
              {isId 
                ? 'Maju Terus Pantang Menyerah! Berdiri teguh menyelenggarakan pendidikan vokasi perdagangan internasional berstandar unggul demi melahirkan praktisi andal di kancah pasar ekspor global.'
                : 'Keep Moving Forward, Never Give Up! Standing firm to deliver elite vocational international trade education, nurturing highly trusted practitioners ready for global export markets.'}
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-[#F6C744] font-semibold">
              <Award className="w-4.5 h-4.5 text-[#F6C744]" />
              <span>{isId ? 'Sertifikasi Kompetensi BNSP & Akreditasi Unggul' : 'BNSP Competency Certification & Excellent Accreditation'}</span>
            </div>
          </div>

          {/* Sitemaps Links - 3 Cols */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white/50 font-semibold text-sm">{isId ? 'Tautan Cepat' : 'Quick Links'}</h4>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <button 
                  onClick={() => handleLinkClick('home')}
                  className="hover:text-[#F6C744] transition-colors flex items-center gap-1.5 cursor-pointer font-medium text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  {isId ? 'Beranda' : 'Home'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('about')}
                  className="hover:text-[#F6C744] transition-colors flex items-center gap-1.5 cursor-pointer font-medium text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  {isId ? 'Tentang Kami' : 'About Us'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('staff')}
                  className="hover:text-[#F6C744] transition-colors flex items-center gap-1.5 cursor-pointer font-medium text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  {isId ? 'Staff Akademik' : 'Academic Staff'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('curriculum')}
                  className="hover:text-[#F6C744] transition-colors flex items-center gap-1.5 cursor-pointer font-medium text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  {isId ? 'Kurikulum' : 'Curriculum'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('facilities')}
                  className="hover:text-[#F6C744] transition-colors flex items-center gap-1.5 cursor-pointer font-medium text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  {isId ? 'Fasilitas' : 'Facilities'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('virtual-tour')}
                  className="hover:text-[#F6C744] transition-colors flex items-center gap-1.5 cursor-pointer font-medium text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  {isId ? 'Tour Virtual' : 'Virtual Tour'}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLinkClick('global-network')}
                  className="hover:text-[#F6C744] transition-colors flex items-center gap-1.5 cursor-pointer font-medium text-left"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                  {isId ? 'Global Network' : 'Global Network'}
                </button>
              </li>
            </ul>
          </div>

          {/* Contacts - 4 Cols */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-white/50 font-semibold text-sm">{isId ? 'Kontak Hub' : 'Contact Hub'}</h4>
            <ul className="space-y-3.5 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F6C744] shrink-0 mt-0.5" />
                <span className="font-normal leading-relaxed text-slate-300">Jl. Prof. HR Boenyamin No. 708, Purwokerto 53122.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F6C744] shrink-0" />
                <span className="font-mono font-bold text-slate-300">(0281) 637970</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F6C744] shrink-0" />
                <span className="font-medium text-slate-300">bisnis.internasional3@unsoed.ac.id</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Unsoed official signature line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 D3 Bisnis Internasional UNSOED. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://admisi.unsoed.ac.id/" target="_blank" rel="noopener noreferrer" className="hover:text-[#F6C744] transition-colors font-semibold">
              Portal UNSOED
            </a>
            <span className="text-slate-700">|</span>
            <a href="#about" className="hover:text-[#F6C744] transition-colors font-semibold">
              {isId ? 'Peta Situs Resmi' : 'Official Site Map'}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
