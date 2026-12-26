import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/platformData.js';

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-24 md:py-32 bg-[#F5F5F7] dark:bg-[#11131A] hairline-t">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
            Questions
          </span>
          <h2 className="mt-2.5 font-display font-bold text-[2.1rem] sm:text-[2.6rem] leading-[1.1] text-[#111216] dark:text-[#F5F5F7]">
            Clarity before you commit.
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E5E5EA] dark:border-white/10 bg-white dark:bg-[#11131A] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left font-semibold text-[15.5px] text-[#111216] dark:text-[#F5F5F7]"
                >
                  <span>{item.q}</span>
                  <span
                    className={`w-7 h-7 rounded-full border border-[#E5E5EA] dark:border-white/15 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-45 text-[#2D4EFF] border-[#2D4EFF]/40' : 'text-[#5C606B] dark:text-[#9CA3AF]'
                    }`}
                  >
                    <Plus size={15} strokeWidth={2} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-[14.5px] leading-[1.7] text-[#5C606B] dark:text-[#9CA3AF]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
