import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Database, FileText, GitBranch, ShieldCheck, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const NODES = [
  {
    id: 'trigger',
    label: 'Event Trigger',
    sub: 'Webhook · Email · Cron',
    icon: Zap,
    latency: '18 ms',
    policy: 'HMAC signature verified · Rate-limited per tenant',
    payload: {
      event_id: 'evt_01J9A4',
      source: 'supplier_portal.webhook',
      tenant_id: 'org_echelon_04',
      document: 'INV-4821.pdf',
    },
  },
  {
    id: 'router',
    label: 'AgentOS Router',
    sub: 'Planner · Model Fallback',
    icon: GitBranch,
    latency: '64 ms',
    policy: 'Deterministic intent routing · Timeout 25s',
    payload: {
      selected_agent: 'finance_ap_autopilot',
      confidence: 0.97,
      fallback_ready: true,
      context_tokens: 1420,
    },
  },
  {
    id: 'guard',
    label: 'Policy & RBAC',
    sub: 'Schema · Thresholds',
    icon: ShieldCheck,
    latency: '31 ms',
    policy: 'PII redaction · Amount > $10k requires CFO gate',
    payload: {
      rbac_scope: 'finance.ap.write_draft',
      pii_redacted: true,
      variance_pct: 0.3,
      gate: 'human_approval_required',
    },
  },
  {
    id: 'erp',
    label: 'ERP Tool Call',
    sub: 'SAP · Oracle · SQL',
    icon: Database,
    latency: '124 ms',
    policy: 'Idempotency key enforced · Dry-run validated',
    payload: {
      tool: 'erp.ledger.queue_voucher',
      po_match: 'PO-9904',
      grn_match: 'GRN-3118',
      status: 'queued_for_signoff',
    },
  },
  {
    id: 'audit',
    label: 'Audit Log',
    sub: 'Immutable Trace',
    icon: FileText,
    latency: '12 ms',
    policy: 'Signed SHA-256 chain · Retained per policy',
    payload: {
      audit_id: 'aud_8f41c2',
      actor: 'agent:finance_ap_autopilot',
      approver: 'role:finance_controller',
      immutable: true,
    },
  },
];

export default function AgentOrchestrationDiagram() {
  const [selectedId, setSelectedId] = useState('router');
  const [copied, setCopied] = useState(false);
  const active = NODES.find((n) => n.id === selectedId) || NODES[0];
  const jsonText = JSON.stringify(active.payload, null, 2);

  const copyPayload = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      toast.success('Trace JSON copied');
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('Clipboard unavailable');
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
      <Card className="xl:col-span-8 p-6 sm:p-8 overflow-x-auto bg-[#08090C] text-[#F5F5F7] border-white/10">
        <div className="flex items-center justify-between mb-6 font-mono text-xs text-[#9CA3AF]">
          <span>agentos / orchestration.flow</span>
          <Badge variant="live">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            Live Trace
          </Badge>
        </div>

        <div className="relative flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 min-w-[260px]">
          {NODES.map((node, idx) => {
            const Icon = node.icon;
            const isSelected = node.id === selectedId;
            return (
              <div key={node.id} className="flex flex-col lg:flex-row items-center flex-1 gap-3">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedId(node.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-[#171A23] border-[#2D4EFF] shadow-[0_0_0_1px_rgba(45,78,255,0.4)]'
                      : 'bg-[#12141A] border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#2D4EFF]/15 text-[#7C93FF] flex items-center justify-center mb-3">
                    <Icon size={17} strokeWidth={1.7} />
                  </div>
                  <p className="font-display font-bold text-[13.5px] text-white">{node.label}</p>
                  <p className="text-[11.5px] text-[#9CA3AF] mt-0.5">{node.sub}</p>
                  <p className="font-mono text-[10.5px] text-[#10B981] mt-2">{node.latency}</p>
                </motion.button>

                {idx < NODES.length - 1 && (
                  <svg
                    className="hidden lg:block w-8 h-4 shrink-0 text-[#2D4EFF]"
                    viewBox="0 0 32 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="8"
                      x2="32"
                      y2="8"
                      stroke="currentColor"
                      strokeOpacity="0.28"
                      strokeWidth="1.5"
                    />
                    <line
                      x1="0"
                      y1="8"
                      x2="32"
                      y2="8"
                      stroke="#2D4EFF"
                      strokeWidth="2"
                      strokeDasharray="6 10"
                      className="animate-beam"
                    />
                  </svg>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs font-mono text-[#9CA3AF]">
          Click any node to inspect its policy rules, latency, and live JSON payload.
        </p>
      </Card>

      <Card className="xl:col-span-4 p-6 flex flex-col">
        <div className="flex items-center justify-between gap-2 pb-4 border-b border-border">
          <div>
            <Badge variant="primary">Node Inspector</Badge>
            <h3 className="font-display font-bold text-lg mt-2">{active.label}</h3>
          </div>
          <span className="font-mono text-xs text-[#10B981] font-semibold">{active.latency}</span>
        </div>

        <div className="mt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground mb-1">
            Policy &amp; Guardrails
          </p>
          <p className="text-sm text-foreground">{active.policy}</p>
        </div>

        <div className="mt-5 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
              JSON Trace
            </span>
            <button
              type="button"
              onClick={copyPayload}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-border text-[11px] font-mono hover:border-[#2D4EFF]/40 transition-colors"
            >
              {copied ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="flex-1 p-4 rounded-xl bg-[#08090C] text-[#E5E7EB] font-mono text-[12px] leading-relaxed overflow-x-auto">
            {jsonText}
          </pre>
        </div>
      </Card>
    </div>
  );
}
