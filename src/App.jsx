import { useState } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Timings from './components/Timings';
import Plans from './components/Plans';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('');

  const handleChoosePlan = (planId) => {
    setSelectedPlan(planId);
    // Scroll to contact/booking form
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlanUsed = () => {
    setSelectedPlan('');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <main>
        <Hero />
        <Timings />
        <Plans onChoosePlan={handleChoosePlan} />
        <Gallery />
        <Testimonials />
        <Contact selectedPlan={selectedPlan} onPlanUsed={handlePlanUsed} />
      </main>
      <Footer />
    </div>
  );
}
