"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { BookTemplate, Check } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useProjectStore } from "@/store/projectStore";
import { getAllProjects, getCurrentProjectId } from "@/lib/storage";
import { DEMAND_CATEGORIES, TEMPLATE_NAMES } from "@/lib/constants";
import type { Side, Priority, DemandStatus } from "@/types";
import toast from "react-hot-toast";

// Template definitions with actual demands
const TEMPLATES = [
  {
    id: "balanced",
    name: "Balanced Wedding",
    icon: "⚖️",
    desc: "Equal contributions from both sides — the adult approach to wedding planning.",
    tags: ["balanced", "fair", "modern"],
    demands: [
      { side: "bride", name: "Wedding Venue", category: "wedding-expenses", unitPrice: 300000, quantity: 1, priority: "essential" },
      { side: "groom", name: "Catering (200 guests)", category: "wedding-expenses", unitPrice: 400000, quantity: 1, priority: "essential" },
      { side: "mutual", name: "Photography Package", category: "wedding-expenses", unitPrice: 150000, quantity: 1, priority: "high" },
      { side: "bride", name: "Bridal Jewellery Set", category: "gold-jewellery", unitPrice: 300000, quantity: 1, priority: "high" },
      { side: "groom", name: "Laptop (Wedding Gift)", category: "electronics-tech", unitPrice: 120000, quantity: 1, priority: "medium" },
      { side: "mutual", name: "Honeymoon Package", category: "wedding-expenses", unitPrice: 200000, quantity: 1, priority: "medium" },
    ],
  },
  {
    id: "zero-dowry",
    name: "Zero-Dowry Ethical Wedding",
    icon: "🕊️",
    desc: "All material demands replaced with voluntary gifts and mutual promises.",
    tags: ["ethical", "modern", "equal"],
    demands: [
      { side: "bride", name: "Unlimited Love (∞)", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "essential" },
      { side: "groom", name: "50-50 Household Chore Sharing", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "essential" },
      { side: "mutual", name: "Weekly Date Night", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "high" },
      { side: "bride", name: "No Phone During Dinner", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "high" },
      { side: "groom", name: "Morning Tea Every Day", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "medium" },
    ],
  },
  {
    id: "funny-bengali",
    name: "Funny Bengali Wedding",
    icon: "🎊",
    desc: "The classic, exaggerated desi wedding template with everything from gold to biryani.",
    tags: ["funny", "bengali", "traditional"],
    demands: [
      { side: "bride", name: "Gold Necklace (2 bhori)", category: "gold-jewellery", unitPrice: 200000, quantity: 2, priority: "essential" },
      { side: "bride", name: "Bridal Jewellery Set", category: "gold-jewellery", unitPrice: 500000, quantity: 1, priority: "essential" },
      { side: "groom", name: "Car (Sedan)", category: "vehicles", unitPrice: 2000000, quantity: 1, priority: "high" },
      { side: "groom", name: "Flagship Smartphone", category: "electronics-tech", unitPrice: 120000, quantity: 1, priority: "medium" },
      { side: "bride", name: "Lifetime Biryani Subscription 🍛", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "marriage-depends-on-it" },
      { side: "mutual", name: "Wedding Venue", category: "wedding-expenses", unitPrice: 500000, quantity: 1, priority: "essential" },
    ],
  },
  {
    id: "tech-lover",
    name: "Technology Lover Package",
    icon: "💻",
    desc: "For the couple where both sides communicate exclusively in memes and need all the gadgets.",
    tags: ["tech", "modern", "gadgets"],
    demands: [
      { side: "bride", name: "Flagship Smartphone", category: "electronics-tech", unitPrice: 120000, quantity: 1, priority: "essential" },
      { side: "groom", name: "Gaming PC", category: "electronics-tech", unitPrice: 200000, quantity: 1, priority: "essential" },
      { side: "bride", name: "Smartwatch", category: "electronics-tech", unitPrice: 50000, quantity: 1, priority: "high" },
      { side: "groom", name: "4K Smart Television", category: "electronics-tech", unitPrice: 80000, quantity: 1, priority: "high" },
      { side: "mutual", name: "Gaming Console", category: "electronics-tech", unitPrice: 60000, quantity: 1, priority: "medium" },
      { side: "groom", name: "Gaming Permission (5 hrs/week)", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "marriage-depends-on-it" },
    ],
  },
  {
    id: "luxury",
    name: "Luxury Wedding Package",
    icon: "💎",
    desc: "For those who believe that wedding budgets are just suggestions.",
    tags: ["luxury", "premium", "extravagant"],
    demands: [
      { side: "bride", name: "Luxury Wedding Venue", category: "wedding-expenses", unitPrice: 2000000, quantity: 1, priority: "essential" },
      { side: "bride", name: "Diamond Ring", category: "gold-jewellery", unitPrice: 500000, quantity: 1, priority: "essential" },
      { side: "groom", name: "Luxury Car (SUV)", category: "vehicles", unitPrice: 3500000, quantity: 1, priority: "high" },
      { side: "mutual", name: "International Vacation (Honeymoon)", category: "lifestyle-luxury", unitPrice: 500000, quantity: 1, priority: "high" },
      { side: "groom", name: "Apartment (Flat)", category: "property-housing", unitPrice: 8000000, quantity: 1, priority: "essential" },
    ],
  },
  {
    id: "minimalist",
    name: "Minimalist Budget Wedding",
    icon: "🕊️",
    desc: "Love > Stuff. A simple, beautiful, affordable wedding focused on what actually matters.",
    tags: ["minimal", "budget", "simple"],
    demands: [
      { side: "mutual", name: "Small Garden Venue", category: "wedding-expenses", unitPrice: 50000, quantity: 1, priority: "essential" },
      { side: "mutual", name: "Home Catering (50 guests)", category: "wedding-expenses", unitPrice: 50000, quantity: 1, priority: "essential" },
      { side: "bride", name: "Gold Ring", category: "gold-jewellery", unitPrice: 50000, quantity: 1, priority: "high" },
      { side: "mutual", name: "Photography Package", category: "wedding-expenses", unitPrice: 50000, quantity: 1, priority: "medium" },
    ],
  },
  {
    id: "ridiculous",
    name: "Celebrity Wedding 🌟",
    icon: "⭐",
    desc: "The completely ridiculous template. Includes a private jet. Obviously.",
    tags: ["celebrity", "funny", "ridiculous"],
    demands: [
      { side: "bride", name: "Private Jet ✈️", category: "vehicles", unitPrice: 500000000, quantity: 1, priority: "marriage-depends-on-it" },
      { side: "groom", name: "Apartment (Flat)", category: "property-housing", unitPrice: 8000000, quantity: 1, priority: "essential" },
      { side: "bride", name: "Diamond Ring", category: "gold-jewellery", unitPrice: 300000, quantity: 3, priority: "essential" },
      { side: "groom", name: "Luxury Car", category: "vehicles", unitPrice: 8000000, quantity: 1, priority: "high" },
      { side: "mutual", name: "International Vacation", category: "lifestyle-luxury", unitPrice: 500000, quantity: 3, priority: "high" },
    ],
  },
  {
    id: "brides-revenge",
    name: "Bride's Revenge Package 👸",
    icon: "👸",
    desc: "The bride has been collecting demands since 2019. The spreadsheet is ready.",
    tags: ["funny", "bride", "revenge"],
    demands: [
      { side: "bride", name: "Diamond Ring", category: "gold-jewellery", unitPrice: 300000, quantity: 1, priority: "marriage-depends-on-it" },
      { side: "bride", name: "Bridal Jewellery Set", category: "gold-jewellery", unitPrice: 500000, quantity: 1, priority: "essential" },
      { side: "bride", name: "International Vacation", category: "lifestyle-luxury", unitPrice: 500000, quantity: 1, priority: "essential" },
      { side: "bride", name: "Remote Control Ownership", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "marriage-depends-on-it" },
      { side: "bride", name: "Social Media Photo Approval", category: "funny-emotional", unitPrice: 0, quantity: 1, priority: "high" },
      { side: "bride", name: "Monthly Shopping Allowance", category: "lifestyle-luxury", unitPrice: 30000, quantity: 1, priority: "essential" },
    ],
  },
];

export default function TemplatesPage() {
  const router = useRouter();
  const { project, setProject, addManyDemands } = useProjectStore();
  const [appliedTemplate, setAppliedTemplate] = useState<string | null>(null);

  useEffect(() => {
    if (!project.coupleInfo.brideName) {
      const id = getCurrentProjectId();
      if (id) {
        const projects = getAllProjects();
        const found = projects.find((p) => p.id === id);
        if (found) setProject(found);
      }
    }
  }, []);

  const handleApply = (template: typeof TEMPLATES[0]) => {
    if (!project.coupleInfo.brideName) {
      toast.error("Please create a project first");
      router.push("/create");
      return;
    }
    const items = template.demands.map((d) => ({
      side: d.side as Side,
      name: d.name,
      category: d.category,
      quantity: d.quantity,
      unitPrice: d.unitPrice,
      totalPrice: d.unitPrice * d.quantity,
      currency: project.currency,
      priority: d.priority as Priority,
      required: d.priority === "essential" || d.priority === "marriage-depends-on-it",
      negotiable: d.priority !== "marriage-depends-on-it",
      recurring: false,
      status: "proposed" as DemandStatus,
    }));
    addManyDemands(items);
    setAppliedTemplate(template.id);
    toast.success(`✨ "${template.name}" template applied!`);
    setTimeout(() => router.push("/calculator"), 1000);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--gradient-bg)" }}>
      <Header />
      <main className="flex-1 pt-20 pb-8 px-4 max-w-screen-xl mx-auto w-full">
        <div className="mt-2 mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
            📋 Wedding <span className="gold-text">Templates</span>
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            Start with a pre-built template, then customize to your heart&apos;s content
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {TEMPLATES.map((template, i) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass-card p-5 flex flex-col gap-3"
            >
              <div className="text-3xl">{template.icon}</div>
              <div>
                <h3 className="font-bold text-base" style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}>
                  {template.name}
                </h3>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {template.desc}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1">
                {template.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(200,169,81,0.15)", color: "var(--gold)" }}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="text-xs" style={{ color: "var(--text-muted)" }}>
                📦 {template.demands.length} items
              </div>

              <motion.button
                onClick={() => handleApply(template)}
                className={`flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold mt-auto transition-all ${appliedTemplate === template.id ? "cursor-default" : ""}`}
                style={{
                  background: appliedTemplate === template.id ? "rgba(16,185,129,0.2)" : "var(--gradient-gold)",
                  color: appliedTemplate === template.id ? "#10b981" : "#1a0a00",
                }}
                whileHover={appliedTemplate !== template.id ? { scale: 1.02 } : {}}
              >
                {appliedTemplate === template.id ? (
                  <><Check size={16} /> Applied!</>
                ) : (
                  <>✨ Apply Template</>
                )}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
