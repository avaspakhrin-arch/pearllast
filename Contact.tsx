import React from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="bg-[#eae6d7] py-24 px-6 md:px-12 text-[#324b3c]">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-playfair text-4xl md:text-5xl text-center mb-16">Contact Us</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="flex flex-col gap-10">
            <div>
              <h3 className="font-montserrat font-bold text-lg mb-4 text-[#79885e]">Visit Us</h3>
              <p className="font-montserrat text-[15px] leading-relaxed flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-[#324b3c]" />
                <span>
                  Krishna Pakhrin marga, Dharan-3<br/>
                  Sunsari, Nepal
                </span>
              </p>
            </div>
            
            <div>
              <h3 className="font-montserrat font-bold text-lg mb-4 text-[#79885e]">Get in Touch</h3>
              <div className="flex flex-col gap-3">
                <p className="font-montserrat text-[15px] leading-relaxed flex items-center gap-3">
                  <Mail className="w-5 h-5 shrink-0 text-[#324b3c]" />
                  <span>sudeeppakhrin@gmail.com</span>
                </p>
                <p className="font-montserrat text-[15px] leading-relaxed flex items-center gap-3">
                  <Phone className="w-5 h-5 shrink-0 text-[#324b3c]" />
                  <span>025-575520</span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-montserrat font-bold text-lg mb-4 text-[#79885e]">Hours</h3>
              <p className="font-montserrat text-[15px] leading-relaxed flex items-start gap-3">
                <Clock className="w-5 h-5 shrink-0 mt-0.5 text-[#324b3c]" />
                <span>
                  Sunday – Friday: 9:30 AM – 3:00 PM<br/>
                  Saturday: Closed
                </span>
              </p>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-[#e0dcd0] flex flex-col w-full h-[400px] lg:h-auto min-h-[400px]">
            <div className="flex-grow overflow-hidden rounded-2xl mb-4">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m21!1m12!1m3!1d222.55683171024234!2d87.28729517863253!3d26.81101624374586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m6!3e0!4m3!3m2!1d26.8110417!2d87.2873542!4m0!5e0!3m2!1sen!2snp!4v1785232251617!5m2!1sen!2snp" 
                className="w-full h-full" 
                style={{ border: 0, minHeight: '300px' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="text-center md:text-left text-sm font-montserrat text-[#324b3c]/80 flex items-start gap-2 px-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#79885e]" />
              <p>Our Montessori is located just next to the NK Guest House.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
