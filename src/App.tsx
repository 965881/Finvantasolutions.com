import { useState } from 'react';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6FB] text-[#110D24]">
      <main className="flex-1">
        <HeroSection />

        <ServicesSection
          selectedFilter={selectedFilter}
          onChangeFilter={setSelectedFilter}
        />
      </main>

      <Footer />
    </div>
  );
}
