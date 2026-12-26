import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { JINVEXA_URL, JINVEXA_YT_URL } from '@/data/platformData';
import { JinvexaProductVisual } from '@/components/visuals/ProductVisuals';

export default function JinvexaPage() {
  return (
    <main className="pt-24 pb-24 px-6 bg-background text-foreground">
      <div className="max-w-7xl mx-auto">
        <Breadcrumb items={[{ label: 'Jinvexa Learning Cloud' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-14">
          <div className="lg:col-span-6">
            <Badge variant="live" className="mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              Live in Production
            </Badge>
            <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.06] tracking-[-0.035em]">
              Jinvexa Learning Cloud
            </h1>
            <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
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

          <div className="lg:col-span-6">
            <JinvexaProductVisual />
          </div>
        </div>

        <Card className="p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-xl">Deploy Jinvexa for your organization</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Branded learner portals, org admin dashboards, and automated onboarding cohorts.
            </p>
          </div>
          <Link to="/contact?product=jinvexa">
            <Button variant="default" size="lg">
              Request Org Onboarding <ArrowRight size={15} />
            </Button>
          </Link>
        </Card>
      </div>
    </main>
  );
}
