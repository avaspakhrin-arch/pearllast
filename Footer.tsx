import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#24362b] text-white/80 py-16 px-6 md:px-12">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <div className="flex flex-col leading-[1.1] mb-6">
            <span className="text-xl font-semibold tracking-wide font-montserrat text-white">PEARL</span>
            <span className="text-xl font-semibold tracking-wide font-montserrat text-white">KINDERGARDEN</span>
          </div>
          <p className="font-montserrat text-sm leading-relaxed max-w-sm">
            Empowering young minds to play, learn, and grow through authentic Montessori education.
          </p>
        </div>
        
        <div>
          <h4 className="font-montserrat font-bold tracking-widest uppercase text-[#dcb765] text-xs mb-6">Quick Links</h4>
          <ul className="flex flex-col gap-3 font-montserrat text-sm">
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#programs" className="hover:text-white transition-colors">Programs</a></li>
            <li><a href="#admissions" className="hover:text-white transition-colors">Admissions</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-montserrat font-bold tracking-widest uppercase text-[#dcb765] text-xs mb-6">Connect</h4>
          <ul className="flex flex-col gap-3 font-montserrat text-sm">
            <li><a href="https://www.facebook.com/profile.php?id=100064595863568" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Facebook</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1200px] mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between font-montserrat text-xs text-white/50">
        <p>&copy; {new Date().getFullYear()} Pearl Kindergarden. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
