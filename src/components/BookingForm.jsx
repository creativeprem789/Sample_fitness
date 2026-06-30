import { useState, useEffect } from 'react';
import { User, Phone, ChevronDown, CheckCircle, Loader, MessageSquare } from 'lucide-react';
import { PLANS_DATA } from './Plans';

function SuccessMessage({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mb-6 shadow-xl shadow-orange-500/30 animate-pulse">
        <CheckCircle size={40} className="text-white" />
      </div>
      <h3 className="text-2xl font-black text-white mb-2">You're In!</h3>
      <p className="text-zinc-400 mb-2">
        Thank you for booking your free trial at <span className="text-orange-400 font-bold">Asia Fitness</span>.
      </p>
      <p className="text-zinc-500 text-sm mb-8">
        Our team will call you within 24 hours to confirm your slot. Get ready to train hard!
      </p>
      <button onClick={onReset} className="btn-outline text-sm px-6 py-2.5">
        Book Another Slot
      </button>
    </div>
  );
}

const BATCHES = ['Morning Batch (5am – 10am)', 'Evening Batch (4pm – 9pm)'];

export default function BookingForm({ selectedPlan, onPlanUsed }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    plan: selectedPlan || '',
    batch: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Pre-fill plan when prop changes
  useEffect(() => {
    if (selectedPlan) {
      setForm((prev) => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      errs.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) {
      errs.phone = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!form.plan) errs.plan = 'Please select a membership plan.';
    if (!form.batch) errs.batch = 'Please select your preferred batch.';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      if (onPlanUsed) onPlanUsed();
    }, 1500);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({ name: '', phone: '', plan: '', batch: '', message: '' });
    setErrors({});
  };

  const inputClass = (field) =>
    `w-full bg-zinc-800 border ${
      errors[field] ? 'border-red-500' : 'border-zinc-700'
    } rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-sm`;

  if (submitted) return <SuccessMessage onReset={handleReset} />;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Full Name */}
      <div>
        <label className="block text-zinc-300 text-sm font-semibold mb-1.5">
          Full Name <span className="text-orange-500">*</span>
        </label>
        <div className="relative">
          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`${inputClass('name')} pl-10`}
          />
        </div>
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div>
        <label className="block text-zinc-300 text-sm font-semibold mb-1.5">
          Phone Number <span className="text-orange-500">*</span>
        </label>
        <div className="relative">
          <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            maxLength={10}
            className={`${inputClass('phone')} pl-10`}
          />
        </div>
        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
      </div>

      {/* Plan */}
      <div>
        <label className="block text-zinc-300 text-sm font-semibold mb-1.5">
          Preferred Plan <span className="text-orange-500">*</span>
        </label>
        <div className="relative">
          <select
            name="plan"
            value={form.plan}
            onChange={handleChange}
            className={`${inputClass('plan')} appearance-none pr-10 cursor-pointer`}
          >
            <option value="">Select a plan</option>
            {PLANS_DATA.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {p.price}{p.period}
              </option>
            ))}
          </select>
          <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
        </div>
        {errors.plan && <p className="text-red-400 text-xs mt-1">{errors.plan}</p>}
      </div>

      {/* Batch */}
      <div>
        <label className="block text-zinc-300 text-sm font-semibold mb-2">
          Preferred Batch <span className="text-orange-500">*</span>
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          {BATCHES.map((b) => (
            <label
              key={b}
              className={`flex items-center gap-3 flex-1 p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                form.batch === b
                  ? 'border-orange-500 bg-orange-500/10 text-white'
                  : 'border-zinc-700 bg-zinc-800 text-zinc-400 hover:border-zinc-600'
              }`}
            >
              <input
                type="radio"
                name="batch"
                value={b}
                checked={form.batch === b}
                onChange={handleChange}
                className="accent-orange-500"
              />
              <span className="text-sm font-medium">{b.split('(')[0].trim()}</span>
            </label>
          ))}
        </div>
        {errors.batch && <p className="text-red-400 text-xs mt-1">{errors.batch}</p>}
      </div>

      {/* Message */}
      <div>
        <label className="block text-zinc-300 text-sm font-semibold mb-1.5">
          Message <span className="text-zinc-600 font-normal">(Optional)</span>
        </label>
        <div className="relative">
          <MessageSquare size={16} className="absolute left-4 top-3.5 text-zinc-500" />
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Any specific goals or queries..."
            rows={3}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 pl-10 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-sm resize-none"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {loading ? (
          <>
            <Loader size={18} className="animate-spin" />
            Submitting...
          </>
        ) : (
          'Book My Free Trial'
        )}
      </button>
    </form>
  );
}
