import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';

export default function JinvexaPage() {
  return (
    <main className="pt-28 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb items={[{ label: 'Jinvexa Learning Cloud' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6">
            <Badge variant="live" className="mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              Live in Production
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.08]">
              Jinvexa Learning Cloud
            </h1>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Our flagship AI product live at <strong className="text-foreground">jinvexa.echelontech.online</strong>. Upload SOPs, handbooks, or technical documents and automatically generate structured courses with Text, Andrew &amp; Ava voice narration, 1080p 30fps animated video, assessments, and a grounded RAG tutor.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm">
              {[
                'Multi-tenant org workspaces with custom logo & branding',
                '4 subject-matched light editorial themes (cobalt, teal, indigo, amber)',
                'Scheduled YouTube series automation with quality audits',
                'Full Ask AI RAG tutor scoped strictly to course content',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check size={16} className="text-[#10B981] mt-0.5 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={JINVEXA_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="primary" size="lg">
                  Launch Jinvexa <ArrowUpRight size={16} />
                </Button>
              </a>
              <a href={JINVEXA_YT_URL} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg">
                  Watch @jinvexa-edu <ArrowUpRight size={15} />
                </Button>
              </a>
            </div>
          </div>

          <Card className="lg:col-span-6 p-7 bg-[#0C0D10] text-[#F5F5F7] border-white/10 shadow-dark">
            <div className="flex justify-between font-mono text-xs text-[#9CA3AF] pb-4 border-b border-white/10 mb-5">
              <span>jinvexa.echelontech.online / format-mix</span>
              <span className="text-[#10B981]">1080p · 30 fps</span>
            </div>
            <div className="flex h-3 w-full rounded-full overflow-hidden bg-white/10 mb-4">
              <div className="bg-[#2D4EFF] w-[45%]" />
              <div className="bg-[#10B981] w-[30%]" />
              <div className="bg-[#7C93FF] w-[25%]" />
            </div>
            <div className="grid grid-cols-3 gap-3 text-center font-mono text-xs mb-6">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-white font-bold text-lg">45%</p>
                <p className="text-[#9CA3AF] mt-0.5">Video</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[#10B981] font-bold text-lg">30%</p>
                <p className="text-[#9CA3AF] mt-0.5">Audio</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                <p className="text-[#7C93FF] font-bold text-lg">25%</p>
                <p className="text-[#9CA3AF] mt-0.5">Reading</p>
              </div>
            </div>
            <Link to="/contact?product=jinvexa" className="block">
              <Button variant="outline" className="w-full bg-white/5 border-white/15 text-white hover:bg-white/10">
                Request Enterprise Org Onboarding <ArrowRight size={15} />
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </main>
  );
}
