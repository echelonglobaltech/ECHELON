import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileText, Mail, MapPin, ShieldCheck, Sparkles, BarChart3 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const CAPABILITIES = [
  {
    icon: MapPin,
    title: 'Territory Discovery & Enrichment',
    body: 'Find local businesses by category and city with interactive map pinpointing, phone validation, website crawling, and tech-stack detection.',
  },
  {
    icon: BarChart3,
    title: 'Configurable ICP Scoring',
    body: 'Score leads 0–100 using customizable weights for missing booking engines, CRMs, websites, emails, and customer ratings.',
  },
  {
    icon: Sparkles,
    title: 'AI Email & WhatsApp Drafts',
    body: 'Generate tailored outreach messages grounded in each prospect’s detected tech stack, scoring signals, and active company docs.',
  },
  {
    icon: Mail,
    title: 'SMTP / IMAP Reply Assistant',
    body: 'Send outreach via your own SMTP server and monitor replies over IMAP with thread matching and automated draft generation.',
  },
  {
    icon: FileText,
    title: 'Lifecycle-Scoped Knowledge Docs',
    body: 'Upload product, pricing, and security documents with start and end dates — expired documents are automatically excluded from AI context.',
  },
  {
    icon: ShieldCheck,
    title: 'Approval Queue & Audit Logs',
    body: 'Low-confidence, legal, or out-of-scope replies pause in a human approval queue with full operator and timestamp audit logs.',
  },
];

export default function MitraPage() {
  return (
    <main className="pt-24 pb-24 px-6 bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb items={[{ label: 'AI Agents', to: '/agents' }, { label: 'Mitra-Agent' }]} />

        <div className="max-w-3xl mb-14">
          <Badge variant="outline" className="mb-4 border-[#E5E5EA] dark:border-white/15 text-[#2D4EFF]">
            AI Agents · Lead Intelligence
          </Badge>
          <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.035em]">
            Mitra-Agent
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            An autonomous B2B lead intelligence and outreach agent that discovers local businesses, scores digital readiness, sends emails via SMTP, and responds to replies grounded strictly in your active company documents — with human approval guardrails built in.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {[
              'Automated local business discovery, deduplication & tech-stack analysis',
              'Configurable ICP scoring weights with one-click portfolio re-scoring',
              'Email & WhatsApp outreach drafts + SMTP/IMAP thread assistance',
              'Human-in-the-loop approval queue & immutable audit trail',
            ].map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <Check size={16} className="text-[#2D4EFF] mt-0.5 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact?product=mitra">
              <Button variant="primary" size="lg">
                Request a Walkthrough <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/agents">
              <Button variant="outline" size="lg">
                Back to AI Agents
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {CAPABILITIES.map((c) => (
            <Card key={c.title} className="p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center">
                <c.icon size={18} strokeWidth={1.7} />
              </div>
              <h2 className="font-display font-bold text-[17px]">{c.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.body}</p>
            </Card>
          ))}
        </div>

        <Card className="p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl">Deploy Mitra-Agent for your sales team</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Bring your own SMTP/IMAP, upload product and security docs, and keep every reply governed.
            </p>
          </div>
          <Link to="/contact?product=mitra">
            <Button variant="default" size="lg">
              Talk to Our Team <ArrowRight size={15} />
            </Button>
          </Link>
        </Card>
      </div>
    </main>
  );
}
