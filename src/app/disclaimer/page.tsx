"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Scale, Heart, ShieldCheck, Phone } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <Header />
      <main className="flex-1 pt-20 pb-8 px-4 max-w-3xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <div className="text-center mb-8">
            <div className="text-5xl mb-4">⚠️</div>
            <h1 className="text-4xl font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              Important <span className="gold-text">Disclaimer</span>
            </h1>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6" style={{ border: "1px solid rgba(239,68,68,0.3)" }}>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "#ef4444" }}>
                <AlertTriangle size={22} />
                Satire & Entertainment Only
              </h2>
              <p style={{ color: "var(--text-secondary)" }} className="leading-relaxed">
                <strong>Dowry Duel</strong> is a satirical, fictional entertainment application created purely for
                humor and creative fun. <strong>This tool is NOT an endorsement or encouragement of dowry,
                bride price, forced gifts, or any form of financial pressure, coercion, or exploitation
                in marriage.</strong>
              </p>
              <p className="mt-3 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                All demands, amounts, and negotiations in this application are <strong>fictional</strong> and
                should be treated as comedy. Any resemblance to real financial demands is purely coincidental
                and humorous.
              </p>
            </div>

            <div className="glass-card p-6" style={{ border: "1px solid rgba(239,68,68,0.2)" }}>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                <Scale size={22} style={{ color: "var(--gold)" }} />
                Legal Notice
              </h2>
              <ul className="space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                <li>• <strong>Dowry is illegal</strong> in many countries including Bangladesh, India, and Pakistan under the Dowry Prohibition Acts.</li>
                <li>• <strong>Coercion or financial pressure</strong> in marriage is a form of abuse and may be criminally prosecutable.</li>
                <li>• This application generates no legally binding documents.</li>
                <li>• Any &quot;certificate&quot; generated is clearly marked as entertainment only.</li>
                <li>• The creators of this application do not endorse, promote, or facilitate real dowry transactions.</li>
              </ul>
            </div>

            <div className="glass-card p-6" style={{ border: "1px solid rgba(16,185,129,0.3)" }}>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "#10b981" }}>
                <Heart size={22} />
                What Real Marriages Should Look Like
              </h2>
              <ul className="space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                <li>✅ <strong>Voluntary gifts</strong> — freely given with joy, not demanded under pressure</li>
                <li>✅ <strong>Mutual respect</strong> — both partners treated as equals</li>
                <li>✅ <strong>Affordable contributions</strong> — within the family&apos;s comfortable means</li>
                <li>✅ <strong>Open communication</strong> — honest financial discussions without coercion</li>
                <li>✅ <strong>Zero pressure</strong> — no threats, ultimatums, or manipulation</li>
                <li>✅ <strong>Shared planning</strong> — both families working together respectfully</li>
              </ul>
            </div>

            <div className="glass-card p-6" style={{ border: "1px solid rgba(59,130,246,0.3)" }}>
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "#3b82f6" }}>
                <Phone size={22} />
                If You Need Help
              </h2>
              <p style={{ color: "var(--text-secondary)" }} className="text-sm leading-relaxed">
                If you or someone you know is experiencing pressure, coercion, or abuse related to
                marriage or dowry, please reach out to local authorities or support organizations:
              </p>
              <ul className="mt-3 space-y-1.5 text-sm" style={{ color: "var(--text-secondary)" }}>
                <li>🇧🇩 <strong>Bangladesh:</strong> National Helpline 1090 (Violence Against Women)</li>
                <li>🇮🇳 <strong>India:</strong> Women Helpline 181 | iCall 9152987821</li>
                <li>🇵🇰 <strong>Pakistan:</strong> Rozan Counseling Helpline 051-2890505</li>
                <li>🌍 <strong>International:</strong> Contact local women&apos;s rights organizations</li>
              </ul>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center gap-2 mb-2">
                <ShieldCheck size={18} style={{ color: "var(--gold)" }} />
                <h2 className="font-bold" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                  Data Privacy
                </h2>
              </div>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                All project data is stored <strong>locally in your browser</strong> (LocalStorage) only.
                No data is sent to any server. No accounts, no tracking, no cookies.
                Your fictional wedding demands stay between you and your browser.
              </p>
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
