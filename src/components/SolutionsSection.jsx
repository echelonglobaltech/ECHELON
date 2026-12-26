import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SOLUTIONS } from '../data/platformData.js';

export default function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 md:py-32 bg-[#F5F5F7] dark:bg-[#0E1016] hairline-t">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
            Industries &amp; Outcomes
          </span>
          <h2 className="mt-2.5 font-display font-bold text-[2.1rem] sm:text-[2.75rem] leading-[1.1] text-[#111216] dark:text-[#F5F5F7]">
            Built for real digital transformation.
          </h2>
          <p className="mt-4 text-[16px] text-[#5C606B] dark:text-[#9CA3AF]">
            Concrete before-to-after shifts across operations-heavy teams replacing fragile spreadsheets with audited automation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SOLUTIONS.map((sol, idx) => (
            <motion.div
              key={sol.industry}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="rounded-[22px] p-6 border border-[#E5E5EA] dark:border-white/10 bg-white dark:bg-[#11131A] flex flex-col"
            >
              <h3 className="font-display font-bold text-[19px] text-[#111216] dark:text-[#F5F5F7]">
                {sol.industry}
              </h3>

              <div className="mt-4 space-y-2.5 text-[13.5px] flex-1">
                <p className="text-[#5C606B] dark:text-[#9CA3AF] line-through decoration-[#5C606B]/40">
                  {sol.before}
                </p>
                <p className="flex items-start gap-2 text-[#111216] dark:text-[#F5F5F7] font-medium">
                  <ArrowRight size={15} className="text-[#2D4EFF] mt-0.5 shrink-0" />
                  <span>{sol.after}</span>
                </p>
              </div>

              <div className="mt-5 pt-4 hairline-t font-mono text-[12px] font-medium text-[#059669] dark:text-[#10B981]">
                {sol.outcome}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
