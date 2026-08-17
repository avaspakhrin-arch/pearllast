import React from 'react';
import Header from './Header';

export default function Hero() {
  return (
    <div id="hero" className="relative w-full min-h-[90vh] md:min-h-screen bg-cover bg-center flex flex-col items-center justify-center pt-32 pb-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=2000')" }}>
      {/* Overlay gradient for readability */}
      <div className="absolute inset-0 z-0 bg-[#1a2e24]/70 -mt-[60px]"></div>

      <Header />

      <div 
        className="relative z-10 text-center text-white mt-12 md:mt-24 max-w-5xl px-6"
        
        
        
      >
        <h1 className="font-playfair text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.1] mb-6 drop-shadow-md">
          Empowering <br /> young minds to <br />
          <span className="italic font-normal tracking-wide">
            play, learn, <span className="relative">a<span className="absolute -top-[0.2em] left-[0.25em] text-[#d64531] text-[1.2em] font-sans">.</span></span>nd grow
          </span>
        </h1>
        <div className="mt-16 flex flex-col items-center">
          <p className="font-montserrat uppercase tracking-[0.25em] text-xs md:text-sm font-medium text-white/90 drop-shadow-sm">
            AMI-Accredited Kindergarden In St. Paul
          </p>
          <div className="mt-10">
             <a href="#contact" className="inline-block bg-[#dcb765] hover:bg-[#cba452] text-[#324b3c] px-8 py-4 rounded-full font-montserrat font-bold tracking-widest uppercase text-xs transition-colors duration-200">
               Schedule a tour
             </a>
          </div>
          <div className="h-[1px] w-48 bg-[#79885e] mt-12"></div>
        </div>
      </div>
      {/* SVG Curve at the bottom blending into MiddleSection */}
      <svg 
        viewBox="0 0 1440 120" 
        className="absolute bottom-0 left-0 w-full h-[60px] md:h-[140px] text-[#79885e] z-20 translate-y-[1px]" 
        fill="currentColor" 
        preserveAspectRatio="none"
      >
        <path d="M0,30 Q720,160 1440,0 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
}
