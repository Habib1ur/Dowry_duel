"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Wand2, Dice5 } from "lucide-react";
import { useProjectStore } from "@/store/projectStore";
import { DEMAND_CATEGORIES } from "@/lib/constants";
import type { Side, Priority, DemandStatus } from "@/types";
import toast from "react-hot-toast";

interface RandomDemandGeneratorProps {
  onClose: () => void;
}

type Intensity = "simple" | "middle-class" | "luxury" | "celebrity" | "tech-lover" | "traditional" | "minimalist" | "ridiculous";

const INTENSITY_MULTIPLIERS: Record<Intensity, number> = {
  simple: 0.3,
  "middle-class": 0.6,
  luxury: 2,
  celebrity: 8,
  "tech-lover": 1.5,
  traditional: 0.5,
  minimalist: 0.2,
  ridiculous: 10,
};

const INTENSITY_CATEGORIES: Record<Intensity, string[]> = {
  simple: ["traditional-items", "cash-financial", "wedding-expenses"],
  "middle-class": ["cash-financial", "electronics-tech", "traditional-items", "gold-jewellery", "wedding-expenses"],
  luxury: ["gold-jewellery", "vehicles", "property-housing", "lifestyle-luxury", "electronics-tech"],
  celebrity: ["vehicles", "property-housing", "lifestyle-luxury", "gold-jewellery"],
  "tech-lover": ["electronics-tech", "cash-financial"],
  traditional: ["traditional-items", "gold-jewellery", "wedding-expenses", "cash-financial"],
  minimalist: ["traditional-items", "funny-emotional", "cash-financial"],
  ridiculous: ["vehicles", "lifestyle-luxury", "funny-emotional", "gold-jewellery", "property-housing"],
};

const INTENSITIES: { id: Intensity; label: string; emoji: string; desc: string }[] = [
  { id: "simple", label: "Simple Family", emoji: "🏡", desc: "Modest, realistic" },
  { id: "middle-class", label: "Middle Class", emoji: "🏠", desc: "Comfortable wedding" },
  { id: "luxury", label: "Luxury Wedding", emoji: "💎", desc: "Premium lifestyle" },
  { id: "celebrity", label: "Celebrity", emoji: "⭐", desc: "Star extravaganza" },
  { id: "tech-lover", label: "Tech Lover", emoji: "💻", desc: "Digital wedding" },
  { id: "traditional", label: "Traditional", emoji: "🪔", desc: "Classic ceremony" },
  { id: "minimalist", label: "Minimalist", emoji: "🕊️", desc: "Simple & elegant" },
  { id: "ridiculous", label: "Ridiculous! 😂", emoji: "🚀", desc: "Maximum absurdity" },
];

export function RandomDemandGenerator({ onClose }: RandomDemandGeneratorProps) {
  const { addManyDemands, project } = useProjectStore();
  const [intensity, setIntensity] = useState<Intensity>("middle-class");
  const [count, setCount] = useState(6);
  const [side, setSide] = useState<"bride" | "groom" | "both">("both");
  const [preview, setPreview] = useState<{ name: string; price: number; side: string }[]>([]);

  const generate = () => {
    const multiplier = INTENSITY_MULTIPLIERS[intensity];
    const allowedCats = INTENSITY_CATEGORIES[intensity];
    const generated: { name: string; price: number; side: string }[] = [];

    const targetSides: Side[] = side === "both" ? ["bride", "groom"] : [side];

    for (let i = 0; i < count; i++) {
      const catId = allowedCats[Math.floor(Math.random() * allowedCats.length)];
      const cat = DEMAND_CATEGORIES.find((c) => c.id === catId);
      if (!cat || cat.presetItems.length === 0) continue;

      const preset = cat.presetItems[Math.floor(Math.random() * cat.presetItems.length)];
      const adjustedPrice = Math.round(preset.unitPrice * multiplier * (0.7 + Math.random() * 0.6));
      const assignedSide = targetSides[Math.floor(Math.random() * targetSides.length)];
      generated.push({ name: preset.name, price: adjustedPrice, side: assignedSide });
    }
    setPreview(generated);
  };

  const handleApply = () => {
    if (preview.length === 0) return;
    const items = preview.map((p) => ({
      side: p.side as Side,
      name: p.name,
      category: DEMAND_CATEGORIES.find((c) =>
        c.presetItems.some((i) => i.name === p.name)
      )?.id || "cash-financial",
      quantity: 1,
      unitPrice: p.price,
      totalPrice: p.price,
      currency: project.currency,
      priority: "medium" as Priority,
      required: false,
      negotiable: true,
      recurring: false,
      status: "proposed" as DemandStatus,
    }));
    addManyDemands(items);
    toast.success(`🎊 ${preview.length} random demands added!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col"
        style={{
          background: "var(--bg-card)",
          border: "1px solid rgba(139,92,246,0.4)",
          borderRadius: "24px",
        }}
      >
        <div className="p-5 border-b flex items-center justify-between" style={{ borderColor: "var(--border-color)" }}>
          <h2 className="text-xl font-bold flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
            <Wand2 size={20} style={{ color: "#8b5cf6" }} />
            Random Demand Generator
          </h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10" style={{ color: "var(--text-muted)" }}>
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {/* Intensity */}
          <div>
            <label className="text-sm font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>
              Wedding Intensity
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {INTENSITIES.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setIntensity(item.id)}
                  className="p-3 rounded-xl border transition-all text-left"
                  style={{
                    borderColor: intensity === item.id ? "#8b5cf6" : "var(--border-color)",
                    background: intensity === item.id ? "rgba(139,92,246,0.15)" : "var(--bg-glass)",
                  }}
                >
                  <div className="text-xl mb-1">{item.emoji}</div>
                  <div className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>{item.label}</div>
                  <div className="text-xs" style={{ color: "var(--text-muted)" }}>{item.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Count & Side */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>
                Number of Items: {count}
              </label>
              <input
                type="range"
                min={2}
                max={20}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full accent-purple-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>Side</label>
              <select
                value={side}
                onChange={(e) => setSide(e.target.value as "bride" | "groom" | "both")}
                className="wedding-select text-sm"
              >
                <option value="both">Both Sides</option>
                <option value="bride">👰 Bride Only</option>
                <option value="groom">🤴 Groom Only</option>
              </select>
            </div>
          </div>

          <button
            onClick={generate}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #8b5cf6)",
              color: "white",
              boxShadow: "0 4px 15px rgba(124,58,237,0.4)",
            }}
          >
            <Dice5 size={18} />
            Generate Preview
          </button>

          {/* Preview */}
          {preview.length > 0 && (
            <div className="rounded-xl overflow-hidden border" style={{ borderColor: "var(--border-color)" }}>
              <div className="text-xs font-semibold px-3 py-2" style={{ background: "var(--bg-glass)", color: "var(--text-secondary)" }}>
                Preview ({preview.length} items)
              </div>
              <div className="max-h-48 overflow-y-auto">
                {preview.map((item, i) => (
                  <div key={i} className="flex items-center justify-between px-3 py-2 text-sm border-b" style={{ borderColor: "var(--border-color)", color: "var(--text-primary)" }}>
                    <span>{item.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: item.side === "bride" ? "rgba(225,29,72,0.15)" : "rgba(29,78,216,0.15)", color: item.side === "bride" ? "#e11d48" : "#1d4ed8" }}>
                        {item.side === "bride" ? "👰" : "🤴"}
                      </span>
                      <span style={{ color: "var(--gold)" }}>
                        {project.currency} {item.price.toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-5 border-t flex justify-end gap-3" style={{ borderColor: "var(--border-color)" }}>
          <button onClick={onClose} className="px-5 py-2 rounded-xl text-sm" style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)", color: "var(--text-secondary)" }}>
            Cancel
          </button>
          <button
            onClick={handleApply}
            disabled={preview.length === 0}
            className="gold-btn text-sm disabled:opacity-40"
          >
            ✨ Apply {preview.length > 0 ? `${preview.length} ` : ""}Demands
          </button>
        </div>
      </motion.div>
    </div>
  );
}
