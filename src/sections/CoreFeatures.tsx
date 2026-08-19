import { Bot, Compass, Plane, CalendarDays, Sparkles, ArrowRight, CheckCircle2, Search, MapPin, SlidersHorizontal } from 'lucide-react';

export default function CoreFeatures() {
  return (
    <section id="features" className="py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-medium tracking-wide mb-4 border border-slate-200/60">
            <Sparkles className="w-3.5 h-3.5 text-slate-900" />
            <span>Advanced Platform Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Engineered for effortless travel intelligence
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Everything you need to conceptualize, book, and experience your dream getaway in one unified platform.
          </p>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Feature 1: AI Travel Chatbot (Large Span) */}
          <div className="md:col-span-2 group relative p-8 sm:p-10 rounded-3xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-slate-200/40 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <Bot className="w-6 h-6 text-slate-900" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-200/60 text-slate-700 mb-3">
                AI Assistant
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                Intelligent AI Travel Chatbot
              </h3>
              <p className="text-slate-600 text-sm sm:text-base max-w-lg leading-relaxed mb-8">
                Have questions about local customs, hidden culinary gems, or sudden schedule tweaks? Chat live with our AI assistant to instantly restructure your itinerary on the fly.
              </p>
            </div>

            <div className="relative z-10 flex items-center gap-3 text-xs font-semibold text-slate-900 bg-white/80 border border-slate-200/60 px-4 py-3 rounded-2xl w-fit shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Ask me anything about your next destination...</span>
            </div>
          </div>

          {/* Feature 2: Smart Route Planning */}
          <div className="group p-8 rounded-3xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <Compass className="w-6 h-6 text-slate-900" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-200/60 text-slate-700 mb-3">
                Optimization
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
                Smart Route Planning
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Algorithmic mapping calculates the most efficient, picturesque transit paths between landmarks so you waste zero time.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-200/40 text-xs font-semibold text-slate-900 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>Learn about routing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 3: Instant Combobox Trip Planner (Large Span) */}
          <div className="md:col-span-2 group relative p-8 sm:p-10 rounded-3xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-slate-200/30 rounded-full blur-3xl pointer-events-none -mr-20 -mb-20" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <SlidersHorizontal className="w-6 h-6 text-slate-900" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-200/60 text-slate-700 mb-3">
                Lightning Fast
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">
                Combobox-Powered Trip Planner
              </h3>
              <p className="text-slate-600 text-sm sm:text-base max-w-lg leading-relaxed mb-6">
                Plan entire getaways in just a few clicks. Use our reactive combobox filters to instantly search destinations, pick travel styles, and lock down durations without page reloads.
              </p>
            </div>

            {/* Stylized Combobox Mockup */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/60 text-xs text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate font-medium">Santorini, Greece</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/60 text-xs text-slate-700">
                <CalendarDays className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate font-medium">5 Days / 4 Nights</span>
              </div>
              <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-xs">
                <Search className="w-3.5 h-3.5" />
                <span>Instant Plan</span>
              </div>
            </div>
          </div>

          {/* Feature 4: Real-Time Flight Bookings */}
          <div className="group p-8 rounded-3xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <Plane className="w-6 h-6 text-slate-900" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-200/60 text-slate-700 mb-3">
                Live Sync
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
                Real-Time Flight Bookings
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Direct live synchronization with airline networks guarantees accurate pricing, seat selection, and instant confirmation.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-200/40 text-xs font-semibold text-slate-900 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>Check live carriers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 5: Seamless Itinerary Management */}
          <div className="group p-8 rounded-3xl bg-slate-50/70 hover:bg-slate-50 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <CalendarDays className="w-6 h-6 text-slate-900" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-200/60 text-slate-700 mb-3">
                Organization
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
                Itinerary Management
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Clean day-by-day schedules structured precisely so your hotel bookings, activities, and dining align seamlessly.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-slate-200/40 text-xs font-semibold text-slate-900 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              <span>View dashboard preview</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Feature 6: Curated Ready-Made Trips (Highlighted Span) */}
          <div className="md:col-span-2 group relative p-8 sm:p-10 rounded-3xl bg-slate-900 text-white shadow-xl shadow-slate-900/10 transition-all duration-300 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-slate-800/50 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="inline-block text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-white/10 text-slate-200 mb-3">
                Ready to Book
              </span>
              <h3 className="text-2xl font-bold mb-3 tracking-tight">
                Curated Ready-Made Trips
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                Short on time? Pick from our expert-curated, pre-packaged itineraries ready for instant one-click booking. Personalized recommendations are continuously adapting to your taste.
              </p>
            </div>

            <div className="relative z-10 pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Personal recommendations in development</span>
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}