import { ShieldCheck, Award, Globe2, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Badges() {
  const badges = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-slate-900" />,
      title: "Enterprise-Grade Security",
      description: "End-to-end encryption for all bookings, payments, and personal traveler data.",
      tag: "ISO 27001 Verified"
    },
    {
      icon: <Globe2 className="w-5 h-5 text-slate-900" />,
      title: "Global Network Access",
      description: "Direct real-time integrations with international flight and hotel aggregators.",
      tag: "190+ Countries"
    },
    {
      icon: <Award className="w-5 h-5 text-slate-900" />,
      title: "Top-Rated Travel Tech",
      description: "Recognized for intuitive SaaS-minimalist interface design and lightning performance.",
      tag: "Award Winning 2026"
    },
    {
      icon: <Sparkles className="w-5 h-5 text-slate-900" />,
      title: "AI-Powered Itineraries",
      description: "Smart algorithmic route planning tailored uniquely to your personal travel style.",
      tag: "Next-Gen Engine"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-white border-y border-slate-200/60 font-sans">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-medium tracking-wide mb-4 border border-slate-200/60">
            <CheckCircle2 className="w-3.5 h-3.5 text-slate-900" />
            <span>Certified Excellence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-4">
            Built for modern explorers and elite curators
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every feature is engineered with precision, reliability, and security at its core.
          </p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="group relative p-8 rounded-3xl bg-slate-50/70 hover:bg-white border border-slate-200/80 hover:border-slate-300 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Icon & Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    {badge.icon}
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-200/60 text-slate-700">
                    {badge.tag}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-bold text-slate-900 text-lg mb-2 tracking-tight group-hover:text-slate-950 transition-colors">
                  {badge.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {badge.description}
                </p>
              </div>

              {/* Bottom Subtle Accent Line */}
              <div className="mt-8 pt-4 border-t border-slate-200/40 flex items-center justify-between text-xs font-semibold text-slate-900">
                <span className="group-hover:translate-x-1 transition-transform duration-300 inline-block">
                  Verified Standard &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}