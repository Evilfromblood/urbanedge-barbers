import React from 'react';

export default function Services() {
  const services = [
    { name: "Classic Haircut", price: "399", desc: "Precision cut, styling & hot towel finish" },
    { name: "Skin Fade", price: "599", desc: "Zero fade, detailed line-up & premium styling" },
    { name: "Beard Styling", price: "299", desc: "Trimming, shaping, line-up & beard oil treatment" },
    { name: "Hair Spa", price: "899", desc: "Deep conditioning, massage & steam therapy" },
    { name: "Groom Package", price: "1499", desc: "Full haircut, beard styling, facial & head massage" }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-accent font-medium tracking-wider uppercase text-sm mb-3">Menu</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Premium Services</h3>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col gap-4">
            {services.map((service, idx) => (
              <div key={idx} className="group relative p-6 md:p-8 rounded-3xl glass hover:bg-white/5 transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border border-transparent hover:border-white/10">
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-4 mb-2">
                    <h4 className="text-xl font-semibold text-white group-hover:text-accent transition-colors">{service.name}</h4>
                    <div className="flex-1 border-b border-dashed border-border/50 hidden sm:block"></div>
                  </div>
                  <p className="text-secondary text-sm">{service.desc}</p>
                </div>
                <div className="text-2xl font-bold text-white shrink-0 sm:pl-4">
                  <span className="text-accent text-lg mr-1">₹</span>{service.price}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <a href="#contact" className="inline-flex text-accent hover:text-white font-medium items-center gap-2 transition-colors group">
              Book your session today 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
