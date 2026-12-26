import { useState } from 'react';
import Hero from '../components/Hero.jsx';
import MetricsStrip from '../components/MetricsStrip.jsx';
import ProductShowcase from '../components/ProductShowcase.jsx';
import ProductBentoGrid from '../components/ProductBentoGrid.jsx';
import AgentConsole from '../components/AgentConsole.jsx';
import ArchitectureSection from '../components/ArchitectureSection.jsx';
import TrustSection from '../components/TrustSection.jsx';
import SolutionsSection from '../components/SolutionsSection.jsx';
import PricingSection from '../components/PricingSection.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import ContactSection from '../components/ContactSection.jsx';

export default function HomePage() {
  const [selectedTrack, setSelectedTrack] = useState('jinvexa');

  const handleSelectTier = (trackValue) => {
    setSelectedTrack(trackValue);
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main id="main-content">
      <Hero />
      <MetricsStrip />
      <ProductShowcase />
      <ProductBentoGrid />
      <AgentConsole />
      <ArchitectureSection />
      <TrustSection />
      <SolutionsSection />
      <PricingSection onSelectTier={handleSelectTier} />
      <FaqAccordion />
      <ContactSection selectedTrack={selectedTrack} />
    </main>
  );
}
