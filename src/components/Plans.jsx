import { Check, Zap, Star, Trophy } from 'lucide-react';

export const PLANS_DATA = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '₹999',
    period: '/month',
    icon: Zap,
    popular: false,
    color: 'from-zinc-700 to-zinc-800',
    accentColor: 'border-zinc-700',
    features: [
      'Full Gym Access',
      'Morning & Evening Batches',
      'Locker Facility',
      'Basic Fitness Assessment',
      'Trainer Guidance',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: '₹2,499',
    period: '/3 months',
    icon: Star,
    popular: true,
    color: 'from-orange-600 to-red-600',
    accentColor: 'border-orange-500',
    features: [
      'Full Gym Access',
      'Morning & Evening Batches',
      'Locker Facility',
      'Full Fitness Assessment',
      'Dedicated Trainer',
      'Diet Plan Consultation',
      'Progress Tracking',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '₹7,999',
    period: '/year',
    icon: Trophy,
    popular: false,
    color: 'from-amber-600 to-orange-600',
    accentColor: 'border-amber-500',
    features: [
      'Full Gym Access',
      'Morning & Evening Batches',
      'Locker Facility',
      'Full Fitness Assessment',
      'Dedicated Trainer',
      'Personalized Diet Plan',
      'Monthly Progress Reports',
      'Guest Passes (x2)',
      'Priority Support',
    ],
  },
];

function PricingCard({ plan, onChoose }) {
  const Icon = plan.icon;
  return (
    <div
      className={`relative card-dark p-8 flex flex-col border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
        plan.popular
          ? 'border-orange-500 shadow-xl shadow-orange-500/20'
          : plan.accentColor + ' hover:border-orange-500/50'
      }`}
    >
      {/* Popular badge */}
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-gradient-to-r from-orange-500 to-red-600 text-white text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
            Most Popular
          </span>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-8">
        <div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}
        >
          <Icon size={28} className="text-white" />
        </div>
        <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">{plan.name}</h3>
        <div className="flex items-baseline justify-center gap-1">
          <span className="text-4xl font-black text-gradient">{plan.price}</span>
          <span className="text-zinc-500 text-sm">{plan.period}</span>
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-3 flex-1 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
              <Check size={12} className="text-orange-400" />
            </div>
            <span className="text-zinc-300 text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={() => onChoose(plan.id)}
        className={`w-full py-3 rounded-xl font-black uppercase tracking-wider text-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
          plan.popular
            ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg hover:shadow-orange-500/40'
            : 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700 border border-zinc-700 hover:border-orange-500'
        }`}
      >
        Choose Plan
      </button>
    </div>
  );
}

export default function Plans({ onChoosePlan }) {
  return (
    <section id="plans" className="py-24 relative">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-3">Pricing</p>
          <h2 className="section-title text-white">
            Choose Your <span className="text-gradient">Plan</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
            Flexible membership options designed to match your commitment level and goals.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {PLANS_DATA.map((plan) => (
            <PricingCard key={plan.id} plan={plan} onChoose={onChoosePlan} />
          ))}
        </div>

        {/* Disclaimer */}
        <p className="text-center text-zinc-600 text-sm mt-10">
          * All prices include GST. Visit the gym for enrollment or call{' '}
          <a href="tel:+917004059886" className="text-orange-400 hover:text-orange-300">
            +91 70040 59886
          </a>
        </p>
      </div>
    </section>
  );
}
