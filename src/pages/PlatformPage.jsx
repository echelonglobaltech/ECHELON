import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, GitBranch, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import AgentOrchestrationDiagram from '@/components/diagrams/AgentOrchestrationDiagram';
import AgentConsole from '@/components/AgentConsole';
import { AgentOsFlowVisual } from '@/components/visuals/ProductVisuals';

export default function PlatformPage() {
  return (
    <main className="pt-24 pb-24 px-6 bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb items={[{ label: 'Platform' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-6">
            <Badge variant="primary">Echelon AgentOS</Badge>
            <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.035em]">
              Multi-agent orchestration built for enterprise reliability.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Coordinate planner, policy, and execution agents across typed ERP tools with replayable traces, tenant-isolated memory, and mandatory human approvals.
            </p>
          </div>
          <div className="lg:col-span-6">
            <AgentOsFlowVisual />
          </div>
        </div>

        <AgentOrchestrationDiagram />

        <div className="mt-14 -mx-6">
          <AgentConsole />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
          {[
            {
              icon: GitBranch,
              title: 'Deterministic Routing',
              desc: 'State-machine transitions, strict JSON schema validation, and configurable primary/fallback model providers.',
            },
            {
              icon: ShieldCheck,
              title: 'Policy Guardrails',
              desc: 'RBAC scoping, PII redaction before RAG queries, and threshold-based approval gates before any ledger mutation.',
            },
            {
              icon: Cpu,
              title: 'Full Observability',
              desc: 'Per-step latency, token cost telemetry, and immutable SHA-256 audit trails for every autonomous execution.',
            },
          ].map((f) => (
            <Card key={f.title} className="p-6">
              <div className="w-10 h-10 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center mb-4">
                <f.icon size={18} />
              </div>
              <h3 className="font-display font-bold text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/contact?product=agent_os">
            <Button variant="primary" size="lg">
              Book AgentOS Demo <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/erp">
            <Button variant="outline" size="lg">Explore ERP Core</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
