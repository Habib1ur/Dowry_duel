"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Wand2 } from "lucide-react";
import { useProjectStore } from "@/store/projectStore";
import { DEMAND_CATEGORIES, PRIORITIES, CURRENCIES } from "@/lib/constants";
import type { Side, Priority, DemandStatus, RecurringPeriod } from "@/types";
import toast from "react-hot-toast";

interface AddDemandModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultSide: Side;
}

const DEFAULT_FORM = {
  name: "",
  category: "cash-financial",
  side: "bride" as Side,
  description: "",
  brand: "",
  model: "",
  quantity: 1,
  unitPrice: 0,
  currency: "BDT",
  priority: "medium" as Priority,
  required: false,
  negotiable: true,
  recurring: false,
  recurringPeriod: "monthly" as RecurringPeriod,
  status: "proposed" as DemandStatus,
  notes: "",
  deliveryCost: 0,
  condition: "",
  deadline: "",
  paymentResponsibility: "",
  purchaseLink: "",
};

export function AddDemandModal({ isOpen, onClose, defaultSide }: AddDemandModalProps) {
  const { addDemand, project } = useProjectStore();
  const [form, setForm] = useState({ ...DEFAULT_FORM, side: defaultSide, currency: project.currency });
  const [activeTab, setActiveTab] = useState<"preset" | "custom">("preset");
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  const selectedCategory = DEMAND_CATEGORIES.find((c) => c.id === form.category);

  const update = (field: string, value: unknown) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value } as unknown as typeof prev & { totalPrice: number };
      if (field === "quantity" || field === "unitPrice") {
        const qty = field === "quantity" ? Number(value) : prev.quantity;
        const up = field === "unitPrice" ? Number(value) : prev.unitPrice;
        updated.totalPrice = qty * up;
      }
      return updated;
    });
  };

  const handlePresetSelect = (name: string, unitPrice: number) => {
    setSelectedPreset(name);
    setForm((prev) => ({
      ...prev,
      name,
      unitPrice,
      totalPrice: unitPrice * prev.quantity,
    }));
  };

  const handleSubmit = () => {
    if (!form.name.trim()) {
      toast.error("Please enter a demand name");
      return;
    }
    const total = form.quantity * form.unitPrice;
    addDemand({
      ...form,
      totalPrice: total,
      currency: project.currency,
    });
    toast.success(`✨ "${form.name}" added!`);
    setForm({ ...DEFAULT_FORM, side: defaultSide, currency: project.currency });
    setSelectedPreset(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "24px",
            }}
          >
            {/* Header */}
            <div
              className="p-5 border-b flex items-center justify-between shrink-0"
              style={{ borderColor: "var(--border-color)" }}
            >
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
              >
                ✨ Add Demand
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/10"
                style={{ color: "var(--text-muted)" }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Side & Category */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Side
                  </label>
                  <select
                    value={form.side}
                    onChange={(e) => update("side", e.target.value)}
                    className="wedding-select text-sm"
                  >
                    <option value="bride">👰 Bride&apos;s Side</option>
                    <option value="groom">🤴 Groom&apos;s Side</option>
                    <option value="mutual">🤝 Mutual / Family</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => {
                      update("category", e.target.value);
                      setSelectedPreset(null);
                    }}
                    className="wedding-select text-sm"
                  >
                    {DEMAND_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.icon} {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tab: Preset vs Custom */}
              <div className="flex rounded-xl overflow-hidden border" style={{ borderColor: "var(--border-color)" }}>
                {(["preset", "custom"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="flex-1 py-2 text-sm font-medium transition-all capitalize"
                    style={{
                      background: activeTab === tab ? "var(--gradient-gold)" : "transparent",
                      color: activeTab === tab ? "#1a0a00" : "var(--text-secondary)",
                    }}
                  >
                    {tab === "preset" ? "📋 Choose Preset" : "✏️ Custom Item"}
                  </button>
                ))}
              </div>

              {/* Preset list */}
              {activeTab === "preset" && selectedCategory && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-48 overflow-y-auto">
                  {selectedCategory.presetItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={() => handlePresetSelect(item.name, item.unitPrice)}
                      className="text-left px-3 py-2 rounded-xl text-sm transition-all"
                      style={{
                        background:
                          selectedPreset === item.name
                            ? "rgba(200,169,81,0.2)"
                            : "var(--bg-glass)",
                        border: `1px solid ${
                          selectedPreset === item.name
                            ? "var(--gold)"
                            : "var(--border-color)"
                        }`,
                        color: "var(--text-primary)",
                      }}
                    >
                      <span className="font-medium block truncate">{item.name}</span>
                      <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>
                        {item.unitPrice === 0
                          ? "Priceless 💝"
                          : `~${project.currency} ${item.unitPrice.toLocaleString()}`}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Name */}
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                  Demand Name *
                </label>
                <input
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="wedding-input text-sm"
                  placeholder="e.g. Gold Necklace, Laptop, Daily Coffee..."
                />
              </div>

              {/* Price & Quantity */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Unit Price
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.unitPrice}
                    onChange={(e) => update("unitPrice", Number(e.target.value))}
                    className="wedding-input text-sm"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Quantity
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.quantity}
                    onChange={(e) => update("quantity", Number(e.target.value))}
                    className="wedding-input text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Total
                  </label>
                  <div
                    className="wedding-input text-sm font-bold py-2.5"
                    style={{ color: "var(--gold)", background: "rgba(200,169,81,0.1)" }}
                  >
                    {(form.quantity * form.unitPrice).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* Priority & Status */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) => update("priority", e.target.value)}
                    className="wedding-select text-sm"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.emoji} {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Brand / Model
                  </label>
                  <input
                    value={form.brand}
                    onChange={(e) => update("brand", e.target.value)}
                    className="wedding-input text-sm"
                    placeholder="Optional"
                  />
                </div>
              </div>

              {/* Toggles */}
              <div className="flex flex-wrap gap-4">
                <ToggleField
                  label="Required"
                  value={form.required}
                  onChange={(v) => update("required", v)}
                />
                <ToggleField
                  label="Negotiable"
                  value={form.negotiable}
                  onChange={(v) => update("negotiable", v)}
                />
                <ToggleField
                  label="Recurring"
                  value={form.recurring}
                  onChange={(v) => update("recurring", v)}
                />
              </div>

              {/* Recurring period */}
              {form.recurring && (
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Recurring Period
                  </label>
                  <select
                    value={form.recurringPeriod}
                    onChange={(e) => update("recurringPeriod", e.target.value)}
                    className="wedding-select text-sm"
                  >
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="yearly">Yearly</option>
                  </select>
                </div>
              )}

              {/* Description & Notes */}
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                  Description / Notes
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  className="wedding-input text-sm resize-none"
                  rows={2}
                  placeholder="Add any notes, conditions, or funny remarks..."
                />
              </div>

              {/* Extra fields */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(e) => update("deadline", e.target.value)}
                    className="wedding-input text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                    Paid by
                  </label>
                  <input
                    value={form.paymentResponsibility}
                    onChange={(e) => update("paymentResponsibility", e.target.value)}
                    className="wedding-input text-sm"
                    placeholder="e.g. Groom's family"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div
              className="p-5 border-t flex justify-end gap-3 shrink-0"
              style={{ borderColor: "var(--border-color)" }}
            >
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                }}
              >
                Cancel
              </button>
              <motion.button
                onClick={handleSubmit}
                className="gold-btn flex items-center gap-2 text-sm"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Plus size={16} />
                Add Demand
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function ToggleField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="flex items-center gap-2 text-sm"
      style={{ color: "var(--text-secondary)" }}
    >
      <div
        className="w-10 h-5 rounded-full transition-all relative"
        style={{ background: value ? "var(--gold)" : "var(--border-color)" }}
      >
        <div
          className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all"
          style={{ left: value ? "calc(100% - 18px)" : "2px" }}
        />
      </div>
      {label}
    </button>
  );
}
