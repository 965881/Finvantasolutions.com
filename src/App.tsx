import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const handleSelectService = useCallback((serviceId: string) => {
    setSelectedFilter(serviceId);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F6FB] text-[#110D24]">
        <main className="flex-1">
          <HeroSection />

          <ServicesSection
            selectedFilter={selectedFilter}
            onChangeFilter={setSelectedFilter}
          />
        </main>

        <Footer onSelectService={handleSelectService} />
      </div>
    </MotionConfig>
  );
}
