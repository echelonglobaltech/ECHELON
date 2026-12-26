import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ArchitectureSection from '@/components/ArchitectureSection';
import TrustSection from '@/components/TrustSection';

const TOPOLOGIES = {
  cloud: {
    title: 'Managed Isolated Cloud',
    desc: 'Logical tenant isolation, encrypted secrets vault, automated daily backups, and zero ops burden.',
    items: ['Dedicated tenant namespaces', 'TLS 1.3 & HSTS termination', '99.9% availability SLA target'],
  },
  vpc: {
    title: 'Customer Private VPC',
    desc: 'Deploy directly inside your AWS, GCP, or Azure VPC so ERP data never leaves your cloud boundary.',
    items: ['Private peering & egress controls', 'BYO KMS encryption keys', 'Private LLM endpoints supported'],
  },
  onprem: {
    title: 'On-Premise / Air-Gapped',
    desc: 'Full containerized stack running inside your datacenter with local open-weight models.',
    items: ['Zero external data egress', 'Local vector & media pipelines', 'Full audit & compliance sovereignty'],
  },
};

export default function ArchitecturePage() {
  return (
    <main className="pt-28 pb-12">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <Breadcrumb items={[{ label: 'Security & Architecture' }]} />
        <Badge variant="primary">Deployment Topology</Badge>
        <h1 className="mt-3 font-display font-bold text-4xl sm:text-5xl leading-[1.08] mb-8">
          Deploy where your governance requires.
        </h1>

        <Tabs defaultValue="cloud">
          <TabsList>
            <TabsTrigger value="cloud">Managed Cloud</TabsTrigger>
            <TabsTrigger value="vpc">Private VPC</TabsTrigger>
            <TabsTrigger value="onprem">On-Premise</TabsTrigger>
          </TabsList>
          {Object.entries(TOPOLOGIES).map(([k, t]) => (
            <TabsContent key={k} value={k}>
              <Card className="p-7">
                <h2 className="font-display font-bold text-2xl">{t.title}</h2>
                <p className="mt-2 text-muted-foreground">{t.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {t.items.map((it) => (
                    <Badge key={it} variant="outline">{it}</Badge>
                  ))}
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <ArchitectureSection />
      <TrustSection />
    </main>
  );
}
