import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  BookOpen,
  CheckCircle2,
  Database,
  FileCheck2,
  Headphones,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Workflow,
} from 'lucide-react';

/**
 * Cohesive, theme-native software visuals with exact Light/Dark parity.
 * Interactive Hero workspace + crisp Jinvexa, ERP Core, and AgentOS previews.
 */

const HERO_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'jinvexa', label: 'Jinvexa Cloud' },
  { id: 'erp', label: 'ERP Core' },
  { id: 'agentos', label: 'AgentOS' },
];

export function HeroPlatformVisual() {
  const [tab, setTab] = useState('overview');

  return (
    <div className="w-full rounded-[24px] border border-[#E5E5EA] dark:border-white/[0.1] bg-white dark:bg-[#11131A] shadow-[0_32px_90px_-24px_rgba(17,18,22,0.14)] dark:shadow-[0_36px_100px_-24px_rgba(0,0,0,0.65)] ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.05] overflow-hidden text-left">
      {/* Window chrome + interactive switcher */}
      <div className="px-4 sm:px-5 py-3 border-b border-[#E5E5EA] dark:border-white/[0.08] bg-[#F5F5F7]/80 dark:bg-[#08090C]/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB] dark:bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB] dark:bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#D1D5DB] dark:bg-white/20" />
          <span className="ml-2 font-mono text-[11px] text-[#66666E] dark:text-[#A7AFBE]">
            echelon.workspace
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06] p-1 w-full sm:w-auto overflow-x-auto no-scrollbar">
          {HERO_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`relative px-3 py-1.5 sm:py-1 rounded-full text-[11.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#17171A] dark:text-white'
                    : 'text-[#66666E] dark:text-[#A7AFBE] hover:text-[#17171A] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-visual-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white dark:bg-[#1C1F29] shadow-sm border border-black/[0.05] dark:border-white/[0.08]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {tab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E5EA] dark:divide-white/[0.08]">
              <div className="p-5 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center">
                      <Video size={17} strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#059669] dark:text-[#10B981] font-semibold">
                      Live
                    </span>
                  </div>
                  <p className="font-display font-bold text-[17px]">Jinvexa Cloud</p>
                  <p className="text-[12.5px] text-[#66666E] dark:text-[#A7AFBE] mt-1">
                    SOP → Course, Audio &amp; 1080p Video
                  </p>
                </div>
                <div className="mt-6 space-y-2 font-mono text-[11px] tabular-nums">
                  <div className="flex h-2 rounded-full overflow-hidden bg-[#E5E5EA] dark:bg-white/10">
                    <div className="bg-[#2D4EFF] w-[45%]" />
                    <div className="bg-[#10B981] w-[30%]" />
                    <div className="bg-[#7C93FF] w-[25%]" />
                  </div>
                  <div className="flex justify-between text-[#66666E] dark:text-[#A7AFBE]">
                    <span>Video 45%</span>
                    <span>Audio 30%</span>
                    <span>Text 25%</span>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center">
                      <Database size={17} strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#66666E] dark:text-[#A7AFBE] font-semibold">
                      4 Modules
                    </span>
                  </div>
                  <p className="font-display font-bold text-[17px]">Echelon ERP Core</p>
                  <p className="text-[12.5px] text-[#66666E] dark:text-[#A7AFBE] mt-1">
                    Finance, Procurement, Inventory &amp; HR
                  </p>
                </div>
                <div className="mt-6 space-y-2 text-[12px] tabular-nums">
                  <div className="flex justify-between py-1.5 border-b border-[#E5E5EA] dark:border-white/[0.06]">
                    <span className="text-[#66666E] dark:text-[#A7AFBE]">Invoice Match (sample)</span>
                    <span className="font-mono font-medium">99.6%</span>
                  </div>
                  <div className="flex justify-between pt-0.5">
                    <span className="text-[#66666E] dark:text-[#A7AFBE]">Ledger Sync</span>
                    <span className="font-mono font-medium text-[#059669] dark:text-[#10B981]">Real-time</span>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-xl bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center">
                      <Sparkles size={17} strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#66666E] dark:text-[#A7AFBE] font-semibold">
                      Guardrailed
                    </span>
                  </div>
                  <p className="font-display font-bold text-[17px]">AgentOS Runtime</p>
                  <p className="text-[12.5px] text-[#66666E] dark:text-[#A7AFBE] mt-1">
                    Multi-agent routing &amp; approval gates
                  </p>
                </div>
                <div className="mt-6 space-y-1.5 text-[12px]">
                  {['Trigger validated', 'Policy & RBAC verified', 'Audit log committed'].map((line) => (
                    <div key={line} className="flex items-center gap-2">
                      <CheckCircle2 size={13} className="text-[#10B981] shrink-0" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'jinvexa' && (
            <div className="p-6 sm:p-8">
              <JinvexaProductVisual embedded />
            </div>
          )}

          {tab === 'erp' && (
            <div className="p-6 sm:p-8">
              <ErpWorkspaceVisual embedded />
            </div>
          )}

          {tab === 'agentos' && (
            <div className="p-6 sm:p-8">
              <AgentOsFlowVisual embedded />
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function JinvexaProductVisual({ embedded = false }) {
  return (
    <div
      className={
        embedded
          ? 'w-full text-[#17171A] dark:text-[#F4F5F8]'
          : 'w-full rounded-[24px] border border-white/[0.12] bg-[#11131A] p-6 sm:p-7 text-[#F4F5F8] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.5)] ring-1 ring-inset ring-white/[0.05]'
      }
    >
      {!embedded && (
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08] font-mono text-[11.5px] text-[#A7AFBE]">
          <span>jinvexa.echelontech.online / course-studio</span>
          <span className="text-[#10B981]">● 1080p · 30 fps</span>
        </div>
      )}

      <div
        className={`rounded-2xl p-5 mb-5 flex items-center justify-between gap-4 border ${
          embedded
            ? 'bg-[#F5F5F7] dark:bg-[#08090C] border-[#E5E5EA] dark:border-white/[0.08]'
            : 'bg-[#08090C] border-white/[0.08]'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-[#2D4EFF] text-white flex items-center justify-center shrink-0">
            <Play size={16} fill="currentColor" className="ml-0.5" />
          </div>
          <div>
            <p className="font-display font-bold text-[15px]">
              Lesson 1 · Operations &amp; Compliance Fundamentals
            </p>
            <p className={`text-[12px] mt-0.5 ${embedded ? 'text-[#66666E] dark:text-[#A7AFBE]' : 'text-[#A7AFBE]'}`}>
              Narrated by Andrew &amp; Ava · Light Editorial Theme
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block font-mono text-[11px] tabular-nums text-[#2D4EFF] dark:text-[#7C93FF]">
          03:02
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 tabular-nums">
        {[
          { icon: Video, label: 'Video', pct: '45%', color: 'text-[#2D4EFF] dark:text-[#7C93FF]' },
          { icon: Headphones, label: 'Audio', pct: '30%', color: 'text-[#059669] dark:text-[#10B981]' },
          { icon: BookOpen, label: 'Reading', pct: '25%', color: embedded ? 'text-[#17171A] dark:text-[#E5E7EB]' : 'text-[#E5E7EB]' },
        ].map((f) => (
          <div
            key={f.label}
            className={`rounded-xl p-4 text-center border ${
              embedded
                ? 'bg-[#F5F5F7] dark:bg-[#08090C] border-[#E5E5EA] dark:border-white/[0.08]'
                : 'bg-[#08090C] border-white/[0.08]'
            }`}
          >
            <f.icon size={16} className={`mx-auto mb-2 ${f.color}`} />
            <p className={`font-display font-bold text-lg ${f.color}`}>{f.pct}</p>
            <p className={`font-mono text-[10.5px] uppercase tracking-[0.06em] mt-0.5 ${embedded ? 'text-[#66666E] dark:text-[#A7AFBE]' : 'text-[#A7AFBE]'}`}>
              {f.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErpWorkspaceVisual({ embedded = false }) {
  const rows = [
    { ref: 'INV-4821', scope: 'PO-9904 Match', value: '$14,280', status: 'CFO Queue' },
    { ref: 'RFQ-0312', scope: 'SKU-402 Restock', value: '8.2% saved', status: 'Draft PO' },
    { ref: 'WH-NORTH', scope: '45-Day Forecast', value: '12d cover', status: 'Balanced' },
    { ref: 'HR-ONB04', scope: 'Jinvexa Cohort', value: '4 courses', status: 'Active' },
  ];

  return (
    <div
      className={
        embedded
          ? 'w-full text-[#17171A] dark:text-[#F4F5F8]'
          : 'w-full rounded-[22px] border border-[#E5E5EA] dark:border-white/[0.1] bg-white dark:bg-[#11131A] p-5 sm:p-6 shadow-soft dark:shadow-dark ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.05] text-[#17171A] dark:text-[#F4F5F8]'
      }
    >
      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E5EA] dark:border-white/[0.08]">
        <div className="flex items-center gap-2 text-[13px] font-semibold">
          <Layers size={15} className="text-[#2D4EFF]" />
          <span>Echelon ERP Core · Live Modules</span>
        </div>
        <span className="font-mono text-[10.5px] text-[#059669] dark:text-[#10B981]">● Synced</span>
      </div>

      <div className="space-y-2.5 tabular-nums">
        {rows.map((r) => (
          <div
            key={r.ref}
            className="grid grid-cols-12 items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] dark:bg-[#08090C] border border-[#E5E5EA]/80 dark:border-white/[0.06] text-[12px]"
          >
            <span className="col-span-3 font-mono font-semibold">{r.ref}</span>
            <span className="col-span-4 text-[#66666E] dark:text-[#A7AFBE] truncate">{r.scope}</span>
            <span className="col-span-2 font-mono text-right">{r.value}</span>
            <span className="col-span-3 text-right font-mono text-[10.5px] text-[#2D4EFF] dark:text-[#7C93FF] font-semibold">
              {r.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AgentOsFlowVisual({ embedded = false }) {
  const nodes = [
    { icon: Activity, label: 'Trigger', sub: 'Webhook / Doc' },
    { icon: Sparkles, label: 'Planner Agent', sub: 'Route & Reason' },
    { icon: ShieldCheck, label: 'Policy Guard', sub: 'RBAC & Schema' },
    { icon: FileCheck2, label: 'Audit Output', sub: 'Signed Trace' },
  ];

  return (
    <div
      className={
        embedded
          ? 'w-full text-[#17171A] dark:text-[#F4F5F8]'
          : 'w-full rounded-[22px] border border-[#E5E5EA] dark:border-white/[0.1] bg-white dark:bg-[#11131A] p-5 sm:p-6 shadow-soft dark:shadow-dark ring-1 ring-inset ring-black/[0.03] dark:ring-white/[0.05] text-[#17171A] dark:text-[#F4F5F8]'
      }
    >
      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E5EA] dark:border-white/[0.08]">
        <div className="flex items-center gap-2 text-[13px] font-semibold">
          <Workflow size={15} className="text-[#2D4EFF]" />
          <span>AgentOS Execution Pipeline</span>
        </div>
        <span className="font-mono text-[10.5px] text-[#2D4EFF] dark:text-[#7C93FF]">Deterministic</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {nodes.map((n, i) => (
          <div
            key={n.label}
            className="p-3.5 rounded-xl bg-[#F5F5F7] dark:bg-[#08090C] border border-[#E5E5EA]/80 dark:border-white/[0.06] flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-[#2D4EFF]/10 text-[#2D4EFF] flex items-center justify-center shrink-0">
              <n.icon size={15} />
            </div>
            <div>
              <p className="text-[12.5px] font-semibold leading-tight">
                {i + 1}. {n.label}
              </p>
              <p className="font-mono text-[10px] text-[#66666E] dark:text-[#A7AFBE] mt-0.5">{n.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-[#E5E5EA] dark:border-white/[0.08] flex items-center justify-between font-mono text-[10.5px] text-[#66666E] dark:text-[#A7AFBE]">
        <span className="inline-flex items-center gap-1.5">
          <Users size={12} /> Human approval gates
        </span>
        <span className="text-[#059669] dark:text-[#10B981]">Zero blind writes</span>
      </div>
    </div>
  );
}
