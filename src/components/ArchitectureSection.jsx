import { motion } from 'framer-motion';

const LAYERS = [
  {
    num: '01',
    name: 'Experience Layer',
    desc: 'Modular ERP applications, executive dashboards, embedded copilots, and customer/vendor portals.',
    chips: ['ERP Core UI', 'Copilots', 'Admin Workspaces'],
  },
  {
    num: '02',
    name: 'Agentic Intelligence Layer',
    desc: 'Multi-agent orchestrator, tenant-scoped memory, hybrid RAG, deterministic policy guardrails, and approval gates.',
    chips: ['AgentOS', 'Hybrid RAG', 'Guardrails'],
  },
  {
    num: '03',
    name: 'Automation & Integration Bus',
    desc: 'Event-driven pipelines connecting SAP, Oracle, NetSuite, SQL, webhooks, email, and background job queues.',
    chips: ['SAP / Oracle', 'REST & GraphQL', 'Event Queues'],
  },
  {
    num: '04',
    name: 'Security & Governance Core',
    desc: 'Strict RBAC, encrypted secrets management, immutable audit trails, and optional private VPC or on-prem isolation.',
    chips: ['RBAC & SSO', 'Audit Logs', 'Private VPC'],
  },
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="py-24 md:py-32 bg-white dark:bg-[#08090C] hairline-t">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
            System Architecture
          </span>
          <h2 className="mt-2.5 font-display font-bold text-[2.1rem] sm:text-[2.75rem] leading-[1.1] text-[#111216] dark:text-[#F5F5F7]">
            Four clean layers. Zero uncontrolled writes.
          </h2>
          <p className="mt-4 text-[16px] text-[#5C606B] dark:text-[#9CA3AF]">
            Raw language models never touch production ledgers directly. Every decision passes through typed tools, schema checks, and audit governance.
          </p>
        </div>

        <div className="space-y-4">
          {LAYERS.map((layer, idx) => (
            <motion.div
              key={layer.num}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-[22px] p-6 md:p-7 border border-[#E5E5EA] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#11131A] grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center"
            >
              <div className="lg:col-span-4 flex items-center gap-4">
                <span className="font-mono text-[12px] font-semibold px-3 py-1.5 rounded-full bg-[#2D4EFF]/10 text-[#2D4EFF]">
                  LAYER {layer.num}
                </span>
                <h3 className="font-display font-bold text-[19px] text-[#111216] dark:text-[#F5F5F7]">
                  {layer.name}
                </h3>
              </div>
              <p className="lg:col-span-5 text-[14.5px] leading-relaxed text-[#5C606B] dark:text-[#9CA3AF]">
                {layer.desc}
              </p>
              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-2">
                {layer.chips.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1 rounded-full text-[11.5px] font-mono bg-white dark:bg-[#08090C] border border-[#E5E5EA] dark:border-white/10 text-[#5C606B] dark:text-[#9CA3AF]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
