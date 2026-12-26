import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ErpSyncDiagram from '@/components/diagrams/ErpSyncDiagram';
import { ErpWorkspaceVisual } from '@/components/visuals/ProductVisuals';

const MODULES = {
  finance: {
    label: 'Finance & AP',
    summary: 'Multi-entity ledger, automated 3-way invoice matching, GST/tax compliance, and CFO approval queues.',
    rows: [
      ['INV-4821', 'PO-9904', '0.3% variance', 'Awaiting CFO'],
      ['INV-4822', 'PO-9910', 'Exact match', 'Approved'],
      ['INV-4825', 'PO-9918', '4.1% flagged', 'Review Required'],
    ],
  },
  procurement: {
    label: 'Procurement',
    summary: 'Automated vendor RFQ comparisons, lead-time scoring, and draft purchase-order routing.',
    rows: [
      ['RFQ-312', 'SKU-402', '3 bids scored', 'Draft PO Ready'],
      ['RFQ-314', 'SKU-118', '8.2% savings', 'Approved'],
      ['RFQ-315', 'SKU-809', 'Vendor SLA ok', 'Pending Buyer'],
    ],
  },
  inventory: {
    label: 'Inventory & WMS',
    summary: 'Rolling demand forecasting, safety-stock watchdogs, BOM costing, and inter-warehouse transfers.',
    rows: [
      ['Plant North', 'SKU-402', '12 days cover', 'Transfer Proposed'],
      ['Plant West', 'SKU-224', '38 days cover', 'Healthy'],
      ['Hub South', 'SKU-715', '9 days cover', 'Reorder Queued'],
    ],
  },
  hr: {
    label: 'HR & Jinvexa',
    summary: 'Role-based onboarding, policy checklists, payroll readiness, and automated Jinvexa course assignment.',
    rows: [
      ['Ops Analyst', 'Cohort Q1', '4 Jinvexa courses', 'Scheduled'],
      ['Finance Exec', 'Compliance', '3 Jinvexa courses', 'In Progress'],
      ['Warehouse Lead', 'Safety SOP', '6 Jinvexa courses', 'Completed'],
    ],
  },
};

export default function ErpPage() {
  return (
    <main className="pt-24 pb-24 px-6 bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb items={[{ label: 'ERP Core' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          <div className="lg:col-span-6">
            <Badge variant="primary">Echelon ERP Core</Badge>
            <h1 className="mt-4 font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.035em]">
              Modular AI-native ERP with zero-downtime connectors.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              Run Finance, Procurement, Inventory, and HR on one audited ledger—or bridge directly into your existing SAP, Oracle, NetSuite, or Tally stack.
            </p>
          </div>
          <div className="lg:col-span-6">
            <ErpWorkspaceVisual />
          </div>
        </div>

        <Tabs defaultValue="finance" className="mb-14">
          <TabsList className="flex-wrap">
            {Object.entries(MODULES).map(([k, m]) => (
              <TabsTrigger key={k} value={k}>{m.label}</TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(MODULES).map(([k, m]) => (
            <TabsContent key={k} value={k}>
              <Card className="p-6 sm:p-8">
                <p className="text-muted-foreground text-sm mb-6">{m.summary}</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.06em] text-muted-foreground">
                        <th className="py-3 pr-4">Reference</th>
                        <th className="py-3 pr-4">Scope</th>
                        <th className="py-3 pr-4">Agent Check</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {m.rows.map((r) => (
                        <tr key={r[0]}>
                          <td className="py-3.5 pr-4 font-mono text-xs font-semibold">{r[0]}</td>
                          <td className="py-3.5 pr-4">{r[1]}</td>
                          <td className="py-3.5 pr-4 text-muted-foreground">{r[2]}</td>
                          <td className="py-3.5">
                            <Badge variant={r[3].includes('Approved') || r[3].includes('Completed') || r[3].includes('Healthy') ? 'live' : 'primary'}>
                              {r[3]}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        <ErpSyncDiagram />

        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/contact?product=erp_core">
            <Button variant="primary" size="lg">
              Request ERP Walkthrough <ArrowRight size={16} />
            </Button>
          </Link>
          <Link to="/pricing">
            <Button variant="outline" size="lg">Calculate ROI</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
