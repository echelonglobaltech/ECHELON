import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { JINVEXA_URL } from '@/data/platformData';

export default function HomePage() {
  return (
    <main id="main-content" className="pt-12">
      {/* ═══ BAND 1: FLAGSHIP HERO — SEAMLESS GALLERY WHITE ═══ */}
      <section className="relative bg-[#FFFFFF] text-[#1D1D1F] overflow-hidden">
        <div className="relative z-10 max-w-[980px] mx-auto px-6 pt-16 sm:pt-20 pb-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-[44px] sm:text-[62px] md:text-[72px] leading-[1.03] tracking-[-0.04em]"
          >
            ECHELON
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2.5 text-[21px] sm:text-[28px] font-normal tracking-[-0.02em] text-[#1D1D1F]/85"
          >
            Software that runs the work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex items-center justify-center gap-7"
          >
            <a
              href={JINVEXA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[17px] font-normal text-[#0066CC] hover:opacity-75 transition-opacity"
            >
              Explore Jinvexa <ChevronRight size={16} strokeWidth={1.8} />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-[17px] font-normal text-[#0066CC] hover:opacity-75 transition-opacity"
            >
              Book a demo <ChevronRight size={16} strokeWidth={1.8} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[1180px] mx-auto px-4 pb-8"
        >
          <img
            src="/images/hero-monolith.png"
            alt="ECHELON sculpted glass and anodized aluminum architectural form"
            className="w-full h-auto max-h-[500px] object-contain mx-auto select-none"
          />
        </motion.div>
      </section>

      {/* ═══ BAND 2: JINVEXA SPOTLIGHT — FULL-BLEED PURE BLACK ═══ */}
      <section className="mt-3 bg-[#000000] text-[#F5F5F7] pt-16 sm:pt-24 pb-8 overflow-hidden border-t border-white/[0.06]">
        <div className="max-w-[980px] mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="font-display font-bold text-[40px] sm:text-[56px] leading-[1.05] tracking-[-0.04em]"
          >
            Jinvexa
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mt-2.5 text-[20px] sm:text-[26px] font-normal tracking-[-0.02em] text-[#F5F5F7]/85"
          >
            Any document. A full course.
          </motion.p>

          <p className="mt-2 text-[15px] text-[#A1A1A6]">
            Text, voice, and 1080p video — live in production.
          </p>

          <div className="mt-6 flex items-center justify-center gap-7">
            <a
              href={JINVEXA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link-dark"
            >
              Launch Jinvexa <ChevronRight size={16} strokeWidth={1.8} />
            </a>
            <Link to="/jinvexa" className="editorial-link-dark">
              Learn more <ChevronRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-6 max-w-[1140px] mx-auto px-4"
        >
          <img
            src="/images/jinvexa-slab.png"
            alt="Jinvexa layered smoked glass knowledge sheets"
            className="w-full h-auto max-h-[480px] object-contain mx-auto select-none"
          />
        </motion.div>
      </section>

      {/* ═══ BAND 3: TWO-UP FULL-BLEED PRODUCT TILES (ZERO IMAGE SEAMS) ═══ */}
      <section className="p-3 bg-[#FFFFFF] dark:bg-[#000000]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* ERP Core — Full-bleed edge-to-edge render */}
          <div className="relative h-[520px] sm:h-[580px] overflow-hidden bg-[#d4d8d9]">
            <img
              src="/images/erp-blocks.png"
              alt="Precision aluminum and glass blocks representing Echelon ERP Core"
              className="absolute inset-0 w-full h-full object-cover object-[50%_72%] select-none"
            />
            <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-[#d8dbdd]/95 via-[#d8dbdd]/70 to-transparent pointer-events-none" />
            <div className="relative z-10 pt-12 px-6 text-center text-[#1D1D1F]">
              <h2 className="font-display font-bold text-[34px] sm:text-[42px] leading-[1.08] tracking-[-0.035em]">
                ERP Core
              </h2>
              <p className="mt-1.5 text-[18px] sm:text-[21px] text-[#1D1D1F]/85 tracking-[-0.015em]">
                Every team. One calm system.
              </p>
              <div className="mt-4 flex items-center justify-center gap-6">
                <Link to="/erp" className="editorial-link text-[15px]">
                  Learn more <ChevronRight size={15} strokeWidth={1.8} />
                </Link>
                <Link to="/pricing" className="editorial-link text-[15px]">
                  Estimate ROI <ChevronRight size={15} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </div>

          {/* AgentOS — Full-bleed edge-to-edge render */}
          <div className="relative h-[520px] sm:h-[580px] overflow-hidden bg-[#080808]">
            <img
              src="/images/agentos-sphere.png"
              alt="Minimalist dark titanium sphere representing Echelon AgentOS"
              className="absolute inset-0 w-full h-full object-cover object-[50%_62%] select-none"
            />
            <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-[#080808]/95 via-[#080808]/70 to-transparent pointer-events-none" />
            <div className="relative z-10 pt-12 px-6 text-center text-[#F5F5F7]">
              <h2 className="font-display font-bold text-[34px] sm:text-[42px] leading-[1.08] tracking-[-0.035em]">
                AgentOS
              </h2>
              <p className="mt-1.5 text-[18px] sm:text-[21px] text-[#F5F5F7]/85 tracking-[-0.015em]">
                Built to act. Ready to answer.
              </p>
              <div className="mt-4 flex items-center justify-center gap-6">
                <Link to="/platform" className="editorial-link-dark text-[15px]">
                  Learn more <ChevronRight size={15} strokeWidth={1.8} />
                </Link>
                <Link to="/automations" className="editorial-link-dark text-[15px]">
                  Automations <ChevronRight size={15} strokeWidth={1.8} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BAND 4: QUIET EDITORIAL STATEMENT ═══ */}
      <section className="bg-[#FFFFFF] dark:bg-[#000000] text-[#1D1D1F] dark:text-[#F5F5F7] py-28 sm:py-36 px-6">
        <div className="max-w-[780px] mx-auto text-center">
          <p className="font-display font-semibold text-[26px] sm:text-[36px] leading-[1.22] tracking-[-0.03em]">
            Enterprise software shouldn’t feel loud, brittle, or slow.
            <span className="text-[#6E6E73] dark:text-[#A1A1A6]">
              {' '}We design calm systems where autonomous agents handle the repetition—and people keep the judgment.
            </span>
          </p>

          <div className="mt-10 flex items-center justify-center gap-8 flex-wrap">
            <Link to="/architecture" className="editorial-link">
              Security &amp; architecture <ChevronRight size={16} strokeWidth={1.8} />
            </Link>
            <Link to="/solutions" className="editorial-link">
              Industry solutions <ChevronRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ BAND 5: QUIET CLOSING CTA ═══ */}
      <section className="bg-[#F5F5F7] dark:bg-[#0A0A0C] text-[#1D1D1F] dark:text-[#F5F5F7] py-24 px-6 border-t border-black/[0.06] dark:border-white/[0.08]">
        <div className="max-w-[680px] mx-auto text-center">
          <h2 className="font-display font-bold text-[34px] sm:text-[46px] leading-[1.08] tracking-[-0.035em]">
            Start a conversation.
          </h2>
          <p className="mt-3 text-[17px] text-[#6E6E73] dark:text-[#A1A1A6]">
            See Jinvexa, ERP Core, or AgentOS running on your workflows.
          </p>
          <div className="mt-8 flex items-center justify-center gap-6">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#1D1D1F] dark:bg-[#F5F5F7] text-white dark:text-[#1D1D1F] text-[15px] font-medium hover:opacity-85 transition-opacity"
            >
              Book a demo
            </Link>
            <a
              href={JINVEXA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[15px]"
            >
              Try Jinvexa <ChevronRight size={15} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
