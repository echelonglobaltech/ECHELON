import { useSearchParams } from 'react-router-dom';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import ContactSection from '@/components/ContactSection';

export default function ContactPage() {
  const [params] = useSearchParams();
  const track = params.get('product') || params.get('plan') || 'jinvexa';
  const savings = params.get('savings');

  return (
    <main className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumb items={[{ label: 'Book a Demo' }]} />
        {savings && (
          <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#10B981]/10 border border-[#10B981]/25 text-[#059669] dark:text-[#10B981] font-mono text-xs font-semibold">
            ROI Estimate attached: ${Number(savings).toLocaleString()} / year projected savings
          </div>
        )}
      </div>
      <ContactSection selectedTrack={track === 'enterprise' ? 'enterprise' : track} />
    </main>
  );
}
