import React from 'react';

export default function Testimonials() {
  const reviews = [
    {
      name: "Rohan Patel",
      role: "Entrepreneur",
      content: "The attention to detail here is unmatched. It's not just a haircut, it's a complete luxury experience. Highly recommended for professionals.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
    },
    {
      name: "Vikram Singh",
      role: "Creative Director",
      content: "Found my go-to barber in Mumbai. The ambiance is premium, the service is impeccable, and the fade is always perfect. Great location too.",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop"
    },
    {
      name: "Aditya Sharma",
      role: "Software Engineer",
      content: "UrbanEdge completely transformed my look. The staff is professional and they use top-tier products. Worth every single penny.",
      img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-card/30 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-accent font-medium tracking-wider uppercase text-sm mb-3">Reviews</h2>
          <h3 className="text-4xl md:text-5xl font-bold">Client Testimonials</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="glass p-8 md:p-10 rounded-3xl relative hover:-translate-y-2 transition-transform duration-300">
              <div className="text-accent mb-8 flex text-lg">
                {'★★★★★'.split('').map((s, idx) => <span key={idx}>{s}</span>)}
              </div>
              <p className="text-secondary mb-8 leading-relaxed text-lg">"{review.content}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={review.img} alt={review.name} className="w-14 h-14 rounded-full object-cover border-2 border-border" loading="lazy" />
                <div>
                  <h4 className="font-semibold text-white text-lg">{review.name}</h4>
                  <p className="text-sm text-secondary">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
