import { MapPin, Phone, MessageCircle } from 'lucide-react';
import BookingForm from './BookingForm';

export default function Contact({ selectedPlan, onPlanUsed }) {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute top-0 left-0 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-orange-400 font-bold uppercase tracking-widest text-sm mb-3">Get In Touch</p>
          <h2 className="section-title text-white">
            Book Your <span className="text-gradient">Free Trial</span>
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto">
            Ready to start your transformation? Fill out the form or reach us directly. First trial session is completely FREE!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — Contact Info */}
          <div className="space-y-8">
            {/* Info cards */}
            <div className="space-y-4">
              <div className="card-dark p-6 flex items-start gap-4 hover:border-orange-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MapPin size={22} className="text-white" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Our Location</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    Asia Fitness Gym<br />
                    Anisabad, Patna – 800002<br />
                    Bihar, India
                  </p>
                </div>
              </div>

              <div className="card-dark p-6 flex items-start gap-4 hover:border-orange-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone size={22} className="text-white" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Call Us</h4>
                  <a
                    href="tel:+917004059886"
                    className="text-orange-400 font-bold text-lg hover:text-orange-300 transition-colors"
                  >
                    +91 70040 59886
                  </a>
                  <p className="text-zinc-500 text-xs mt-1">Mon–Sat, 5am – 9pm</p>
                </div>
              </div>

              <div className="card-dark p-6 flex items-start gap-4 hover:border-green-500/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <MessageCircle size={22} className="text-white" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">WhatsApp Us</h4>
                  <a
                    href="https://wa.me/917004059886"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95"
                  >
                    <MessageCircle size={16} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-zinc-800 shadow-xl">
              <iframe
                title="Asia Fitness Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8!2d85.1416!3d25.5941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58dce6732867%3A0x4059f39a1ac82f06!2sAnisabad%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1704000000000!5m2!1sen!2sin"
                width="100%"
                height="260"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="filter grayscale invert opacity-80"
              />
            </div>
          </div>

          {/* Right — Booking Form */}
          <div className="card-dark p-8 border-zinc-800">
            <h3 className="text-xl font-black text-white mb-1">Book Your Slot</h3>
            <p className="text-zinc-400 text-sm mb-6">First trial session is FREE — no commitment needed.</p>
            <BookingForm selectedPlan={selectedPlan} onPlanUsed={onPlanUsed} />
          </div>
        </div>
      </div>
    </section>
  );
}
