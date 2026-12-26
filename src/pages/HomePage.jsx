import { useState } from 'react';
import Hero from '@/components/Hero';
import MetricsStrip from '@/components/MetricsStrip';
import ProductShowcase from '@/components/ProductShowcase';
import AgentConsole from '@/components/AgentConsole';
import ArchitectureSection from '@/components/ArchitectureSection';
import TrustSection from '@/components/TrustSection';
import SolutionsSection from '@/components/SolutionsSection';
import PricingSection from '@/components/PricingSection';
import FaqAccordion from '@/components/FaqAccordion';
import ContactSection from '@/components/ContactSection';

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
