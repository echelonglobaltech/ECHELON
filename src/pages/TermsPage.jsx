import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  return (
    <main className="pt-32 pb-24 px-6 bg-[#F8F8F6] dark:bg-[#0C0D10]">
      <div className="max-w-3xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#5C606B] dark:text-[#9CA3AF] hover:text-[#2D4EFF] mb-8"
        >
          <ArrowLeft size={15} /> Back to home
        </Link>

        <article className="rounded-[26px] p-8 sm:p-12 border border-[#E6E8EC] dark:border-white/10 bg-white dark:bg-[#14161B] shadow-soft">
          <h1 className="font-display font-bold text-[32px] sm:text-[38px] text-[#111216] dark:text-[#F5F5F7]">
            Terms of Service
          </h1>
          <p className="mt-2 font-mono text-[12px] text-[#5C606B] dark:text-[#9CA3AF]">
            Last updated: December 2026 · ECHELON Global Tech
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-[1.75] text-[#5C606B] dark:text-[#9CA3AF]">
            <section>
              <h2 className="font-display font-bold text-[19px] text-[#111216] dark:text-[#F5F5F7] mb-2">
                1. Use of Website
              </h2>
              <p>
                By accessing this site or submitting a demo enquiry for ECHELON ERP applications or AI agentic products, you agree to these terms. Enterprise deployments are governed by a separate Master Services Agreement (MSA) or Statement of Work (SOW).
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-[19px] text-[#111216] dark:text-[#F5F5F7] mb-2">
                2. AI Simulations &amp; Guardrails
              </h2>
              <p>
                Interactive agent traces on this website demonstrate platform workflows. Production deployments enforce customer-configured approval gates and policy checks; organizations remain responsible for authorizing final financial or operational postings.
              </p>
            </section>

            <section>
              <h2 className="font-display font-bold text-[19px] text-[#111216] dark:text-[#F5F5F7] mb-2">
                3. Contact
              </h2>
              <p>
                For commercial licensing, SLAs, or legal questions, contact{' '}
                <a href="mailto:echelonglobaltech@gmail.com" className="text-[#2D4EFF] hover:underline">
                  echelonglobaltech@gmail.com
                </a>.
              </p>
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
