import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Programs from './components/Programs';
import Infrastructure from './components/Infrastructure';
import GlobalExposure from './components/GlobalExposure';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StaffPage from './components/StaffPage';
import AccreditationPage from './components/AccreditationPage';
import PartnershipsPage from './components/PartnershipsPage';
import GlobalNetworkPage from './components/GlobalNetworkPage';
import CurriculumPage from './components/CurriculumPage';
import AboutPage from './components/AboutPage';
import FacilitiesPage from './components/FacilitiesPage';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [language, setLanguage] = useState<'id' | 'en'>('id');
  const [viewMode, setViewMode] = useState<'main' | 'staff' | 'accreditation' | 'partnerships' | 'global-network' | 'curriculum' | 'about' | 'facilities'>('main');

  // Smooth scroll handler which supports navbar links clicks and cross-page redirects
  const navigateToSection = (sectionId: string) => {
    if (sectionId === 'virtual-tour') {
      setViewMode('facilities');
      setActiveSection('facilities-virtual-tour');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'about' || sectionId.startsWith('about-')) {
      setViewMode('about');
      setActiveSection(sectionId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'facilities' || sectionId.startsWith('facilities-')) {
      setViewMode('facilities');
      setActiveSection(sectionId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'global-network' || sectionId.startsWith('global-network-')) {
      setViewMode('global-network');
      setActiveSection(sectionId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'curriculum' || sectionId.startsWith('curriculum-')) {
      setViewMode('curriculum');
      setActiveSection(sectionId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'partnerships') {
      setViewMode('partnerships');
      setActiveSection('global-network');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'staff') {
      setViewMode('staff');
      setActiveSection('staff');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (sectionId === 'accreditation' || sectionId.startsWith('acc-')) {
      setViewMode('accreditation');
      setActiveSection(sectionId);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      setViewMode('main');
      setActiveSection(sectionId);
      
      // Let React render the main page first before assessing DOM layout
      setTimeout(() => {
        const targetId = sectionId.startsWith('global-network-') ? 'global-network' : sectionId;
        const element = document.getElementById(targetId);
        if (element) {
          const offset = 80;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        } else {
          // fallback scroll for 'home' element
          window.scrollTo({
            top: 0,
            behavior: 'smooth'
          });
        }
      }, 60);
    }
  };

  // IntersectionObserver to dynamically highlight the nav-bar list items on scroll height
  useEffect(() => {
    if (viewMode === 'staff' || viewMode === 'accreditation' || viewMode === 'partnerships' || viewMode === 'global-network' || viewMode === 'curriculum' || viewMode === 'about' || viewMode === 'facilities') return;

    const sections = ['home', 'about', 'curriculum', 'facilities', 'global-network', 'contact'];
    
    const observers = sections.map((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectionId);
          }
        },
        { 
          // Highlight when standard 40% of the section enters the frame space
          threshold: 0.25,
          rootMargin: '-80px 0px -20% 0px'
         }
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.element);
      });
    };
  }, [viewMode]);

  return (
    <div className="bg-white min-h-screen text-slate-800 selection:bg-[#F6C744] selection:text-[#252528] font-sans antialiased overflow-x-hidden">
      
      {/* Universal Floating Header */}
      <Navbar onNavigate={navigateToSection} activeSection={activeSection} language={language} setLanguage={setLanguage} />

      {/* Main Container */}
      <main>
        {viewMode === 'staff' ? (
          <StaffPage language={language} onBackToHome={() => navigateToSection('about')} />
        ) : viewMode === 'partnerships' ? (
          <PartnershipsPage language={language} onBackToHome={() => navigateToSection('global-network')} />
        ) : viewMode === 'global-network' ? (
          <GlobalNetworkPage 
            language={language}
            activeSection={activeSection}
            onBackToHome={() => navigateToSection('home')}
            onNavigate={navigateToSection}
          />
        ) : viewMode === 'accreditation' ? (
          <AccreditationPage 
            language={language} 
            activeSection={activeSection}
            onBackToHome={() => navigateToSection('home')}
            onNavigate={navigateToSection}
          />
        ) : viewMode === 'curriculum' ? (
          <CurriculumPage 
            language={language} 
            activeSection={activeSection}
            onBackToHome={() => navigateToSection('home')}
            onNavigate={navigateToSection}
          />
        ) : viewMode === 'about' ? (
          <AboutPage 
            language={language} 
            activeSection={activeSection}
            onBackToHome={() => navigateToSection('home')}
            onNavigate={navigateToSection}
          />
        ) : viewMode === 'facilities' ? (
          <FacilitiesPage 
            language={language} 
            activeSection={activeSection}
            onBackToHome={() => navigateToSection('home')}
            onNavigate={navigateToSection}
          />
        ) : (
          <>
            {/* Hero Section */}
            <Hero language={language} />

            {/* Tentang Kami Section */}
            <About language={language} />

            {/* Kurikulum & Specialization Section */}
            <Programs language={language} onNavigate={navigateToSection} />

            {/* digital campus ecosystem facilities */}
            <Infrastructure language={language} />

            {/* global network placement */}
            <GlobalExposure language={language} activeSection={activeSection} onNavigate={navigateToSection} />

            {/* Kontak & Lokasi Section */}
            <Contact language={language} />
          </>
        )}
      </main>

      {/* Corporate signature Footer */}
      <Footer language={language} onNavigate={navigateToSection} />
      
    </div>
  );
}
