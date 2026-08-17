import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "What are your operating hours?", a: "Our operating hours are from 9:30 AM to 3:00 PM." },
    { q: "Do you provide meals?", a: "The Montessori provides its own meal according to the routine plan, so no parents have to worry about their child being hungry, and they don't have to pack their child their own tiffin." }
  ];

  return (
    <section className="bg-[#f6f4eb]/90 py-24 px-6 md:px-12 text-[#324b3c]">
      <div className="max-w-[800px] mx-auto">
        <h2 className="font-playfair text-4xl text-center mb-12">Frequently Asked Questions</h2>
        <div className="flex flex-col gap-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm border border-[#e0dcd0] overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between text-left font-montserrat font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79885e]"
                aria-expanded={openIndex === idx}
              >
                {faq.q}
                <ChevronDown className={`w-5 h-5 text-[#79885e] transition-transform duration-200 shrink-0 ${openIndex === idx ? 'rotate-180' : ''}`} />
              </button>
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="font-montserrat text-sm text-[#324b3c]/80 leading-relaxed pt-2 border-t border-[#f6f4eb]">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center font-montserrat text-sm text-[#324b3c]/80">
          <p>For any other questions, please contact us via WhatsApp or by calling the following numbers:</p>
          <p className="font-semibold mt-2 text-[#324b3c]">9842558485 / 9842040157</p>
        </div>
      </div>
    </section>
  );
}
