"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Bell, Volume2, Accessibility, Trash2 } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useProjectStore } from "@/store/projectStore";
import { CURRENCIES } from "@/lib/constants";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const { project, updateThemeSettings, updateCurrency, resetProject } = useProjectStore();
  const settings = project.themeSettings;

  const handleClearData = () => {
    if (window.confirm("This will delete ALL saved projects. Are you absolutely sure?")) {
      localStorage.removeItem("dowry-duel-projects");
      localStorage.removeItem("dowry-duel-current-project");
      resetProject();
      toast.success("🗑️ All data cleared");
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <Header />
      <main className="flex-1 pt-20 pb-8 px-4 max-w-2xl mx-auto w-full">
        <h1 className="text-3xl font-bold mt-2 mb-6" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
          ⚙️ Settings
        </h1>

        <div className="space-y-4">
          {/* Appearance */}
          <section className="glass-card p-5">
            <h2 className="font-bold mb-4 text-lg" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              🎨 Appearance
            </h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium" style={{ color: "var(--text-primary)" }}>Dark Mode</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Toggle between dark and light themes</p>
                </div>
                <button onClick={toggleTheme} className="flex items-center gap-2 px-4 py-2 rounded-xl"
                  style={{ background: "rgba(200,169,81,0.15)", border: "1px solid rgba(200,169,81,0.3)", color: "var(--gold)" }}>
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                  {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </button>
              </div>

              {/* Animations toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium" style={{ color: "var(--text-primary)" }}>Animations</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Enable motion effects and transitions</p>
                </div>
                <ToggleSwitch
                  value={settings.enableAnimations}
                  onChange={(v) => updateThemeSettings({ enableAnimations: v })}
                />
              </div>

              {/* Confetti toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium" style={{ color: "var(--text-primary)" }}>Confetti</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>Show confetti on agreement</p>
                </div>
                <ToggleSwitch
                  value={settings.enableConfetti}
                  onChange={(v) => updateThemeSettings({ enableConfetti: v })}
                />
              </div>

              {/* Reduced motion */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium" style={{ color: "var(--text-primary)" }}>
                    <Accessibility size={15} className="inline mr-1" />
                    Reduced Motion
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>For users who prefer less motion (accessibility)</p>
                </div>
                <ToggleSwitch
                  value={settings.reducedMotion}
                  onChange={(v) => updateThemeSettings({ reducedMotion: v })}
                />
              </div>
            </div>
          </section>

          {/* Currency */}
          <section className="glass-card p-5">
            <h2 className="font-bold mb-4 text-lg" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              💰 Currency
            </h2>
            <div>
              <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                Default Currency
              </label>
              <select
                value={project.currency}
                onChange={(e) => updateCurrency(e.target.value)}
                className="wedding-select"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.symbol} {c.name} ({c.code})
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Keyboard shortcuts */}
          <section className="glass-card p-5">
            <h2 className="font-bold mb-4 text-lg" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              ⌨️ Keyboard Shortcuts
            </h2>
            <div className="space-y-2">
              {[
                { key: "Ctrl+S", action: "Save Project" },
                { key: "Ctrl+Z", action: "Undo" },
                { key: "Ctrl+Y", action: "Redo" },
                { key: "Ctrl+P", action: "Print Preview" },
                { key: "Escape", action: "Close Modal" },
              ].map(({ key, action }) => (
                <div key={key} className="flex items-center justify-between text-sm">
                  <span style={{ color: "var(--text-secondary)" }}>{action}</span>
                  <code className="px-2 py-0.5 rounded text-xs font-mono"
                    style={{ background: "var(--bg-glass)", border: "1px solid var(--border-color)", color: "var(--gold)" }}>
                    {key}
                  </code>
                </div>
              ))}
            </div>
          </section>

          {/* Danger zone */}
          <section className="glass-card p-5" style={{ border: "1px solid rgba(239,68,68,0.25)" }}>
            <h2 className="font-bold mb-4 text-lg text-red-500" style={{ fontFamily: "Playfair Display" }}>
              ⚠️ Danger Zone
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium" style={{ color: "var(--text-primary)" }}>Clear All Data</p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Delete all saved projects and preferences. Irreversible.</p>
              </div>
              <button onClick={handleClearData}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444" }}>
                <Trash2 size={15} />
                Clear All
              </button>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ToggleSwitch({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button onClick={() => onChange(!value)}
      className="w-12 h-6 rounded-full transition-all relative shrink-0"
      style={{ background: value ? "var(--gold)" : "var(--border-color)" }}>
      <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all"
        style={{ left: value ? "calc(100% - 22px)" : "2px" }} />
    </button>
  );
}
