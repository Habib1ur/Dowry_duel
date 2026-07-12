"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gem,
  LayoutDashboard,
  Calculator,
  GitMerge,
  BarChart3,
  Printer,
  BookTemplate,
  Settings,
  Sun,
  Moon,
  Save,
  Menu,
  X,
  Undo2,
  Redo2,
  Heart,
  Keyboard,
  AlertTriangle,
} from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useProjectStore } from "@/store/projectStore";
import toast from "react-hot-toast";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/calculator", label: "Calculator", icon: Calculator },
  { href: "/negotiate", label: "Negotiate", icon: GitMerge },
  { href: "/analysis", label: "Analysis", icon: BarChart3 },
  { href: "/print", label: "Print", icon: Printer },
  { href: "/templates", label: "Templates", icon: BookTemplate },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Header() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { project, saveCurrentProject, undo, redo, canUndo, canRedo } =
    useProjectStore();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "s") {
          e.preventDefault();
          saveCurrentProject();
          toast.success("💾 Project saved!");
        }
        if (e.key === "z") {
          e.preventDefault();
          if (canUndo()) undo();
        }
        if (e.key === "y") {
          e.preventDefault();
          if (canRedo()) redo();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [saveCurrentProject, undo, redo, canUndo, canRedo]);

  const isCalculator =
    pathname?.includes("/calculator") ||
    pathname?.includes("/negotiate") ||
    pathname?.includes("/analysis");

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 no-print transition-all duration-300 ${
          scrolled
            ? "glass shadow-lg border-b border-[var(--border-color)]"
            : "bg-transparent"
        }`}
        style={{ backdropFilter: scrolled ? "blur(20px)" : "none" }}
      >
        <div className="max-w-screen-2xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <motion.div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: "var(--gradient-gold)" }}
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Gem size={18} className="text-white" />
            </motion.div>
            <div className="hidden sm:block">
              <span
                className="font-bold text-base leading-none"
                style={{
                  fontFamily: "Space Grotesk, Inter, sans-serif",
                  background: "var(--gradient-gold)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Dowry Duel
              </span>
              <span
                className="text-xs block opacity-60"
                style={{ color: "var(--text-secondary)" }}
              >
                Wedding Demand Calculator
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === href
                    ? "text-cyan-300 bg-cyan-400/10"
                    : "hover:bg-white/10"
                }`}
                style={{
                  color:
                    pathname === href
                      ? "var(--gold-light)"
                      : "var(--text-secondary)",
                }}
              >
                <Icon size={15} />
                {label}
              </Link>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Undo/Redo – only in calculator pages */}
            {isCalculator && (
              <>
                <button
                  onClick={() => undo()}
                  disabled={!canUndo()}
                  title="Undo (Ctrl+Z)"
                  className="p-2 rounded-lg transition-all disabled:opacity-30 hover:bg-white/10"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Undo2 size={16} />
                </button>
                <button
                  onClick={() => redo()}
                  disabled={!canRedo()}
                  title="Redo (Ctrl+Y)"
                  className="p-2 rounded-lg transition-all disabled:opacity-30 hover:bg-white/10"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <Redo2 size={16} />
                </button>
                <button
                  onClick={() => {
                    saveCurrentProject();
                    toast.success("💾 Project saved!");
                  }}
                  title="Save (Ctrl+S)"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all hover:bg-white/10"
                  style={{ color: "var(--gold)" }}
                >
                  <Save size={15} />
                  <span className="hidden lg:inline">Save</span>
                </button>
              </>
            )}

            {/* Theme toggle */}
            <motion.button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-all hover:bg-white/10"
              style={{ color: "var(--text-secondary)" }}
              whileTap={{ scale: 0.9 }}
              title="Toggle dark/light mode"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>

            {/* Mobile menu */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10"
              style={{ color: "var(--text-secondary)" }}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-72 z-50 md:hidden"
              style={{
                background: "var(--bg-card)",
                backdropFilter: "blur(20px)",
              }}
            >
              <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
                <span
                  style={{
                    fontFamily: "Space Grotesk",
                    color: "var(--gold-light)",
                  }}
                  className="font-bold text-lg"
                >
                  Menu
                </span>
                <button onClick={() => setMobileOpen(false)}>
                  <X size={20} style={{ color: "var(--text-muted)" }} />
                </button>
              </div>
              <nav className="p-4 flex flex-col gap-2">
                {NAV_LINKS.map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all"
                    style={{
                      color:
                        pathname === href
                          ? "var(--gold-light)"
                          : "var(--text-secondary)",
                      background:
                        pathname === href
                          ? "rgba(25,211,197,0.1)"
                          : "transparent",
                    }}
                  >
                    <Icon size={18} />
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[var(--border-color)]">
                <p
                  className="text-xs text-center"
                  style={{ color: "var(--text-muted)" }}
                >
                  <AlertTriangle size={12} className="inline mr-1" />
                  For entertainment only
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
