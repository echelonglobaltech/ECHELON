import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Building2, ShieldCheck } from 'lucide-react';

const PATHS = [
  {
    icon: Building2,
    audience: 'Finance & Ops Leaders',
    summary: 'Streamline invoice matching, procurement drafts, inventory checks, and estimate payback.',
    links: [
      { label: 'Explore ERP Core', to: '/erp' },
      { label: 'Pricing & ROI Calculator', to: '/pricing' },
    ],
  },
  {
    icon: BookOpen,
    audience: 'L&D & Training Teams',
    summary: 'Turn internal handbooks and SOPs into structured multi-format courses in Jinvexa.',
    links: [
      { label: 'Explore Jinvexa', to: '/jinvexa' },
    ],
  },
  {
    icon: ShieldCheck,
    audience: 'IT, Engineering & Security',
    summary: 'Inspect agent orchestration, approval guardrails, connectors, and deployment options.',
    links: [
      { label: 'AgentOS & Console', to: '/platform' },
      { label: 'Security & Architecture', to: '/architecture' },
    ],
  },
];

export default function PersonaPaths() {
  return (
    <section className="py-16 md:py-20 bg-[#F5F5F7] dark:bg-[#11131A] hairline-t hairline-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold">
            Start Where You Are
          </p>
          <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-[#17171A] dark:text-[#F4F5F8]">
            Choose the path that fits your role.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PATHS.map((path) => (
            <div
              key={path.audience}
              className="rounded-[22px] p-6 bg-white dark:bg-[#08090C] border border-[#E5E5EA] dark:border-white/[0.09] flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center mb-4">
                  <path.icon size={18} strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-[19px] text-[#17171A] dark:text-[#F4F5F8]">
                  {path.audience}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#66666E] dark:text-[#A7AFBE]">
                  {path.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 hairline-t flex flex-col gap-2">
                {path.links.map((lk) => (
                  <Link
                    key={lk.to}
                    to={lk.to}
                    className="inline-flex items-center justify-between text-[13.5px] font-semibold text-[#17171A] dark:text-[#F4F5F8] hover:text-[#2D4EFF] transition-colors"
                  >
                    <span>{lk.label}</span>
                    <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
