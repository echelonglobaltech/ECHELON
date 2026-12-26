import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';

export default function ProductShowcase() {
  return (
    <div>
      {/* ═══ JINVEXA LEARNING CLOUD — FULL-BLEED OBSIDIAN ═══ */}
      <section id="jinvexa" className="bg-[#000000] text-[#F4F5F8] py-20 md:py-28 border-t border-white/[0.06] overflow-hidden">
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
            <h2 className="mt-3 font-display font-bold text-[2.4rem] sm:text-[3.1rem] leading-[1.06] tracking-[-0.035em]">
              Jinvexa Learning Cloud
            </h2>
            <p className="mt-4 text-[16.5px] leading-[1.65] text-[#A7AFBE]">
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
              <Link to="/jinvexa" className="text-[14px] font-semibold text-[#F4F5F8] hover:text-[#7C93FF] inline-flex items-center gap-1 transition-colors">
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
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <img
              src="/images/jinvexa-slab.png"
              alt="Jinvexa layered smoked glass sheets representing structured knowledge"
              className="w-full h-auto max-h-[460px] object-contain mx-auto select-none"
            />
          </motion.div>
        </div>
      </section>

      {/* ═══ TWO-UP FULL-BLEED STUDIO SHOWCASE: ERP CORE & AGENTOS ═══ */}
      <section className="p-3 bg-[#FFFFFF] dark:bg-[#08090C]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {/* ERP Core — seamless edge-to-edge full-bleed with dark-mode tone match */}
          <div className="relative h-[560px] sm:h-[600px] overflow-hidden bg-[#d4d8d9] dark:bg-[#11131A] rounded-2xl border border-black/[0.05] dark:border-white/[0.08]">
            <img
              src="/images/erp-blocks.png"
              alt="Precision aluminum and glass blocks representing Echelon ERP Core"
              className="absolute inset-0 w-full h-full object-cover object-[50%_72%] dark:brightness-[0.42] dark:contrast-[1.08] select-none transition-all duration-300"
            />
            <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#d8dbdd]/95 via-[#d8dbdd]/75 to-transparent dark:from-[#08090C]/95 dark:via-[#08090C]/75 pointer-events-none" />
            <div className="relative z-10 p-10 sm:p-12 text-[#17171A] dark:text-[#F4F5F8] max-w-md">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold">
                AI-Native ERP
              </p>
              <h2 className="mt-2 font-display font-bold text-[34px] sm:text-[42px] leading-[1.06] tracking-[-0.035em]">
                ERP Core
              </h2>
              <p className="mt-2 text-[16px] text-[#17171A]/80 dark:text-[#A7AFBE] leading-relaxed">
                Finance, Procurement, Inventory, and HRMS unified on one calm, audited ledger with zero-downtime connectors.
              </p>
              <div className="mt-5 flex items-center gap-5">
                <Link to="/erp" className="text-[14px] font-semibold text-[#17171A] dark:text-white hover:text-[#2D4EFF] inline-flex items-center gap-1 transition-colors">
                  Explore ERP <ArrowUpRight size={15} />
                </Link>
                <Link to="/pricing" className="text-[14px] font-medium text-[#17171A]/75 dark:text-[#A7AFBE] hover:text-[#17171A] dark:hover:text-white inline-flex items-center gap-1 transition-colors">
                  ROI Calculator <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* AgentOS — seamless edge-to-edge full-bleed with bottom edge dissolve */}
          <div className="relative h-[560px] sm:h-[600px] overflow-hidden bg-[#08090C] rounded-2xl border border-white/[0.08]">
            <img
              src="/images/agentos-sphere.png"
              alt="Precision dark titanium sphere representing Echelon AgentOS"
              className="absolute inset-0 w-full h-full object-cover object-[50%_62%] select-none"
            />
            <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#08090C]/95 via-[#08090C]/75 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#08090C] to-transparent pointer-events-none" />
            <div className="relative z-10 p-10 sm:p-12 text-[#F4F5F8] max-w-md">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#7C93FF] font-semibold">
                Orchestration Runtime
              </p>
              <h2 className="mt-2 font-display font-bold text-[34px] sm:text-[42px] leading-[1.06] tracking-[-0.035em]">
                AgentOS
              </h2>
              <p className="mt-2 text-[16px] text-[#A7AFBE] leading-relaxed">
                Multi-agent execution with typed ERP tools, deterministic policy guardrails, human approvals, and immutable traces.
              </p>
              <div className="mt-5 flex items-center gap-5">
                <Link to="/platform" className="text-[14px] font-semibold text-white hover:text-[#7C93FF] inline-flex items-center gap-1 transition-colors">
                  Explore AgentOS <ArrowUpRight size={15} />
                </Link>
                <Link to="/automations" className="text-[14px] font-medium text-[#A7AFBE] hover:text-white inline-flex items-center gap-1 transition-colors">
                  Automations <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
