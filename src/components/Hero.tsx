import { ArrowRight, Sparkles, Compass, ShieldCheck, PlaneTakeoff, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 font-sans">
      {/* Background Soft Glow Accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-slate-200/50 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          {/* Top Badge */}
     <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-100/80 backdrop-blur-md border border-slate-200/60 text-slate-800 text-xs font-medium tracking-wide shadow-xs mb-8 transition-all hover:border-slate-300">
  <span className="relative flex h-2 w-2">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-2 w-2 bg-slate-900"></span>
  </span>
  <span>Next-Generation Travel Intelligence</span>
</div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-[1.15] mb-6">
            Start planning trips with <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 bg-clip-text text-transparent">Nexa Travel</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl mb-10">
            Experience seamless itineraries, instant smart bookings, and world-class adventures tailored precisely to your style. Zero stress, maximum discovery.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
            <a
              href="#get-started"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold tracking-wide shadow-xl shadow-slate-900/15 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-900/25 hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
            >
              <span>Explore Destinations</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold tracking-wide border border-slate-200/80 shadow-sm transition-all duration-300 hover:shadow-md flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-slate-600" />
              <span>How It Works</span>
            </a>
          </div>

          {/* Trust / Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-10 border-t border-slate-200/80 w-full max-w-3xl text-left sm:text-center">
            <div className="flex items-center sm:justify-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200/60">
                <PlaneTakeoff className="w-5 h-5 text-slate-900" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">10k+</h4>
                <p className="text-xs text-slate-500 font-medium">Flights Booked</p>
              </div>
            </div>

            <div className="flex items-center sm:justify-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200/60">
                <ShieldCheck className="w-5 h-5 text-slate-900" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">100%</h4>
                <p className="text-xs text-slate-500 font-medium">Secure Payments</p>
              </div>
            </div>

            <div className="col-span-2 md:col-span-1 flex items-center sm:justify-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200/60">
                <Star className="w-5 h-5 text-slate-900 fill-slate-900" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-base">4.9 / 5</h4>
                <p className="text-xs text-slate-500 font-medium">User Rating</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}