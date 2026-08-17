import React from 'react';

export default function Testimonials() {
  return (
    <section className="bg-[#324b3c] py-24 md:py-32 px-6 md:px-12 text-[#f6f4eb] text-center">
      <div className="max-w-[900px] mx-auto">
        <svg className="w-12 h-12 mx-auto text-[#dcb765] mb-8 opacity-50" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
        </svg>
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl leading-relaxed italic mb-10">
          "The transformation we've seen in our child's confidence and curiosity since joining has been truly remarkable. It's more than a school; it's a supportive community."
        </h2>
        <p className="font-montserrat font-semibold tracking-widest uppercase text-[#dcb765] text-sm">
          — Most of the parents whose children have studied here
        </p>
      </div>
    </section>
  );
}
