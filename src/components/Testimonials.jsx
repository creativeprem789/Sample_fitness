import { Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Rahul Sharma',
    role: 'Member since 2023',
    rating: 5,
    text: 'Asia Fitness has completely transformed my life! The trainers here are incredibly knowledgeable and always push you to your limits. Lost 15 kg in 6 months with their structured guidance. Highly recommend!',
    initial: 'R',
  },
  {
    name: 'Priya Singh',
    role: 'Member since 2022',
    rating: 5,
    text: 'Best gym in Patna, hands down. The environment is extremely motivating, equipment is top-notch, and the morning batch timings are perfect for working professionals. The trainers are always supportive.',
    initial: 'P',
  },
  {
    name: 'Amit Kumar',
    role: 'Member since 2024',
    rating: 5,
    text: 'I was a complete beginner when I joined Asia Fitness. The staff made me feel so welcome and guided me every step of the way. My strength has improved massively. The facility is always clean and well-maintained.',
    initial: 'A',
  },
  {
    name: 'Deepak Verma',
    role: 'Member since 2021',
    rating: 5,
    text: "Been training at Asia Fitness for 3 years now and the quality never drops. Personal trainers are certified professionals who really care about your progress. It's more than a gym — it's a community!",
    initial: 'D',
  },
  {
    name: 'Sneha Jha',
    role: 'Member since 2023',
    rating: 5,
    text: "What sets Asia Fitness apart is the personal attention each trainer gives. The quarterly plan is excellent value for money. I've built strength, endurance, and confidence I never thought possible. Love this place!",
    initial: 'S',
  },
  {
    name: 'Vikash Paswan',
    role: 'Member since 2022',
    rating: 5,
    text: 'Outstanding gym! The equipment is heavy-duty and always in great condition. Evening batch is very popular but trainers still give individual attention. Great music, great vibe — gets you pumped every single day.',
    initial: 'V',
  },
];

function StarRating({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-orange-400 text-sm">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/50 to-transparent pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-3">Testimonials</p>
          <h2 className="section-title text-white">
            What Our <span className="text-gradient">Members</span> Say
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
            Real results from real people. Join hundreds of satisfied members who have transformed at Asia Fitness.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <div
              key={i}
              className="card-dark p-6 flex flex-col gap-4 hover:border-orange-500/30 hover:shadow-xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote icon */}
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                <Quote size={16} className="text-orange-400" />
              </div>

              {/* Text */}
              <p className="text-zinc-300 text-sm leading-relaxed flex-1 italic">"{review.text}"</p>

              {/* Rating */}
              <StarRating count={review.rating} />

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-zinc-800">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-sm">{review.initial}</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{review.name}</p>
                  <p className="text-zinc-500 text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating callout */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl px-8 py-5">
            <div>
              <div className="text-5xl font-black text-gradient">5.0</div>
              <div className="flex justify-center mt-1">
                <StarRating count={5} />
              </div>
            </div>
            <div className="text-left border-l border-zinc-700 pl-4">
              <p className="text-white font-bold">Google Rating</p>
              <p className="text-zinc-400 text-sm">Based on 200+ reviews</p>
              <p className="text-orange-400 text-xs font-semibold mt-1">Asia Fitness, Anisabad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
