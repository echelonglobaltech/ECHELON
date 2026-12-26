import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';
import {
  AgentOsFlowVisual,
  ErpWorkspaceVisual,
  JinvexaProductVisual,
} from '@/components/visuals/ProductVisuals';

export default function ProductShowcase() {
  return (
    <div>
      {/* ═══ JINVEXA LEARNING CLOUD — FLAGSHIP LIVE PRODUCT ═══ */}
      <section
        id="jinvexa"
        className="bg-[#08090C] text-[#F4F5F8] py-20 md:py-28 border-y border-white/[0.08]"
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#7C93FF] font-semibold">
              Live in Production
            </p>
            <h2 className="mt-3 font-display font-bold text-[2.3rem] sm:text-[3rem] leading-[1.06] tracking-[-0.035em]">
              Jinvexa Learning Cloud
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#A7AFBE]">
              Any document becomes a structured course. Automated Text, Andrew &amp; Ava voice narration, 1080p 30fps animated video, assessments, and a grounded AI tutor.
            </p>

            <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#E5E7EB]">
              {[
                'Multi-tenant org workspaces with custom branding',
                'Balanced Text, Audio, and 1080p animated video',
                'Scheduled YouTube series & quality audit pipeline',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check size={16} className="text-[#10B981] mt-1 shrink-0" strokeWidth={2.2} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={JINVEXA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#2D4EFF] hover:bg-[#1E3CE0] text-white text-[14px] font-semibold transition-colors"
              >
                Launch Jinvexa <ArrowUpRight size={15} />
              </a>
              <Link
                to="/jinvexa"
                className="text-[14px] font-semibold text-[#F4F5F8] hover:text-[#7C93FF] inline-flex items-center gap-1 transition-colors"
              >
                Product overview <ArrowUpRight size={15} />
              </Link>
              <a
                href={JINVEXA_YT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13.5px] text-[#A7AFBE] hover:text-white inline-flex items-center gap-1 transition-colors"
              >
                @jinvexa-edu <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <JinvexaProductVisual />
          </motion.div>
        </div>
      </section>

      {/* ═══ TWO-UP MATCHED PRODUCT SHOWCASE: ERP CORE & AGENTOS ═══ */}
      <section className="py-20 md:py-24 bg-[#FFFFFF] dark:bg-[#08090C]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ERP Core */}
          <div className="rounded-[26px] border border-[#E5E5EA] dark:border-white/[0.1] bg-[#F5F5F7] dark:bg-[#11131A] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold">
                AI-Native ERP
              </p>
              <h2 className="mt-2 font-display font-bold text-[32px] sm:text-[38px] leading-[1.08] tracking-[-0.035em] text-[#17171A] dark:text-[#F4F5F8]">
                ERP Core
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[#66666E] dark:text-[#A7AFBE] leading-relaxed">
                Finance, Procurement, Inventory, and HRMS unified on one calm, audited ledger with zero-downtime connectors.
              </p>
              <div className="mt-5 flex items-center gap-5">
                <Link
                  to="/erp"
                  className="text-[14px] font-semibold text-[#17171A] dark:text-white hover:text-[#2D4EFF] inline-flex items-center gap-1 transition-colors"
                >
                  Explore ERP <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/pricing"
                  className="text-[14px] font-medium text-[#66666E] dark:text-[#A7AFBE] hover:text-[#17171A] dark:hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  ROI Calculator <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
            <ErpWorkspaceVisual />
          </div>

          {/* AgentOS */}
          <div className="rounded-[26px] border border-[#E5E5EA] dark:border-white/[0.1] bg-[#F5F5F7] dark:bg-[#11131A] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold">
                Orchestration Runtime
              </p>
              <h2 className="mt-2 font-display font-bold text-[32px] sm:text-[38px] leading-[1.08] tracking-[-0.035em] text-[#17171A] dark:text-[#F4F5F8]">
                AgentOS
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[#66666E] dark:text-[#A7AFBE] leading-relaxed">
                Multi-agent execution with typed ERP tools, deterministic policy guardrails, human approvals, and immutable traces.
              </p>
              <div className="mt-5 flex items-center gap-5">
                <Link
                  to="/platform"
                  className="text-[14px] font-semibold text-[#17171A] dark:text-white hover:text-[#2D4EFF] inline-flex items-center gap-1 transition-colors"
                >
                  Explore AgentOS <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/automations"
                  className="text-[14px] font-medium text-[#66666E] dark:text-[#A7AFBE] hover:text-[#17171A] dark:hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  Automations <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
            <AgentOsFlowVisual />
          </div>
        </div>
      </section>
    </div>
  );
}
