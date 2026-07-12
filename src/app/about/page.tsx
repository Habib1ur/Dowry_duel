"use client";

import React from "react";
import { motion } from "framer-motion";
import { Gem, Heart, Code, Coffee, ShieldCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <Header />
      <main className="flex-1 pt-20 pb-8 px-4 max-w-3xl mx-auto w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
          <div className="text-center mb-10">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "var(--gradient-gold)" }}>
              <Gem size={36} className="text-amber-900" />
            </div>
            <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
              About <span className="gold-text">Dowry Duel</span>
            </h1>
            <p className="text-lg italic" style={{ color: "var(--text-secondary)", fontFamily: "Playfair Display" }}>
              &ldquo;Because equality means both sides can make ridiculous demands.&rdquo;
            </p>
          </div>

          <div className="space-y-6">
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                💍 What is Dowry Duel?
              </h2>
              <p className="leading-relaxed text-sm" style={{ color: "var(--text-secondary)" }}>
                Dowry Duel is a satirical, humorous web application that allows both the bride&apos;s and groom&apos;s
                sides to create exaggerated, fictional wedding gift demand lists, compare them, negotiate them
                humorously, and generate beautifully designed comedy certificates.
              </p>
              <p className="mt-3 leading-relaxed text-sm" style={{ color: "var(--text-secondary)" }}>
                Think of it as the world&apos;s most over-engineered wedding planning joke — complete with AI-style
                analysis, compatibility scores, drag-and-drop demand lists, and a printable &ldquo;Humorous Dowry
                Certificate&rdquo; for your family to laugh at.
              </p>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                <Code size={20} style={{ color: "var(--gold)" }} />
                Technology
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  "Next.js 15", "TypeScript", "Tailwind CSS",
                  "Framer Motion", "Zustand", "Recharts",
                  "jsPDF", "html2canvas", "Radix UI",
                  "React Hook Form", "Zod", "LocalStorage",
                ].map((tech) => (
                  <div key={tech} className="text-xs px-3 py-2 rounded-xl text-center"
                    style={{ background: "rgba(200,169,81,0.1)", border: "1px solid rgba(200,169,81,0.2)", color: "var(--gold)" }}>
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                <Heart size={20} className="text-rose-500" />
                Our Values
              </h2>
              <ul className="space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                <li>❤️ We believe marriages should be built on love, not transactions.</li>
                <li>⚖️ We support gender equality and equal contribution in relationships.</li>
                <li>🕊️ We oppose all forms of dowry, bride price, and financial coercion.</li>
                <li>😂 We believe humor is a great way to highlight social absurdities.</li>
                <li>🔒 We respect your privacy — your data stays on your device.</li>
              </ul>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-3 flex items-center gap-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                <ShieldCheck size={20} style={{ color: "#10b981" }} />
                Our Commitment
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                This application will always remain clearly labeled as satire. All content is fictional.
                The Zero-Dowry Ethical Mode is our way of showing the right path — voluntary, equal, and
                pressure-free gift-giving based on love and respect.
              </p>
            </div>

            <div className="glass-card p-5 text-center">
              <div className="flex items-center justify-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                <Coffee size={16} style={{ color: "var(--gold)" }} />
                <span>Made with coffee, laughter, and a deep appreciation for the absurdity of wedding negotiations.</span>
              </div>
              <div className="mt-4">
                <Link href="/disclaimer">
                  <button className="text-sm px-4 py-2 rounded-xl mr-3"
                    style={{ background: "rgba(200,169,81,0.1)", border: "1px solid rgba(200,169,81,0.2)", color: "var(--gold)" }}>
                    Read Disclaimer
                  </button>
                </Link>
                <Link href="/calculator">
                  <button className="gold-btn text-sm py-2">Start Calculating 💍</button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
