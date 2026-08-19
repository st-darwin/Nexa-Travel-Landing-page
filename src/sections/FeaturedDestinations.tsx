import { Star, MapPin, Clock, ArrowRight } from 'lucide-react';

export default function FeaturedDestinations() {
  const destinations = [
    {
      id: 1,
      title: "Santorini Dreamscape",
      location: "Greece",
      rating: "4.9",
      reviews: "(1.2k)",
      duration: "5 Days / 4 Nights",
      price: "$1,299",
      image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1000&auto=format&fit=crop",
      tag: "Most Popular"
    },
    {
      id: 2,
      title: "Kyoto Autumn Trails",
      location: "Japan",
      rating: "4.8",
      reviews: "(980)",
      duration: "7 Days / 6 Nights",
      price: "$1,850",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000&auto=format&fit=crop",
      tag: "Cultural Pick"
    },
    {
      id: 3,
      title: "Swiss Alps Retreat",
      location: "Switzerland",
      rating: "5.0",
      reviews: "(750)",
      duration: "4 Days / 3 Nights",
      price: "$1,499",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=1000&auto=format&fit=crop",
      tag: "Adventure"
    }
  ];

  return (
    <section id="destinations" className="py-24 bg-slate-50/50 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3 block">
              Curated Itineraries
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Featured destinations for your next escape
            </h2>
          </div>
          <a
            href="#all-destinations"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors group"
          >
            <span>Explore all destinations</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <div
              key={dest.id}
              className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-2xl hover:shadow-slate-900/10 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden bg-slate-100">
                <img
                  src={dest.image}
                  alt={dest.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                
                {/* Tag Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-900 text-xs font-semibold shadow-xs">
                  {dest.tag}
                </span>

                {/* Rating Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-md text-white text-xs font-medium">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{dest.rating}</span>
                  <span className="text-slate-300 text-[11px]">{dest.reviews}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{dest.location}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 tracking-tight group-hover:text-slate-700 transition-colors">
                    {dest.title}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-600 text-xs mb-6">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{dest.duration}</span>
                  </div>
                </div>

                {/* Footer Pricing & Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-xs text-slate-500 block">Starting from</span>
                    <span className="text-lg font-bold text-slate-900">{dest.price}</span>
                  </div>
                  <a
                    href="#book"
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold tracking-wide shadow-sm transition-all duration-200 hover:shadow-md"
                  >
                    Book Trip
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}