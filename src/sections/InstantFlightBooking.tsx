import { Plane, Search, ArrowRight, Clock, CheckCircle2, SlidersHorizontal } from 'lucide-react';

export default function InstantFlightBooking() {
  return (
    <section id="flight-booking" className="py-16 md:py-24 bg-white font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-medium tracking-wide mb-4 border border-slate-200/60 shadow-xs">
            <Plane className="w-3.5 h-3.5 text-slate-900" />
            <span>Direct Flight System</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4 px-2">
            Just want to fly? Book flights instantly.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base px-2">
            Skip the planning phase entirely. Access our live global airline network to search, compare, and secure your tickets in seconds.
          </p>
        </div>

        {/* Interactive Flight Engine Showcase Card */}
        <div className="relative rounded-2xl sm:rounded-3xl bg-slate-900 text-white p-5 sm:p-8 lg:p-12 shadow-2xl shadow-slate-900/15 overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            
            {/* Left Column: Copy & Perks */}
            <div className="lg:col-span-5 space-y-5 sm:space-y-6">
              <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-white/10 text-slate-200 border border-white/15">
                Zero Planning Required
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">
                Seamless live flight search & secure checkout
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Whether it's a spontaneous weekend getaway or an urgent business trip, tap directly into live seat inventories with guaranteed transparent pricing and instant electronic ticketing.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5 sm:mt-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Real-time carrier pricing and seat availability</span>
                </div>
                <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5 sm:mt-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Lightning-fast checkout with zero booking fees on Pro</span>
                </div>
                <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-200">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5 sm:mt-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span>Instant e-ticket delivery straight to your email & dashboard</span>
                </div>
              </div>
            </div>

            {/* Right Column: Flight Search Engine Mockup */}
            <div className="lg:col-span-7 bg-white/10 backdrop-blur-xl border border-white/15 p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl shadow-xl">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <Plane className="w-4 h-4 text-white" />
                  <span>Global Flight Engine</span>
                </div>
                <span className="text-[10px] sm:text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-medium border border-emerald-500/30">
                  Live System Active
                </span>
              </div>

              {/* Mockup Form Inputs */}
              <div className="space-y-3.5 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-medium text-slate-300 uppercase tracking-wider">From</label>
                    <div className="flex items-center gap-2 px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white">
                      <span className="font-semibold shrink-0">LOS</span>
                      <span className="text-slate-400 text-xs truncate">Lagos, Murtala Muhammed</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-medium text-slate-300 uppercase tracking-wider">To</label>
                    <div className="flex items-center gap-2 px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white">
                      <span className="font-semibold shrink-0">LHR</span>
                      <span className="text-slate-400 text-xs truncate">London Heathrow</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-medium text-slate-300 uppercase tracking-wider">Departure Date</label>
                    <div className="flex items-center gap-2 px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">Oct 12, 2026</span>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-medium text-slate-300 uppercase tracking-wider">Passengers & Class</label>
                    <div className="flex items-center gap-2 px-3.5 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white font-medium">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">1 Adult, Economy</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="w-full mt-2 py-3.5 sm:py-4 rounded-xl bg-white text-slate-900 font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-all shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Live Flights Now</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}