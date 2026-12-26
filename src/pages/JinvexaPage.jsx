import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';

export default function JinvexaPage() {
  return (
    <main className="pt-24 pb-24 px-6 bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb items={[{ label: 'Jinvexa Learning Cloud' }]} />

        {/* Matched Obsidian Brand Hero Banner */}
        <div className="relative rounded-[24px] overflow-hidden bg-[#000000] text-[#F4F5F8] mb-12 border border-white/[0.08]">
          <img
            src="/images/jinvexa-slab.png"
            alt="Jinvexa layered smoked obsidian glass sheets"
            className="hidden md:block absolute right-0 top-0 h-full w-[55%] object-cover object-center opacity-95 select-none"
          />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#000000] via-[#000000]/90 to-transparent pointer-events-none" />
          <div className="relative z-10 p-8 sm:p-12 md:py-16 max-w-2xl">
            <Badge variant="live" className="mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              Live in Production
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.035em]">
              Jinvexa Learning Cloud
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#A7AFBE] leading-relaxed">
              Our flagship AI product live at <strong className="text-white">jinvexa.echelontech.online</strong>. Upload SOPs, handbooks, or technical documents and automatically generate structured courses with Text, Andrew &amp; Ava voice narration, 1080p 30fps animated video, assessments, and a grounded RAG tutor.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={JINVEXA_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg">
                  Launch Jinvexa <ArrowUpRight size={16} />
                </Button>
              </a>
              <a href={JINVEXA_YT_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="bg-white/5 border-white/20 text-white hover:bg-white/10">
                  Watch @jinvexa-edu <ArrowUpRight size={15} />
                </Button>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <Card className="lg:col-span-6 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#2D4EFF] font-semibold">
                Key Capabilities
              </p>
              <h2 className="mt-2 font-display font-bold text-2xl">
                Built on ECHELON’s multi-agent stack.
              </h2>
              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                {[
                  'Multi-tenant org workspaces with custom logo & branding',
                  '4 subject-matched light editorial themes (cobalt, teal, indigo, amber)',
                  'Scheduled YouTube series automation with quality audits',
                  'Full Ask AI RAG tutor scoped strictly to course content',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-foreground">
                    <Check size={16} className="text-[#10B981] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/contact?product=jinvexa" className="mt-8 inline-block">
              <Button variant="outline" size="lg">
                Request Enterprise Org Onboarding <ArrowRight size={15} />
              </Button>
            </Link>
          </Card>

          <Card className="lg:col-span-6 p-7 sm:p-8 bg-[#08090C] text-[#F4F5F8] border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex justify-between font-mono text-xs text-[#A7AFBE] pb-4 border-b border-white/10 mb-6">
                <span>jinvexa.echelontech.online / format-mix</span>
                <span className="text-[#10B981]">1080p · 30 fps</span>
              </div>
              <div className="flex h-3 w-full rounded-full overflow-hidden bg-white/10 mb-6">
                <div className="bg-[#2D4EFF] w-[45%]" />
                <div className="bg-[#10B981] w-[30%]" />
                <div className="bg-[#7C93FF] w-[25%]" />
              </div>
              <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-white font-bold text-xl">45%</p>
                  <p className="text-[#A7AFBE] mt-1">Video</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[#10B981] font-bold text-xl">30%</p>
                  <p className="text-[#A7AFBE] mt-1">Audio</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-[#7C93FF] font-bold text-xl">25%</p>
                  <p className="text-[#A7AFBE] mt-1">Reading</p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-xs font-mono text-[#A7AFBE]">
              Balanced dynamically per topic depth &amp; learner timeline · Andrew &amp; Ava voices
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
}
