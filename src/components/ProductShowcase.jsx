import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { FLAGSHIP_PILLARS } from '../data/platformData.js';

export default function ProductShowcase() {
  return (
    <div>
      {FLAGSHIP_PILLARS.map((pillar, idx) => {
        const isDarkBand = pillar.theme === 'dark';
        const reverse = idx % 2 === 1;

        return (
          <section
            key={pillar.id}
            id={pillar.id}
            className={`py-24 md:py-32 ${
              isDarkBand
                ? 'bg-[#090B10] text-[#F4F5F8] border-y border-white/[0.06]'
                : 'bg-[#F8F8F6] dark:bg-[#0E1118] text-[#111216] dark:text-[#F4F5F8]'
            }`}
          >
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}
              >
                <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
                  {pillar.tag}
                </span>
                <h2 className="mt-3 font-display font-bold text-[2.2rem] sm:text-[2.85rem] leading-[1.1] tracking-[-0.03em]">
                  {pillar.title}
                </h2>
                <p
                  className={`mt-3 text-[18px] font-medium ${
                    isDarkBand ? 'text-[#E5E7EB]' : 'text-[#111216] dark:text-[#E5E7EB]'
                  }`}
                >
                  {pillar.subtitle}
                </p>
                <p
                  className={`mt-4 text-[16px] leading-[1.65] ${
                    isDarkBand ? 'text-[#9CA3AF]' : 'text-[#5C606B] dark:text-[#9CA3AF]'
                  }`}
                >
                  {pillar.description}
                </p>

                <ul className="mt-7 space-y-3">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14.5px]">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#2D4EFF]/15 text-[#2D4EFF] flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={2.4} />
                      </span>
                      <span className={isDarkBand ? 'text-[#D1D5DB]' : 'text-[#374151] dark:text-[#D1D5DB]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  {pillar.liveUrl ? (
                    <a
                      href={pillar.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#2D4EFF] hover:bg-[#1E3CE0] text-white text-[14px] font-semibold transition-colors"
                    >
                      {pillar.liveLabel || 'Open Live Product'}
                      <ArrowUpRight size={16} strokeWidth={2} />
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className={`inline-flex items-center gap-1.5 text-[14.5px] font-semibold hover:text-[#2D4EFF] transition-colors ${
                        isDarkBand ? 'text-white' : 'text-[#111216] dark:text-white'
                      }`}
                    >
                      Schedule a walkthrough
                      <ArrowUpRight size={16} strokeWidth={1.8} />
                    </a>
                  )}

                  {pillar.secondaryUrl && (
                    <a
                      href={pillar.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 text-[14px] font-semibold hover:text-[#2D4EFF] transition-colors ${
                        isDarkBand ? 'text-[#D1D5DB]' : 'text-[#5C606B] dark:text-[#D1D5DB]'
                      }`}
                    >
                      {pillar.secondaryLabel}
                      <ArrowUpRight size={15} strokeWidth={1.8} />
                    </a>
                  )}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}
              >
                <div
                  className={`rounded-[24px] p-6 sm:p-8 border ${
                    isDarkBand
                      ? 'bg-[#14161B] border-white/10 shadow-dark'
                      : 'bg-white dark:bg-[#14161B] border-[#E6E8EC] dark:border-white/10 shadow-lift dark:shadow-dark'
                  }`}
                >
                  <div
                    className={`pb-4 mb-5 border-b flex items-center justify-between font-mono text-[12px] ${
                      isDarkBand
                        ? 'border-white/10 text-[#9CA3AF]'
                        : 'border-[#E6E8EC] dark:border-white/10 text-[#5C606B] dark:text-[#9CA3AF]'
                    }`}
                  >
                    <span>{pillar.visual.header}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#10B981]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      {pillar.visual.badge || 'Healthy'}
                    </span>
                  </div>

                  {pillar.visual.formatMix && (
                    <div className="mb-5">
                      <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                        {pillar.visual.formatMix.map((seg) => (
                          <div
                            key={seg.label}
                            className={seg.color}
                            style={{ width: `${seg.pct}%` }}
                            title={`${seg.label}: ${seg.pct}%`}
                          />
                        ))}
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] font-mono text-[#9CA3AF]">
                        {pillar.visual.formatMix.map((seg) => (
                          <span key={seg.label} className="inline-flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${seg.color}`} />
                            {seg.label} ({seg.pct}%)
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-3">
                    {pillar.visual.rows.map((row) => (
                      <div
                        key={row.k}
                        className={`flex items-center justify-between gap-4 px-4 py-3.5 rounded-2xl border ${
                          isDarkBand
                            ? 'bg-[#0C0D10]/70 border-white/10'
                            : 'bg-[#F8F8F6] dark:bg-[#0C0D10]/60 border-[#E6E8EC] dark:border-white/10'
                        }`}
                      >
                        <span className="text-[14px] font-medium">{row.k}</span>
                        <span className="font-mono text-[12px] text-[#2D4EFF] dark:text-[#7C93FF]">{row.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
