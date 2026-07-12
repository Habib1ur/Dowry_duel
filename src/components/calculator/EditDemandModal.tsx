"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useProjectStore } from "@/store/projectStore";
import { DEMAND_CATEGORIES, PRIORITIES } from "@/lib/constants";
import type { DemandItem, Priority, DemandStatus } from "@/types";
import toast from "react-hot-toast";

interface EditDemandModalProps {
  isOpen: boolean;
  onClose: () => void;
  demand: DemandItem;
}

export function EditDemandModal({ isOpen, onClose, demand }: EditDemandModalProps) {
  const { updateDemand } = useProjectStore();
  const [prevDemand, setPrevDemand] = useState(demand);
  const [form, setForm] = useState({ ...demand });

  if (demand.id !== prevDemand.id) {
    setPrevDemand(demand);
    setForm({ ...demand });
  }

  const update = (field: string, value: unknown) => {
    setForm((prev) => {
      const updated = { ...prev, [field]: value } as unknown as DemandItem;
      if (field === "quantity" || field === "unitPrice") {
        const qty = field === "quantity" ? Number(value) : prev.quantity;
        const up = field === "unitPrice" ? Number(value) : prev.unitPrice;
        updated.totalPrice = qty * up;
      }
      return updated;
    });
  };

  const handleSave = () => {
    updateDemand(demand.id, { ...form, totalPrice: form.quantity * form.unitPrice });
    toast.success("✅ Demand updated!");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "24px",
            }}
          >
            <div className="p-5 border-b flex items-center justify-between" style={{ borderColor: "var(--border-color)" }}>
              <h2 className="text-xl font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                ✏️ Edit Demand
              </h2>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10" style={{ color: "var(--text-muted)" }}>
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Name</label>
                <input value={form.name} onChange={e => update("name", e.target.value)} className="wedding-input text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Category</label>
                  <select value={form.category} onChange={e => update("category", e.target.value)} className="wedding-select text-sm">
                    {DEMAND_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Priority</label>
                  <select value={form.priority} onChange={e => update("priority", e.target.value as Priority)} className="wedding-select text-sm">
                    {PRIORITIES.map(p => <option key={p.value} value={p.value}>{p.emoji} {p.label}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Unit Price</label>
                  <input type="number" min={0} value={form.unitPrice} onChange={e => update("unitPrice", Number(e.target.value))} className="wedding-input text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Quantity</label>
                  <input type="number" min={1} value={form.quantity} onChange={e => update("quantity", Number(e.target.value))} className="wedding-input text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Status</label>
                <select value={form.status} onChange={e => update("status", e.target.value as DemandStatus)} className="wedding-select text-sm">
                  <option value="proposed">Proposed</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                  <option value="negotiating">Negotiating</option>
                  <option value="replaced">Replaced</option>
                  <option value="gifted">Gifted 🎁</option>
                  <option value="removed">Removed</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Notes</label>
                <textarea value={form.notes || ""} onChange={e => update("notes", e.target.value)} className="wedding-input text-sm resize-none" rows={2} />
              </div>
            </div>

            <div className="p-5 border-t flex justify-end gap-3" style={{ borderColor: "var(--border-color)" }}>
              <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
                Cancel
              </button>
              <button onClick={handleSave} className="gold-btn text-sm">
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
