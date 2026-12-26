import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';

export default function JinvexaCaseStudy() {
  const verifiedSpecs = [
    { label: 'Course Formats', value: 'Text · Audio · Video', note: 'Balanced per topic depth' },
    { label: 'Video Output', value: '1920×1080 · 30 fps', note: 'Synced captions (.vtt)' },
    { label: 'Narration Voices', value: 'Andrew & Ava', note: 'With multi-voice fallback' },
    { label: 'Publishing & QA', value: 'Automated', note: 'Safety audit & daily scheduling' },
  ];

  return (
    <section className="py-20 md:py-24 bg-[#FFFFFF] dark:bg-[#08090C] hairline-b">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] px-3 py-1 rounded-full bg-[#2D4EFF]/10 text-[#2D4EFF] font-semibold">
            Product Case Study · Internal Deployment
          </span>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#17171A] dark:text-[#F4F5F8]">
            How we run our own multi-agent stack in production.
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#66666E] dark:text-[#A7AFBE]">
            Jinvexa Learning Cloud is built and operated by ECHELON — not an external customer endorsement. Below are verifiable specifications directly from the live platform.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-[22px] border border-[#E5E5EA] dark:border-white/[0.09] bg-[#F5F5F7] dark:bg-[#11131A] p-7 sm:p-8 space-y-5">
            <div>
              <h3 className="font-display font-bold text-lg text-[#17171A] dark:text-[#F4F5F8]">Problem</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#66666E] dark:text-[#A7AFBE]">
                Turning dense technical documents and internal SOPs into structured, engaging training usually requires weeks of scripting, recording, editing, and manual LMS setup.
              </p>
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#17171A] dark:text-[#F4F5F8]">What We Built</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#66666E] dark:text-[#A7AFBE]">
                A 10-container multi-agent pipeline with safety/quality checks, automated format selection, synced 1080p video generation, scoped RAG tutoring, multi-tenant org branding, and scheduled publishing.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={JINVEXA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2D4EFF] hover:underline"
              >
                Inspect live at jinvexa.echelontech.online <ArrowUpRight size={15} />
              </a>
              <a
                href={JINVEXA_YT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#66666E] dark:text-[#A7AFBE] hover:text-[#17171A] dark:hover:text-white"
              >
                View outputs on @jinvexa-edu <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {verifiedSpecs.map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-[#E5E5EA] dark:border-white/[0.09] bg-white dark:bg-[#11131A] p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#66666E] dark:text-[#A7AFBE]">
                    {spec.label}
                  </p>
                  <p className="font-display font-bold text-[17px] mt-0.5 text-[#17171A] dark:text-[#F4F5F8] tabular-nums">
                    {spec.value}
                  </p>
                  <p className="text-[12px] text-[#66666E] dark:text-[#A7AFBE] mt-0.5">{spec.note}</p>
                </div>
                <CheckCircle2 size={16} className="text-[#10B981] shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
