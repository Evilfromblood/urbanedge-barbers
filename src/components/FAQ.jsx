import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  const faqs = [
    { q: "Do I need to book an appointment in advance?", a: "While we do accept walk-ins depending on availability, we highly recommend booking an appointment to ensure you get your preferred time and barber without any waiting." },
    { q: "What premium products do you use?", a: "We exclusively use top-tier international brands for styling and skincare, ensuring the highest quality results without damaging your hair or skin." },
    { q: "How long does a typical service take?", a: "A classic haircut takes about 45 minutes, while grooming packages can take up to 90 minutes. We believe in taking our time to deliver perfection." },
    { q: "Is parking available?", a: "Yes, we provide valet parking and dedicated spots for our clients right outside the studio in Bandra West." }
  ];

  return (
    <section className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-accent font-medium tracking-wider uppercase text-sm mb-3">FAQ</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Common Questions</h3>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="glass rounded-3xl overflow-hidden transition-all duration-300 border border-border">
              <button 
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full text-left p-6 md:p-8 flex justify-between items-center focus:outline-none"
              >
                <span className="font-semibold text-lg md:text-xl pr-8">{faq.q}</span>
                <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-white/5 transition-transform duration-300 ${open === i ? 'rotate-180 bg-accent/10' : ''}`}>
                  <ChevronDown className={`w-5 h-5 ${open === i ? 'text-accent' : 'text-secondary'}`} />
                </div>
              </button>
              <div 
                className={`px-6 md:px-8 overflow-hidden transition-all duration-300 ease-in-out ${open === i ? 'max-h-60 opacity-100 pb-8' : 'max-h-0 opacity-0 pb-0'}`}
              >
                <p className="text-secondary text-lg leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
