import React from 'react';
import staff1Img from '../assets/images/staff_1.jpg';
import staff2Img from '../assets/images/staff_2.jpg';

export default function Staff() {
  const staffMembers = [
    { 
      name: 'Sudeep Pakhrin', 
      role: 'Principal', 
      bio: 'A dedicated leader with a passion for Montessori education, Sudeep guides our school with a warm heart and a clear vision for every child\'s potential.',
      img: staff1Img
    },
    { 
      name: 'Usha Lama', 
      role: 'Vice Principal', 
      bio: 'Usha brings vibrant energy and steadfast support to our community, ensuring our classrooms are nurturing environments where children can thrive.',
      img: staff2Img
    }
  ];

  return (
    <section id="staff" className="bg-[#f6f4eb]/90 py-24 md:py-32 px-6 md:px-12 text-[#324b3c]">
      <div className="max-w-[1000px] mx-auto">
        <h2 className="font-playfair text-4xl md:text-5xl text-center mb-16 md:mb-24 text-[#334e42]">
          Meet Our Leadership
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 max-w-3xl mx-auto">
          {staffMembers.map((staff, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center text-center group"
              
              
              
              
            >
              <div className="w-48 h-48 rounded-full overflow-hidden bg-[#e0dcd0] mb-6 shadow-md border-4 border-white">
                <img 
                  src={staff.img} 
                  alt={staff.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-montserrat font-bold text-xl mb-1">{staff.name}</h3>
              <p className="font-montserrat text-xs tracking-widest text-[#79885e] uppercase mb-4">{staff.role}</p>
              <p className="font-montserrat text-sm leading-relaxed text-[#324b3c]/80 px-4">{staff.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
