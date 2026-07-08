import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { Calculator, TrendingDown, PhoneOff, DollarSign } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

function positionToValue(position: number): number {
  const raw =
    position <= 75
      ? (position / 75) * 2000
      : 2000 + ((position - 75) / 25) * 3000;
  return Math.round(raw / 50) * 50;
}

export default function MissedRevenueCalculator() {
  const [missedCallsPerWeek, setMissedCallsPerWeek] = useState(12);
  const [sliderPosition, setSliderPosition] = useState(7.5); // 7.5% → $200
  const avgJobValue = useMemo(
    () => positionToValue(sliderPosition),
    [sliderPosition]
  );

  const missedCallsPerMonth = missedCallsPerWeek * 4;
  const realOpportunities = Math.round(missedCallsPerMonth * 0.6);
  const potentialMissedRevenue = realOpportunities * avgJobValue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
          <Calculator className="w-4 h-4" />
          Missed Revenue Calculator
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          How Much Revenue Are You Losing?
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Try it yourself — adjust the sliders to match your business and see how much missed calls could be costing you every month.
        </p>
      </div>

      <div className="relative rounded-2xl border border-white/10 bg-card/60 backdrop-blur-sm p-6 md:p-10 overflow-hidden">
        <GlowingEffect spread={60} glow={true} disabled={false} proximity={100} borderWidth={1.5} />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-red-500/5 pointer-events-none" />

        <div className="relative z-10 space-y-10">
          {/* Slider: Missed Calls Per Week */}
          <div>
            <div className="flex justify-between items-end mb-3">
              <label className="text-sm font-medium text-foreground">
                Missed Calls Per Week
              </label>
              <span className="text-2xl font-bold text-primary tabular-nums">
                {missedCallsPerWeek}
              </span>
            </div>
            <Slider
              value={[missedCallsPerWeek]}
              onValueChange={(v) => setMissedCallsPerWeek(v[0])}
              min={0}
              max={50}
              step={1}
              showTooltip
              tooltipContent={(v) => `${v} calls`}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1.5">
              <span>0</span>
              <span>50 calls/week</span>
            </div>
          </div>

          {/* Slider: Average Job Value */}
          <div>
            <div className="flex justify-between items-end mb-3">
              <label className="text-sm font-medium text-foreground">
                Average Job Value
              </label>
              <span className="text-2xl font-bold text-primary tabular-nums">
                ${avgJobValue.toLocaleString()}
              </span>
            </div>
            <div className="relative">
              <Slider
                value={[sliderPosition]}
                onValueChange={(v) => setSliderPosition(v[0])}
                min={0}
                max={100}
                step={1}
                showTooltip
                tooltipContent={(pos) => `$${positionToValue(pos).toLocaleString()}`}
              />
              <div className="absolute top-1/2 left-3/4 -translate-x-1/2 -translate-y-1/2 w-px h-3 bg-muted-foreground/40 pointer-events-none" />
            </div>
            <div className="relative text-xs text-muted-foreground mt-1.5 h-4">
              <span className="absolute left-0">$0</span>
              <span className="absolute left-3/4 -translate-x-1/2">$2,000</span>
              <span className="absolute right-0">$5,000</span>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
            <div className="rounded-xl bg-background/60 border border-white/10 p-5 text-center">
              <PhoneOff className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Missed Calls / Month</p>
              <p className="text-3xl font-bold text-foreground tabular-nums">
                {missedCallsPerMonth}
              </p>
            </div>
            <div className="rounded-xl bg-background/60 border border-white/10 p-5 text-center">
              <TrendingDown className="w-5 h-5 text-muted-foreground mx-auto mb-2" />
              <p className="text-xs text-muted-foreground mb-1">Real Opportunities (60%)</p>
              <p className="text-3xl font-bold text-foreground tabular-nums">
                {realOpportunities}
              </p>
            </div>
            <div className="rounded-xl bg-primary/10 border border-primary/20 p-5 text-center">
              <DollarSign className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xs text-primary/70 mb-1">Potential Missed Revenue / Month</p>
              <p className="text-3xl font-bold text-primary tabular-nums">
                ${potentialMissedRevenue.toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            Assumes 60% of missed calls are real service opportunities. Even inquiries that don't convert immediately benefit from a professional first impression.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
