import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../data/platformData.js';

export default function PricingSection({ onSelectTier }) {
  return (
    <section id="pricing" className="py-16 md:py-28 bg-white dark:bg-[#08090C] hairline-t">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-14">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
            Engagement Models
          </span>
          <h2 className="mt-2.5 font-display font-bold text-[1.9rem] sm:text-[2.75rem] leading-[1.1] text-[#111216] dark:text-[#F5F5F7]">
            Start with one workflow. Scale across the enterprise.
          </h2>
          <p className="mt-3.5 sm:mt-4 text-[15px] sm:text-[16px] text-[#5C606B] dark:text-[#9CA3AF]">
            Flexible rollout across managed cloud, private VPC, or dedicated on-premise infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={`rounded-[24px] sm:rounded-[26px] p-6 sm:p-8 border flex flex-col ${
                tier.featured
                  ? 'bg-[#08090C] dark:bg-[#11131A] text-[#F5F5F7] border-[#2D4EFF]/60 shadow-lift dark:shadow-dark'
                  : 'bg-[#F5F5F7] dark:bg-[#11131A]/60 text-[#111216] dark:text-[#F5F5F7] border-[#E5E5EA] dark:border-white/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-display font-bold text-[20px]">{tier.name}</span>
                {tier.featured && (
                  <span className="px-2.5 py-1 rounded-full bg-[#2D4EFF] text-white text-[11px] font-semibold">
                    Recommended
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="font-display font-bold text-[34px] tracking-[-0.03em]">{tier.price}</span>
                <span className={`text-[13px] ${tier.featured ? 'text-[#9CA3AF]' : 'text-[#5C606B] dark:text-[#9CA3AF]'}`}>
                  / {tier.period}
                </span>
              </div>

              <p className={`text-[14.5px] mb-7 ${tier.featured ? 'text-[#9CA3AF]' : 'text-[#5C606B] dark:text-[#9CA3AF]'}`}>
                {tier.tagline}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-[14px]">
                    <Check size={16} strokeWidth={2.2} className="text-[#10B981] mt-0.5 shrink-0" />
                    <span className={tier.featured ? 'text-[#E5E7EB]' : 'text-[#374151] dark:text-[#D1D5DB]'}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onSelectTier(tier.trackValue)}
                className={`w-full py-3 rounded-full text-[14px] font-semibold transition-colors ${
                  tier.featured
                    ? 'bg-[#2D4EFF] hover:bg-[#1E3CE0] text-white'
                    : 'bg-[#111216] dark:bg-[#F5F5F7] text-white dark:text-[#111216] hover:bg-[#2D4EFF] dark:hover:bg-[#2D4EFF] dark:hover:text-white'
                }`}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
