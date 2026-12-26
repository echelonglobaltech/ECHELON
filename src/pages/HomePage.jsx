import { useState } from 'react';
import Hero from '@/components/Hero';
import PersonaPaths from '@/components/PersonaPaths';
import ProductShowcase from '@/components/ProductShowcase';
import JinvexaCaseStudy from '@/components/JinvexaCaseStudy';
import SolutionsSection from '@/components/SolutionsSection';
import TrustSection from '@/components/TrustSection';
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
      <PersonaPaths />
      <ProductShowcase />
      <JinvexaCaseStudy />
      <SolutionsSection />
      <TrustSection />
      <PricingSection onSelectTier={handleSelectTier} />
      <FaqAccordion />
      <ContactSection selectedTrack={selectedTrack} />
    </main>
  );
}
