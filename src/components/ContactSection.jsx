import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Lock, Mail, Send } from 'lucide-react';
import { JINVEXA_URL } from '../data/platformData.js';

const INITIAL = {
  name: '',
  email: '',
  phone: '',
  project_type: 'erp_core',
  message: '',
};

export default function ContactSection({ selectedTrack }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (selectedTrack) {
      setForm((prev) => ({ ...prev, project_type: selectedTrack }));
    }
  }, [selectedTrack]);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid work email.';
    if (form.phone.replace(/\D/g, '').length < 7) next.phone = 'Please enter a valid phone number.';
    if (!form.project_type) next.project_type = 'Please select a focus area.';
    if (form.message.trim().length < 10) next.message = 'Please share a brief overview (10+ characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setFeedback('Demo request received. Our engineering team will reach out within one business day.');
      setForm(INITIAL);
    } catch {
      setStatus('error');
      setFeedback('Could not send right now. Please email us directly at echelonglobaltech@gmail.com.');
    }
  };

  const fieldCls =
    'w-full px-4 py-3 rounded-xl border border-[#E5E5EA] dark:border-white/15 bg-[#F5F5F7] dark:bg-[#08090C] text-[14.5px] text-[#111216] dark:text-[#F5F5F7] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2D4EFF]/30 focus:border-[#2D4EFF] transition-all';

  return (
    <section id="contact" className="py-24 md:py-32 bg-white dark:bg-[#08090C] hairline-t">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
            Book a Demo
          </span>
          <h2 className="mt-2.5 font-display font-bold text-[2.2rem] sm:text-[2.75rem] leading-[1.1] text-[#111216] dark:text-[#F5F5F7]">
            See ECHELON running on your workflows.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.65] text-[#5C606B] dark:text-[#9CA3AF]">
            Share which ERP modules or repetitive workflows take the most manual effort. Want to explore our live AI platform first? Launch Jinvexa directly.
          </p>

          <a
            href={JINVEXA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#2D4EFF]/40 text-[#2D4EFF] hover:bg-[#2D4EFF] hover:text-white text-[13.5px] font-semibold transition-colors"
          >
            Try Jinvexa Live
            <ArrowUpRight size={15} strokeWidth={2} />
          </a>

          <div className="mt-8 space-y-4 text-[14px]">
            <div className="flex items-center gap-3 text-[#111216] dark:text-[#F5F5F7]">
              <div className="w-10 h-10 rounded-full border border-[#E5E5EA] dark:border-white/15 flex items-center justify-center text-[#2D4EFF]">
                <Mail size={16} strokeWidth={1.7} />
              </div>
              <div className="flex flex-col">
                <a href="mailto:echelonglobaltech@gmail.com" className="hover:text-[#2D4EFF] transition-colors font-medium">
                  echelonglobaltech@gmail.com
                </a>
                <a href="mailto:mitra@echelontech.online" className="hover:text-[#2D4EFF] transition-colors font-medium text-[13px] text-[#5C606B] dark:text-[#9CA3AF]">
                  mitra@echelontech.online <span className="text-[11px] font-normal">(Mitra-Agent Inquiries)</span>
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-[#5C606B] dark:text-[#9CA3AF]">
              <div className="w-10 h-10 rounded-full border border-[#E5E5EA] dark:border-white/15 flex items-center justify-center text-[#10B981]">
                <Lock size={16} strokeWidth={1.7} />
              </div>
              <span>Protected under mutual NDA. Never shared.</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-[26px] p-7 sm:p-9 border border-[#E5E5EA] dark:border-white/10 bg-white dark:bg-[#11131A] shadow-soft dark:shadow-dark">
          {status === 'success' ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={42} className="text-[#10B981] mx-auto mb-4" strokeWidth={1.6} />
              <h3 className="font-display font-bold text-[22px] text-[#111216] dark:text-[#F5F5F7]">
                Thank you — request received
              </h3>
              <p className="mt-2 text-[15px] text-[#5C606B] dark:text-[#9CA3AF] max-w-md mx-auto">
                {feedback}
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-6 px-5 py-2.5 rounded-full border border-[#E5E5EA] dark:border-white/15 text-[13.5px] font-semibold hover:border-[#2D4EFF]/40"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-[13px] font-medium mb-1.5 text-[#111216] dark:text-[#F5F5F7]">
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className={fieldCls}
                  />
                  {errors.name && <p className="mt-1 text-[12px] text-rose-500">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[13px] font-medium mb-1.5 text-[#111216] dark:text-[#F5F5F7]">
                    Work Email *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className={fieldCls}
                  />
                  {errors.email && <p className="mt-1 text-[12px] text-rose-500">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-phone" className="block text-[13px] font-medium mb-1.5 text-[#111216] dark:text-[#F5F5F7]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className={fieldCls}
                  />
                  {errors.phone && <p className="mt-1 text-[12px] text-rose-500">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="c-type" className="block text-[13px] font-medium mb-1.5 text-[#111216] dark:text-[#F5F5F7]">
                    Focus Area *
                  </label>
                  <select
                    id="c-type"
                    value={form.project_type}
                    onChange={(e) => setForm({ ...form, project_type: e.target.value })}
                    className={fieldCls}
                  >
                    <option value="jinvexa">Jinvexa Learning Cloud</option>
                    <option value="erp_core">Echelon ERP Core</option>
                    <option value="agent_os">Echelon AgentOS (AI Agents)</option>
                    <option value="finance_ap">Finance &amp; AP Workflows</option>
                    <option value="automations">Automation Studio</option>
                    <option value="enterprise">Custom Digital Transformation</option>
                  </select>
                  {errors.project_type && <p className="mt-1 text-[12px] text-rose-500">{errors.project_type}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-[13px] font-medium mb-1.5 text-[#111216] dark:text-[#F5F5F7]">
                  Workflow / Project Brief *
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your current ERP/tools, team size, and what you want to automate…"
                  className={fieldCls}
                />
                {errors.message && <p className="mt-1 text-[12px] text-rose-500">{errors.message}</p>}
              </div>

              {status === 'error' && (
                <p className="text-[13px] text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111216] dark:bg-[#F5F5F7] text-white dark:text-[#111216] text-[14.5px] font-semibold hover:bg-[#2D4EFF] dark:hover:bg-[#2D4EFF] dark:hover:text-white disabled:opacity-60 transition-colors"
              >
                <Send size={15} strokeWidth={1.8} />
                {status === 'loading' ? 'Sending Request…' : 'Book a Live Demo'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
