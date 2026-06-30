import { Phone, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/50 to-zinc-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/50" />

      {/* Animated glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-600/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-red-700/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-orange-500/40 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
          <span className="text-orange-400 text-sm font-bold">★★★★★ 5.0 Rated</span>
          <span className="text-zinc-400 text-sm">Anisabad, Patna</span>
        </div>

        {/* Main Headline */}
        <h1 className="section-title text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-4 leading-none">
          Train Hard.
          <br />
          <span className="text-gradient">Transform</span>{' '}
          <span className="text-white">Faster.</span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-lg sm:text-xl md:text-2xl text-zinc-300 font-medium max-w-2xl mx-auto">
          5.0★ Rated Gym in Anisabad, Patna — where champions are forged and limits are broken.
        </p>

        {/* Stats */}
        <div className="mt-10 flex flex-wrap justify-center gap-8 sm:gap-12">
          {[
            { value: '500+', label: 'Members' },
            { value: '5★', label: 'Rating' },
            { value: '10+', label: 'Years' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-gradient">{stat.value}</div>
              <div className="text-zinc-400 text-sm font-medium uppercase tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo('#contact')}
            className="btn-primary text-base px-8 py-4 w-full sm:w-auto"
          >
            Book a Free Trial
          </button>
          <a
            href="tel:+917004059886"
            className="btn-outline text-base px-8 py-4 w-full sm:w-auto"
          >
            <Phone size={18} />
            Call Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => scrollTo('#timings')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-400 hover:text-orange-400 transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
}
