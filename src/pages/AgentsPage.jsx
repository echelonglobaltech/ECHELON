import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Database,
  FileCheck2,
  GraduationCap,
  Layers,
  Lock,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Badge } from '@/components/ui/badge';
import { JINVEXA_URL, JINVEXA_YT_URL, MITRA_URL } from '@/data/platformData';
import { JinvexaProductVisual } from '@/components/visuals/ProductVisuals';

const ENTERPRISE_AGENTS = [
  {
    name: 'AI Teaching Agent',
    product: 'Jinvexa · AI University',
    status: 'Live in Production',
    live: true,
    summary:
      'Turns raw SOPs, textbooks, and handbooks into structured courses with narrated lessons, 1080p 30fps animated video, quizzes, and a grounded tutor.',
    capabilities: [
      'Balanced Text, Andrew & Ava Audio, and Video format mix',
      'Grounded Q&A tutor answering strictly from approved docs',
      'Scheduled daily YouTube lesson series with quality audit',
    ],
    to: '/jinvexa',
    cta: 'Explore Jinvexa',
  },
  {
    name: 'Mitra-Agent',
    product: 'Mitra · Lead Intelligence',
    status: 'Live on Staging',
    live: true,
    summary:
      'Autonomous B2B lead intelligence and outreach agent that discovers local businesses, scores tech-stack gaps, sends emails via SMTP, and answers replies grounded in lifecycle-scoped company docs.',
    capabilities: [
      'Territory discovery, phone validation & configurable ICP scoring',
      'SMTP/IMAP email replies grounded strictly in active company docs',
      'Human-in-the-loop approval queue for low-confidence or legal replies',
    ],
    href: MITRA_URL,
    cta: 'Open Mitra-Agent',
  },
  {
    name: 'Finance & AP Workflows Agent',
    product: 'ERP Core',
    status: 'Human Approval Built In',
    live: false,
    summary:
      'Extracts invoice lines, performs 3-way PO and GRN matching, validates tax codes, flags variance exceptions, and queues vouchers for CFO sign-off.',
    capabilities: [
      'Invoice OCR and line-item normalization',
      'Configurable tolerance and variance checks',
      'Audit-logged draft vouchers requiring sign-off',
    ],
    to: '/erp',
    cta: 'Explore ERP Core',
  },
  {
    name: 'Procurement & PO Agent',
    product: 'ERP Core',
    status: 'Human Approval Built In',
    live: false,
    summary:
      'Compares vendor quotes, checks contract pricing and lead times, scores risk signals, and drafts purchase orders aligned to budget limits.',
    capabilities: [
      'Multi-vendor quote comparison matrix',
      'Budget threshold and approver routing',
      'Direct REST/webhook handoff to existing ERPs',
    ],
    to: '/erp',
    cta: 'Explore ERP Core',
  },
  {
    name: 'Ops & SLA Triage Agent',
    product: 'Automation Studio',
    status: 'Human Approval Built In',
    live: false,
    summary:
      'Classifies inbound tickets, maps incidents to SOP runbooks, executes approved diagnostic checks, and escalates exceptions with full context.',
    capabilities: [
      'Priority classification and SLA risk alerts',
      'Runbook-grounded remediation drafts',
      'Full trace of every prompt, tool call, and output',
    ],
    to: '/automations',
    cta: 'Explore Automations',
  },
];

const PLATFORMING_PILLARS = [
  {
    icon: Layers,
    title: 'Multi-Agent Orchestration',
    body: 'Deterministic routing between specialist agents with structured JSON handoffs, retries, and timeout controls.',
  },
  {
    icon: ShieldCheck,
    title: 'Policy & Approval Guardrails',
    body: 'RBAC-scoped tool permissions and explicit human-in-the-loop gates before sensitive writes reach financial or HR records.',
  },
  {
    icon: Database,
    title: 'Memory & Grounded RAG',
    body: 'Tenant-isolated knowledge indexes combining ERP context, SOPs, and internal docs with inline source citations.',
  },
  {
    icon: Workflow,
    title: 'Tool Calling & Connectors',
    body: 'Typed integrations bridging SAP, Oracle, NetSuite, Postgres, webhooks, and custom internal APIs.',
  },
  {
    icon: FileCheck2,
    title: 'Immutable Audit Trails',
    body: 'Every agent step records inputs, policy checks, latency, approver identity, and resulting actions for review.',
  },
  {
    icon: Lock,
    title: 'Private Deployment Ready',
    body: 'Run on managed cloud, isolated private VPC, or on-prem infrastructure with strict tenant boundary enforcement.',
  },
];

export default function AgentsPage() {
  return (
    <div className="pt-20 bg-[#FFFFFF] dark:bg-[#08090C] text-[#17171A] dark:text-[#F4F5F8]">
      {/* ═══ HERO ═══ */}
      <section className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'AI Agents' }]} />
        <div className="max-w-3xl">
          <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold">
            AI Agents &amp; Agent Platforming
          </p>
          <h1 className="mt-3 font-display font-bold text-[2.4rem] sm:text-[3.4rem] leading-[1.06] tracking-[-0.038em]">
            Specialized AI agents built on one governed platform.
          </h1>
          <p className="mt-5 text-[17px] leading-[1.65] text-[#66666E] dark:text-[#A7AFBE]">
            From{' '}
            <span className="text-[#17171A] dark:text-white font-medium">Jinvexa</span>—our live{' '}
            <span className="text-[#17171A] dark:text-white font-medium">AI Teaching Agent &amp; AI University</span>
            —to enterprise workflow agents for finance, procurement, and operations, every agent runs inside AgentOS with explicit approvals and full auditability.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={JINVEXA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#2D4EFF] hover:bg-[#1E3CE0] text-white text-[14px] font-semibold transition-colors"
            >
              Try Jinvexa AI University
              <ArrowUpRight size={15} />
            </a>
            <Link
              to="/platform"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E5E5EA] dark:border-white/20 text-[#17171A] dark:text-[#F4F5F8] text-[14px] font-semibold hover:border-[#2D4EFF]/50 hover:text-[#2D4EFF] transition-colors"
            >
              Inspect AgentOS Console
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ FLAGSHIP: JINVEXA AI TEACHING AGENT / AI UNIVERSITY ═══ */}
      <section className="bg-[#08090C] text-[#F4F5F8] py-20 md:py-24 border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.1] text-[11.5px] font-mono text-[#10B981] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              Live in Production · AI University
            </div>
            <h2 className="font-display font-bold text-[2rem] sm:text-[2.7rem] leading-[1.08] tracking-[-0.035em] flex items-center gap-3">
              <GraduationCap className="text-[#7C93FF] shrink-0" size={32} strokeWidth={1.8} />
              <span>Jinvexa Teaching Agent</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#A7AFBE]">
              Think of Jinvexa as an <strong className="text-white font-semibold">AI University</strong> powered by specialized teaching agents. Upload any document, curriculum, or SOP—the agent plans the syllabus, writes lesson scripts, records dual-voice narration, renders 1080p 30fps instructional video, generates assessments, and tutors learners 24/7.
            </p>
            <ul className="mt-6 space-y-2.5 text-[14.5px] text-[#E5E7EB]">
              {[
                'Multi-agent curriculum planner, scriptwriter, renderer & QA auditor',
                'Andrew & Ava voice narration with 1080p 30fps animated lectures',
                'Source-grounded AI tutor answering learner questions with citations',
                'Scheduled YouTube series publishing pipeline (@jinvexa-edu)',
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check size={16} className="text-[#10B981] mt-1 shrink-0" strokeWidth={2.2} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={JINVEXA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#2D4EFF] hover:bg-[#1E3CE0] text-white text-[14px] font-semibold transition-colors"
              >
                Open jinvexa.echelontech.online
                <ArrowUpRight size={15} />
              </a>
              <a
                href={JINVEXA_YT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/20 text-white text-[14px] font-semibold hover:bg-white/[0.06] transition-colors"
              >
                Watch @jinvexa-edu
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.div>
          <div className="lg:col-span-7">
            <JinvexaProductVisual />
          </div>
        </div>
      </section>

      {/* ═══ ENTERPRISE AI AGENTS CATALOG ═══ */}
      <section className="py-20 md:py-24 bg-[#F5F5F7] dark:bg-[#11131A] hairline-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold">
              Agent Catalog
            </p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em]">
              Purpose-built agents for learning and operations.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENTERPRISE_AGENTS.map((agent) => (
              <div
                key={agent.name}
                className="rounded-[24px] p-7 bg-white dark:bg-[#08090C] border border-[#E5E5EA] dark:border-white/[0.09] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 text-[12px] font-mono text-[#66666E] dark:text-[#A7AFBE]">
                      <Bot size={15} className="text-[#2D4EFF]" />
                      <span>{agent.product}</span>
                    </div>
                    <Badge
                      variant={agent.live ? 'default' : 'outline'}
                      className={
                        agent.live
                          ? 'bg-[#059669]/10 text-[#059669] dark:bg-[#10B981]/15 dark:text-[#10B981] border-0'
                          : 'border-[#E5E5EA] dark:border-white/15 text-[#66666E] dark:text-[#A7AFBE]'
                      }
                    >
                      {agent.status}
                    </Badge>
                  </div>
                  <h3 className="font-display font-bold text-[22px] text-[#17171A] dark:text-[#F4F5F8]">
                    {agent.name}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#66666E] dark:text-[#A7AFBE]">
                    {agent.summary}
                  </p>
                  <ul className="mt-5 space-y-2 text-[13.5px] text-[#17171A] dark:text-[#E5E7EB]">
                    {agent.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <Check size={14} className="text-[#2D4EFF] mt-1 shrink-0" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 hairline-t">
                  {agent.href ? (
                    <a
                      href={agent.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2D4EFF] hover:underline"
                    >
                      {agent.cta}
                      <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <Link
                      to={agent.to}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#2D4EFF] hover:underline"
                    >
                      {agent.cta}
                      <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AGENT PLATFORMING (AGENTOS) ═══ */}
      <section className="py-20 md:py-24 bg-[#FFFFFF] dark:bg-[#08090C]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[#2D4EFF] font-semibold">
              Agent Platforming
            </p>
            <h2 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em]">
              Build, govern, and deploy custom AI agents safely.
            </h2>
            <p className="mt-3 text-[16px] text-[#66666E] dark:text-[#A7AFBE]">
              Every ECHELON agent runs on the same AgentOS runtime—giving engineering and IT teams one consistent control plane for routing, memory, guardrails, and observability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORMING_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[20px] p-6 bg-[#F5F5F7] dark:bg-[#11131A] border border-[#E5E5EA] dark:border-white/[0.08]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center mb-4">
                  <pillar.icon size={18} strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-[17px] text-[#17171A] dark:text-[#F4F5F8]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#66666E] dark:text-[#A7AFBE]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              to="/contact?plan=enterprise"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#17171A] dark:bg-[#F4F5F8] text-white dark:text-[#08090C] text-[14px] font-semibold hover:bg-[#2D4EFF] dark:hover:bg-[#2D4EFF] dark:hover:text-white transition-colors"
            >
              Book an AI Agents walkthrough
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/architecture"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full border border-[#E5E5EA] dark:border-white/20 text-[14px] font-semibold hover:border-[#2D4EFF]/50 hover:text-[#2D4EFF] transition-colors"
            >
              Review Security &amp; Architecture
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
