import {  MapPin, Send, Sparkles, Clock } from 'lucide-react';

export default function ContactUs() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-white via-slate-50/50 to-white font-sans relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-indigo-500/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-medium tracking-wide mb-4 border border-slate-200/60 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-slate-900" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-4 px-2">
            We're here to help your journey
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed px-2">
            Have questions about AI itineraries, flight syncing, or enterprise partnerships? Reach out to our team instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Contact Form & Direct Channels */}
          <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl shadow-slate-900/5">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-6">Send us a message</h3>
            
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    placeholder="Uzoma Solomon"
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    placeholder="uzoma@example.com"
                    className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Subject</label>
                <input
                  type="text"
                  placeholder="Flight Booking Assistance / Custom Itinerary"
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we assist your upcoming trip?"
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-slate-900 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs tracking-wide transition-all shadow-md flex items-center justify-center gap-2 group active:scale-[0.98] cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>

            {/* Quick Direct WhatsApp Card */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60 shrink-0">
                  {/* Official WhatsApp SVG Logo */}
                  <svg className="w-5 h-5 fill-emerald-600" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-2.646-1.03-5.136-2.907-7.004-1.87-1.87-4.358-2.9-7.009-2.902-5.451 0-9.887 4.334-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Instant Support via WhatsApp</span>
                  <strong className="text-sm font-bold text-slate-900">+234 911 474 2360</strong>
                </div>
              </div>
              <a
                href="https://wa.me/2349114742360"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Chat Now</span>
              </a>
            </div>

          </div>

          {/* Right Column: Custom SVG Illustration & Info */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-6">
            
            {/* Custom SVG Illustration */}
            <div className="relative w-full max-w-md bg-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden border border-slate-800 text-white flex flex-col items-center">
              <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
              
              <div className="relative w-full flex justify-center py-4">
                <svg className="w-56 h-56 sm:w-64 sm:h-64 drop-shadow-xl" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Background Aura */}
                  <circle cx="150" cy="150" r="110" fill="url(#paint0_linear)" opacity="0.4" />
                  
                  {/* Phone Calling Waves / Signals */}
                  <path d="M195 95C205 105 205 125 195 135" stroke="#818CF8" strokeWidth="3" strokeLinecap="round" />
                  <path d="M205 85C220 100 220 130 205 145" stroke="#818CF8" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

                  {/* Character Body / Shoulders */}
                  <path d="M90 240C90 205 115 180 150 180C185 180 210 205 210 240V260H90V240Z" fill="#334155" />
                  <path d="M110 210C110 185 128 165 150 165C172 165 190 185 190 210V260H110V210Z" fill="#4F46E5" />

                  {/* Neck */}
                  <rect x="138" y="145" width="24" height="35" fill="#FBCFE8" />

                  {/* Head / Face */}
                  <circle cx="150" cy="120" r="35" fill="#FBCFE8" />
                  
                  {/* Stylish Hair */}
                  <path d="M115 110C115 85 130 75 150 75C170 75 185 85 185 110V140H175V115C175 95 165 85 150 85C135 85 125 95 125 115V140H115V110Z" fill="#1E293B" />
                  <path d="M110 100C105 120 110 145 125 155C125 135 120 115 110 100Z" fill="#1E293B" />
                  <path d="M190 100C195 120 190 145 175 155C175 135 180 115 190 100Z" fill="#1E293B" />

                  {/* Hand Holding Smartphone */}
                  <rect x="160" y="115" width="40" height="75" rx="8" fill="#0F172A" stroke="#6366F1" strokeWidth="2" />
                  <rect x="166" y="123" width="28" height="51" rx="4" fill="#1E1B4B" />
                  
                  {/* Screen UI Call Active indicator */}
                  <circle cx="180" cy="138" r="7" fill="#10B981" />
                  <path d="M174 158H186" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

                  {/* Arm holding phone */}
                  <path d="M185 165L200 190C205 198 198 205 190 205L165 195" fill="#FBCFE8" />

                  {/* Definitions */}
                  <defs>
                    <linearGradient id="paint0_linear" x1="40" y1="40" x2="260" y2="260" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#6366F1" />
                      <stop offset="1" stopColor="#EC4899" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="text-center space-y-2 relative z-10">
                <span className="inline-block text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Online & Ready
                </span>
                <h4 className="font-bold text-lg">Need instant assistance?</h4>
                <p className="text-slate-300 text-xs leading-relaxed max-w-xs">
                  Our support line is open 24/7. Connect with us directly via WhatsApp or drop a note anytime.
                </p>
              </div>
            </div>

            {/* Additional Contact Meta */}
            <div className="w-full grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-900 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Response Time</span>
                  <strong className="text-xs text-slate-900">Under 15 mins</strong>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-900 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Global HQ</span>
                  <strong className="text-xs text-slate-900">Lagos, Nigeria</strong>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}