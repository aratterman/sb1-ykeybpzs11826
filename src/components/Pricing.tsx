import { Check, Sparkles } from 'lucide-react';

const plans = [
  {
    name: 'Warm Lead Assist',
    price: '500',
    description: 'Creators and operators who want help generating interest but prefer to handle conversations themselves',
    features: [
      '10 short-form videos per month',
      'Content optimized for visibility & credibility',
      'X (Twitter) lead generation handled by us',
      'Interested prospects sent directly to your X inbox',
      'You respond and close'
    ],
    outcome: 'Warm inbound conversations without ads',
    popular: false,
    gradient: 'from-slate-600 to-slate-700'
  },
  {
    name: 'Booked Call Lite',
    price: '750',
    description: 'High-ticket offers where time matters and conversations need structure',
    features: [
      '15 short-form videos per month',
      'X lead generation fully managed',
      'We handle DM conversations',
      'We qualify leads and book sales calls',
      'Calls land directly on your calendar'
    ],
    outcome: 'Qualified sales calls booked for you',
    popular: true,
    gradient: 'from-indigo-500 to-cyan-400'
  },
  {
    name: 'Full Growth System',
    price: '1,000',
    description: 'Coaches, consultants, and founders who want a complete client acquisition system',
    features: [
      'Daily short-form videos (created & uploaded by us)',
      'Full content distribution',
      'X lead generation + appointment setting',
      'Lead qualification & follow-ups',
      'Calls booked directly on your calendar'
    ],
    outcome: 'Attention → Conversations → Booked Calls → Clients',
    popular: false,
    gradient: 'from-green-500 to-emerald-600'
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500 rounded-full blur-[150px]"></div>
      </div>

      <div className="container max-w-[var(--max-width)] mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[rgba(15,23,42,0.85)] border border-[rgba(148,163,184,0.45)] mb-4">
            <span className="text-[0.7rem] uppercase tracking-[0.16em] font-semibold text-indigo-400">
              Service Tiers
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            Booked Call —{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Service Tiers
            </span>
          </h2>
          <p className="text-lg text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
            Choose the tier that matches your growth goals and let us handle the rest.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative p-8 rounded-3xl border transition-all duration-300 hover:scale-[1.02] ${
                plan.popular
                  ? 'bg-gradient-to-br from-[rgba(99,102,241,0.1)] to-[rgba(34,211,238,0.1)] border-[rgba(99,102,241,0.5)] shadow-[0_20px_50px_rgba(99,102,241,0.3)]'
                  : 'bg-[rgba(15,23,42,0.85)] border-[rgba(148,163,184,0.2)] hover:border-[rgba(148,163,184,0.4)]'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 flex items-center gap-1.5 shadow-[0_8px_20px_rgba(99,102,241,0.6)]">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-sm font-bold text-[#020617]">Most Popular</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-100">{plan.name}</h3>
                <div className="mb-2">
                  <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">Best for:</span>
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className={`text-5xl font-extrabold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                    ${plan.price}
                  </span>
                  <span className="text-[var(--text-muted)]">/month</span>
                </div>
              </div>

              <button
                className={`w-full py-3.5 rounded-full font-semibold text-base mb-8 transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-400 text-[#020617] shadow-[0_12px_30px_rgba(99,102,241,0.5)] hover:shadow-[0_16px_40px_rgba(99,102,241,0.7)]'
                    : 'bg-[rgba(148,163,184,0.2)] border border-[rgba(148,163,184,0.4)] text-gray-200 hover:bg-[rgba(148,163,184,0.3)]'
                }`}
              >
                Get Started
              </button>

              <div className="space-y-4 mb-6">
                <div className="mb-3">
                  <span className="text-xs font-semibold text-green-400 uppercase tracking-wider">Includes:</span>
                </div>
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-gray-300 leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-[rgba(148,163,184,0.2)]">
                <div className="mb-2">
                  <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Outcome:</span>
                </div>
                <p className="text-sm font-medium text-gray-200 leading-relaxed">{plan.outcome}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center max-w-3xl mx-auto">
          <div className="p-10 rounded-3xl bg-gradient-to-br from-[rgba(15,23,42,0.9)] to-[rgba(30,41,59,0.9)] border border-[rgba(148,163,184,0.3)] shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-100 mb-4 tracking-tight">
              CUSTOM PLANS
            </h3>
            <p className="text-lg text-[var(--text-muted)] leading-relaxed mb-8">
              Every business is different.<br />
              If you want a custom mix of content volume, platforms, or outreach intensity, we can tailor a plan around your goals.
            </p>
            <a
              href="mailto:andrewratterman@gmail.com?subject=Custom Plan Inquiry"
              className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 text-[#020617] font-bold text-base shadow-[0_12px_30px_rgba(99,102,241,0.5)] hover:shadow-[0_16px_40px_rgba(99,102,241,0.7)] transition-all duration-300 hover:scale-105"
            >
              👉 Apply for a Custom Plan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
