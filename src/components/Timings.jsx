import { Clock, Calendar, Sun, Sunset, AlertCircle } from 'lucide-react';

const SCHEDULE = [
  {
    batch: 'Morning Batch',
    icon: Sun,
    time: '5:00 AM – 10:00 AM',
    days: 'Monday – Saturday',
    color: 'from-orange-500 to-amber-500',
    glow: 'shadow-orange-500/20',
  },
  {
    batch: 'Evening Batch',
    icon: Sunset,
    time: '4:00 PM – 9:00 PM',
    days: 'Monday – Saturday',
    color: 'from-red-600 to-rose-500',
    glow: 'shadow-red-500/20',
  },
];

const WEEKLY = [
  { day: 'Mon', open: true },
  { day: 'Tue', open: true },
  { day: 'Wed', open: true },
  { day: 'Thu', open: true },
  { day: 'Fri', open: true },
  { day: 'Sat', open: true },
  { day: 'Sun', open: false, label: 'Closed' },
];

export default function Timings() {
  return (
    <section id="timings" className="py-24 relative">
      {/* Background glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-3">Operating Hours</p>
          <h2 className="section-title text-white">
            Gym <span className="text-gradient">Timings</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
            We're open 6 days a week to fit your schedule. Choose your preferred batch and train at your peak.
          </p>
        </div>

        {/* Batch Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {SCHEDULE.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.batch}
                className={`card-dark p-8 hover:border-orange-500/50 transition-all duration-300 hover:shadow-2xl ${item.glow} group`}
              >
                <div className="flex items-start gap-5">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={26} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white mb-2">{item.batch}</h3>
                    <div className="flex items-center gap-2 text-orange-400 mb-1">
                      <Clock size={16} />
                      <span className="font-bold text-lg">{item.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Calendar size={16} />
                      <span className="text-sm">{item.days}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Weekly Day Indicator */}
        <div className="card-dark p-6">
          <h4 className="text-center text-zinc-400 uppercase tracking-wider text-xs font-bold mb-6">
            Weekly Schedule
          </h4>
          <div className="grid grid-cols-7 gap-2">
            {WEEKLY.map((day) => (
              <div key={day.day} className="text-center">
                <div
                  className={`mx-auto w-10 h-10 rounded-full flex items-center justify-center text-sm font-black mb-1 transition-all duration-300 ${
                    day.open
                      ? 'bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/30'
                      : 'bg-zinc-800 text-zinc-600'
                  }`}
                >
                  {day.day[0]}
                </div>
                <p className={`text-xs font-semibold ${day.open ? 'text-zinc-300' : 'text-zinc-600'}`}>
                  {day.label || 'Open'}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Notice */}
        <div className="mt-6 flex items-center justify-center gap-2 text-zinc-500 text-sm">
          <AlertCircle size={16} className="text-orange-500 flex-shrink-0" />
          <span>Timings may vary on public holidays. Please confirm in advance.</span>
        </div>
      </div>
    </section>
  );
}
