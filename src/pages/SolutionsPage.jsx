import { Breadcrumb } from '@/components/ui/breadcrumb';
import SolutionsSection from '@/components/SolutionsSection';

export default function SolutionsPage() {
  return (
    <main className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <Breadcrumb items={[{ label: 'Solutions' }]} />
      </div>
      <SolutionsSection />
    </main>
  );
}
