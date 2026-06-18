import React from 'react';
import { Award, ShieldCheck, Zap, Calendar, Heart, ThumbsUp } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    { icon: <Award className="w-6 h-6"/>, title: "Master Barbers", desc: "Expertly trained artisans with years of premium grooming experience." },
    { icon: <ShieldCheck className="w-6 h-6"/>, title: "Premium Products", desc: "We use only top-tier, luxury grooming products for your hair and skin." },
    { icon: <Zap className="w-6 h-6"/>, title: "Modern Equipment", desc: "State-of-the-art tools ensuring precision and hygiene in every cut." },
    { icon: <Calendar className="w-6 h-6"/>, title: "Open 7 Days", desc: "Flexible scheduling, open every day from 9 AM to 10 PM." },
    { icon: <ThumbsUp className="w-6 h-6"/>, title: "Easy Booking", desc: "Seamless online booking process via WhatsApp or Phone." },
    { icon: <Heart className="w-6 h-6"/>, title: "Luxury Experience", desc: "A relaxing, premium environment designed for your comfort." }
  ];

  return (
    <section className="py-24 bg-card/30 border-y border-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-accent font-medium tracking-wider uppercase text-sm mb-3">Why Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-6">Elevating the standard of men's grooming.</h3>
            <p className="text-secondary text-lg mb-10 leading-relaxed">
              We blend traditional barbering techniques with modern style trends. Every visit is tailored to provide not just a haircut, but an experience in confidence and luxury.
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              {reasons.map((r, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="text-accent shrink-0 mt-1 bg-accent/10 p-2 rounded-xl">{r.icon}</div>
                  <div>
                    <h4 className="font-semibold text-white mb-2">{r.title}</h4>
                    <p className="text-sm text-secondary leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-3xl -z-10 transform rotate-6"></div>
            <img 
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Barber working" 
              className="rounded-3xl border border-white/10 shadow-2xl w-full h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
