import { Building2, MapPin, Sparkles, BedDouble, CheckCircle2, Navigation, ArrowRight, Star } from 'lucide-react';

export default function SmartHotelBooking() {
  return (
    <section id="hotel-booking" className="py-24 bg-slate-50/60 font-sans border-t border-slate-200/60 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white text-slate-800 text-xs font-medium tracking-wide mb-4 border border-slate-200/80 shadow-xs">
            <Building2 className="w-3.5 h-3.5 text-slate-900" />
            <span>Smart Hotel Matching</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Hotels chosen precisely where you need to be
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            After locking down your AI itinerary and flights, our system calculates spatial proximity to recommend and book hotels closest to your destination hotspots.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Explanatory Features */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Spatial Coordinate Matching</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Zero guesswork. Maximum convenience right after your flight.
            </h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              No more booking a hotel hours away from your planned activities. Nexa Travel cross-references your AI-generated itinerary landmarks with live hotel availability to secure accommodations positioned right at the heart of your journey.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3 text-sm">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-800 mt-0.5 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-slate-900 font-semibold block">Post-Flight Synchronization</strong>
                  <span className="text-slate-600 text-xs">Instantly prompts hotel options matching your landing airport and check-in dates.</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-800 mt-0.5 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-slate-900 font-semibold block">Proximity Distance Calculator</strong>
                  <span className="text-slate-600 text-xs">View exact travel times and distance metrics from your hotel to key itinerary spots.</span>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-800 mt-0.5 shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-slate-900 font-semibold block">Instant Secure Reservation</strong>
                  <span className="text-slate-600 text-xs">Lock in your stay with transparent pricing and zero hidden resort fees.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hotel Mockup Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xl shadow-slate-900/5 relative">
            <div className="absolute top-0 right-0 w-48 h-48 bg-slate-100 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10" />

            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                <BedDouble className="w-4 h-4 text-slate-900" />
                <span>Recommended Stay (Closest to Destination)</span>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-200/60 flex items-center gap-1">
                <Navigation className="w-3 h-3" /> 0.3 miles away
              </span>
            </div>

            {/* Hotel Card Mockup */}
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 bg-slate-100 h-48">
                <img 
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop" 
                  alt="Luxury Hotel" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-1.5">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>4.9 (320+ reviews)</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-900 text-base">Grand Azure Boutique Suites</h4>
                  <span className="text-xs font-extrabold text-slate-900">₦145,000 <span className="text-slate-500 font-normal text-[11px]">/ night</span></span>
                </div>
                <p className="text-slate-500 text-xs flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>Central District — 4 mins from your main itinerary landmarks</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                  <span className="text-slate-400 block text-[10px] uppercase font-medium">Check-in</span>
                  <strong className="text-slate-800">Oct 12, 2026</strong>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/60 text-xs">
                  <span className="text-slate-400 block text-[10px] uppercase font-medium">Check-out</span>
                  <strong className="text-slate-800">Oct 18, 2026</strong>
                </div>
              </div>

              <button
                type="button"
                className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs tracking-wide transition-all shadow-sm flex items-center justify-center gap-2 group"
              >
                <span>Reserve Hotel Stay</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}