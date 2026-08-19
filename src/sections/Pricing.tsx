import { CheckCircle2, Sparkles, ArrowRight, Zap } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: "Explorer",
      description: "Test the waters with our core AI planner before upgrading to unlimited power.",
      price: "₦0",
      period: "forever free",
      features: [
        "3 trip generations quota",
        "Basic AI Travel Chatbot access",
        "Standard route planning",
        "Public community itineraries"
      ],
      popular: false,
      cta: "Start Free",
      badge: "Starter"
    },
    {
      name: "Weekly Pro",
      description: "Full platform access billed weekly for flexible short-term travel getaways.",
      price: "₦2,000",
      period: "per week",
      features: [
        "Unlimited AI Travel Chatbot chats",
        "Advanced Smart Route Optimization",
        "Real-time flight & hotel sync bookings",
        "Instant Combobox Trip Planner",
        "Curated ready-made trip access"
      ],
      popular: false,
      cta: "Get Weekly Pro",
      badge: "Flexible"
    },
    {
      name: "Monthly Pro",
      description: "The ultimate choice for frequent travelers and continuous explorers.",
      price: "₦8,000",
      period: "per month",
      features: [
        "Unlimited AI Travel Chatbot chats",
        "Advanced Smart Route Optimization",
        "Real-time flight & hotel sync bookings",
        "Instant Combobox Trip Planner",
        "Curated ready-made trip access",
        "Priority support & early feature access"
      ],
      popular: true,
      cta: "Get Monthly Pro",
      badge: "Best Value"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden font-sans">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-200/40 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-medium tracking-wide mb-4 border border-slate-200/60 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-slate-900" />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
            Simple plans for every journey
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Start free with your first 3 trip generations, or unlock limitless travel intelligence with our weekly and monthly plans.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-slate-900 text-white shadow-2xl shadow-slate-900/20 lg:-translate-y-3 border border-slate-800 ring-1 ring-white/10'
                  : 'bg-white/80 backdrop-blur-md hover:bg-white text-slate-900 border border-slate-200/80 shadow-xs hover:shadow-xl hover:shadow-slate-900/5 hover:-translate-y-1'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
              )}

              <div>
                {/* Top Row */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-[11px] font-bold tracking-wider uppercase px-3.5 py-1.5 rounded-full ${
                    plan.popular ? 'bg-white/10 text-slate-200 border border-white/15' : 'bg-slate-100 text-slate-700 border border-slate-200/60'
                  }`}>
                    {plan.badge}
                  </span>
                  {plan.popular && (
                    <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                      <Zap className="w-3.5 h-3.5 fill-emerald-400" /> Recommended
                    </span>
                  )}
                </div>

                <h3 className="text-2xl font-bold tracking-tight mb-2">{plan.name}</h3>
                <p className={`text-sm mb-6 leading-relaxed ${plan.popular ? 'text-slate-300' : 'text-slate-600'}`}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-8 pb-6 border-b border-slate-200/20">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl sm:text-5xl font-black tracking-tight">{plan.price}</span>
                    <span className={`text-xs font-medium ${plan.popular ? 'text-slate-400' : 'text-slate-500'}`}>{plan.period}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-4 mb-8">
                  <span className={`text-[11px] font-bold tracking-widest uppercase block mb-3 ${plan.popular ? 'text-slate-400' : 'text-slate-400'}`}>
                    What's included:
                  </span>
                  {plan.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3 text-sm">
                      <div className={`p-0.5 rounded-full mt-0.5 shrink-0 ${plan.popular ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-100 text-slate-900'}`}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span className={plan.popular ? 'text-slate-200 font-medium' : 'text-slate-700 font-medium'}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <a
                href="#subscribe"
                className={`w-full py-4 px-6 rounded-2xl font-semibold text-xs tracking-wide flex items-center justify-center gap-2 transition-all duration-200 shadow-sm ${
                  plan.popular
                    ? 'bg-white hover:bg-slate-100 text-slate-900 hover:shadow-lg hover:shadow-white/10 active:scale-[0.98]'
                    : 'bg-slate-900 hover:bg-slate-800 text-white hover:shadow-md active:scale-[0.98]'
                }`}
              >
                <span>{plan.cta}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}