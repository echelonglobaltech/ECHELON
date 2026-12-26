import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { JINVEXA_URL } from '@/data/platformData';
import { HeroPlatformVisual } from '@/components/visuals/ProductVisuals';

export default function Hero() {
  return (
    <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 bg-[#FFFFFF] dark:bg-[#08090C] text-[#17171A] dark:text-[#F4F5F8] overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold mb-4"
        >
          ECHELON Global Tech
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-[2.3rem] sm:text-[3.4rem] md:text-[4.15rem] leading-[1.06] tracking-[-0.038em] max-w-4xl mx-auto"
        >
          Automate finance and operations workflows — with human approvals built in.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-[16.5px] sm:text-[19px] leading-[1.6] text-[#66666E] dark:text-[#A7AFBE] max-w-2xl mx-auto"
        >
          ECHELON builds practical ERP software, workflow automation, and{' '}
          <span className="text-[#17171A] dark:text-white font-medium">Jinvexa</span>, our live AI course platform. Connect systems, automate repetitive work, and keep every action auditable.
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
            Book a walkthrough
            <ArrowRight size={15} strokeWidth={1.8} />
          </Link>
          <a
            href={JINVEXA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-full border border-[#E5E5EA] dark:border-white/20 text-[#17171A] dark:text-[#F4F5F8] text-[14.5px] font-semibold hover:border-[#2D4EFF]/50 hover:text-[#2D4EFF] transition-colors"
          >
            Try Jinvexa live
            <ArrowUpRight size={15} strokeWidth={1.8} />
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 sm:mt-14 max-w-5xl mx-auto px-6"
      >
        <HeroPlatformVisual />
      </motion.div>
    </section>
  );
}
