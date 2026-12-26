import { motion } from 'framer-motion';
import { Cloud, KeyRound, ShieldCheck, UserCheck } from 'lucide-react';
import { TRUST_PILLARS } from '../data/platformData.js';

const ICONS = {
  isolation: ShieldCheck,
  hitl: UserCheck,
  deployment: Cloud,
  audit: KeyRound,
};

export default function TrustSection() {
  return (
    <section className="py-20 md:py-24 bg-[#F5F5F7] dark:bg-[#11131A] hairline-t">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
            Security &amp; Governance
          </span>
          <h2 className="mt-2.5 font-display font-bold text-[2rem] sm:text-[2.5rem] leading-[1.1] text-[#111216] dark:text-[#F5F5F7]">
            Enterprise trust engineered in from day one.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRUST_PILLARS.map((item, idx) => {
            const Icon = ICONS[item.id] || ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-[22px] p-6 border border-[#E5E5EA] dark:border-white/10 bg-white dark:bg-[#11131A]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center mb-4">
                  <Icon size={18} strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-[17px] text-[#111216] dark:text-[#F5F5F7]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5C606B] dark:text-[#9CA3AF]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
