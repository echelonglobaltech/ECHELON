import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bot, Cpu, Layers, Receipt, ShieldCheck, Workflow } from 'lucide-react';
import { BENTO_PRODUCTS } from '../data/platformData.js';

const FILTERS = ['All', 'ERP Systems', 'AI Agents', 'AI Products', 'Automations'];

const ICONS = {
  'finance-ap': Receipt,
  'supply-chain': Layers,
  'enterprise-copilot': Bot,
  'digital-transform': Workflow,
  'ops-triage': ShieldCheck,
  jinvexa: Cpu,
};

export default function ProductBentoGrid() {
  const [active, setActive] = useState('All');
  const visible =
    active === 'All' ? BENTO_PRODUCTS : BENTO_PRODUCTS.filter((p) => p.category === active);

  return (
    <section id="products" className="py-24 md:py-32 bg-white dark:bg-[#0C0D10] hairline-t">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
              Complete Suite
            </span>
            <h2 className="mt-2.5 font-display font-bold text-[2.1rem] sm:text-[2.75rem] leading-[1.1] text-[#111216] dark:text-[#F5F5F7]">
              Specialized products built on one shared core.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter ECHELON products">
            {FILTERS.map((cat) => {
              const isActive = cat === active;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(cat)}
                  className={`px-4 py-2 rounded-full text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-[#111216] dark:bg-[#F5F5F7] text-white dark:text-[#111216]'
                      : 'border border-[#E5E5EA] dark:border-white/15 text-[#5C606B] dark:text-[#9CA3AF] hover:border-[#2D4EFF]/40'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((item) => {
            const Icon = ICONS[item.id] || Layers;
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`${active === 'All' ? item.span : ''} group rounded-[24px] p-7 border transition-all flex flex-col ${
                  item.live
                    ? 'border-[#2D4EFF]/40 bg-[#F5F5F7] dark:bg-[#11131A] shadow-soft'
                    : 'border-[#E5E5EA] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#11131A] hover:border-[#2D4EFF]/45'
                }`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-white dark:bg-[#0C0D10] border border-[#E5E5EA] dark:border-white/10 flex items-center justify-center text-[#2D4EFF]">
                    <Icon size={20} strokeWidth={1.6} />
                  </div>
                  <div className="flex items-center gap-2">
                    {item.live && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#10B981]/10 text-[#059669] dark:text-[#10B981] font-mono text-[10.5px] font-semibold border border-[#10B981]/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                        LIVE
                      </span>
                    )}
                    <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-[#5C606B] dark:text-[#9CA3AF]">
                      {item.category}
                    </span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-[21px] text-[#111216] dark:text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#5C606B] dark:text-[#9CA3AF] flex-1">
                  {item.description}
                </p>

                <div className="mt-6 pt-5 hairline-t flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-[11.5px] font-medium bg-white dark:bg-[#0C0D10] border border-[#E5E5EA] dark:border-white/10 text-[#5C606B] dark:text-[#9CA3AF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#2D4EFF] hover:underline"
                    >
                      {item.ctaLabel || 'Open'}
                      <ArrowUpRight size={14} strokeWidth={2} />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111216] dark:text-[#F5F5F7] group-hover:text-[#2D4EFF] transition-colors"
                    >
                      Learn more
                      <ArrowUpRight size={14} strokeWidth={1.8} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
