"use client";

import React from "react";
import { motion } from "framer-motion";
import { Leaf, Heart, Scale, Shield } from "lucide-react";

export function ZeroDowryBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="zero-dowry-card rounded-2xl p-5 mb-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
    >
      <div className="w-12 h-12 rounded-full flex items-center justify-center shrink-0"
        style={{ background: "rgba(16,185,129,0.2)" }}>
        <Leaf size={22} style={{ color: "#10b981" }} />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg mb-1" style={{ fontFamily: "Playfair Display", color: "#10b981" }}>
          🕊️ Zero-Dowry Ethical Mode Active
        </h3>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          Material demands are replaced with voluntary gifts and mutual promises. This mode promotes
          equal, pressure-free, and ethical marriage agreements.
        </p>
        <div className="flex flex-wrap gap-3 mt-3">
          {[
            { icon: Heart, label: "Voluntary Gifts Only" },
            { icon: Scale, label: "Equal Partnership" },
            { icon: Shield, label: "No Financial Pressure" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-xs"
              style={{ color: "#10b981" }}>
              <Icon size={13} />
              {label}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
