export const HERO_SCENARIOS = [
  {
    id: 'invoice',
    label: 'Invoice Reconciliation',
    runId: 'run_8492',
    agent: 'Finance & AP Autopilot',
    prompt: 'Reconcile INV-4821 against PO-9904, validate GST code, and queue ledger voucher.',
    steps: [
      { title: 'Parsed invoice PDF & tax lines', tool: 'erp.docs.extract_invoice', ms: '142 ms' },
      { title: '3-way matched PO-9904 & GRN-3118', tool: 'erp.procure.match_three_way', ms: '118 ms' },
      { title: 'Policy check passed (0.3% variance)', tool: 'guard.finance_matrix_v2', ms: '44 ms' },
      { title: 'Draft voucher queued for CFO sign-off', tool: 'ledger.voucher.queue', ms: '76 ms' },
    ],
    total: '380 ms',
    outcome: 'Approved for posting queue · Audit ID ecl_8f41c2',
  },
  {
    id: 'po',
    label: 'PO Approval',
    runId: 'run_8507',
    agent: 'Procurement AI',
    prompt: 'Compare 3 vendor bids for SKU-402 restock (1,200 units) and route optimal PO draft.',
    steps: [
      { title: 'Loaded vendor history & SLA scores', tool: 'erp.vendor.scorecards', ms: '96 ms' },
      { title: 'Detected 8.2% landed-cost advantage', tool: 'agent.bid_optimizer', ms: '162 ms' },
      { title: 'Budget threshold check passed', tool: 'guard.capex_opex_policy', ms: '38 ms' },
      { title: 'Draft PO-10412 sent to buyer queue', tool: 'erp.procure.create_draft_po', ms: '84 ms' },
    ],
    total: '380 ms',
    outcome: 'Recommended VND-118 · Estimated savings 8.2%',
  },
  {
    id: 'inventory',
    label: 'Inventory Forecast',
    runId: 'run_8519',
    agent: 'Supply Chain Watch',
    prompt: 'Scan rolling 45-day demand across 4 warehouses and flag imminent stockout risks.',
    steps: [
      { title: 'Aggregated ERP ledger & dispatch velocity', tool: 'erp.inventory.snapshot', ms: '128 ms' },
      { title: 'Flagged 2 SKUs below safety buffer', tool: 'ml.demand_forecast_v3', ms: '174 ms' },
      { title: 'Checked supplier lead-time constraints', tool: 'erp.vendor.lead_times', ms: '62 ms' },
      { title: 'Scheduled inter-warehouse transfer plan', tool: 'ops.transfer.propose', ms: '91 ms' },
    ],
    total: '455 ms',
    outcome: '2 transfer proposals ready · Zero stockouts predicted',
  },
];

export const METRICS = [
  { value: '94%', label: 'Autonomous Resolution', sub: 'Routine back-office exceptions handled with zero re-keying' },
  { value: '< 180ms', label: 'Policy Latency', sub: 'Deterministic guardrails checked before every ERP tool call' },
  { value: 'SOC 2', label: 'Ready Architecture', sub: 'Tenant isolation, RBAC, vault secrets, and immutable audit logs' },
  { value: 'Zero', label: 'Downtime ERP Sync', sub: 'Bi-directional adapters for legacy SQL, REST, and modern suites' },
];

export const FLAGSHIP_PILLARS = [
  {
    id: 'agentos',
    tag: 'Flagship Runtime',
    title: 'Echelon AgentOS',
    subtitle: 'Orchestrate specialized AI agents with enterprise restraint.',
    description:
      'Build, supervise, and deploy multi-agent teams that plan tasks, call typed ERP tools, preserve tenant-isolated memory, and pause cleanly for human approval on high-impact actions.',
    highlights: [
      'Deterministic state-machine orchestration with retries and fallbacks',
      'Model-agnostic routing across hosted or private open-weight models',
      'Replayable execution traces with per-step latency and cost telemetry',
    ],
    theme: 'dark',
    visual: {
      header: 'agentos / orchestrator.runtime',
      rows: [
        { k: 'Planner Agent', v: 'Active · 4 steps', ok: true },
        { k: 'Policy Verifier', v: 'Zero violations', ok: true },
        { k: 'Memory Scope', v: 'tenant_org_44 (isolated)', ok: true },
        { k: 'Approval Gate', v: 'CFO sign-off > $10,000', ok: true },
      ],
    },
  },
  {
    id: 'erp-core',
    tag: 'AI-Native ERP',
    title: 'Echelon ERP Core',
    subtitle: 'One unified ledger for finance, supply chain, and people.',
    description:
      'A modular, multi-tenant ERP platform engineered from day one for autonomous workflows—uniting multi-currency accounting, procurement, inventory, BOM, HRMS, and real-time analytics.',
    highlights: [
      'Multi-entity general ledger, AP/AR, and tax compliance workflows',
      'Warehouse, batch tracking, BOM costing, and vendor management',
      'Executive command dashboards with natural-language querying',
    ],
    theme: 'light',
    visual: {
      header: 'erp-core / unified.modules',
      rows: [
        { k: 'Finance & AP/AR', v: 'Synced · Live ledger', ok: true },
        { k: 'Procurement & RFQ', v: '18 active drafts', ok: true },
        { k: 'Inventory & WMS', v: '4 plants connected', ok: true },
        { k: 'HRMS & Payroll', v: 'RBAC enforced', ok: true },
      ],
    },
  },
  {
    id: 'automations',
    tag: 'Integration Bus',
    title: 'Automation Studio',
    subtitle: 'Connect legacy ERPs to autonomous pipelines in days.',
    description:
      'Wire event-driven workflows across SAP, Oracle, NetSuite, Tally, Odoo, email, Slack, and custom APIs—without brittle RPA scripts or downtime migrations.',
    highlights: [
      'Event queues, scheduled triggers, and idempotent webhook handlers',
      'Strict schema validation between AI outputs and SQL/ERP writes',
      'Instant rollback and dead-letter queues for failed external calls',
    ],
    theme: 'dark',
    visual: {
      header: 'automation / pipeline.bus',
      rows: [
        { k: 'Inbound Trigger', v: 'Webhook · email · cron', ok: true },
        { k: 'ERP Adapter', v: 'SAP / Oracle / REST', ok: true },
        { k: 'Validation Gate', v: 'JSON Schema strict', ok: true },
        { k: 'Retry Policy', v: 'Exp. backoff + DLQ', ok: true },
      ],
    },
  },
];

export const BENTO_PRODUCTS = [
  {
    id: 'finance-ap',
    title: 'Finance & AP Autopilot',
    category: 'Automations',
    span: 'lg:col-span-2',
    description:
      'End-to-end invoice OCR, 3-way PO matching, tax verification, anomaly flags, and CFO-ready voucher queues.',
    tags: ['3-Way Match', 'Tax Compliance', 'Audit Ready'],
  },
  {
    id: 'supply-chain',
    title: 'Supply Chain & Procurement AI',
    category: 'ERP Systems',
    span: 'lg:col-span-1',
    description:
      'Rolling demand forecasts, reorder triggers, vendor bid scoring, and delivery exception routing.',
    tags: ['Forecasting', 'RFQ Matrix'],
  },
  {
    id: 'enterprise-copilot',
    title: 'Enterprise Copilot & RAG',
    category: 'AI Agents',
    span: 'lg:col-span-1',
    description:
      'Permission-aware internal assistants grounded in your ERP data, SOPs, and contracts with inline citations.',
    tags: ['Hybrid RAG', 'RBAC'],
  },
  {
    id: 'digital-transform',
    title: 'Digital Transformation Engine',
    category: 'AI Products',
    span: 'lg:col-span-2',
    description:
      'Modernize legacy monoliths and manual spreadsheet operations with phased API bridges, clean data models, and autonomous co-pilots.',
    tags: ['Legacy Bridges', 'Zero Downtime', 'API Layer'],
  },
  {
    id: 'ops-triage',
    title: 'Ops & SLA Triage Agent',
    category: 'AI Agents',
    span: 'lg:col-span-1',
    description:
      'Classifies inbound tickets, retrieves past resolutions, drafts cited replies, and escalates P1 breaches automatically.',
    tags: ['SLA Routing', 'Root Cause'],
  },
  {
    id: 'jinvexa',
    title: 'Jinvexa Learning Cloud',
    category: 'AI Products',
    span: 'lg:col-span-2',
    description:
      'Our flagship AI-automated L&D platform converting internal SOPs and technical documents into structured multi-format courses, audio, and 1080p video lessons.',
    tags: ['Multi-Agent Studio', 'Multi-Tenant', '1080p Media'],
  },
];

export const AGENT_SIMULATIONS = {
  finance: {
    name: 'Finance & AP',
    blueprint: 'finance.ap_reconcile.v2',
    summary: 'Matches vendor invoice against PO/GRN, verifies tax rules, and queues draft voucher.',
    steps: [
      { stage: 'Trigger', title: 'Received INV-4821 PDF from supplier portal', tool: 'webhook.invoice.ingest', ms: 42 },
      { stage: 'Policy Check', title: 'Vendor whitelisted & tax ID checksum valid', tool: 'guard.vendor_kyc_v2', ms: 58 },
      { stage: 'ERP Tool Call', title: '3-way matched PO-9904 & GRN-3118 (0.3% delta)', tool: 'erp.procure.match_three_way', ms: 134 },
      { stage: 'Approval Gate', title: 'Amount > threshold; routed to Finance Controller', tool: 'workflow.queue_approval', ms: 48 },
      { stage: 'JSON Output', title: 'Structured voucher payload committed to queue', tool: 'ledger.voucher.draft', ms: 32 },
    ],
    payload: {
      agent: 'finance_ap_autopilot',
      invoice_id: 'INV-4821',
      po_ref: 'PO-9904',
      grn_ref: 'GRN-3118',
      variance_pct: 0.3,
      policy_status: 'passed',
      approval_required: true,
      queue_owner: 'finance_controller',
      status: 'awaiting_signoff',
    },
  },
  procurement: {
    name: 'Procurement',
    blueprint: 'supply.auto_rfq.v1',
    summary: 'Detects low stock, scores approved vendors, and drafts optimal purchase order.',
    steps: [
      { stage: 'Trigger', title: 'SKU-402 dipped below 14-day safety buffer', tool: 'erp.inventory.threshold_event', ms: 36 },
      { stage: 'Policy Check', title: 'Verified active master supply agreements', tool: 'guard.contract_active', ms: 51 },
      { stage: 'ERP Tool Call', title: 'Scored 3 supplier bids on price & lead time', tool: 'erp.vendor.compare_quotes', ms: 152 },
      { stage: 'Approval Gate', title: 'Draft PO routed to regional buyer', tool: 'workflow.buyer_review', ms: 44 },
      { stage: 'JSON Output', title: 'RFQ summary & PO draft persisted', tool: 'erp.procure.save_draft', ms: 29 },
    ],
    payload: {
      agent: 'procurement_copilot',
      sku: 'SKU-402',
      reorder_qty: 1200,
      recommended_vendor: 'VND-118',
      lead_time_days: 6,
      estimated_savings_pct: 8.2,
      status: 'draft_po_ready',
    },
  },
  hr: {
    name: 'HR & Onboarding',
    blueprint: 'hr.employee_onboarding.v1',
    summary: 'Creates employee profile, assigns policy docs, and enrolls training cohorts.',
    steps: [
      { stage: 'Trigger', title: 'Signed offer accepted in ATS webhook', tool: 'webhook.ats.offer_signed', ms: 39 },
      { stage: 'Policy Check', title: 'Role permissions mapped to least-privilege RBAC', tool: 'guard.iam_role_matrix', ms: 47 },
      { stage: 'ERP Tool Call', title: 'Created HRMS record & Jinvexa learning cohort', tool: 'erp.hrms.provision_user', ms: 146 },
      { stage: 'Approval Gate', title: 'Manager notified for Day-1 equipment sign-off', tool: 'workflow.manager_confirm', ms: 34 },
      { stage: 'JSON Output', title: 'Onboarding checklist & schedule emitted', tool: 'ops.checklist.commit', ms: 27 },
    ],
    payload: {
      agent: 'hr_onboarding_agent',
      department: 'Operations',
      role_profile: 'analyst_standard',
      jinvexa_courses_assigned: 4,
      it_ticket: 'IT-2094',
      status: 'scheduled_for_day1',
    },
  },
  support: {
    name: 'Ops & SLA Triage',
    blueprint: 'ops.sla_triage.v2',
    summary: 'Classifies ticket urgency, retrieves grounded SOP fixes, and escalates P1 breaches.',
    steps: [
      { stage: 'Trigger', title: 'Inbound shipment delay ticket SUP-7712', tool: 'webhook.desk.ticket_created', ms: 31 },
      { stage: 'Policy Check', title: 'PII redacted prior to semantic retrieval', tool: 'guard.pii_redact_v1', ms: 28 },
      { stage: 'ERP Tool Call', title: 'Queried dispatch telemetry & SOP runbooks', tool: 'rag.knowledge.query_scoped', ms: 119 },
      { stage: 'Approval Gate', title: 'Escalated P1 context brief to logistics lead', tool: 'workflow.escalate_p1', ms: 42 },
      { stage: 'JSON Output', title: 'Cited draft reply & escalation record stored', tool: 'desk.ticket.update_meta', ms: 25 },
    ],
    payload: {
      agent: 'ops_sla_triage',
      ticket_id: 'SUP-7712',
      priority: 'P1',
      confidence: 0.94,
      sla_remaining_min: 42,
      citations: 2,
      status: 'escalated_with_context',
    },
  },
};

export const SOLUTIONS = [
  {
    industry: 'Manufacturing',
    before: 'Manual BOM spreadsheets & delayed supplier RFQs',
    after: 'Automated reorder signals, bid scoring, and plant-level visibility',
    outcome: '3× faster PO cycle time',
  },
  {
    industry: 'Retail & Distribution',
    before: 'Reactive stockouts across regional warehouses',
    after: 'Rolling demand forecasts with autonomous inter-warehouse transfers',
    outcome: 'Reduced excess inventory',
  },
  {
    industry: 'FinTech & BFSI',
    before: 'Error-prone manual invoice entry & month-end bottlenecks',
    after: '3-way matched AP pipelines with policy checks & audit logs',
    outcome: 'Zero blind ledger postings',
  },
  {
    industry: 'Logistics & Supply Chain',
    before: 'Delayed SLA triage across email threads and trackers',
    after: 'Instant exception detection, root-cause retrieval, and escalation',
    outcome: 'Real-time SLA protection',
  },
  {
    industry: 'Healthcare Operations',
    before: 'Fragmented procurement, vendor compliance & staff training',
    after: 'RBAC-isolated workflows, policy audits, and Jinvexa onboarding',
    outcome: 'Audit-ready documentation',
  },
  {
    industry: 'Enterprise Digital Ops',
    before: 'Disconnected legacy tools requiring repetitive manual syncing',
    after: 'Unified automation bus bridging SQL, ERPs, and AI agents',
    outcome: 'Phased zero-downtime rollout',
  },
];

export const PRICING_TIERS = [
  {
    id: 'pilot',
    name: 'Pilot / Department',
    trackValue: 'agent_os',
    tagline: 'Validate high-ROI automation in one department.',
    price: 'Custom',
    period: '2–4 week sprint',
    featured: false,
    cta: 'Start a Pilot',
    features: [
      'Up to 2 production AI agent workflows',
      'REST / webhook integration with existing ERP',
      'Human approval queue & immutable audit log',
      'Dedicated solutions engineering sprint',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Platform',
    trackValue: 'erp_core',
    tagline: 'Full modular ERP Core paired with autonomous agents.',
    price: 'Custom',
    period: 'annual platform',
    featured: true,
    cta: 'Book Enterprise Demo',
    features: [
      'Modular Finance, Procurement, Inventory & HRMS',
      'Unlimited AgentOS blueprints & copilot seats',
      'Role-based access control, SSO & encryption',
      'Priority SLA & continuous optimization',
    ],
  },
  {
    id: 'transformation',
    name: 'Custom Transformation',
    trackValue: 'enterprise',
    tagline: 'Private VPC or on-premise modernization at scale.',
    price: 'Custom',
    period: 'dedicated program',
    featured: false,
    cta: 'Discuss Architecture',
    features: [
      'Private VPC or full on-premise deployment',
      'Legacy ERP bridges & phased data migration',
      'Custom AI products & domain-tuned agents',
      'Dedicated architect & executive governance',
    ],
  },
];

export const FAQS = [
  {
    q: 'Can ECHELON integrate with SAP, Oracle, NetSuite, Tally, or Odoo?',
    a: 'Yes. Automation Studio connects via REST, GraphQL, SQL adapters, and event webhooks so you can deploy autonomous AI agents directly atop your existing ERP without replacing it overnight.',
  },
  {
    q: 'Do AI agents write directly into our production financial ledger?',
    a: 'Never without explicit policy authorization. High-impact actions—journal postings, purchase orders, vendor payouts—always pass through deterministic checks and human-in-the-loop approval queues with full audit IDs.',
  },
  {
    q: 'Where is our enterprise data hosted, and how is it protected?',
    a: 'Deploy on our isolated managed cloud, your own private VPC, or fully on-premise infrastructure. Every workspace enforces tenant isolation, RBAC, encrypted secrets management, and zero cross-tenant data sharing.',
  },
  {
    q: 'Can we bring our own LLM providers or self-hosted models?',
    a: 'Yes. Echelon AgentOS is model-agnostic, supporting primary/fallback routing across commercial APIs or private open-weight models for strict data-residency requirements.',
  },
  {
    q: 'How long does implementation take?',
    a: 'Focused agent pilots typically reach live staging in 2–4 weeks. Multi-module ERP deployments roll out in phased departmental sprints so teams realize measurable gains early with zero operational disruption.',
  },
];
