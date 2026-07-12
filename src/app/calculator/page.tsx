"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Wand2,
  RefreshCw,
  Printer,
  Download,
  PlusCircle,
  Leaf,
  Heart,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { DemandPanel } from "@/components/calculator/DemandPanel";
import { ComparisonPanel } from "@/components/calculator/ComparisonPanel";
import { BudgetCard } from "@/components/calculator/BudgetCard";
import { RandomDemandGenerator } from "@/components/calculator/RandomDemandGenerator";
import { ZeroDowryBanner } from "@/components/ethicalMode/ZeroDowryBanner";
import { useProjectStore } from "@/store/projectStore";
import { getAllProjects, getCurrentProjectId } from "@/lib/storage";
import toast from "react-hot-toast";
import Link from "next/link";

type MobileTab = "bride" | "center" | "groom";

export default function CalculatorPage() {
  const router = useRouter();
  const { project, setProject, zeroDowryMode, toggleZeroDowryMode, recalculate, calculations } =
    useProjectStore();
  const [mobileTab, setMobileTab] = useState<MobileTab>("bride");
  const [showRandomGen, setShowRandomGen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const init = () => {
      // Load from localStorage if no project loaded
      if (!project.coupleInfo.brideName) {
        const id = getCurrentProjectId();
        if (id) {
          const projects = getAllProjects();
          const found = projects.find((p) => p.id === id);
          if (found) {
            setProject(found);
            setLoaded(true);
            return;
          }
        }
        // No project found → redirect to create
        router.push("/create");
        return;
      }
      setLoaded(true);
      recalculate();
    };
    
    setTimeout(init, 0);
  }, [project.coupleInfo.brideName, recalculate, router, setProject]);

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gradient-bg)" }}>
        <div className="text-center">
          <div className="text-4xl mb-4 animate-spin">💍</div>
          <p style={{ color: "var(--text-secondary)" }}>Loading your wedding project...</p>
        </div>
      </div>
    );
  }

  const { brideName, groomName } = project.coupleInfo;

  return (
    <div
      className={`min-h-screen flex flex-col ${zeroDowryMode ? "zero-dowry-mode" : ""}`}
      style={{ background: "var(--gradient-bg)" }}
    >
      <Header />

      <main className="flex-1 pt-20 pb-6 px-4 max-w-screen-2xl mx-auto w-full">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
          <div>
            <h1
              className="text-2xl font-bold"
              style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
            >
              {project.name}
            </h1>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              {brideName} 💍 {groomName} ·{" "}
              {project.demands.length} demands ·{" "}
              {calculations ? (
                <span style={{ color: "var(--gold)" }}>
                  {project.currency}{" "}
                  {calculations.combined.toLocaleString()} combined
                </span>
              ) : "No demands yet"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <motion.button
              onClick={() => setShowRandomGen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium"
              style={{
                background: "rgba(139,92,246,0.15)",
                border: "1px solid rgba(139,92,246,0.3)",
                color: "#8b5cf6",
              }}
              whileHover={{ scale: 1.03 }}
            >
              <Wand2 size={15} />
              Random Demands
            </motion.button>
            <motion.button
              onClick={toggleZeroDowryMode}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium"
              style={{
                background: zeroDowryMode ? "rgba(16,185,129,0.2)" : "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.3)",
                color: "#10b981",
              }}
              whileHover={{ scale: 1.03 }}
            >
              <Leaf size={15} />
              {zeroDowryMode ? "Exit Zero-Dowry" : "Zero-Dowry Mode"}
            </motion.button>
            <Link href="/print">
              <motion.button
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium"
                style={{
                  background: "rgba(200,169,81,0.15)",
                  border: "1px solid rgba(200,169,81,0.3)",
                  color: "var(--gold)",
                }}
                whileHover={{ scale: 1.03 }}
              >
                <Printer size={15} />
                Print
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Zero Dowry Banner */}
        {zeroDowryMode && <ZeroDowryBanner />}

        {/* Random Generator Modal */}
        {showRandomGen && (
          <RandomDemandGenerator onClose={() => setShowRandomGen(false)} />
        )}

        {/* Mobile tabs */}
        <div className="flex sm:hidden gap-1 mb-4 bg-black/20 rounded-xl p-1">
          {(["bride", "center", "groom"] as MobileTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setMobileTab(tab)}
              className="flex-1 py-2 rounded-lg text-xs font-semibold capitalize transition-all"
              style={{
                background: mobileTab === tab ? "var(--gradient-gold)" : "transparent",
                color: mobileTab === tab ? "#1a0a00" : "var(--text-muted)",
              }}
            >
              {tab === "bride" ? "👰 Bride" : tab === "center" ? "⚖️ Compare" : "🤴 Groom"}
            </button>
          ))}
        </div>

        {/* Desktop 3-column layout */}
        <div className="hidden sm:grid grid-cols-[1fr_280px_1fr] xl:grid-cols-[1fr_320px_1fr] gap-4">
          <DemandPanel side="bride" />
          <div className="overflow-y-auto max-h-[calc(100vh-160px)]">
            <ComparisonPanel />
            <div className="mt-4">
              <BudgetCard />
            </div>
          </div>
          <DemandPanel side="groom" />
        </div>

        {/* Mobile single panel */}
        <div className="sm:hidden">
          {mobileTab === "bride" && <DemandPanel side="bride" />}
          {mobileTab === "groom" && <DemandPanel side="groom" />}
          {mobileTab === "center" && (
            <>
              <ComparisonPanel />
              <div className="mt-4">
                <BudgetCard />
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
