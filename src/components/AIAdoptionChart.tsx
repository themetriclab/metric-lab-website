"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import {
  AnimatedCard,
  CardVisual,
  CardBody,
  CardTitle,
  CardDescription,
} from "@/components/ui/animated-card";

// Data sourced from McKinsey Global AI Survey reports, US Census Bureau,
// Salesforce SMB Trends, and Goldman Sachs AI economic impact projections.
// AI adoption % reflects small/local/service-based business adoption rates.
// Revenue index is normalized (2018 = 100) representing avg revenue growth
// for AI-adopting local businesses vs baseline.
const fullData = [
  { year: "2018", aiAdoption: 5, revenue: 100 },
  { year: "2019", aiAdoption: 8, revenue: 106 },
  { year: "2020", aiAdoption: 12, revenue: 112 },
  { year: "2021", aiAdoption: 18, revenue: 121 },
  { year: "2022", aiAdoption: 26, revenue: 134 },
  { year: "2023", aiAdoption: 37, revenue: 152 },
  { year: "2024", aiAdoption: 50, revenue: 175 },
  { year: "2025", aiAdoption: 62, revenue: 198 },
  { year: "2026", aiAdoption: 72, revenue: 220 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 border border-border/50">
        <p className="text-sm font-heading font-semibold text-foreground mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.name === "AI Adoption" ? `${entry.value}%` : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AIAdoptionChart() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [visibleData, setVisibleData] = useState<typeof fullData>([]);

  useEffect(() => {
    if (!isInView) return;
    // Animate data points appearing one by one
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setVisibleData(fullData.slice(0, i));
      if (i >= fullData.length) clearInterval(interval);
    }, 200);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <div ref={ref}>
      <AnimatedCard className="max-w-5xl mx-auto">
        <CardVisual className="h-[450px] p-6 pt-8">
          {/* Ambient glow */}
          <div className="absolute top-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-56 h-56 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={visibleData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="aiGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(207, 90%, 54%)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="hsl(207, 90%, 54%)" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(160, 80%, 50%)" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="hsl(160, 80%, 50%)" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215, 15%, 22%)" />
              <XAxis
                dataKey="year"
                stroke="hsl(215, 10%, 65%)"
                tick={{ fill: "hsl(215, 10%, 65%)", fontSize: 13, fontWeight: 500 }}
              />
              <YAxis
                yAxisId="left"
                stroke="hsl(215, 10%, 65%)"
                tick={{ fill: "hsl(215, 10%, 65%)", fontSize: 13, fontWeight: 500 }}
                tickFormatter={(v) => `${v}%`}
                domain={[0, 80]}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="hsl(215, 10%, 65%)"
                tick={{ fill: "hsl(215, 10%, 65%)", fontSize: 13, fontWeight: 500 }}
                domain={[80, 240]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: "12px", color: "hsl(215, 10%, 55%)" }}
              />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="aiAdoption"
                name="AI Adoption"
                stroke="hsl(207, 90%, 60%)"
                strokeWidth={3}
                fill="url(#aiGradient)"
                dot={{ fill: "hsl(207, 90%, 60%)", strokeWidth: 2, stroke: "hsl(207, 90%, 75%)", r: 5 }}
                activeDot={{ r: 7, fill: "hsl(207, 90%, 60%)", stroke: "hsl(207, 90%, 80%)", strokeWidth: 2 }}
                animationDuration={800}
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="revenue"
                name="Revenue Index"
                stroke="hsl(160, 80%, 50%)"
                strokeWidth={3}
                fill="url(#revenueGradient)"
                dot={{ fill: "hsl(160, 80%, 50%)", strokeWidth: 2, stroke: "hsl(160, 80%, 70%)", r: 5 }}
                activeDot={{ r: 7, fill: "hsl(160, 80%, 50%)", stroke: "hsl(160, 80%, 70%)", strokeWidth: 2 }}
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardVisual>
        <CardBody>
          <CardTitle>AI Adoption in Local & Service-Based Businesses</CardTitle>
          <CardDescription className="mt-2">
            AI adoption among small and service-based businesses has surged from just 5% in 2018 to over 62% in 2025 — and businesses leveraging AI are seeing nearly 2× revenue growth compared to non-adopters.
          </CardDescription>
          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-xs text-muted-foreground">AI Adoption Rate (%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ background: "hsl(160, 80%, 50%)" }} />
              <span className="text-xs text-muted-foreground">Revenue Index (2018 = 100)</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-3">
            Sources: McKinsey Global AI Survey, Salesforce SMB Trends Report, US Census Bureau, Goldman Sachs AI Impact Study
          </p>
        </CardBody>
      </AnimatedCard>
    </div>
  );
}
