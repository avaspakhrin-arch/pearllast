import React from 'react';

export default function Admissions() {
  return (
    <section id="admissions" className="bg-[#eae6d7] py-24 md:py-32 px-6 md:px-12 text-[#324b3c]">
      <div className="max-w-[800px] mx-auto text-center">
        <h2 className="font-playfair text-4xl md:text-5xl mb-8">Admissions Process</h2>
        <p className="font-montserrat text-[15px] leading-relaxed text-[#324b3c]/80 mb-16">
          Joining our community is a collaborative process to ensure our school is the right fit for your child and family.
        </p>
        
        <div className="flex flex-col gap-8 md:gap-12 relative text-left">
           {/* Line connecting steps */}
           <div className="hidden md:block absolute left-[28px] top-[30px] bottom-[30px] w-[2px] bg-[#79885e]/30"></div>
           
           {[
             { title: "1. Schedule a Tour", desc: "Visit our campus to observe a classroom in action and meet our staff." },
             { title: "2. Submit Application", desc: "Parents can fill up the application form which will be provided at our school's office, as there is no online form." },
             { title: "3. Family Interview", desc: "A brief meeting with parents and child to discuss expectations and readiness." },
             { title: "4. Enrollment", desc: "Receive an acceptance letter and complete enrollment paperwork." }
           ].map((step, idx) => (
             <div key={idx} className="flex flex-col md:flex-row gap-6 md:gap-10 items-start relative bg-white p-6 md:p-8 rounded-2xl shadow-sm">
                <div className="md:absolute left-[-20px] top-1/2 md:-translate-y-1/2 w-10 h-10 bg-[#79885e] rounded-full text-[#f6f4eb] flex items-center justify-center font-montserrat font-bold shrink-0">
                  {idx + 1}
                </div>
                <div className="md:ml-12">
                  <h3 className="font-montserrat font-bold text-lg text-[#334e42] mb-2">{step.title.split('. ')[1]}</h3>
                  <p className="font-montserrat text-sm text-[#324b3c]/80">{step.desc}</p>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}
