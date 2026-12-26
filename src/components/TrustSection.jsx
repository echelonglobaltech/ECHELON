import { motion } from 'framer-motion';
import { Cloud, KeyRound, Mail, ShieldCheck, UserCheck } from 'lucide-react';
import { TRUST_PILLARS } from '@/data/platformData';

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
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
            Our Commitment &amp; Security Posture
          </span>
          <h2 className="mt-2.5 font-display font-bold text-[2rem] sm:text-[2.5rem] leading-[1.1] text-[#17171A] dark:text-[#F4F5F8]">
            Clear security controls. Direct accountability.
          </h2>
          <p className="mt-3 text-[15px] text-[#66666E] dark:text-[#A7AFBE] leading-relaxed">
            Our controls are designed around SOC 2–aligned principles (tenant isolation, RBAC, secrets management, and audit logging). <strong>Formal SOC 2 certification has not yet been completed.</strong>
          </p>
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
                className="rounded-[22px] p-6 border border-[#E5E5EA] dark:border-white/[0.09] bg-white dark:bg-[#08090C]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center mb-4">
                  <Icon size={18} strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-[17px] text-[#17171A] dark:text-[#F4F5F8]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#66666E] dark:text-[#A7AFBE]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-[#E5E5EA] dark:border-white/[0.09] bg-white dark:bg-[#08090C] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Mail size={18} className="text-[#2D4EFF] mt-0.5 shrink-0" />
            <p className="text-[14px] text-[#17171A] dark:text-[#F4F5F8]">
              <strong>Direct Engineering Escalation:</strong> Questions, data-ownership requests, or service concerns go straight to our team at{' '}
              <a href="mailto:echelonglobaltech@gmail.com" className="text-[#2D4EFF] font-medium hover:underline">
                echelonglobaltech@gmail.com
              </a>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
