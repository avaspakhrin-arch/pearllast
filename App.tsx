import React from 'react';
import Hero from './components/Hero';
import MiddleSection from './components/MiddleSection';
import ProgramsSection from './components/ProgramsSection';
import DayInTheLife from './components/DayInTheLife';
import Staff from './components/Staff';
import Gallery from './components/Gallery';
import Admissions from './components/Admissions';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#f6f4eb] font-montserrat overflow-x-hidden selection:bg-[#79885e] selection:text-[#f6f4eb]">
      <Hero />
      <MiddleSection />
      <ProgramsSection />
      <DayInTheLife />
      <Staff />
      <Gallery />
      <Admissions />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}
