import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import logoImg from '../assets/images/pearl_kindergarten_logo_1785232976646.jpg';

export default function Header() {
  const [isProgramsOpen, setIsProgramsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProgramsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    }
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-6 py-8 md:px-12 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 cursor-pointer group">
          <img 
            src={logoImg} 
            alt="Pearl Kindergarden Logo" 
            className="h-16 md:h-20 w-auto rounded-xl shadow-lg border-2 border-white/20 group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <button 
          className="lg:hidden text-white hover:text-[#dcb765] transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <nav className="hidden lg:flex items-center gap-8 text-[11px] font-montserrat font-semibold tracking-[0.15em] uppercase">
          <a href="#about" className="hover:text-[#dcb765] transition-colors">About</a>
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsProgramsOpen(!isProgramsOpen)}
              className={`flex items-center gap-1 transition-colors outline-none ${isProgramsOpen ? 'text-[#dcb765]' : 'text-white hover:text-[#dcb765]'}`}
              aria-expanded={isProgramsOpen}
              aria-haspopup="true"
            >
              Programs <ChevronDown size={14} className={`transition-transform duration-200 ${isProgramsOpen ? 'rotate-180' : ''}`} />
            </button>
            <div 
              className={`absolute top-full left-0 mt-4 w-48 bg-white text-[#324b3c] rounded-xl shadow-lg overflow-hidden transition-all duration-200 origin-top-left ${isProgramsOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
            >
              <div className="flex flex-col py-2">
                <a href="#programs-toddler" onClick={() => setIsProgramsOpen(false)} className="px-4 py-3 hover:bg-[#f6f4eb]/90 hover:text-[#79885e] transition-colors">Toddler</a>
                <a href="#programs-primary" onClick={() => setIsProgramsOpen(false)} className="px-4 py-3 hover:bg-[#f6f4eb]/90 hover:text-[#79885e] transition-colors">Primary / Casa</a>
                <a href="#programs-elementary" onClick={() => setIsProgramsOpen(false)} className="px-4 py-3 hover:bg-[#f6f4eb]/90 hover:text-[#79885e] transition-colors">Elementary</a>
              </div>
            </div>
          </div>
          <a href="#classrooms" className="hover:text-[#dcb765] transition-colors">Classrooms</a>
          <a href="#admissions" className="hover:text-[#dcb765] transition-colors">Admissions</a>
          <a href="#contact" className="hover:text-[#dcb765] transition-colors">Contact</a>
        </nav>
      </div>

      <div 
        className={`lg:hidden absolute top-full left-0 right-0 bg-[#324b3c] border-t border-white/10 shadow-xl transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}
      >
        <nav className="flex flex-col text-[13px] font-montserrat font-semibold tracking-[0.1em] uppercase py-2">
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-4 hover:bg-white/5 border-b border-white/5 text-white">About</a>
          <div className="flex flex-col border-b border-white/5">
            <button 
              onClick={() => setIsProgramsOpen(!isProgramsOpen)}
              className="px-6 py-4 flex items-center justify-between hover:bg-white/5 w-full text-left text-white"
              aria-expanded={isProgramsOpen}
            >
              Programs <ChevronDown size={16} className={`transition-transform duration-200 ${isProgramsOpen ? 'rotate-180' : ''}`} />
            </button>
            <div className={`flex flex-col bg-black/10 overflow-hidden transition-all duration-200 ${isProgramsOpen ? 'max-h-64' : 'max-h-0'}`}>
              <a href="#programs-toddler" onClick={() => setIsMobileMenuOpen(false)} className="px-10 py-3 text-white/80 hover:text-white">Toddler</a>
              <a href="#programs-primary" onClick={() => setIsMobileMenuOpen(false)} className="px-10 py-3 text-white/80 hover:text-white">Primary / Casa</a>
              <a href="#programs-elementary" onClick={() => setIsMobileMenuOpen(false)} className="px-10 py-3 text-white/80 hover:text-white">Elementary</a>
            </div>
          </div>
          <a href="#classrooms" onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-4 hover:bg-white/5 border-b border-white/5 text-white">Classrooms</a>
          <a href="#admissions" onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-4 hover:bg-white/5 border-b border-white/5 text-white">Admissions</a>
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="px-6 py-4 hover:bg-white/5 text-white">Contact</a>
        </nav>
      </div>
    </header>
  );
}
