"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import Link from "next/link";
import {
  Calculator,
  Gem,
  GitMerge,
  BarChart3,
  Printer,
  Heart,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  Star,
  BookOpen,
  Zap,
  Download,
  FolderOpen,
  Play,
  Globe,
  Users,
  TrendingUp,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// ============================
// ANIMATED COUNTER
// ============================
function AnimatedCounter({
  target,
  duration = 2000,
  prefix = "",
  suffix = "",
}: {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// ============================
// FLOATING ELEMENTS
// ============================
const FLOATING_ITEMS = [
  "💍",
  "🌸",
  "💐",
  "✨",
  "🎊",
  "❤️",
  "🥂",
  "🎁",
  "👑",
  "🌺",
];

function FloatingItem({
  emoji,
  style,
  index,
}: {
  emoji: string;
  style: React.CSSProperties;
  index: number;
}) {
  const duration = 3 + ((index * 7) % 3);
  const delay = ((index * 3) % 4) * 0.5;
  return (
    <motion.div
      className="absolute text-2xl select-none pointer-events-none"
      style={style}
      animate={{
        y: [0, -20, 0],
        rotate: [-5, 5, -5],
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        delay,
      }}
    >
      {emoji}
    </motion.div>
  );
}

// ============================
// HERO SECTION
// ============================
function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient"
      style={{ paddingTop: "80px" }}
    >
      {/* Decorative floating items */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {FLOATING_ITEMS.map((emoji, i) => (
          <FloatingItem
            key={i}
            emoji={emoji}
            index={i}
            style={{
              left: `${5 + ((i * 9.5) % 90)}%`,
              top: `${10 + ((i * 7.3) % 75)}%`,
              opacity: 0.2 + (i % 3) * 0.1,
              fontSize: `${1.5 + (i % 3) * 0.5}rem`,
            }}
          />
        ))}
        {/* Neon gradient circles */}
        <div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{
            background: "radial-gradient(circle, #19d3c5, transparent)",
            top: "10%",
            left: "10%",
          }}
        />
        <div
          className="absolute w-96 h-96 rounded-full blur-3xl opacity-10"
          style={{
            background: "radial-gradient(circle, #3d8bff, transparent)",
            bottom: "10%",
            right: "10%",
          }}
        />
        {/* Mandala patterns */}
        <div
          className="absolute inset-0 mandala-bg opacity-30"
          style={{ backgroundSize: "120px 120px" }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
          style={{
            background: "rgba(25,211,197,0.14)",
            border: "1px solid rgba(25,211,197,0.28)",
            color: "var(--gold-light)",
          }}
        >
          <Sparkles size={14} />
          Satire &amp; Entertainment Only — Not Real Financial Advice
          <Sparkles size={14} />
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black mb-4 leading-tight"
          style={{ fontFamily: "Space Grotesk, Inter, sans-serif" }}
        >
          <span className="hero-text-gradient">Dowry Duel</span>
          <br />
          <span className="text-white text-3xl sm:text-4xl md:text-5xl font-bold opacity-90">
            💍 The Ultimate
          </span>
          <br />
          <span
            className="text-2xl sm:text-3xl md:text-4xl font-semibold"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Wedding Demand Calculator
          </span>
        </motion.h1>

        {/* Slogan */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl md:text-2xl mb-8 italic"
          style={{
            color: "rgba(226,244,255,0.74)",
            fontFamily: "Space Grotesk",
          }}
        >
          &ldquo;Because equality means both sides can make ridiculous
          demands.&rdquo;
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link href="/create">
            <motion.button
              className="gold-btn flex items-center gap-2 text-lg px-8 py-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Calculator size={20} />
              Start Calculation 💍
              <ChevronRight size={18} />
            </motion.button>
          </Link>
          <Link href="/dashboard">
            <motion.button
              className="flex items-center gap-2 text-lg px-8 py-4 rounded-xl font-semibold transition-all"
              style={{
                background: "rgba(6,17,31,0.38)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#eaf8ff",
                backdropFilter: "blur(8px)",
              }}
              whileHover={{ scale: 1.05, background: "rgba(25,211,197,0.14)" }}
              whileTap={{ scale: 0.95 }}
            >
              <FolderOpen size={20} />
              Load Saved Project
            </motion.button>
          </Link>
          <Link href="/templates">
            <motion.button
              className="flex items-center gap-2 text-lg px-8 py-4 rounded-xl font-semibold transition-all"
              style={{
                background: "rgba(61,139,255,0.14)",
                border: "1px solid rgba(61,139,255,0.28)",
                color: "#8fd2ff",
                backdropFilter: "blur(8px)",
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Play size={20} />
              View Templates
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {[
            {
              value: 12,
              suffix: "+ Templates",
              label: "Ready to use",
              icon: BookOpen,
            },
            {
              value: 150,
              suffix: "+ Items",
              label: "In categories",
              icon: Gem,
            },
            {
              value: 100,
              suffix: "% Free",
              label: "No account needed",
              icon: Star,
            },
            {
              value: 0,
              suffix: " Dowry Pressure",
              label: "Satire only!",
              icon: ShieldCheck,
            },
          ].map(({ value, suffix, label, icon: Icon }, i) => (
            <div
              key={i}
              className="rounded-xl p-4 text-center"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(145,230,255,0.12)",
              }}
            >
              <Icon
                size={20}
                className="mx-auto mb-2 opacity-60"
                style={{ color: "var(--gold-light)" }}
              />
              <div
                className="text-2xl font-bold"
                style={{ color: "var(--gold-light)" }}
              >
                <AnimatedCounter target={value} suffix={suffix} />
              </div>
              <div className="text-xs opacity-60 text-slate-200 mt-0.5">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div
          className="w-6 h-10 rounded-full border-2 flex items-start justify-center p-1.5"
          style={{ borderColor: "rgba(25,211,197,0.34)" }}
        >
          <div
            className="w-1 h-2 rounded-full"
            style={{ background: "var(--gold)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

// ============================
// FEATURES SECTION
// ============================
const FEATURES = [
  {
    icon: Calculator,
    title: "Smart Calculator",
    desc: "Calculate totals for both sides with 12+ demand categories, animated counters, and real-time comparison.",
    color: "var(--gold)",
  },
  {
    icon: GitMerge,
    title: "Negotiation Mode",
    desc: "Accept, reject, counter-offer, or split demands. Track all negotiation history with a timeline.",
    color: "var(--rose)",
  },
  {
    icon: BarChart3,
    title: "AI-Style Analysis",
    desc: "Get hilarious rule-based 'AI' comments, compatibility scores, and a final comedy verdict.",
    color: "var(--royal-purple)",
  },
  {
    icon: Printer,
    title: "Beautiful Print",
    desc: "Generate premium printable wedding certificates in 10+ themes. Export as PDF, PNG, or JPEG.",
    color: "#10b981",
  },
  {
    icon: Globe,
    title: "Multi-Currency",
    desc: "Supports BDT, INR, USD, GBP, EUR, AED, SAR, PKR, and custom currencies.",
    color: "#3b82f6",
  },
  {
    icon: ShieldCheck,
    title: "Zero-Dowry Mode",
    desc: "Switch to ethical mode with voluntary gifts, shared promises, and zero financial pressure.",
    color: "#10b981",
  },
];

function FeaturesSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: "Space Grotesk",
              color: "var(--text-primary)",
            }}
          >
            Everything You Need to <span className="gold-text">Negotiate</span>
          </h2>
          <p
            style={{ color: "var(--text-secondary)" }}
            className="text-lg max-w-2xl mx-auto"
          >
            A comprehensive toolkit for the most elaborate fictional wedding
            negotiation you&apos;ll ever have.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${color}20` }}
              >
                <Icon size={22} style={{ color }} />
              </div>
              <h3
                className="text-lg font-bold mb-2"
                style={{
                  fontFamily: "Space Grotesk",
                  color: "var(--text-primary)",
                }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================
// HOW IT WORKS
// ============================
const STEPS = [
  {
    step: "01",
    title: "Setup Your Wedding",
    desc: "Enter bride and groom names, family details, wedding date, currency, and choose your theme.",
    icon: Users,
  },
  {
    step: "02",
    title: "Add Demands",
    desc: "Both sides add their fictional demands across 9+ categories — from gold to gaming PCs to biryani subscriptions.",
    icon: Zap,
  },
  {
    step: "03",
    title: "Compare & Negotiate",
    desc: "See live comparison charts, AI-style funny analysis, compatibility scores, and negotiate items interactively.",
    icon: TrendingUp,
  },
  {
    step: "04",
    title: "Print & Share",
    desc: "Generate a gorgeous printable certificate, export as PDF, and share the comedy with your family.",
    icon: Download,
  },
];

function HowItWorksSection() {
  return (
    <section
      className="py-20 px-6"
      style={{ background: "rgba(25,211,197,0.03)" }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{
              fontFamily: "Space Grotesk",
              color: "var(--text-primary)",
            }}
          >
            How It Works
          </h2>
          <p style={{ color: "var(--text-secondary)" }} className="text-lg">
            Four simple steps to the most entertaining wedding negotiation
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map(({ step, title, desc, icon: Icon }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card p-6 text-center relative"
            >
              <div
                className="text-5xl font-black mb-3 opacity-10 absolute top-4 right-4"
                style={{ fontFamily: "Space Grotesk", color: "var(--gold)" }}
              >
                {step}
              </div>
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: "var(--gradient-gold)" }}
              >
                <Icon size={24} className="text-white" />
              </div>
              <h3
                className="text-base font-bold mb-2"
                style={{
                  fontFamily: "Space Grotesk",
                  color: "var(--text-primary)",
                }}
              >
                {title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================
// DISCLAIMER SECTION
// ============================
function DisclaimerSection() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 text-center"
          style={{
            border: "1px solid rgba(239,68,68,0.25)",
            background: "rgba(239,68,68,0.04)",
          }}
        >
          <div className="text-4xl mb-4">⚠️</div>
          <h2
            className="text-2xl font-bold mb-4"
            style={{
              fontFamily: "Space Grotesk",
              color: "var(--text-primary)",
            }}
          >
            Important Disclaimer
          </h2>
          <p
            className="text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            This website is created{" "}
            <strong>only for entertainment and satire</strong>. Dowry, coercion,
            forced gifts, or financial pressure in marriage are harmful and may
            be illegal in many countries. All real wedding gifts should be{" "}
            <strong>voluntary, affordable, and mutually agreed upon</strong>. We
            strongly support ethical, equal, and pressure-free marriages. Use
            this tool for fun only — not as advice for actual wedding planning.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/disclaimer">
              <button
                className="text-sm px-4 py-2 rounded-lg font-medium"
                style={{
                  background: "rgba(239,68,68,0.1)",
                  border: "1px solid rgba(239,68,68,0.2)",
                  color: "#ef4444",
                }}
              >
                Read Full Disclaimer
              </button>
            </Link>
            <Link href="/calculator">
              <button className="gold-btn text-sm px-4 py-2">
                I Understand — Let&apos;s Have Fun! 🎊
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================
// MAIN PAGE
// ============================
export default function HomePage() {
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--gradient-bg)" }}
    >
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <DisclaimerSection />

        {/* Final CTA */}
        <section className="py-16 px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                fontFamily: "Space Grotesk",
                color: "var(--text-primary)",
              }}
            >
              Ready to Start the{" "}
              <span className="gold-text">Wedding Duel?</span>
            </h2>
            <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
              No account needed. All data stays on your device. 100% free.
            </p>
            <Link href="/create">
              <motion.button
                className="gold-btn text-lg px-10 py-4"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart size={20} className="inline mr-2 heart-beat" />
                Start Your Wedding Calculation 💍
              </motion.button>
            </Link>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
