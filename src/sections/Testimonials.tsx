import { Star, Quote, CheckCircle2 } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Nexa Travel completely transformed how our family plans vacations. The combobox filters made picking our resort and flights take literally two minutes.",
      author: "Elena Rostova",
      role: "Product Designer & Frequent Flyer",
      location: "Zurich, Switzerland",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
    },
    {
      quote: "The AI travel chatbot is a game-changer. When our flight got delayed, it instantly suggested an alternate scenic route and updated our hotel check-in times.",
      author: "Marcus Chen",
      role: "Software Architect",
      location: "San Francisco, USA",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop"
    },
    {
      quote: "Clean, lightning-fast, and drop-dead gorgeous. The pre-packaged ready-made trips saved me hours of research for my honeymoon.",
      author: "Amina Bello",
      role: "Creative Director",
      location: "Lagos, Nigeria",
      rating: 5,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-slate-50/50 font-sans border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-medium tracking-wide mb-4 border border-slate-200/60">
            <CheckCircle2 className="w-3.5 h-3.5 text-slate-900" />
            <span>Verified Traveler Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Loved by modern explorers worldwide
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Discover why elite curators and effortless travelers choose Nexa Travel for their journeys.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-200 group-hover:text-slate-300 transition-colors" />
                </div>

                {/* Quote */}
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-8">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Profile */}
              <div className="pt-6 border-t border-slate-100 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{item.author}</h3>
                  <p className="text-slate-500 text-xs">{item.role}</p>
                  <span className="text-[11px] text-slate-400 font-medium block mt-0.5">{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}