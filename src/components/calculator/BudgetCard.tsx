"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, AlertTriangle, TrendingUp } from "lucide-react";
import { useProjectStore } from "@/store/projectStore";
import { formatCurrencyFull } from "@/lib/calculations";

export function BudgetCard() {
  const { project, updateBudgetSettings, calculations } = useProjectStore();
  const budget = project.budgetSettings;
  const calc = calculations;

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    brideFamilyBudget: budget.brideFamilyBudget,
    groomFamilyBudget: budget.groomFamilyBudget,
    combinedBudget: budget.combinedBudget,
    monthlyIncome: budget.monthlyIncome,
  });

  const handleSave = () => {
    updateBudgetSettings(form);
    setEditing(false);
  };

  const brideOver = calc && budget.brideFamilyBudget > 0 && calc.bride.total > budget.brideFamilyBudget;
  const groomOver = calc && budget.groomFamilyBudget > 0 && calc.groom.total > budget.groomFamilyBudget;

  return (
    <div className="glass-card p-5">
      <div className="flex items-center justify-between mb-4">
        <h3
          className="text-base font-bold flex items-center gap-2"
          style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
        >
          <DollarSign size={18} style={{ color: "var(--gold)" }} />
          Budget Settings
        </h3>
        <button
          onClick={() => setEditing(!editing)}
          className="text-xs px-3 py-1.5 rounded-lg"
          style={{
            background: "rgba(200,169,81,0.15)",
            color: "var(--gold)",
            border: "1px solid rgba(200,169,81,0.3)",
          }}
        >
          {editing ? "Cancel" : "Edit"}
        </button>
      </div>

      {editing ? (
        <div className="space-y-3">
          {[
            { key: "brideFamilyBudget", label: "👰 Bride's Budget" },
            { key: "groomFamilyBudget", label: "🤴 Groom's Budget" },
            { key: "combinedBudget", label: "💰 Combined Budget" },
            { key: "monthlyIncome", label: "📅 Monthly Income" },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="text-xs mb-1 block" style={{ color: "var(--text-secondary)" }}>
                {label}
              </label>
              <input
                type="number"
                min={0}
                value={form[key as keyof typeof form]}
                onChange={(e) => setForm((f) => ({ ...f, [key]: Number(e.target.value) }))}
                className="wedding-input text-sm"
              />
            </div>
          ))}
          <button onClick={handleSave} className="gold-btn w-full text-sm py-2">
            Save Budget
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {[
            {
              label: "👰 Bride's Budget",
              budget: budget.brideFamilyBudget,
              spent: calc?.bride.total || 0,
              over: brideOver,
            },
            {
              label: "🤴 Groom's Budget",
              budget: budget.groomFamilyBudget,
              spent: calc?.groom.total || 0,
              over: groomOver,
            },
          ].map(({ label, budget: b, spent, over }) => (
            <div key={label}>
              <div className="flex justify-between text-xs mb-1" style={{ color: "var(--text-secondary)" }}>
                <span>{label}</span>
                <span style={{ color: over ? "#ef4444" : "var(--text-muted)" }}>
                  {b > 0
                    ? `${formatCurrencyFull(spent, project.currency)} / ${formatCurrencyFull(b, project.currency)}`
                    : "Not set"}
                </span>
              </div>
              {b > 0 && (
                <div className="score-bar">
                  <motion.div
                    className="score-fill"
                    style={{
                      width: `${Math.min(100, (spent / b) * 100)}%`,
                      background: over
                        ? "linear-gradient(90deg, #ef4444, #dc2626)"
                        : spent / b > 0.8
                        ? "linear-gradient(90deg, #f59e0b, #d97706)"
                        : "linear-gradient(90deg, #10b981, #059669)",
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (spent / b) * 100)}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              )}
            </div>
          ))}

          {(brideOver || groomOver) && (
            <div
              className="flex items-start gap-2 p-3 rounded-xl text-xs"
              style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}
            >
              <AlertTriangle size={14} className="shrink-0 mt-0.5" />
              <span>
                {brideOver && groomOver
                  ? "Both sides exceed their budgets. A financial miracle is required."
                  : brideOver
                  ? "The bride's demands have exceeded the budget. Billionaire uncle needed."
                  : "The groom's demands are writing cheques the bank isn't sure about."}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
