"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  Printer,
  Download,
  FileImage,
  FileText,
  Share2,
  Gem,
  Heart,
  MapPin,
  Calendar,
  Users,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { useProjectStore } from "@/store/projectStore";
import { getAllProjects, getCurrentProjectId, exportProjectAsCSV } from "@/lib/storage";
import { DEMAND_CATEGORIES, DOCUMENT_THEMES, DOCUMENT_TYPES } from "@/lib/constants";
import { formatCurrencyFull, formatCurrency } from "@/lib/calculations";
import toast from "react-hot-toast";
import type { DocumentTheme } from "@/types";

export default function PrintPage() {
  const router = useRouter();
  const { project, setProject, calculations, updatePrintSettings, recalculate } = useProjectStore();
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project.coupleInfo.brideName) {
      const id = getCurrentProjectId();
      if (id) {
        const projects = getAllProjects();
        const found = projects.find((p) => p.id === id);
        if (found) { setProject(found); recalculate(); return; }
      }
      router.push("/create");
    }
    recalculate();
  }, []);

  const printSettings = project.printSettings;
  const currentTheme = DOCUMENT_THEMES.find((t) => t.id === printSettings.documentTheme) || DOCUMENT_THEMES[0];

  const handlePrint = () => {
    window.print();
    toast.success("🖨️ Print dialog opened");
  };

  const handleDownloadPDF = async () => {
    try {
      const { default: jsPDF } = await import("jspdf");
      const { default: html2canvas } = await import("html2canvas");
      if (!printRef.current) return;
      toast.loading("Generating PDF...", { id: "pdf" });
      const canvas = await html2canvas(printRef.current, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
      const img = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const ratio = canvas.height / canvas.width;
      pdf.addImage(img, "PNG", 0, 0, pageWidth, pageWidth * ratio);
      pdf.save(`${project.name.replace(/\s+/g, "_")}_certificate.pdf`);
      toast.success("✅ PDF downloaded!", { id: "pdf" });
    } catch {
      toast.error("PDF generation failed", { id: "pdf" });
    }
  };

  const handleDownloadImage = async () => {
    try {
      const { default: html2canvas } = await import("html2canvas");
      if (!printRef.current) return;
      toast.loading("Generating image...", { id: "img" });
      const canvas = await html2canvas(printRef.current, { scale: 2, useCORS: true, backgroundColor: "#ffffff" });
      const link = document.createElement("a");
      link.download = `${project.name.replace(/\s+/g, "_")}_certificate.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      toast.success("✅ Image downloaded!", { id: "img" });
    } catch {
      toast.error("Image generation failed", { id: "img" });
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: project.name, text: "Check out our wedding demand certificate!" });
    } else {
      toast("Share not supported in this browser");
    }
  };

  const acceptedDemands = project.demands.filter((d) => d.status === "accepted" || d.status === "gifted");
  const allDemands = project.demands.filter((d) => d.status !== "removed");

  const brideName = project.coupleInfo.brideName || "Bride";
  const groomName = project.coupleInfo.groomName || "Groom";

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-bg)" }}>
      <Header />

      <div className="pt-20 px-4 pb-8 max-w-screen-xl mx-auto">
        {/* Controls (hidden on print) */}
        <div className="no-print mb-6 mt-2">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-3xl font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                🖨️ Print & Export
              </h1>
              <p style={{ color: "var(--text-muted)" }} className="text-sm">
                Generate your wedding certificate
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <motion.button onClick={handlePrint} className="gold-btn flex items-center gap-2 text-sm py-2"
                whileHover={{ scale: 1.03 }}>
                <Printer size={16} /> Print
              </motion.button>
              <motion.button onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444" }}
                whileHover={{ scale: 1.03 }}>
                <FileText size={16} /> PDF
              </motion.button>
              <motion.button onClick={handleDownloadImage}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)", color: "#3b82f6" }}
                whileHover={{ scale: 1.03 }}>
                <FileImage size={16} /> PNG
              </motion.button>
              <motion.button onClick={() => exportProjectAsCSV(project)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                style={{ background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981" }}
                whileHover={{ scale: 1.03 }}>
                <Download size={16} /> CSV
              </motion.button>
              <motion.button onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                style={{ background: "rgba(139,92,246,0.15)", border: "1px solid rgba(139,92,246,0.3)", color: "#8b5cf6" }}
                whileHover={{ scale: 1.03 }}>
                <Share2 size={16} /> Share
              </motion.button>
            </div>
          </div>

          {/* Theme selector */}
          <div className="glass-card p-4 mb-4">
            <p className="text-sm font-medium mb-3" style={{ color: "var(--text-secondary)" }}>Document Theme:</p>
            <div className="flex flex-wrap gap-2">
              {DOCUMENT_THEMES.map((theme) => (
                <button key={theme.id} onClick={() => updatePrintSettings({ documentTheme: theme.id as DocumentTheme })}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium transition-all"
                  style={{
                    background: printSettings.documentTheme === theme.id ? theme.primaryColor : "var(--bg-glass)",
                    border: `1px solid ${printSettings.documentTheme === theme.id ? theme.primaryColor : "var(--border-color)"}`,
                    color: printSettings.documentTheme === theme.id ? "white" : "var(--text-secondary)",
                  }}>
                  {theme.icon} {theme.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PRINTABLE DOCUMENT */}
        <div
          ref={printRef}
          className="bg-white shadow-2xl mx-auto"
          style={{
            maxWidth: "794px",
            minHeight: "1123px",
            fontFamily: "'Playfair Display', serif",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative border */}
          <div style={{
            position: "absolute", inset: "16px", border: `3px double ${currentTheme.primaryColor}`,
            pointerEvents: "none", zIndex: 1,
          }} />
          <div style={{
            position: "absolute", inset: "22px", border: `1px solid ${currentTheme.primaryColor}50`,
            pointerEvents: "none", zIndex: 1,
          }} />

          {/* Content */}
          <div style={{ padding: "48px", position: "relative", zIndex: 2 }}>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>💍</div>
              <h1 style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "32px",
                fontWeight: 900,
                color: currentTheme.primaryColor,
                marginBottom: "8px",
                letterSpacing: "2px",
              }}>
                WEDDING GIFT AGREEMENT
              </h1>
              <p style={{ fontSize: "14px", color: currentTheme.accentColor, letterSpacing: "4px" }}>
                ❧ FOR ENTERTAINMENT ONLY ❧
              </p>
              <div style={{
                height: "2px",
                background: `linear-gradient(90deg, transparent, ${currentTheme.primaryColor}, transparent)`,
                margin: "16px auto",
                width: "80%",
              }} />
            </div>

            {/* Couple names */}
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "16px" }}>
                {project.coupleInfo.bridePhoto && (
                  <img src={project.coupleInfo.bridePhoto} alt={brideName}
                    style={{ width: "64px", height: "64px", borderRadius: "50%", border: `3px solid ${currentTheme.primaryColor}`, objectFit: "cover" }} />
                )}
                <div>
                  <h2 style={{ fontFamily: "Great Vibes, cursive", fontSize: "36px", color: currentTheme.primaryColor, lineHeight: 1.2 }}>
                    {brideName}
                  </h2>
                  <p style={{ fontSize: "14px", color: "#666" }}>& {groomName}</p>
                </div>
                {project.coupleInfo.groomPhoto && (
                  <img src={project.coupleInfo.groomPhoto} alt={groomName}
                    style={{ width: "64px", height: "64px", borderRadius: "50%", border: `3px solid ${currentTheme.primaryColor}`, objectFit: "cover" }} />
                )}
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "12px", fontSize: "12px", color: "#888" }}>
                {project.coupleInfo.weddingDate && (
                  <span>📅 {new Date(project.coupleInfo.weddingDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                )}
                {project.coupleInfo.weddingLocation && (
                  <span>📍 {project.coupleInfo.weddingLocation}</span>
                )}
              </div>
            </div>

            {/* Family names */}
            {(project.familyInfo.brideFamilyName || project.familyInfo.groomFamilyName) && (
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "24px", fontSize: "13px", color: "#444" }}>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontWeight: "bold", color: currentTheme.primaryColor }}>{project.familyInfo.brideFamilyName}</p>
                  {project.familyInfo.brideRepresentative && <p>{project.familyInfo.brideRepresentative}</p>}
                </div>
                <div style={{ textAlign: "center" }}>
                  <p style={{ fontWeight: "bold", color: currentTheme.primaryColor }}>{project.familyInfo.groomFamilyName}</p>
                  {project.familyInfo.groomRepresentative && <p>{project.familyInfo.groomRepresentative}</p>}
                </div>
              </div>
            )}

            <div style={{ height: "1px", background: `${currentTheme.primaryColor}30`, margin: "16px 0" }} />

            {/* Demand tables */}
            {["bride", "groom", "mutual"].map((side) => {
              const sideItems = allDemands.filter((d) => d.side === side);
              if (sideItems.length === 0) return null;
              const sideTotal = sideItems.reduce((sum, d) => sum + d.totalPrice, 0);
              const sideLabel = side === "bride" ? `👰 ${brideName}'s Side` : side === "groom" ? `🤴 ${groomName}'s Side` : "🤝 Mutual";
              return (
                <div key={side} style={{ marginBottom: "20px" }}>
                  <h3 style={{ fontFamily: "Playfair Display, serif", fontSize: "16px", color: currentTheme.primaryColor, marginBottom: "8px" }}>
                    {sideLabel}
                  </h3>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "11px" }}>
                    <thead>
                      <tr style={{ background: `${currentTheme.primaryColor}15` }}>
                        {["Item", "Category", "Qty", "Price", "Status"].map((h) => (
                          <th key={h} style={{ padding: "6px 8px", textAlign: "left", color: currentTheme.accentColor, fontWeight: "bold", letterSpacing: "0.5px" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sideItems.map((d, i) => (
                        <tr key={d.id} style={{ borderBottom: `1px solid ${currentTheme.primaryColor}15`, background: i % 2 === 0 ? "white" : `${currentTheme.primaryColor}05` }}>
                          <td style={{ padding: "5px 8px", color: "#333", fontWeight: "500" }}>{d.name}</td>
                          <td style={{ padding: "5px 8px", color: "#666" }}>{DEMAND_CATEGORIES.find(c => c.id === d.category)?.icon}</td>
                          <td style={{ padding: "5px 8px", color: "#666" }}>{d.quantity}</td>
                          <td style={{ padding: "5px 8px", color: currentTheme.primaryColor, fontWeight: "bold" }}>
                            {d.totalPrice === 0 ? "💝" : formatCurrencyFull(d.totalPrice, project.currency)}
                          </td>
                          <td style={{ padding: "5px 8px" }}>
                            <span style={{ padding: "2px 6px", borderRadius: "4px", fontSize: "10px", background: d.status === "accepted" ? "#d1fae5" : d.status === "rejected" ? "#fee2e2" : "#fef3c7", color: d.status === "accepted" ? "#065f46" : d.status === "rejected" ? "#991b1b" : "#92400e" }}>
                              {d.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr style={{ borderTop: `2px solid ${currentTheme.primaryColor}30` }}>
                        <td colSpan={3} style={{ padding: "6px 8px", fontWeight: "bold", color: "#333" }}>Total</td>
                        <td colSpan={2} style={{ padding: "6px 8px", fontWeight: "bold", color: currentTheme.primaryColor, fontSize: "13px" }}>
                          {formatCurrencyFull(sideTotal, project.currency)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              );
            })}

            {/* Summary */}
            {calculations && (
              <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", background: `${currentTheme.primaryColor}10`, borderRadius: "8px", marginBottom: "24px", fontSize: "12px" }}>
                <span>Combined Total: <strong style={{ color: currentTheme.primaryColor }}>{formatCurrencyFull(calculations.combined, project.currency)}</strong></span>
                <span>Equality: <strong style={{ color: currentTheme.primaryColor }}>{calculations.equalityPercent}%</strong></span>
                <span>Overall Score: <strong style={{ color: currentTheme.primaryColor }}>{calculations.overallScore}/100</strong></span>
              </div>
            )}

            {/* Signature lines */}
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "32px", fontSize: "12px", color: "#666" }}>
              {[`${brideName}'s Family`, "Witness", `${groomName}'s Family`].map((label) => (
                <div key={label} style={{ textAlign: "center", width: "160px" }}>
                  <div style={{ height: "1px", background: "#999", marginBottom: "6px" }} />
                  <p>{label}</p>
                </div>
              ))}
            </div>

            {/* Disclaimer watermark */}
            <div style={{ textAlign: "center", marginTop: "24px", fontSize: "10px", color: "#aaa", fontStyle: "italic" }}>
              <p>⚠️ FOR ENTERTAINMENT AND SATIRE ONLY — Not a legally binding document</p>
              <p>Doc #{printSettings.documentNumber} · Generated {new Date().toLocaleDateString()}</p>
              <p style={{ color: "#c8a951", marginTop: "4px" }}>Dowry Duel – The Ultimate Wedding Demand Calculator</p>
            </div>
          </div>

          {/* Watermark */}
          <div style={{
            position: "absolute", top: "50%", left: "50%",
            transform: "translate(-50%, -50%) rotate(-30deg)",
            fontSize: "72px", fontWeight: "900", color: `${currentTheme.primaryColor}08`,
            pointerEvents: "none", zIndex: 0, whiteSpace: "nowrap",
            fontFamily: "Playfair Display, serif",
          }}>
            ENTERTAINMENT ONLY
          </div>
        </div>
      </div>
    </div>
  );
}
