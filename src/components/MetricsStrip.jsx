import { motion } from 'framer-motion';
import { METRICS } from '../data/platformData.js';

export default function MetricsStrip() {
  return (
    <section className="hairline-t hairline-b bg-white dark:bg-[#08090C]">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {METRICS.map((m, idx) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="flex flex-col"
          >
            <span className="font-display font-bold text-[2.25rem] leading-none tracking-[-0.03em] tabular-nums text-[#111216] dark:text-[#F5F5F7]">
              {m.value}
            </span>
            <span className="mt-2.5 text-[14.5px] font-semibold text-[#111216] dark:text-[#F5F5F7]">
              {m.label}
            </span>
            <span className="mt-1 text-[13.5px] leading-relaxed text-[#5C606B] dark:text-[#9CA3AF]">
              {m.sub}
            </span>
          </motion.div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto px-6 pb-8 -mt-4">
        <p className="text-[12px] text-[#66666E] dark:text-[#9CA3AF]">
          †Figures marked with † reflect internal benchmark targets and simulated workflows, not audited third-party customer guarantees.
        </p>
      </div>
    </section>
  );
}
