import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { JINVEXA_URL } from '@/data/platformData';

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-0 bg-[#FFFFFF] dark:bg-[#000000] text-[#17171A] dark:text-[#F4F5F8] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#66666E] dark:text-[#A7AFBE] mb-4"
        >
          Enterprise AI · ERP · Autonomous Agents
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-[2.75rem] sm:text-[4rem] md:text-[4.85rem] leading-[1.03] tracking-[-0.04em]"
        >
          Software built to run the enterprise.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-[17px] sm:text-[20px] leading-[1.55] text-[#66666E] dark:text-[#A7AFBE] max-w-2xl mx-auto"
        >
          ECHELON designs AI-native ERP applications, autonomous agent systems, workflow automations, and <span className="text-[#17171A] dark:text-white font-medium">Jinvexa Learning Cloud</span> — live in production.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <Link
            to="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#17171A] dark:bg-[#F4F5F8] text-white dark:text-[#08090C] text-[14.5px] font-semibold hover:bg-[#2D4EFF] dark:hover:bg-[#2D4EFF] dark:hover:text-white transition-colors"
          >
            Book a Live Demo
            <ArrowRight size={15} strokeWidth={1.8} />
          </Link>
          <a
            href={JINVEXA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-full border border-[#E5E5EA] dark:border-white/20 text-[#17171A] dark:text-[#F4F5F8] text-[14.5px] font-semibold hover:border-[#2D4EFF]/50 hover:text-[#2D4EFF] transition-colors"
          >
            Launch Jinvexa
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
        </motion.div>
      </div>

      {/* Seamless bespoke studio visual — pure white in light, pure black in dark */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="mt-6 max-w-[1220px] mx-auto px-4"
      >
        <img
          src="/images/hero-monolith.png"
          alt="ECHELON precision frosted glass and aluminum monolith"
          className="dark:hidden w-full h-auto max-h-[500px] object-contain mx-auto select-none"
        />
        <img
          src="/images/hero-dark.png"
          alt="ECHELON dark smoked glass and black anodized aluminum monolith"
          className="hidden dark:block w-full h-auto max-h-[480px] object-contain mx-auto select-none"
        />
      </motion.div>
    </section>
  );
}
