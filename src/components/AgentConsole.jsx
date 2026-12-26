import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCircle2, Copy, Play, RotateCw } from 'lucide-react';
import { AGENT_SIMULATIONS } from '@/data/platformData';

const KEYS = Object.keys(AGENT_SIMULATIONS);

export default function AgentConsole() {
  const [activeKey, setActiveKey] = useState('finance');
  const [visibleSteps, setVisibleSteps] = useState(AGENT_SIMULATIONS.finance.steps.length);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const sim = AGENT_SIMULATIONS[activeKey];
  const jsonText = JSON.stringify(sim.payload, null, 2);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const selectAgent = (key) => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(false);
    setActiveKey(key);
    setVisibleSteps(AGENT_SIMULATIONS[key].steps.length);
    setCopied(false);
  };

  const runSimulation = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setRunning(true);
    setVisibleSteps(0);
    let count = 0;
    timerRef.current = setInterval(() => {
      count += 1;
      setVisibleSteps(count);
      if (count >= sim.steps.length) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        setRunning(false);
      }
    }, 340);
  };

  const copyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard error */
    }
  };

  const totalMs = sim.steps.slice(0, visibleSteps).reduce((sum, s) => sum + s.ms, 0);

  return (
    <section
      id="console"
      className="py-24 md:py-32 bg-[#F5F5F7] dark:bg-[#08090C] text-[#17171A] dark:text-[#F4F5F8] hairline-t"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] font-semibold text-[#2D4EFF]">
              Interactive Simulator
            </span>
            <h2 className="mt-2.5 font-display font-bold text-[2.1rem] sm:text-[2.75rem] leading-[1.1]">
              Watch an autonomous workflow execute step by step.
            </h2>
            <p className="mt-3 text-[16px] text-[#66666E] dark:text-[#A7AFBE]">
              Select any blueprint below and trigger a live trace from event intake through policy verification and ERP output.
            </p>
          </div>

          <button
            type="button"
            onClick={runSimulation}
            disabled={running}
            className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2D4EFF] hover:bg-[#1E3CE0] disabled:opacity-60 text-white text-[14px] font-semibold transition-colors shrink-0"
          >
            {running ? <RotateCw size={15} className="animate-spin" /> : <Play size={15} fill="currentColor" />}
            {running ? 'Running Trace…' : 'Run Simulation'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-3 flex flex-col gap-2.5" role="tablist" aria-label="Agent simulations">
            {KEYS.map((key) => {
              const item = AGENT_SIMULATIONS[key];
              const active = key === activeKey;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectAgent(key)}
                  className={`text-left p-4 rounded-2xl border transition-all ${
                    active
                      ? 'bg-white dark:bg-[#11131A] border-[#2D4EFF] shadow-[0_0_0_1px_rgba(45,78,255,0.28)]'
                      : 'bg-white/70 dark:bg-[#11131A]/60 border-[#E5E5EA] dark:border-white/10 hover:border-[#2D4EFF]/40'
                  }`}
                >
                  <p className="text-[14.5px] font-semibold text-[#17171A] dark:text-white">{item.name}</p>
                  <p className="mt-1 font-mono text-[11px] text-[#66666E] dark:text-[#A7AFBE] truncate">{item.blueprint}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-9 rounded-[24px] border border-[#E5E5EA] dark:border-white/10 bg-white dark:bg-[#11131A] overflow-hidden shadow-soft dark:shadow-dark flex flex-col">
            <div className="px-5 py-3.5 hairline-b flex flex-wrap items-center justify-between gap-3 bg-[#F5F5F7]/70 dark:bg-[#08090C]/70 font-mono text-[12px]">
              <span className="text-[#17171A] dark:text-[#E5E7EB] font-medium">{sim.blueprint}</span>
              <div className="flex items-center gap-3">
                <span className="text-[#66666E] dark:text-[#A7AFBE]">Latency: {totalMs} ms</span>
                <span className="inline-flex items-center gap-1.5 text-[#059669] dark:text-[#10B981]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                  {running ? 'Executing' : 'Complete'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 flex-1">
              <div className="xl:col-span-7 p-5 sm:p-6 border-b xl:border-b-0 xl:border-r border-[#E5E5EA] dark:border-white/10 space-y-3">
                <p className="text-[13.5px] text-[#66666E] dark:text-[#A7AFBE] mb-2">{sim.summary}</p>
                {sim.steps.map((step, idx) => {
                  const done = idx < visibleSteps;
                  return (
                    <motion.div
                      key={step.stage}
                      initial={false}
                      animate={{ opacity: done ? 1 : 0.35, x: done ? 0 : 6 }}
                      transition={{ duration: 0.25 }}
                      className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                        done
                          ? 'bg-[#F5F5F7] dark:bg-[#08090C]/70 border-[#E5E5EA] dark:border-white/10'
                          : 'bg-[#F5F5F7]/40 dark:bg-[#08090C]/30 border-[#E5E5EA]/60 dark:border-white/5'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          size={16}
                          strokeWidth={1.8}
                          className={`mt-0.5 shrink-0 ${done ? 'text-[#10B981]' : 'text-[#9CA3AF]'}`}
                        />
                        <div>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[#2D4EFF]">
                            {step.stage}
                          </span>
                          <p className="text-[13.5px] font-medium text-[#17171A] dark:text-white mt-0.5">{step.title}</p>
                          <p className="font-mono text-[11px] text-[#66666E] dark:text-[#A7AFBE] mt-0.5">{step.tool}</p>
                        </div>
                      </div>
                      <span className="font-mono text-[11px] text-[#66666E] dark:text-[#A7AFBE] shrink-0">
                        {done ? `${step.ms} ms` : '…'}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              <div className="xl:col-span-5 p-5 sm:p-6 bg-[#08090C] text-[#F4F5F8] flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#A7AFBE]">
                    Structured Output
                  </span>
                  <button
                    type="button"
                    onClick={copyJson}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-white/15 text-[11.5px] font-mono text-[#E5E7EB] hover:border-white/30 transition-colors"
                  >
                    {copied ? <Check size={12} className="text-[#10B981]" /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="font-mono text-[12px] leading-[1.7] text-[#E5E7EB] overflow-x-auto flex-1">
                  {visibleSteps >= sim.steps.length ? jsonText : '{\n  "status": "running_simulation"\n}'}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
