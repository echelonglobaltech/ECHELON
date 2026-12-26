import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { HERO_SCENARIOS, JINVEXA_URL } from '../data/platformData.js';

export default function Hero() {
  const [activeId, setActiveId] = useState(HERO_SCENARIOS[0].id);
  const scenario = HERO_SCENARIOS.find((s) => s.id === activeId) || HERO_SCENARIOS[0];

  return (
    <section id="platform" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden arch-grid-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.a
            href={JINVEXA_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#14161B] border border-[#E6E8EC] dark:border-white/10 text-[12.5px] font-medium text-[#111216] dark:text-[#F5F5F7] hover:border-[#2D4EFF]/50 shadow-sm mb-7 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span>Live in Production:</span>
            <span className="font-semibold text-[#2D4EFF]">Jinvexa Learning Cloud</span>
            <ArrowUpRight size={13} className="text-[#2D4EFF]" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-[2.6rem] sm:text-[3.6rem] md:text-[4.4rem] leading-[1.06] tracking-[-0.035em] text-[#111216] dark:text-[#F5F5F7]"
          >
            The AI Platform Behind Modern ERP &amp; Autonomous Operations.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-[17px] sm:text-[19px] leading-[1.6] text-[#5C606B] dark:text-[#9CA3AF] max-w-2xl mx-auto"
          >
            ECHELON builds AI-native ERP applications, autonomous AI agents, workflow automations, and <span className="text-[#111216] dark:text-[#F5F5F7] font-medium">Jinvexa</span>—our flagship AI learning platform live in production.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <a
              href={JINVEXA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2D4EFF] hover:bg-[#1E3CE0] text-white text-[15px] font-semibold transition-all shadow-soft"
            >
              Launch Jinvexa
              <ArrowUpRight size={16} strokeWidth={2} />
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111216] dark:bg-[#F5F5F7] text-white dark:text-[#111216] text-[15px] font-semibold hover:opacity-90 transition-all"
            >
              Book a Live Demo
              <ArrowRight size={16} strokeWidth={1.8} />
            </a>
          </motion.div>
        </div>

        {/* Interactive Hero Stage */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 md:mt-16 max-w-5xl mx-auto rounded-[26px] border border-[#E6E8EC] dark:border-white/10 bg-white dark:bg-[#14161B] shadow-lift dark:shadow-dark overflow-hidden"
        >
          <div className="px-5 py-3.5 hairline-b flex flex-wrap items-center justify-between gap-3 bg-[#F8F8F6]/70 dark:bg-[#0C0D10]/60">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E8EC] dark:bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E8EC] dark:bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E6E8EC] dark:bg-white/20" />
              <span className="ml-2 font-mono text-[11.5px] text-[#5C606B] dark:text-[#9CA3AF]">
                echelon.workspace / {scenario.runId}
              </span>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {HERO_SCENARIOS.map((item) => {
                const active = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-colors ${
                      active
                        ? 'bg-[#2D4EFF] text-white'
                        : 'text-[#5C606B] dark:text-[#9CA3AF] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 hairline-b">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11.5px] font-mono uppercase tracking-[0.06em] text-[#2D4EFF] font-semibold mb-1.5">
                    <Sparkles size={13} strokeWidth={1.7} />
                    <span>{scenario.agent}</span>
                  </div>
                  <p className="text-[15px] md:text-[16px] text-[#111216] dark:text-[#F5F5F7] font-medium max-w-2xl">
                    “{scenario.prompt}”
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#10B981]/10 text-[#059669] dark:text-[#10B981] font-mono text-[11.5px] font-medium border border-[#10B981]/20 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  Verified · {scenario.total}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-6">
                {scenario.steps.map((step, idx) => (
                  <div
                    key={step.tool}
                    className="flex items-start justify-between gap-3 p-4 rounded-2xl border border-[#E6E8EC] dark:border-white/10 bg-[#F8F8F6]/70 dark:bg-[#0C0D10]/55"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={17} strokeWidth={1.75} className="text-[#10B981] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[13.5px] font-semibold text-[#111216] dark:text-[#F5F5F7]">
                          {idx + 1}. {step.title}
                        </p>
                        <p className="font-mono text-[11.5px] text-[#5C606B] dark:text-[#9CA3AF] mt-0.5">
                          {step.tool}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#2D4EFF] shrink-0">{step.ms}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 hairline-t flex flex-wrap items-center justify-between gap-2 text-[12.5px] font-mono text-[#5C606B] dark:text-[#9CA3AF]">
                <span>{scenario.outcome}</span>
                {scenario.id === 'jinvexa' ? (
                  <a
                    href={JINVEXA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#2D4EFF] hover:underline inline-flex items-center gap-1 font-medium"
                  >
                    Open jinvexa.echelontech.online <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span>Human-in-the-loop guardrails active</span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
