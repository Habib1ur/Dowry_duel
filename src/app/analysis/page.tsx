"use client";

import React, { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { BarChart3, Sparkles, Trophy, AlertTriangle, Heart, TrendingDown, Lightbulb } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useProjectStore } from "@/store/projectStore";
import { getAllProjects, getCurrentProjectId } from "@/lib/storage";
import { generateAIAnalysis } from "@/lib/aiAnalyst";
import { formatCurrency, getScoreColor, getScoreLabel } from "@/lib/calculations";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from "recharts";
import { SCORE_LABELS } from "@/lib/constants";

export default function AnalysisPage() {
  const router = useRouter();
  const { project, setProject, calculations, recalculate } = useProjectStore();

  useEffect(() => {
    if (!project.coupleInfo.brideName) {
      const id = getCurrentProjectId();
      if (id) {
        const projects = getAllProjects();
        const found = projects.find((p) => p.id === id);
        if (found) { setProject(found); recalculate(); return; }
      }
      router.push("/create");
    }
    recalculate();
  }, []);

  const aiAnalysis = useMemo(() => {
    if (!calculations) return null;
    return generateAIAnalysis(project.demands, calculations);
  }, [project.demands, calculations]);

  if (!calculations || !aiAnalysis) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gradient-bg)" }}>
        <div className="text-center">
          <div className="text-5xl mb-4 opacity-30">📊</div>
          <p style={{ color: "var(--text-muted)" }}>Add some demands in the Calculator to see analysis</p>
        </div>
      </div>
    );
  }

  const radarData = [
    { subject: "Compatibility", score: calculations.compatibilityScore },
    { subject: "Equality", score: calculations.equalityPercent },
    { subject: "Affordability", score: calculations.affordabilityScore },
    { subject: "Practicality", score: calculations.practicalityScore },
    { subject: "Agreement", score: calculations.mutualAgreementScore },
  ];

  const scoreItems = [
    { key: "overallScore", label: "Overall Wedding Score", emoji: "🏆" },
    { key: "compatibilityScore", label: "Compatibility", emoji: "💑" },
    { key: "equalityPercent", label: "Equality", emoji: "⚖️" },
    { key: "affordabilityScore", label: "Affordability", emoji: "💰" },
    { key: "practicalityScore", label: "Practicality", emoji: "🔧" },
    { key: "luxuryScore", label: "Luxury Level", emoji: "💎" },
    { key: "ridiculousnessScore", label: "Ridiculousness 😂", emoji: "🎪" },
    { key: "mutualAgreementScore", label: "Mutual Agreement", emoji: "🤝" },
    { key: "relationshipRiskScore", label: "Relationship Risk", emoji: "⚡" },
    { key: "familyPressureScore", label: "Family Pressure", emoji: "👨‍👩‍👧" },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <Header />
      <main className="flex-1 pt-20 pb-8 px-4 max-w-screen-xl mx-auto w-full">
        <div className="mb-6 mt-2">
          <h1 className="text-3xl font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
            📊 Wedding Analysis
          </h1>
          <p style={{ color: "var(--text-muted)" }} className="text-sm mt-1">
            AI-style rule-based humorous analysis of your wedding demands
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {/* Summary */}
          <div className="glass-card p-5 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={18} style={{ color: "var(--gold)" }} />
              <h2 className="font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                AI Wedding Analyst
              </h2>
              <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "rgba(200,169,81,0.15)", color: "var(--gold)" }}>
                Rule-based satire
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
              {aiAnalysis.summary}
            </p>
            <div className="space-y-2">
              {aiAnalysis.funnyComments.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="text-sm italic p-3 rounded-xl"
                  style={{ background: "rgba(200,169,81,0.06)", borderLeft: "3px solid var(--gold)", color: "var(--text-secondary)" }}
                >
                  &ldquo;{c}&rdquo;
                </motion.div>
              ))}
            </div>
          </div>

          {/* Radar */}
          <div className="glass-card p-5">
            <h2 className="font-bold mb-3" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              🕸️ Wedding Radar
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(200,169,81,0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--text-muted)", fontSize: 10 }} />
                <Radar dataKey="score" stroke="var(--gold)" fill="var(--gold)" fillOpacity={0.2} />
                <Tooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "12px", color: "var(--text-primary)" }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Score cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-6">
          {scoreItems.map(({ key, label, emoji }) => {
            const val = calculations[key as keyof typeof calculations] as number;
            const color = getScoreColor(val);
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-4 text-center"
              >
                <div className="text-2xl mb-1">{emoji}</div>
                <div className="text-2xl font-black mb-1" style={{ color, fontFamily: "Playfair Display" }}>
                  {val}
                </div>
                <div className="score-bar mb-1">
                  <div className="score-fill" style={{ width: `${val}%`, background: color, transition: "width 1s ease" }} />
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</div>
                <div className="text-xs font-medium" style={{ color }}>{getScoreLabel(val)}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Highlights row */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {aiAnalysis.mostExpensiveDemand && (
            <AnalysisCard icon={<Trophy size={18} style={{ color: "var(--gold)" }} />} title="Most Expensive 💸" color="var(--gold)">
              <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{aiAnalysis.mostExpensiveDemand.name}</p>
              <p style={{ color: "var(--gold)" }}>{formatCurrency(aiAnalysis.mostExpensiveDemand.totalPrice, project.currency)}</p>
            </AnalysisCard>
          )}
          {aiAnalysis.funniestDemand && (
            <AnalysisCard icon={<span className="text-lg">😂</span>} title="Funniest Demand" color="#8b5cf6">
              <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{aiAnalysis.funniestDemand.name}</p>
              <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>We salute this creative demand</p>
            </AnalysisCard>
          )}
          {aiAnalysis.bestEmotionalPromise && (
            <AnalysisCard icon={<Heart size={18} className="text-rose-500" />} title="Best Promise 💝" color="#e11d48">
              <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{aiAnalysis.bestEmotionalPromise.name}</p>
              <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>Priceless & non-negotiable</p>
            </AnalysisCard>
          )}
          {aiAnalysis.mostUnreasonableDemand && (
            <AnalysisCard icon={<AlertTriangle size={18} className="text-amber-500" />} title="Most Unreasonable 🚨" color="#f59e0b">
              <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{aiAnalysis.mostUnreasonableDemand.name}</p>
              <p style={{ color: "#f59e0b" }}>{formatCurrency(aiAnalysis.mostUnreasonableDemand.totalPrice, project.currency)}</p>
            </AnalysisCard>
          )}
          <AnalysisCard icon={<TrendingDown size={18} className="text-blue-500" />} title="Budget Saving Tip 💡" color="#3b82f6">
            <p className="text-sm italic leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {aiAnalysis.budgetSavingSuggestion}
            </p>
          </AnalysisCard>
          <AnalysisCard icon={<Lightbulb size={18} style={{ color: "#10b981" }} />} title="Suggested Compromise 🤝" color="#10b981">
            <p className="text-sm italic leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {aiAnalysis.suggestedCompromise}
            </p>
          </AnalysisCard>
        </div>

        {/* Warnings */}
        {aiAnalysis.warningMessages.length > 0 && (
          <div className="glass-card p-5 mb-4" style={{ borderColor: "rgba(245,158,11,0.3)" }}>
            <h2 className="font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              <AlertTriangle size={18} className="text-amber-500" />
              Warnings
            </h2>
            {aiAnalysis.warningMessages.map((w, i) => (
              <p key={i} className="text-sm py-1" style={{ color: "var(--text-secondary)" }}>{w}</p>
            ))}
          </div>
        )}

        {/* Final verdict */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 text-center"
          style={{ border: "1px solid rgba(200,169,81,0.4)", background: "rgba(200,169,81,0.05)" }}
        >
          <div className="text-4xl mb-3">🏛️</div>
          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "Playfair Display", color: "var(--gold)" }}>
            Final Verdict
          </h2>
          <p className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            {aiAnalysis.finalVerdict}
          </p>
          <div className="mt-4 flex justify-center gap-4">
            {aiAnalysis.encouragements.map((e, i) => (
              <p key={i} className="text-xs italic" style={{ color: "var(--text-muted)" }}>{e}</p>
            ))}
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}

function AnalysisCard({ icon, title, color, children }: { icon: React.ReactNode; title: string; color: string; children: React.ReactNode }) {
  return (
    <div className="glass-card p-4">
      <div className="flex items-center gap-2 mb-2">
        {icon}
        <h3 className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}
