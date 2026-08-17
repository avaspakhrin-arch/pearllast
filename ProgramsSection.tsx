import React from 'react';
import program1Img from '../assets/images/program_1.jpg';
import program2Img from '../assets/images/program_3.jpg';
import program3Img from '../assets/images/program_2.jpg';

export default function ProgramsSection() {
  return (
    <section id="programs" className="bg-[#f6f4eb]/90 py-24 md:py-32 px-6 md:px-12 text-[#324b3c] relative z-10">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-playfair text-4xl md:text-5xl text-center mb-6 text-[#334e42]">
          Programs Offered
        </h2>
        <p className="font-montserrat text-center text-[#79885e] max-w-2xl mx-auto mb-16 md:mb-24 leading-relaxed">
          Our programs are thoughtfully designed to meet the developmental needs of children at every stage of their growth.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div 
    id="programs-toddler" 
    className="flex flex-col group cursor-pointer"
    
    
    
    
  >
            <div className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 shadow-md relative">
              <img
                src={program1Img}
                alt="Toddler Program"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <h3 className="font-montserrat tracking-[0.1em] text-lg font-bold text-[#79885e] mb-3 uppercase">
              Nursery
            </h3>
            <p className="font-montserrat text-sm font-semibold italic text-[#a5ada2] mb-4">(1 - 2 Years)</p>
            <p className="font-montserrat text-[14px] leading-relaxed text-[#324b3c]/80">
              A gentle, home-like environment focusing on sensorial exploration, fine and gross motor development, and building a foundation of trust and early language skills.
            </p>
          </div>
          <div id="programs-primary" 
    className="flex flex-col group cursor-pointer"
    
    
    
    
  >
            <div className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 shadow-md relative">
              <img
                src={program2Img}
                alt="Primary / Casa Program"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <h3 className="font-montserrat tracking-[0.1em] text-lg font-bold text-[#79885e] mb-3 uppercase">
              Toddler
            </h3>
            <p className="font-montserrat text-sm font-semibold italic text-[#a5ada2] mb-4">(2 - 3 Years)</p>
            <p className="font-montserrat text-[14px] leading-relaxed text-[#324b3c]/80">
              A dynamic space where toddlers develop independence, toilet learning, and social awareness through practical life activities and guided exploration.
            </p>
          </div>
          <div id="programs-elementary" 
    className="flex flex-col group cursor-pointer"
    
    
    
    
  >
            <div className="w-full aspect-[4/3] rounded-[2rem] overflow-hidden mb-8 shadow-md relative">
              <img
                src={program3Img}
                alt="Elementary Program"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            <h3 className="font-montserrat tracking-[0.1em] text-lg font-bold text-[#79885e] mb-3 uppercase">
              Preschooler
            </h3>
            <p className="font-montserrat text-sm font-semibold italic text-[#a5ada2] mb-4">(3 - 6 Years)</p>
            <p className="font-montserrat text-[14px] leading-relaxed text-[#324b3c]/80">
              The classic Children's House experience where children engage in self-directed learning across sensorial, math, language, culture, and practical life.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
