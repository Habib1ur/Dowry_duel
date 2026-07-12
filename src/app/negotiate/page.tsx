"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { MessageSquare, Check, X, Scale, Clock, RefreshCw } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useProjectStore } from "@/store/projectStore";
import { getAllProjects, getCurrentProjectId } from "@/lib/storage";
import { DEMAND_CATEGORIES, PRIORITIES, STATUSES } from "@/lib/constants";
import { formatCurrency } from "@/lib/calculations";
import type { DemandStatus } from "@/types";
import toast from "react-hot-toast";

export default function NegotiatePage() {
  const router = useRouter();
  const { project, setProject, setDemandStatus, addNegotiationRecord, calculations } =
    useProjectStore();

  useEffect(() => {
    if (!project.coupleInfo.brideName) {
      const id = getCurrentProjectId();
      if (id) {
        const projects = getAllProjects();
        const found = projects.find((p) => p.id === id);
        if (found) { setProject(found); return; }
      }
      router.push("/create");
    }
  }, []);

  const handleAction = (
    demandId: string,
    status: DemandStatus,
    label: string
  ) => {
    setDemandStatus(demandId, status);
    addNegotiationRecord({
      demandItemId: demandId,
      action: status === "accepted" ? "accept" : status === "rejected" ? "reject" : "counter",
      actor: "negotiator",
      actorRole: "bride",
      comment: `Marked as ${label}`,
    });
    toast.success(`✅ Item ${label.toLowerCase()}`);
  };

  const activeDemands = project.demands.filter(
    (d) => d.status !== "removed"
  );

  const peaceProposal = () => {
    const negotiating = project.demands.filter((d) => d.status === "negotiating" || d.status === "proposed");
    negotiating.forEach((d) => {
      setDemandStatus(d.id, d.priority === "essential" || d.priority === "marriage-depends-on-it" ? "accepted" : d.totalPrice < 50000 ? "accepted" : "negotiating");
    });
    toast.success("☮️ Peace Proposal applied! Essential items accepted.");
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <Header />
      <main className="flex-1 pt-20 pb-8 px-4 max-w-screen-xl mx-auto w-full">
        <div className="flex items-center justify-between mb-6 mt-2">
          <div>
            <h1 className="text-3xl font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              ⚔️ Negotiation Room
            </h1>
            <p style={{ color: "var(--text-muted)" }} className="text-sm mt-1">
              {activeDemands.length} demands · Accept, reject, or counter each item
            </p>
          </div>
          <motion.button
            onClick={peaceProposal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm"
            style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981" }}
            whileHover={{ scale: 1.03 }}
          >
            <Scale size={16} />
            ☮️ Peace Proposal
          </motion.button>
        </div>

        {/* Summary row */}
        {calculations && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { label: "Total", val: calculations.combined, color: "var(--gold)" },
              { label: "✅ Accepted", val: calculations.bride.acceptedTotal + calculations.groom.acceptedTotal, color: "#10b981" },
              { label: "❌ Rejected", val: calculations.bride.rejectedTotal + calculations.groom.rejectedTotal, color: "#ef4444" },
              { label: "🔄 Negotiating", val: calculations.bride.negotiatingTotal + calculations.groom.negotiatingTotal, color: "#f59e0b" },
            ].map(({ label, val, color }) => (
              <div key={label} className="glass-card p-4 text-center">
                <div className="text-lg font-bold" style={{ color, fontFamily: "Playfair Display" }}>
                  {formatCurrency(val, project.currency)}
                </div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Demands table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-color)", background: "var(--bg-glass)" }}>
                  {["Item", "Category", "Side", "Price", "Priority", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold" style={{ color: "var(--text-muted)" }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeDemands.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12" style={{ color: "var(--text-muted)" }}>
                      No demands to negotiate. Add demands in the Calculator first.
                    </td>
                  </tr>
                ) : (
                  activeDemands.map((demand, i) => {
                    const cat = DEMAND_CATEGORIES.find((c) => c.id === demand.category);
                    const pri = PRIORITIES.find((p) => p.value === demand.priority);
                    const sta = STATUSES.find((s) => s.value === demand.status);
                    return (
                      <motion.tr
                        key={demand.id}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.02 }}
                        style={{ borderBottom: "1px solid var(--border-color)" }}
                        className="hover:bg-white/5 transition-colors"
                      >
                        <td className="px-4 py-3 font-medium" style={{ color: "var(--text-primary)", maxWidth: "180px" }}>
                          <p className="truncate">{demand.name}</p>
                          {demand.notes && <p className="text-xs truncate" style={{ color: "var(--text-muted)" }}>{demand.notes}</p>}
                        </td>
                        <td className="px-4 py-3 text-xs" style={{ color: "var(--text-secondary)" }}>
                          {cat?.icon} {cat?.label}
                        </td>
                        <td className="px-4 py-3">
                          <span className="text-xs px-2 py-0.5 rounded-full" style={{
                            background: demand.side === "bride" ? "rgba(225,29,72,0.15)" : demand.side === "groom" ? "rgba(29,78,216,0.15)" : "rgba(124,58,237,0.15)",
                            color: demand.side === "bride" ? "#e11d48" : demand.side === "groom" ? "#3b82f6" : "#8b5cf6",
                          }}>
                            {demand.side === "bride" ? "👰" : demand.side === "groom" ? "🤴" : "🤝"}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-semibold" style={{ color: "var(--gold)", fontFamily: "Playfair Display" }}>
                          {demand.totalPrice === 0 ? "💝" : formatCurrency(demand.totalPrice, project.currency)}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full badge-${demand.priority}`}>
                            {pri?.emoji} {pri?.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-0.5 rounded-full badge-${demand.status}`}>
                            {sta?.label}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            <button onClick={() => handleAction(demand.id, "accepted", "Accepted")}
                              className="p-1.5 rounded-lg text-green-500 bg-green-500/10 hover:bg-green-500/20 transition-colors" title="Accept">
                              <Check size={13} />
                            </button>
                            <button onClick={() => handleAction(demand.id, "negotiating", "Negotiating")}
                              className="p-1.5 rounded-lg text-amber-500 bg-amber-500/10 hover:bg-amber-500/20 transition-colors" title="Negotiate">
                              <MessageSquare size={13} />
                            </button>
                            <button onClick={() => handleAction(demand.id, "rejected", "Rejected")}
                              className="p-1.5 rounded-lg text-red-500 bg-red-500/10 hover:bg-red-500/20 transition-colors" title="Reject">
                              <X size={13} />
                            </button>
                            <button onClick={() => handleAction(demand.id, "proposed", "Reset")}
                              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors" title="Reset">
                              <RefreshCw size={13} style={{ color: "var(--text-muted)" }} />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Negotiation History */}
        {project.negotiationHistory.length > 0 && (
          <div className="glass-card p-5 mt-6">
            <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              <Clock size={18} style={{ color: "var(--gold)" }} />
              Negotiation Timeline
            </h2>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {[...project.negotiationHistory].reverse().map((record, i) => {
                const demand = project.demands.find((d) => d.id === record.demandItemId);
                return (
                  <div key={record.id} className="flex items-start gap-3 text-sm p-2 rounded-lg"
                    style={{ background: "var(--bg-glass)" }}>
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: record.action === "accept" ? "#10b981" : record.action === "reject" ? "#ef4444" : "#f59e0b" }} />
                    <div>
                      <span style={{ color: "var(--text-primary)" }}>{demand?.name || "Unknown"}</span>
                      <span style={{ color: "var(--text-muted)" }}> — {record.action}</span>
                      {record.comment && <span style={{ color: "var(--text-muted)" }}> · {record.comment}</span>}
                      <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {new Date(record.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
