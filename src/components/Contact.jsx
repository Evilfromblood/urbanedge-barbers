import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-card/30 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-accent font-medium tracking-wider uppercase text-sm mb-3">Visit Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Book Your Session</h3>
            <p className="text-secondary mb-12 text-lg leading-relaxed max-w-lg">
              Ready for a transformation? Reach out to us to book your appointment or inquire about our premium services.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="bg-white/5 p-4 rounded-2xl text-accent group-hover:bg-accent/10 transition-colors">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2 text-lg">Location</h4>
                  <p className="text-secondary leading-relaxed">Bandra West, Mumbai<br />Maharashtra, India</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start group">
                <div className="bg-white/5 p-4 rounded-2xl text-accent group-hover:bg-accent/10 transition-colors">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2 text-lg">Working Hours</h4>
                  <p className="text-secondary leading-relaxed">Monday–Sunday<br />9:00 AM – 10:00 PM</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="bg-white/5 p-4 rounded-2xl text-accent group-hover:bg-accent/10 transition-colors">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2 text-lg">Phone / WhatsApp</h4>
                  <a href="tel:+919876543210" className="text-secondary hover:text-accent transition-colors block leading-relaxed">+91 98765 43210</a>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="bg-white/5 p-4 rounded-2xl text-accent group-hover:bg-accent/10 transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-2 text-lg">Email</h4>
                  <a href="mailto:hello@urbanedgebarbers.com" className="text-secondary hover:text-accent transition-colors block leading-relaxed">hello@urbanedgebarbers.com</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="h-[600px] rounded-3xl overflow-hidden glass p-2 relative group">
            <div className="absolute inset-0 flex items-center justify-center text-secondary z-0">
              Loading Map...
            </div>
            <iframe 
              src="https://maps.google.com/maps?q=Bandra%20West,%20Mumbai&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '1.25rem', filter: 'grayscale(1) invert(0.9) contrast(1.1) opacity(0.8)' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="relative z-10 transition-all duration-500 group-hover:filter-none"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
