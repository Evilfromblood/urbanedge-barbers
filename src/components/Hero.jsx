import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/50 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Premium Barber Shop" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-accent text-sm font-medium mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
            </span>
            Accepting Walk-ins & Appointments
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Precision. <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-secondary">Style.</span><br />
            Confidence.
          </h1>
          <p className="text-lg md:text-xl text-secondary mb-10 max-w-xl leading-relaxed">
            Experience world-class grooming in Mumbai's most exclusive barber studio. Master craftsmen dedicated to your perfect look.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-medium hover:bg-emerald-400 transition-all hover:scale-105">
              Book Appointment
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="tel:+919876543210" className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-medium hover:bg-white/20 transition-all">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
          
          <div className="mt-16 flex items-center gap-6 text-sm text-secondary">
            <div className="flex -space-x-4">
              {[
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
                "https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=100&h=100&fit=crop"
              ].map((src, i) => (
                <img key={i} src={src} alt="Client" className="w-10 h-10 rounded-full border-2 border-background object-cover" />
              ))}
            </div>
            <div>
              <div className="flex text-accent mb-1">
                {'★★★★★'.split('').map((star, i) => <span key={i}>{star}</span>)}
              </div>
              <p>Trusted by 1200+ clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
