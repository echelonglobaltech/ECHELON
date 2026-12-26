import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, RotateCw } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const PRESETS = {
  invoice: {
    name: 'Invoice 3-Way Match',
    throughput: '1,240 docs / hr',
    steps: [
      'Ingest supplier PDF via webhook',
      'Extract line items & tax codes',
      'Match PO + GRN quantities',
      'Check variance policy (< 2%)',
      'Queue draft voucher for CFO',
    ],
  },
  po: {
    name: 'Vendor PO Approval',
    throughput: '420 POs / day',
    steps: [
      'Detect SKU below safety buffer',
      'Run 45-day demand forecast',
      'Score 3 approved supplier bids',
      'Draft PO with savings summary',
      'Notify buyer for one-click approve',
    ],
  },
  sla: {
    name: 'SLA Incident Triage',
    throughput: '3,800 tickets / day',
    steps: [
      'Classify ticket urgency & module',
      'Redact PII before RAG lookup',
      'Retrieve cited SOP & runbook',
      'Draft verified response',
      'Escalate P1 breach to owner',
    ],
  },
  jinvexa: {
    name: 'Jinvexa Course Generation',
    throughput: '1080p · 30 fps',
    steps: [
      'Audit source SOP for quality & safety',
      'Plan balanced Text / Audio / Video',
      'Synthesize Andrew & Ava narration',
      'Render themed 1080p animated slides',
      'Publish course to org workspace',
    ],
  },
};

export default function AutomationPipelineDiagram() {
  const [presetKey, setPresetKey] = useState('invoice');
  const [stepIdx, setStepIdx] = useState(PRESETS.invoice.steps.length);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  const preset = PRESETS[presetKey];

  useEffect(() => () => timerRef.current && clearInterval(timerRef.current), []);

  const choose = (k) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setPresetKey(k);
    setStepIdx(PRESETS[k].steps.length);
  };

  const run = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(true);
    setStepIdx(0);
    let n = 0;
    timerRef.current = setInterval(() => {
      n += 1;
      setStepIdx(n);
      if (n >= preset.steps.length) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setRunning(false);
      }
    }, 360);
  };

  return (
    <Card className="p-6 sm:p-8 bg-card">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-border">
        <div className="flex flex-wrap gap-2">
          {Object.entries(PRESETS).map(([k, p]) => (
            <button
              key={k}
              type="button"
              onClick={() => choose(k)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all ${
                presetKey === k
                  ? 'bg-[#111216] text-white dark:bg-[#F5F5F7] dark:text-[#111216]'
                  : 'border border-border text-muted-foreground hover:border-[#2D4EFF]/40'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Badge variant="outline">{preset.throughput}</Badge>
          <Button variant="primary" size="sm" onClick={run} disabled={running}>
            {running ? <RotateCw size={13} className="animate-spin" /> : <Play size={13} fill="currentColor" />}
            {running ? 'Running…' : 'Run Pipeline'}
          </Button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 md:grid-cols-5 gap-3.5">
        {preset.steps.map((label, idx) => {
          const done = idx < stepIdx;
          return (
            <motion.div
              key={label}
              animate={{ opacity: done ? 1 : 0.35, y: done ? 0 : 4 }}
              transition={{ duration: 0.24 }}
              className={`rounded-2xl p-4 border flex flex-col justify-between min-h-[120px] ${
                done
                  ? 'bg-[#F8F8F6] dark:bg-[#08090C] border-[#2D4EFF]/40'
                  : 'bg-muted/30 border-border'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10.5px] text-[#2D4EFF] font-semibold">
                  STEP 0{idx + 1}
                </span>
                <CheckCircle2
                  size={15}
                  className={done ? 'text-[#10B981]' : 'text-muted-foreground/40'}
                />
              </div>
              <p className="text-[13.5px] font-medium mt-3 leading-snug">{label}</p>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
}
