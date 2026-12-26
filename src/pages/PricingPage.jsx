import { useNavigate } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import PricingSection from '@/components/PricingSection';
import RoiCalculator from '@/components/RoiCalculator';

export default function PricingPage() {
  const navigate = useNavigate();

  return (
    <main className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <Breadcrumb items={[{ label: 'Pricing & ROI' }]} />
        <RoiCalculator />
      </div>
      <PricingSection onSelectTier={(track) => navigate(`/contact?product=${track}`)} />
    </main>
  );
}
