import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import AutomationPipelineDiagram from '@/components/diagrams/AutomationPipelineDiagram';

export default function AutomationsPage() {
  return (
    <main className="pt-24 pb-24 px-6 bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb items={[{ label: 'Automations' }]} />

        {/* Dedicated Automation Studio Hero Banner */}
        <div className="relative rounded-[24px] overflow-hidden bg-[#08090C] text-[#F4F5F8] border border-white/[0.08] mb-12">
          <img
            src="/images/automations-beam.png"
            alt="Precision dark graphite automation nodes linked by a cobalt optical beam"
            className="hidden md:block absolute right-0 top-0 h-full w-[58%] object-cover object-center opacity-95 select-none"
          />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#08090C] via-[#08090C]/90 to-transparent pointer-events-none" />
          <div className="hidden md:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08090C] to-transparent pointer-events-none" />
          <div className="relative z-10 p-8 sm:p-12 md:py-16 max-w-2xl">
            <Badge variant="primary" className="bg-[#2D4EFF]/20 text-[#7C93FF] border-[#7C93FF]/30">
              Automation Studio
            </Badge>
            <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.035em]">
              Visual pipelines from trigger to audited ERP action.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#A7AFBE] leading-relaxed">
              Test preset autonomous pipelines connecting webhooks, documents, LLMs, policy checks, and ERP ledgers—with built-in retries and dead-letter queues.
            </p>
          </div>
        </div>

        <AutomationPipelineDiagram />

        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/contact?product=automations">
            <Button variant="primary" size="lg">
              Automate a Workflow <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/platform">
            <Button variant="outline" size="lg">Explore AgentOS</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
