import { useState } from 'react';
import { ArrowLeftRight, Building2, Database, Layers, Server, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';

const LEGACY_SYSTEMS = ['SAP S/4HANA', 'Oracle NetSuite', 'Tally / Odoo', 'REST & Webhooks'];
const AGENTS = [
  { id: 'finance', name: 'Finance & AP Agent', desc: '3-way matching, GST checks, journal voucher drafts' },
  { id: 'procurement', name: 'Procurement Agent', desc: 'Vendor bid matrix, RFQ automation, PO routing' },
  { id: 'inventory', name: 'Inventory & WMS AI', desc: 'Rolling demand forecast & inter-warehouse transfers' },
  { id: 'hr', name: 'HR & Jinvexa Sync', desc: 'Role provisioning & automated onboarding cohorts' },
];

export default function ErpSyncDiagram() {
  const [activeAgent, setActiveAgent] = useState('finance');

  return (
    <Card className="p-6 sm:p-8 bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-border mb-7">
        <div>
          <Badge variant="primary">Bi-Directional Sync</Badge>
          <h3 className="font-display font-bold text-xl mt-2">
            Legacy Systems → Echelon Integration Bus → AI Agents
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#10B981]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
          Zero-Downtime Adapters
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-11 gap-5 items-center">
        {/* Legacy ERPs */}
        <div className="lg:col-span-3 space-y-2.5">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground mb-2 flex items-center gap-1.5">
            <Server size={12} /> Connected Sources
          </p>
          {LEGACY_SYSTEMS.map((sys) => (
            <div
              key={sys}
              className="px-4 py-3 rounded-xl border border-border bg-muted/40 text-sm font-medium flex items-center justify-between"
            >
              <span>{sys}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
            </div>
          ))}
        </div>

        {/* Center Beam */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <svg className="hidden lg:block w-full h-5 mb-2 text-[#2D4EFF]" viewBox="0 0 240 20" fill="none" aria-hidden="true">
            <line x1="0" y1="10" x2="240" y2="10" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <line x1="0" y1="10" x2="240" y2="10" stroke="#2D4EFF" strokeWidth="2.5" strokeDasharray="8 12" className="animate-beam" />
          </svg>

          <div className="w-full rounded-2xl border border-[#2D4EFF]/40 bg-[#08090C] text-[#F5F5F7] p-6 text-center shadow-dark">
            <div className="w-11 h-11 rounded-2xl bg-[#2D4EFF]/15 text-[#7C93FF] flex items-center justify-center mx-auto mb-3">
              <ArrowLeftRight size={20} strokeWidth={1.7} />
            </div>
            <p className="font-display font-bold text-lg">Echelon Integration Bus</p>
            <p className="text-xs text-[#9CA3AF] mt-1 font-mono">
              Schema Validation · Idempotency · Event Queues · DLQ
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5">
              {['OAuth2', 'RBAC', 'TLS 1.3', 'Audit ID'].map((tag) => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full text-[10.5px] font-mono bg-white/10 text-[#D1D5DB]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <svg className="hidden lg:block w-full h-5 mt-2 text-[#2D4EFF]" viewBox="0 0 240 20" fill="none" aria-hidden="true">
            <line x1="0" y1="10" x2="240" y2="10" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
            <line x1="0" y1="10" x2="240" y2="10" stroke="#10B981" strokeWidth="2.5" strokeDasharray="8 12" className="animate-beam" />
          </svg>
        </div>

        {/* AI Agents */}
        <div className="lg:col-span-3 space-y-2.5">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted-foreground mb-2 flex items-center gap-1.5">
            <Layers size={12} /> Autonomous Agents
          </p>
          {AGENTS.map((a) => {
            const active = activeAgent === a.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setActiveAgent(a.id)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${
                  active
                    ? 'border-[#2D4EFF] bg-[#2D4EFF]/10'
                    : 'border-border bg-muted/40 hover:border-[#2D4EFF]/40'
                }`}
              >
                <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                  {a.id === 'finance' && <Building2 size={13} className="text-[#2D4EFF]" />}
                  {a.id === 'inventory' && <Database size={13} className="text-[#2D4EFF]" />}
                  {a.id === 'hr' && <Users size={13} className="text-[#2D4EFF]" />}
                  {a.name}
                </p>
                <p className="text-[11.5px] text-muted-foreground mt-0.5">{a.desc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
