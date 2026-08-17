import React from 'react';

export default function DayInTheLife() {
  const schedule = [
    { time: '9:30 AM', event: 'Morning Arrival' },
    { time: '10:00 AM', event: 'Prayers' },
    { time: '11:00 AM', event: 'Lunch' },
    { time: '12:00 PM', event: 'Classes (till 2:00 PM)' },
    { time: '3:00 PM', event: 'Dismissal' }
  ];

  return (
    <section id="day-in-the-life" className="bg-[#79885e] text-[#f6f4eb] py-24 md:py-32 px-6 md:px-12 relative">
      <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
        <div className="flex-1">
          <h2 className="font-playfair text-4xl md:text-5xl mb-8">A Day in the Life</h2>
          <p className="font-montserrat text-[15px] leading-relaxed text-[#f6f4eb]/90 mb-8">
            Structure and routine are vital to the Montessori method. Our daily rhythm provides children with the security they need to confidently choose their activities and fully immerse themselves in learning.
          </p>
          <div className="w-24 h-[1px] bg-[#dcb765]"></div>
        </div>
        
        <div className="flex-1 relative border-l border-[#f6f4eb]/20 pl-8 md:pl-12 py-4">
          <div className="absolute top-0 left-0 w-3 h-3 bg-[#dcb765] rounded-full -translate-x-[6.5px]"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 bg-[#dcb765] rounded-full -translate-x-[6.5px]"></div>
          
          <div className="flex flex-col gap-8">
            {schedule.map((item, index) => (
              <div key={index} className="relative">
                <div className="absolute top-2 -left-[41px] md:-left-[57px] w-4 h-4 bg-[#f6f4eb]/90 border-4 border-[#79885e] rounded-full"></div>
                <h4 className="font-montserrat font-bold tracking-widest text-[#dcb765] text-xs mb-2 uppercase">{item.time}</h4>
                <p className="font-montserrat text-sm md:text-base">{item.event}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
