import gallery1Img from "../assets/images/program_1.jpg";
import gallery2Img from "../assets/images/program_2.jpg";
import gallery3Img from "../assets/images/program_3.jpg";
import gallery4Img from "../assets/images/gallery_1.jpg";
import React from 'react';

export default function Gallery() {
  const activities = [
    { src: gallery1Img, alt: "Activity 1" },
    { src: gallery2Img, alt: "Activity 2" },
    { src: gallery3Img, alt: "Activity 3" },
    { src: gallery4Img, alt: "Activity 4" },
  ];
  return (
    <section id="classrooms" className="py-4 bg-[#f6f4eb]/90">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6">
        <h2 className="font-playfair text-3xl md:text-4xl text-center mb-12 text-[#334e42]">Our Activities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {activities.map((activity, i) => (
            <div 
              key={i} 
              className="aspect-square rounded-2xl overflow-hidden shadow-sm"
              
              
              
              
            >
              <img 
                src={activity.src} 
                alt={activity.alt}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
