"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { Scale, TrendingUp, AlertTriangle, Sparkles, Trophy } from "lucide-react";
import { useProjectStore } from "@/store/projectStore";
import { formatCurrency, getScoreColor, getScoreLabel } from "@/lib/calculations";
import { generateAIAnalysis } from "@/lib/aiAnalyst";
import { DEMAND_CATEGORIES } from "@/lib/constants";

const SCORE_METRICS = [
  { key: "compatibilityScore", label: "Compatibility" },
  { key: "equalityPercent", label: "Equality" },
  { key: "affordabilityScore", label: "Affordability" },
  { key: "practicalityScore", label: "Practicality" },
  { key: "mutualAgreementScore", label: "Agreement" },
];

function AnimatedCounter({ value, duration = 1200 }: { value: number; duration?: number }) {
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);

  return <>{display.toLocaleString()}</>;
}

function ScoreRing({
  score,
  label,
  size = 80,
}: {
  score: number;
  label: string;
  size?: number;
}) {
  const color = getScoreColor(score);
  const circumference = Math.PI * (size - 8) * 0.8;
  const progress = (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width={size} height={size * 0.7} viewBox={`0 0 ${size} ${size * 0.7}`}>
        <path
          d={`M ${size * 0.1} ${size * 0.65} A ${(size - 8) / 2} ${(size - 8) / 2} 0 0 1 ${size * 0.9} ${size * 0.65}`}
          fill="none"
          stroke="rgba(200,169,81,0.15)"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d={`M ${size * 0.1} ${size * 0.65} A ${(size - 8) / 2} ${(size - 8) / 2} 0 0 1 ${size * 0.9} ${size * 0.65}`}
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${progress} ${circumference}`}
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
        <text
          x={size / 2}
          y={size * 0.5}
          textAnchor="middle"
          fill={color}
          fontSize={size * 0.22}
          fontWeight="bold"
          fontFamily="Playfair Display"
        >
          {score}
        </text>
      </svg>
      <span className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
        {label}
      </span>
    </div>
  );
}

export function ComparisonPanel() {
  const { project, calculations } = useProjectStore();
  const calc = calculations;

  const aiAnalysis = useMemo(() => {
    if (!calc) return null;
    return generateAIAnalysis(project.demands, calc);
  }, [project.demands, calc]);

  if (!calc) {
    return (
      <div className="glass-card p-6 h-full flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-3 opacity-30">📊</div>
          <p style={{ color: "var(--text-muted)" }}>Add demands to see comparison</p>
        </div>
      </div>
    );
  }

  const brideName = project.coupleInfo.brideName || "Bride";
  const groomName = project.coupleInfo.groomName || "Groom";

  // Bar chart data
  const barData = [
    {
      name: "Total",
      Bride: Math.round(calc.bride.total / 1000),
      Groom: Math.round(calc.groom.total / 1000),
    },
    {
      name: "Accepted",
      Bride: Math.round(calc.bride.acceptedTotal / 1000),
      Groom: Math.round(calc.groom.acceptedTotal / 1000),
    },
    {
      name: "Essential",
      Bride: Math.round(calc.bride.essentialTotal / 1000),
      Groom: Math.round(calc.groom.essentialTotal / 1000),
    },
  ];

  // Pie chart: category breakdown
  const categoryData = DEMAND_CATEGORIES.map((cat) => {
    const val =
      (calc.bride.byCategory[cat.id] || 0) +
      (calc.groom.byCategory[cat.id] || 0);
    return { name: cat.label, value: val, icon: cat.icon, color: cat.color };
  }).filter((d) => d.value > 0);

  // Radar data
  const radarData = SCORE_METRICS.map(({ key, label }) => ({
    subject: label,
    score: calc[key as keyof typeof calc] as number,
  }));

  const bridePercent =
    calc.combined > 0 ? Math.round((calc.bride.total / calc.combined) * 100) : 50;
  const groomPercent = 100 - bridePercent;

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Balance bar */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <h3
            className="text-base font-bold"
            style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
          >
            ⚖️ Demand Balance
          </h3>
          <Scale size={18} style={{ color: "var(--gold)" }} />
        </div>

        {/* Combined total */}
        <div className="text-center mb-4">
          <div
            className="text-3xl font-black"
            style={{ fontFamily: "Playfair Display", color: "var(--gold)" }}
          >
            {formatCurrency(calc.combined, project.currency)}
          </div>
          <div className="text-xs" style={{ color: "var(--text-muted)" }}>
            Combined Total
          </div>
        </div>

        {/* Side totals */}
        <div className="flex justify-between text-sm mb-2">
          <span style={{ color: "#e11d48" }}>
            👰 {brideName}: {formatCurrency(calc.bride.total, project.currency)}
          </span>
          <span style={{ color: "#1d4ed8" }}>
            🤴 {groomName}: {formatCurrency(calc.groom.total, project.currency)}
          </span>
        </div>

        {/* Balance bar */}
        <div className="h-4 rounded-full overflow-hidden flex" style={{ background: "var(--border-color)" }}>
          <motion.div
            className="h-full rounded-l-full"
            style={{ background: "linear-gradient(90deg, #e11d48, #fb7185)", width: `${bridePercent}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${bridePercent}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
          <motion.div
            className="h-full rounded-r-full"
            style={{ background: "linear-gradient(90deg, #3b82f6, #1d4ed8)", width: `${groomPercent}%` }}
            initial={{ width: 0 }}
            animate={{ width: `${groomPercent}%` }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          />
        </div>
        <div className="flex justify-between text-xs mt-1" style={{ color: "var(--text-muted)" }}>
          <span>{bridePercent}%</span>
          <span
            className="font-semibold"
            style={{ color: getScoreColor(calc.equalityPercent) }}
          >
            {calc.equalityPercent}% Equal
          </span>
          <span>{groomPercent}%</span>
        </div>

        {/* Difference */}
        <div className="text-center mt-2 text-sm" style={{ color: "var(--text-secondary)" }}>
          Difference:{" "}
          <span className="font-semibold" style={{ color: "var(--gold)" }}>
            {formatCurrency(calc.difference, project.currency)}
          </span>
        </div>
      </div>

      {/* Score rings */}
      <div className="glass-card p-5">
        <h3
          className="text-base font-bold mb-4"
          style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
        >
          📊 Scores
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <ScoreRing score={calc.overallScore} label="Overall" size={90} />
          <ScoreRing score={calc.compatibilityScore} label="Compat." size={90} />
          <ScoreRing score={calc.affordabilityScore} label="Budget" size={90} />
        </div>
        <div className="grid grid-cols-3 gap-2 mt-2">
          {[
            { label: "Luxury", score: calc.luxuryScore },
            { label: "Fun 😂", score: calc.ridiculousnessScore },
            { label: "Equality", score: calc.equalityPercent },
          ].map(({ label, score }) => (
            <div key={label} className="text-center p-2 rounded-lg" style={{ background: "var(--bg-glass)" }}>
              <div className="text-lg font-bold" style={{ color: getScoreColor(score) }}>
                {score}
              </div>
              <div className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bar chart */}
      {calc.combined > 0 && (
        <div className="glass-card p-5">
          <h3
            className="text-base font-bold mb-3"
            style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
          >
            📈 Side Comparison (K)
          </h3>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={barData} barSize={20}>
              <XAxis
                dataKey="name"
                tick={{ fill: "var(--text-muted)", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "var(--text-muted)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "12px",
                  color: "var(--text-primary)",
                }}
              />
              <Bar dataKey="Bride" fill="#e11d48" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Groom" fill="#1d4ed8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Radar chart */}
      {calc.combined > 0 && (
        <div className="glass-card p-5">
          <h3
            className="text-base font-bold mb-3"
            style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
          >
            🕸️ Wedding Radar
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(200,169,81,0.2)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: "var(--text-muted)", fontSize: 10 }}
              />
              <Radar
                name="Score"
                dataKey="score"
                stroke="var(--gold)"
                fill="var(--gold)"
                fillOpacity={0.25}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "12px",
                  color: "var(--text-primary)",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* AI Comments */}
      {aiAnalysis && aiAnalysis.funnyComments.length > 0 && (
        <div
          className="glass-card p-5"
          style={{ border: "1px solid rgba(200,169,81,0.3)" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={18} style={{ color: "var(--gold)" }} />
            <h3
              className="text-base font-bold"
              style={{ fontFamily: "Playfair Display", color: "var(--gold)" }}
            >
              AI Analyst 🤖
            </h3>
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: "rgba(200,169,81,0.15)", color: "var(--gold)" }}
            >
              Rule-based satire
            </span>
          </div>
          <div className="space-y-2">
            {aiAnalysis.funnyComments.slice(0, 3).map((comment, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="text-sm italic p-3 rounded-xl"
                style={{
                  background: "rgba(200,169,81,0.05)",
                  borderLeft: "3px solid var(--gold)",
                  color: "var(--text-secondary)",
                }}
              >
                &ldquo;{comment}&rdquo;
              </motion.div>
            ))}
          </div>
          <div
            className="mt-3 p-3 rounded-xl text-sm font-semibold text-center"
            style={{ background: "rgba(200,169,81,0.1)", color: "var(--gold)" }}
          >
            {aiAnalysis.finalVerdict}
          </div>
        </div>
      )}

      {/* Warnings */}
      {aiAnalysis && aiAnalysis.warningMessages.length > 0 && (
        <div className="glass-card p-4" style={{ border: "1px solid rgba(245,158,11,0.3)" }}>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={16} className="text-amber-500" />
            <h3 className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>
              Budget Warnings
            </h3>
          </div>
          {aiAnalysis.warningMessages.map((w, i) => (
            <p key={i} className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {w}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
