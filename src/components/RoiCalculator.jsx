import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';

export default function RoiCalculator() {
  const [monthlyTasks, setMonthlyTasks] = useState([1500]);
  const [minsPerTask, setMinsPerTask] = useState([14]);
  const [hourlyCost, setHourlyCost] = useState([28]);
  const navigate = useNavigate();

  const metrics = useMemo(() => {
    const automationRate = 0.78;
    const annualHoursSaved = Math.round(((monthlyTasks[0] * minsPerTask[0]) / 60) * 12 * automationRate);
    const annualSavings = Math.round(annualHoursSaved * hourlyCost[0]);
    const paybackMonths = Math.max(1.2, Math.min(9.5, 48000 / Math.max(annualSavings, 1) * 12)).toFixed(1);
    return { annualHoursSaved, annualSavings, paybackMonths };
  }, [monthlyTasks, minsPerTask, hourlyCost]);

  return (
    <Card className="p-7 sm:p-10 bg-card border-border">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-7">
          <div>
            <Badge variant="primary">Interactive ROI Calculator</Badge>
            <h2 className="mt-3 font-display font-bold text-2xl sm:text-3xl">
              Estimate your annual automation savings.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Modeled conservatively at 78% autonomous resolution with human approval gates on exceptions.
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm font-medium mb-3">
                <span>Monthly Workflows / Invoices / Tickets</span>
                <span className="font-mono text-[#2D4EFF] font-semibold">
                  {monthlyTasks[0].toLocaleString()}
                </span>
              </div>
              <Slider min={200} max={10000} step={100} value={monthlyTasks} onValueChange={setMonthlyTasks} />
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium mb-3">
                <span>Average Manual Minutes per Task</span>
                <span className="font-mono text-[#2D4EFF] font-semibold">{minsPerTask[0]} min</span>
              </div>
              <Slider min={3} max={45} step={1} value={minsPerTask} onValueChange={setMinsPerTask} />
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium mb-3">
                <span>Blended Team Hourly Cost (USD)</span>
                <span className="font-mono text-[#2D4EFF] font-semibold">${hourlyCost[0]} / hr</span>
              </div>
              <Slider min={10} max={120} step={2} value={hourlyCost} onValueChange={setHourlyCost} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-[22px] bg-[#08090C] text-[#F5F5F7] p-7 border border-white/10 shadow-dark">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#9CA3AF]">
            Projected Annual Impact
          </p>
          <p className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] mt-3 text-white">
            ${metrics.annualSavings.toLocaleString()}
          </p>
          <p className="text-sm text-[#9CA3AF] mt-1">Estimated annual cost reduction</p>

          <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
            <div>
              <p className="font-display font-bold text-2xl text-[#10B981]">
                {metrics.annualHoursSaved.toLocaleString()}
              </p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">Hours saved / year</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl text-[#7C93FF]">
                {metrics.paybackMonths} mo
              </p>
              <p className="text-xs text-[#9CA3AF] mt-0.5">Estimated payback</p>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full mt-7"
            onClick={() =>
              navigate(`/contact?plan=enterprise&savings=${metrics.annualSavings}`)
            }
          >
            Claim This ROI Walkthrough
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </Card>
  );
}
