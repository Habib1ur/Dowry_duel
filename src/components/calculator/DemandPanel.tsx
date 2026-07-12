"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  Filter,
  SortAsc,
  SortDesc,
  Trash2,
  CheckCheck,
  XCircle,
  ChevronDown,
  Grip,
} from "lucide-react";
import { useProjectStore } from "@/store/projectStore";
import { DemandCard } from "@/components/calculator/DemandCard";
import { AddDemandModal } from "@/components/calculator/AddDemandModal";
import { DEMAND_CATEGORIES } from "@/lib/constants";
import { formatCurrency } from "@/lib/calculations";
import type { Side, DemandItem } from "@/types";

interface DemandPanelProps {
  side: Side;
}

const SIDE_CONFIG = {
  bride: {
    label: "Bride's Side 👰",
    color: "#e11d48",
    gradient: "linear-gradient(135deg, #e11d48, #9f1239)",
    bg: "rgba(225,29,72,0.08)",
    borderClass: "bride-panel",
  },
  groom: {
    label: "Groom's Side 🤴",
    color: "#1d4ed8",
    gradient: "linear-gradient(135deg, #1d4ed8, #1e40af)",
    bg: "rgba(29,78,216,0.08)",
    borderClass: "groom-panel",
  },
  mutual: {
    label: "Mutual / Family 🤝",
    color: "#7c3aed",
    gradient: "linear-gradient(135deg, #7c3aed, #6d28d9)",
    bg: "rgba(124,58,237,0.08)",
    borderClass: "mutual-panel",
  },
};

export function DemandPanel({ side }: DemandPanelProps) {
  const config = SIDE_CONFIG[side];
  const {
    project,
    calculations,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    sortDir,
    setSortDir,
    bulkSetStatus,
    bulkRemove,
  } = useProjectStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);

  const demands = useMemo(() => {
    let items = project.demands.filter((d) => d.side === side);

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.description?.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory && selectedCategory !== "all") {
      items = items.filter((d) => d.category === selectedCategory);
    }

    // Sort
    items = [...items].sort((a, b) => {
      let diff = 0;
      if (sortBy === "price") diff = a.totalPrice - b.totalPrice;
      else if (sortBy === "name") diff = a.name.localeCompare(b.name);
      else if (sortBy === "priority") {
        const order = {
          "marriage-depends-on-it": 0,
          essential: 1,
          ridiculous: 2,
          high: 3,
          medium: 4,
          low: 5,
        };
        diff = (order[a.priority] || 5) - (order[b.priority] || 5);
      } else if (sortBy === "status") diff = a.status.localeCompare(b.status);
      else diff = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return sortDir === "asc" ? diff : -diff;
    });

    return items;
  }, [project.demands, side, searchQuery, selectedCategory, sortBy, sortDir]);

  const sideCalc =
    calculations?.[side === "bride" ? "bride" : side === "groom" ? "groom" : "mutual"];

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const selectAll = () => setSelectedIds(demands.map((d) => d.id));
  const clearSelect = () => setSelectedIds([]);

  const handleBulkAccept = () => {
    bulkSetStatus(selectedIds, "accepted");
    clearSelect();
  };
  const handleBulkReject = () => {
    bulkSetStatus(selectedIds, "rejected");
    clearSelect();
  };
  const handleBulkDelete = () => {
    bulkRemove(selectedIds);
    clearSelect();
  };

  return (
    <div
      className={`glass-card flex flex-col h-full ${config.borderClass}`}
      style={{ minHeight: "600px" }}
    >
      {/* Header */}
      <div
        className="p-4 rounded-t-3xl"
        style={{ background: config.bg, borderBottom: "1px solid var(--border-color)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <h3
            className="text-lg font-bold"
            style={{ fontFamily: "Playfair Display", color: config.color }}
          >
            {config.label}
          </h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold"
            style={{
              background: config.gradient,
              color: "white",
              boxShadow: `0 4px 12px ${config.color}40`,
            }}
          >
            <Plus size={15} />
            Add Demand
          </motion.button>
        </div>

        {/* Total */}
        {sideCalc && (
          <div
            className="text-2xl font-bold"
            style={{ color: config.color, fontFamily: "Playfair Display" }}
          >
            {formatCurrency(sideCalc.total, project.currency)}
            <span
              className="text-xs font-normal ml-2"
              style={{ color: "var(--text-muted)" }}
            >
              {sideCalc.itemCount} items
            </span>
          </div>
        )}

        {/* Search */}
        <div className="relative mt-3">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: "var(--text-muted)" }}
          />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search demands..."
            className="wedding-input pl-8 py-2 text-sm"
          />
        </div>

        {/* Filter row */}
        <div className="flex items-center gap-2 mt-2">
          {/* Category filter */}
          <div className="relative flex-1">
            <button
              onClick={() => setShowCategoryMenu(!showCategoryMenu)}
              className="flex items-center gap-1.5 w-full px-3 py-1.5 rounded-lg text-xs"
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <Filter size={12} />
              {selectedCategory === "all"
                ? "All Categories"
                : DEMAND_CATEGORIES.find((c) => c.id === selectedCategory)?.label ||
                  selectedCategory}
              <ChevronDown size={12} className="ml-auto" />
            </button>
            {showCategoryMenu && (
              <div
                className="absolute top-full left-0 right-0 z-20 mt-1 rounded-xl shadow-xl overflow-hidden"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-color)" }}
              >
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setShowCategoryMenu(false);
                  }}
                  className="w-full px-4 py-2 text-xs text-left hover:bg-white/5 transition-colors"
                  style={{ color: "var(--text-primary)" }}
                >
                  All Categories
                </button>
                {DEMAND_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setShowCategoryMenu(false);
                    }}
                    className="w-full px-4 py-2 text-xs text-left hover:bg-white/5 transition-colors flex items-center gap-2"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort */}
          <button
            onClick={() => setSortDir(sortDir === "asc" ? "desc" : "asc")}
            className="p-1.5 rounded-lg"
            style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)" }}
          >
            {sortDir === "asc" ? (
              <SortAsc size={14} style={{ color: "var(--text-muted)" }} />
            ) : (
              <SortDesc size={14} style={{ color: "var(--text-muted)" }} />
            )}
          </button>
        </div>

        {/* Bulk actions */}
        {selectedIds.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="flex items-center gap-2 mt-2"
          >
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {selectedIds.length} selected
            </span>
            <button
              onClick={handleBulkAccept}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs bg-green-500/20 text-green-500"
            >
              <CheckCheck size={12} /> Accept
            </button>
            <button
              onClick={handleBulkReject}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs bg-red-500/20 text-red-500"
            >
              <XCircle size={12} /> Reject
            </button>
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs bg-red-900/30 text-red-400"
            >
              <Trash2 size={12} /> Delete
            </button>
            <button
              onClick={clearSelect}
              className="text-xs ml-auto"
              style={{ color: "var(--text-muted)" }}
            >
              Clear
            </button>
          </motion.div>
        )}
      </div>

      {/* Demand list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <AnimatePresence>
          {demands.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-5xl mb-3 opacity-30">🎁</div>
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                No demands yet.
                <br />
                Click &ldquo;Add Demand&rdquo; to get started!
              </p>
            </motion.div>
          ) : (
            demands.map((demand, idx) => (
              <motion.div
                key={demand.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ delay: idx * 0.03 }}
              >
                <DemandCard
                  demand={demand}
                  sideColor={config.color}
                  selected={selectedIds.includes(demand.id)}
                  onSelect={() => toggleSelect(demand.id)}
                />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer stats */}
      {sideCalc && sideCalc.itemCount > 0 && (
        <div
          className="p-3 border-t grid grid-cols-2 gap-2 text-xs rounded-b-3xl"
          style={{
            borderColor: "var(--border-color)",
            background: "var(--bg-glass)",
            color: "var(--text-muted)",
          }}
        >
          <div>
            ✅ Accepted:{" "}
            <span style={{ color: "#10b981" }}>
              {formatCurrency(sideCalc.acceptedTotal, project.currency)}
            </span>
          </div>
          <div>
            🔄 Negotiating:{" "}
            <span style={{ color: "#f59e0b" }}>
              {formatCurrency(sideCalc.negotiatingTotal, project.currency)}
            </span>
          </div>
          <div>
            ❌ Rejected:{" "}
            <span style={{ color: "#ef4444" }}>
              {formatCurrency(sideCalc.rejectedTotal, project.currency)}
            </span>
          </div>
          <div>
            📦 Items: <span style={{ color: config.color }}>{sideCalc.itemCount}</span>
          </div>
        </div>
      )}

      {/* Add Demand Modal */}
      <AddDemandModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        defaultSide={side}
      />
    </div>
  );
}
