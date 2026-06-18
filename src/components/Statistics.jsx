import React from 'react';
import { Users, Star, Clock, Scissors } from 'lucide-react';

export default function Statistics() {
  const stats = [
    { icon: <Users className="w-6 h-6" />, value: "1200+", label: "Happy Clients" },
    { icon: <Star className="w-6 h-6" />, value: "4.9★", label: "Google Rating" },
    { icon: <Clock className="w-6 h-6" />, value: "8+", label: "Years Experience" },
    { icon: <Scissors className="w-6 h-6" />, value: "50k+", label: "Haircuts" }
  ];

  return (
    <section className="py-20 border-b border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center p-6 sm:p-8 rounded-3xl glass hover:-translate-y-1 transition-transform duration-300">
              <div className="text-accent mb-4 w-12 h-12 flex items-center justify-center bg-accent/10 rounded-full">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-secondary text-sm font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
