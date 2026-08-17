import React from 'react';
import middleSectionImg from '../assets/images/middle_section.jpg';

export default function MiddleSection() {
  return (
    <section id="about" className="bg-[#79885e] text-[#f6f4eb] py-24 md:py-32 px-6 md:px-12 relative z-20">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Image with Tombstone shape */}
        <div 
    className="relative w-full max-w-lg mx-auto lg:ml-0"
    
    
    
    
  >
          <div className="w-full aspect-[4/5] rounded-t-[12rem] overflow-hidden shadow-2xl relative z-10">
            <img
              src={middleSectionImg}
              alt="Children learning in a classroom"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Circular Badge Overlay */}
          <div className="absolute -top-12 -right-6 md:-top-16 md:-right-16 w-36 h-36 md:w-48 md:h-48 z-30 rounded-full border border-[#f6f4eb]/20 flex items-center justify-center p-2 bg-[#79885e]/10 backdrop-blur-sm">
             <svg viewBox="0 0 100 100" className="w-full h-full text-[#f6f4eb] animate-[spin_30s_linear_infinite]">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                <text className="text-[9px] font-montserrat tracking-[0.15em] uppercase font-medium">
                  <textPath href="#circlePath" startOffset="0%">
                    Pearl Kindergarden • Est. 2007 •
                  </textPath>
                </text>
             </svg>
             {/* Inner logo icon */}
             <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-12 h-12 md:w-16 md:h-16 border border-[#f6f4eb]/60 rounded-full flex flex-col items-center justify-center p-2">
                 <div className="w-full h-1/2 flex items-end justify-center border-b border-[#f6f4eb]/60 pb-1">
                   <div className="w-4 h-4 rounded-full bg-[#f6f4eb]/90/80"></div>
                 </div>
                 <div className="w-full h-1/2 flex items-center justify-center pt-1">
                   <div className="w-6 h-[1px] bg-[#f6f4eb]/90/80"></div>
                 </div>
               </div>
             </div>
          </div>
        </div>
        {/* Right: Text Content */}
        <div 
    className="flex flex-col gap-10"
    
    
    
    
  >
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-[3.4rem] leading-[1.15]">
            A lifelong love of<br />learning begins in<br />the Children's House
          </h2>
          <div className="font-montserrat text-[15px] md:text-base leading-[1.8] text-[#f6f4eb]/95 flex flex-col gap-6 font-light max-w-xl">
            <p>
              Children's House helps your child develop the tools they need to lead their own learning. As an AMI-accredited Kindergarden, we encourage children to seek knowledge, explore their curiosities, sharpen their focus, and build community.
            </p>
            <p>
              To allow ample time for exploration and learning, we follow a five-day week schedule through half-day and full-day programming. With a prepared environment designed for their developmental needs, your child will thrive as they joyfully discover the world around them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
