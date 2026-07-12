"use client";

import Link from "next/link";
import { Heart, AlertTriangle } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="no-print border-t mt-auto py-8"
      style={{
        borderColor: "var(--border-color)",
        background: "var(--bg-secondary)",
        color: "var(--text-muted)",
      }}
    >
      <div className="max-w-screen-xl mx-auto px-6">
        {/* Disclaimer */}
        <div
          className="glass-card p-4 mb-6 flex gap-3 items-start"
          style={{
            background: "rgba(239,68,68,0.05)",
            borderColor: "rgba(239,68,68,0.2)",
          }}
        >
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-rose-500" />
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            <strong>⚠️ Satire & Entertainment Disclaimer:</strong> This website
            is created <em>only</em> for entertainment and satire. Dowry,
            coercion, forced gifts, or financial pressure in marriage are
            harmful and may be illegal. All real wedding gifts should be
            voluntary, affordable, and mutually agreed upon.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div>
            <h4
              className="font-semibold mb-3 text-sm"
              style={{
                color: "var(--gold-light)",
                fontFamily: "Space Grotesk",
              }}
            >
              Dowry Duel
            </h4>
            <p className="text-xs leading-relaxed">
              A humorous satirical tool for fictional wedding planning fun.
            </p>
          </div>
          <div>
            <h4
              className="font-semibold mb-3 text-sm"
              style={{ color: "var(--text-primary)" }}
            >
              Navigation
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/calculator"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Calculator
                </Link>
              </li>
              <li>
                <Link
                  href="/templates"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Templates
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4
              className="font-semibold mb-3 text-sm"
              style={{ color: "var(--text-primary)" }}
            >
              Legal
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <Link
                  href="/disclaimer"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-cyan-300 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/settings"
                  className="hover:text-cyan-300 transition-colors"
                >
                  Settings
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4
              className="font-semibold mb-3 text-sm"
              style={{ color: "var(--text-primary)" }}
            >
              Features
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li>✦ Demand Calculator</li>
              <li>✦ Negotiation Mode</li>
              <li>✦ AI Analysis</li>
              <li>✦ PDF Export</li>
              <li>✦ Zero-Dowry Mode</li>
            </ul>
          </div>
        </div>

        <div
          className="pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{ borderColor: "var(--border-color)" }}
        >
          <span>© 2024 Dowry Duel. Made for laughs, not lawsuits.</span>
          <span className="flex items-center gap-1">
            Made with <Heart size={12} className="text-rose-500 heart-beat" />{" "}
            for couples who negotiate
          </span>
        </div>
      </div>
    </footer>
  );
}
