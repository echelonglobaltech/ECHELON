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

        <div className="max-w-3xl mb-12">
          <Badge variant="primary">Automation Studio</Badge>
          <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.035em]">
            Visual pipelines from trigger to audited ERP action.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
            Test preset autonomous pipelines connecting webhooks, documents, LLMs, policy checks, and ERP ledgers—with built-in retries and dead-letter queues.
          </p>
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
