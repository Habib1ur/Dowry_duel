"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  X,
  MessageSquare,
  Trash2,
  Copy,
  ChevronDown,
  ChevronUp,
  Pencil,
  AlertCircle,
  RotateCcw,
  Repeat,
} from "lucide-react";
import { useProjectStore } from "@/store/projectStore";
import { formatCurrency } from "@/lib/calculations";
import { DEMAND_CATEGORIES, PRIORITIES, STATUSES } from "@/lib/constants";
import type { DemandItem } from "@/types";
import { EditDemandModal } from "@/components/calculator/EditDemandModal";

interface DemandCardProps {
  demand: DemandItem;
  sideColor: string;
  selected: boolean;
  onSelect: () => void;
}

export function DemandCard({
  demand,
  sideColor,
  selected,
  onSelect,
}: DemandCardProps) {
  const { setDemandStatus, removeDemand, duplicateDemand, project } =
    useProjectStore();
  const [expanded, setExpanded] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const category = DEMAND_CATEGORIES.find((c) => c.id === demand.category);
  const priority = PRIORITIES.find((p) => p.value === demand.priority);
  const status = STATUSES.find((s) => s.value === demand.status);

  const isFunny =
    demand.category === "funny-emotional" ||
    demand.priority === "ridiculous" ||
    demand.priority === "marriage-depends-on-it";

  return (
    <>
      <motion.div
        layout
        className="rounded-xl border transition-all overflow-hidden"
        style={{
          background: selected
            ? `${sideColor}10`
            : "var(--bg-glass)",
          borderColor: selected ? sideColor : "var(--border-color)",
          boxShadow: selected ? `0 0 0 2px ${sideColor}` : undefined,
          opacity: demand.status === "removed" || demand.status === "rejected" ? 0.6 : 1,
        }}
        whileHover={{ scale: 1.01 }}
      >
        {/* Main row */}
        <div className="p-3 flex items-start gap-2">
          {/* Select checkbox */}
          <button
            onClick={onSelect}
            className="mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-all"
            style={{
              borderColor: selected ? sideColor : "var(--border-color)",
              background: selected ? sideColor : "transparent",
            }}
          >
            {selected && <Check size={12} className="text-white" />}
          </button>

          {/* Category icon */}
          <span className="text-lg shrink-0 mt-0.5">{category?.icon || "📦"}</span>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p
                  className={`text-sm font-semibold leading-tight truncate ${
                    isFunny ? "italic" : ""
                  }`}
                  style={{ color: "var(--text-primary)" }}
                >
                  {demand.name}
                  {demand.priority === "marriage-depends-on-it" && " 💍"}
                </p>
                <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                  {category?.label}
                  {demand.brand && ` · ${demand.brand}`}
                  {demand.quantity > 1 && ` · ×${demand.quantity}`}
                </p>
              </div>
              {/* Price */}
              <div className="text-right shrink-0">
                <p
                  className="text-sm font-bold"
                  style={{
                    color: isFunny ? "var(--text-muted)" : sideColor,
                    fontFamily: "Playfair Display",
                  }}
                >
                  {isFunny && demand.totalPrice === 0
                    ? "Priceless 💝"
                    : formatCurrency(demand.totalPrice, project.currency)}
                </p>
                {demand.recurring && (
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                    /{demand.recurringPeriod}
                  </p>
                )}
              </div>
            </div>

            {/* Badges row */}
            <div className="flex flex-wrap gap-1 mt-1.5">
              {/* Status badge */}
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium badge-${demand.status}`}
              >
                {status?.label || demand.status}
              </span>
              {/* Priority badge */}
              <span
                className={`text-xs px-2 py-0.5 rounded-full badge-${demand.priority}`}
              >
                {priority?.emoji} {priority?.label}
              </span>
              {/* Flags */}
              {demand.required && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-500">
                  Required
                </span>
              )}
              {!demand.negotiable && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600">
                  Non-negotiable
                </span>
              )}
              {demand.recurring && (
                <span className="flex items-center gap-0.5 text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-500">
                  <Repeat size={10} /> Recurring
                </span>
              )}
            </div>
          </div>

          {/* Expand toggle */}
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 rounded-lg shrink-0 transition-colors hover:bg-white/10"
            style={{ color: "var(--text-muted)" }}
          >
            {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        {/* Quick action bar */}
        <div
          className="flex items-center gap-1 px-3 pb-2"
          style={{ borderTop: "1px solid var(--border-color)" }}
        >
          <div className="flex gap-1 flex-1 pt-2">
            <ActionBtn
              color="#10b981"
              title="Accept"
              onClick={() => setDemandStatus(demand.id, "accepted")}
              active={demand.status === "accepted"}
            >
              <Check size={12} />
            </ActionBtn>
            <ActionBtn
              color="#ef4444"
              title="Reject"
              onClick={() => setDemandStatus(demand.id, "rejected")}
              active={demand.status === "rejected"}
            >
              <X size={12} />
            </ActionBtn>
            <ActionBtn
              color="#f59e0b"
              title="Negotiating"
              onClick={() => setDemandStatus(demand.id, "negotiating")}
              active={demand.status === "negotiating"}
            >
              <MessageSquare size={12} />
            </ActionBtn>
            <ActionBtn
              color="#6b7280"
              title="Reset to Proposed"
              onClick={() => setDemandStatus(demand.id, "proposed")}
            >
              <RotateCcw size={12} />
            </ActionBtn>
          </div>
          <div className="flex gap-1 pt-2">
            <ActionBtn
              color="var(--text-muted)"
              title="Edit"
              onClick={() => setShowEdit(true)}
            >
              <Pencil size={12} />
            </ActionBtn>
            <ActionBtn
              color="var(--text-muted)"
              title="Duplicate"
              onClick={() => duplicateDemand(demand.id)}
            >
              <Copy size={12} />
            </ActionBtn>
            <ActionBtn
              color="#ef4444"
              title="Delete"
              onClick={() => removeDemand(demand.id)}
            >
              <Trash2 size={12} />
            </ActionBtn>
          </div>
        </div>

        {/* Expanded details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div
                className="px-4 pb-4 text-xs space-y-1.5"
                style={{ color: "var(--text-secondary)" }}
              >
                {demand.description && (
                  <p>📝 {demand.description}</p>
                )}
                {demand.quantity > 1 && (
                  <p>
                    🔢 Qty: {demand.quantity} × {formatCurrency(demand.unitPrice, project.currency)} each
                  </p>
                )}
                {demand.deliveryCost && demand.deliveryCost > 0 && (
                  <p>🚚 Delivery: {formatCurrency(demand.deliveryCost, project.currency)}</p>
                )}
                {demand.condition && <p>📋 Condition: {demand.condition}</p>}
                {demand.deadline && <p>📅 Deadline: {demand.deadline}</p>}
                {demand.paymentResponsibility && (
                  <p>💳 Paid by: {demand.paymentResponsibility}</p>
                )}
                {demand.notes && (
                  <p className="italic opacity-70">💬 {demand.notes}</p>
                )}
                {demand.purchaseLink && (
                  <a
                    href={demand.purchaseLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-400 underline"
                  >
                    🔗 Purchase Link
                  </a>
                )}
                {isFunny && demand.totalPrice === 0 && (
                  <div
                    className="flex items-center gap-1 text-amber-600 italic"
                  >
                    <AlertCircle size={12} />
                    This item has no monetary value — but emotionally? Priceless.
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <EditDemandModal
        isOpen={showEdit}
        onClose={() => setShowEdit(false)}
        demand={demand}
      />
    </>
  );
}

function ActionBtn({
  children,
  color,
  title,
  onClick,
  active,
}: {
  children: React.ReactNode;
  color: string;
  title: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      title={title}
      className="p-1.5 rounded-lg transition-all"
      style={{
        color: active ? "white" : color,
        background: active ? color : `${color}20`,
      }}
      whileTap={{ scale: 0.9 }}
    >
      {children}
    </motion.button>
  );
}
