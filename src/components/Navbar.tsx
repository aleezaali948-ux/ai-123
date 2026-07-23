import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowUpRight, Menu, X, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/atlasnexData';
import { AtlasnexLogo } from './AtlasnexLogo';

interface NavbarProps {
  onOpenConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Industries', href: '#industries' },
    { name: 'Technology', href: '#technology' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navOffset = 60;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(targetId);
    }
  };

  return (
    <>
      {/* MINIMAL TOP HEADER BAR (Unobtrusive) */}
      <header className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-6 pointer-events-none transition-all duration-300">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          
          {/* Logo Pill */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="pointer-events-auto bg-white/80 hover:bg-white backdrop-blur-xl px-4 py-2 rounded-full border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all hover:scale-105 flex items-center cursor-pointer group"
          >
            <AtlasnexLogo size={30} />
          </a>

          {/* Minimal Elegant Hamburger Menu Button */}
          <button
            onClick={() => setMenuOpen(true)}
            className="pointer-events-auto bg-white/80 hover:bg-white backdrop-blur-xl px-4 py-2.5 rounded-full border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all hover:scale-105 flex items-center gap-2.5 text-[#111827] font-semibold text-xs cursor-pointer group"
            aria-label="Open full screen navigation menu"
          >
            <Menu className="w-4 h-4 text-[#2563EB] group-hover:rotate-90 transition-transform duration-300" />
            <span className="tracking-wider uppercase text-[11px] font-bold">MENU</span>
          </button>

        </div>
      </header>

      {/* FULL-SCREEN PREMIUM NAVIGATION OVERLAY */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-white/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-12 transition-all duration-300 animate-fade-in text-[#111827]">
          
          {/* Overlay Top Bar */}
          <div className="max-w-[1440px] mx-auto w-full flex items-center justify-between">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center cursor-pointer group"
            >
              <AtlasnexLogo size={34} textClassName="text-[#111827] text-xl" />
            </a>

            <button
              onClick={() => setMenuOpen(false)}
              className="p-3.5 rounded-full bg-gray-100 hover:bg-gray-200 text-[#111827] transition-all hover:rotate-90 cursor-pointer flex items-center justify-center"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Overlay Menu Items (Large Typography & Generous Spacing) */}
          <div className="max-w-2xl mx-auto w-full my-auto py-8 flex flex-col gap-2 sm:gap-4">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`group flex items-center justify-between text-3xl sm:text-5xl font-display font-semibold transition-all py-2 border-b border-gray-100 cursor-pointer ${
                    isActive ? 'text-[#2563EB]' : 'text-[#111827] hover:text-[#2563EB] hover:pl-2'
                  }`}
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span className="text-xs sm:text-sm font-mono text-[#2563EB] font-bold">
                      0{idx + 1}
                    </span>
                    <span>{link.name}</span>
                  </div>
                  <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all text-[#2563EB]" />
                </a>
              );
            })}
          </div>

          {/* Overlay Bottom CTA */}
          <div className="max-w-2xl mx-auto w-full flex flex-col items-center gap-4 pt-4">
            <button
              onClick={() => {
                setMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-4 sm:py-5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-base sm:text-lg font-bold rounded-full shadow-[0_10px_30px_rgba(37,99,235,0.25)] hover:shadow-[0_14px_40px_rgba(37,99,235,0.35)] transition-all cursor-pointer flex items-center justify-center gap-3"
            >
              <Sparkles className="w-5 h-5 text-[#4FD1C5]" />
              <span>Book Architecture Consultation</span>
            </button>

            <div className="flex flex-wrap items-center justify-between w-full text-xs text-[#6B7280] pt-2">
              <span>{COMPANY_INFO.name} ({COMPANY_INFO.registration})</span>
              <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-[#2563EB] font-mono flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>

        </div>
      )}
    </>
  );
};

