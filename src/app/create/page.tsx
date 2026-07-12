"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Heart,
  ChevronRight,
  ChevronLeft,
  Camera,
  Check,
  Calendar,
  MapPin,
  Users,
  Palette,
  Gem,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useProjectStore, createDefaultProject } from "@/store/projectStore";
import { saveProject, setCurrentProjectId } from "@/lib/storage";
import { CURRENCIES, LANGUAGES, DOCUMENT_THEMES, CALCULATION_THEMES } from "@/lib/constants";
import type { Currency, Language, DocumentTheme } from "@/types";
import toast from "react-hot-toast";

const schema = z.object({
  brideName: z.string().min(1, "Bride's name is required"),
  groomName: z.string().min(1, "Groom's name is required"),
  brideFamilyName: z.string().optional(),
  groomFamilyName: z.string().optional(),
  brideRepresentative: z.string().optional(),
  groomRepresentative: z.string().optional(),
  weddingDate: z.string().optional(),
  engagementDate: z.string().optional(),
  weddingLocation: z.string().optional(),
  weddingTitle: z.string().optional(),
  currency: z.string().min(1).default("BDT"),
  language: z.string().min(1).default("en"),
  documentTheme: z.string().min(1).default("royal-gold"),
});

// Use output type (after defaults applied) to match zodResolver's expected type
type FormData = {
  brideName: string;
  groomName: string;
  brideFamilyName?: string;
  groomFamilyName?: string;
  brideRepresentative?: string;
  groomRepresentative?: string;
  weddingDate?: string;
  engagementDate?: string;
  weddingLocation?: string;
  weddingTitle?: string;
  currency: string;
  language: string;
  documentTheme: string;
};


const STEPS = [
  { id: 1, title: "Couple Info", icon: Heart, desc: "Names & photos" },
  { id: 2, title: "Family Details", icon: Users, desc: "Family names" },
  { id: 3, title: "Wedding Details", icon: Calendar, desc: "Date & location" },
  { id: 4, title: "Theme & Currency", icon: Palette, desc: "Customization" },
];

function PhotoUpload({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value?: string;
  onChange: (b64: string) => void;
  placeholder: string;
}) {
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (ev.target?.result) onChange(ev.target.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <label className="cursor-pointer block">
      <div
        className="w-24 h-24 rounded-full border-2 flex items-center justify-center overflow-hidden transition-all hover:border-amber-500 mx-auto mb-2"
        style={{ borderColor: "var(--border-color)", background: "var(--bg-glass)" }}
      >
        {value ? (
          <img src={value} alt={label} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center">
            <Camera size={20} style={{ color: "var(--text-muted)" }} className="mx-auto mb-1" />
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              Upload
            </span>
          </div>
        )}
      </div>
      <p className="text-xs text-center mb-2" style={{ color: "var(--text-secondary)" }}>
        {label}
      </p>
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </label>
  );
}

export default function CreatePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [bridePhoto, setBridePhoto] = useState<string>("");
  const [groomPhoto, setGroomPhoto] = useState<string>("");
  const { setProject } = useProjectStore();

  const form = useForm<FormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: {
      currency: "BDT",
      language: "en",
      documentTheme: "royal-gold",
    },
  });


  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = form;

  const brideName = watch("brideName");
  const groomName = watch("groomName");

  const onSubmit = (data: FormData) => {
    const project = createDefaultProject({
      name: data.weddingTitle || `${data.brideName} & ${data.groomName}'s Wedding`,
      coupleInfo: {
        brideName: data.brideName,
        groomName: data.groomName,
        bridePhoto: bridePhoto || undefined,
        groomPhoto: groomPhoto || undefined,
        weddingDate: data.weddingDate,
        engagementDate: data.engagementDate,
        weddingLocation: data.weddingLocation,
        weddingTitle: data.weddingTitle,
      },
      familyInfo: {
        brideFamilyName: data.brideFamilyName || `${data.brideName}'s Family`,
        groomFamilyName: data.groomFamilyName || `${data.groomName}'s Family`,
        brideRepresentative: data.brideRepresentative,
        groomRepresentative: data.groomRepresentative,
      },
      currency: data.currency as Currency,
      language: data.language as Language,
      printSettings: {
        documentType: "gift-expectation",
        documentTheme: data.documentTheme as DocumentTheme,
        printSize: "a4-portrait",
        showPrices: true,
        showFamilyDetails: true,
        addWatermark: true,
        watermarkText: "For Entertainment Only",
        showCharts: true,
        showNegotiationHistory: false,
        showQRCode: true,
        documentNumber: crypto.randomUUID().substring(0, 8).toUpperCase(),
      },
    });

    saveProject(project);
    setCurrentProjectId(project.id);
    setProject(project);
    toast.success("🎊 Wedding project created!");
    router.push("/calculator");
  };

  const nextStep = () => {
    if (step === 1 && !brideName && !groomName) {
      toast.error("Please enter bride and groom names");
      return;
    }
    setStep((s) => Math.min(s + 1, 4));
  };
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: "var(--gradient-bg)" }}
    >
      <Header />
      <main className="flex-1 pt-20 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Page title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1
              className="text-4xl font-bold mb-2"
              style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
            >
              <span className="gold-text">Create</span> Your Wedding Project
            </h1>
            <p style={{ color: "var(--text-secondary)" }}>
              Set up your wedding details to begin the demand calculation
            </p>
          </motion.div>

          {/* Step indicators */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {STEPS.map(({ id, title, icon: Icon }) => (
              <React.Fragment key={id}>
                <motion.button
                  onClick={() => id < step && setStep(id)}
                  className="flex flex-col items-center gap-1"
                  whileHover={id < step ? { scale: 1.05 } : {}}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      id < step
                        ? "cursor-pointer"
                        : id === step
                        ? ""
                        : "opacity-40"
                    }`}
                    style={{
                      background:
                        id <= step
                          ? "var(--gradient-gold)"
                          : "rgba(200,169,81,0.2)",
                    }}
                  >
                    {id < step ? (
                      <Check size={16} className="text-amber-900" />
                    ) : (
                      <Icon
                        size={16}
                        className={id === step ? "text-amber-900" : "text-amber-600"}
                      />
                    )}
                  </div>
                  <span
                    className="text-xs font-medium hidden sm:block"
                    style={{
                      color: id === step ? "var(--gold)" : "var(--text-muted)",
                    }}
                  >
                    {title}
                  </span>
                </motion.button>
                {id < 4 && (
                  <div
                    className="flex-1 h-0.5 max-w-16"
                    style={{
                      background:
                        id < step ? "var(--gold)" : "var(--border-color)",
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Form Card */}
          <div className="glass-card p-8">
            <AnimatePresence mode="wait">
              {/* Step 1: Couple Info */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2
                    className="text-2xl font-bold mb-6"
                    style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
                  >
                    💍 Couple Information
                  </h2>

                  {/* Photo row */}
                  <div className="flex justify-around mb-6">
                    <PhotoUpload
                      label="Bride's Photo"
                      value={bridePhoto}
                      onChange={setBridePhoto}
                      placeholder="bride"
                    />
                    <div className="flex items-center text-2xl">
                      <Heart className="text-rose-500" />
                    </div>
                    <PhotoUpload
                      label="Groom's Photo"
                      value={groomPhoto}
                      onChange={setGroomPhoto}
                      placeholder="groom"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Bride&apos;s Name *
                      </label>
                      <input
                        {...register("brideName")}
                        className="wedding-input"
                        placeholder="e.g. Ayesha Rahman"
                        style={{
                          borderColor: errors.brideName ? "#ef4444" : undefined,
                        }}
                      />
                      {errors.brideName && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.brideName.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Groom&apos;s Name *
                      </label>
                      <input
                        {...register("groomName")}
                        className="wedding-input"
                        placeholder="e.g. Rahul Ahmed"
                        style={{
                          borderColor: errors.groomName ? "#ef4444" : undefined,
                        }}
                      />
                      {errors.groomName && (
                        <p className="text-xs text-red-500 mt-1">
                          {errors.groomName.message}
                        </p>
                      )}
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Custom Wedding Title (optional)
                      </label>
                      <input
                        {...register("weddingTitle")}
                        className="wedding-input"
                        placeholder="e.g. Ayesha & Rahul's Grand Wedding 2025"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Family Details */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2
                    className="text-2xl font-bold mb-6"
                    style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
                  >
                    👨‍👩‍👧‍👦 Family Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Bride&apos;s Family Name
                      </label>
                      <input
                        {...register("brideFamilyName")}
                        className="wedding-input"
                        placeholder="e.g. Rahman Family"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Groom&apos;s Family Name
                      </label>
                      <input
                        {...register("groomFamilyName")}
                        className="wedding-input"
                        placeholder="e.g. Ahmed Family"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Bride&apos;s Family Representative
                      </label>
                      <input
                        {...register("brideRepresentative")}
                        className="wedding-input"
                        placeholder="e.g. Mr. Karim Rahman"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Groom&apos;s Family Representative
                      </label>
                      <input
                        {...register("groomRepresentative")}
                        className="wedding-input"
                        placeholder="e.g. Mr. Salam Ahmed"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Wedding Details */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2
                    className="text-2xl font-bold mb-6"
                    style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
                  >
                    📅 Wedding Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        <Calendar size={13} className="inline mr-1" />
                        Wedding Date
                      </label>
                      <input
                        type="date"
                        {...register("weddingDate")}
                        className="wedding-input"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        <Calendar size={13} className="inline mr-1" />
                        Engagement Date
                      </label>
                      <input
                        type="date"
                        {...register("engagementDate")}
                        className="wedding-input"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        <MapPin size={13} className="inline mr-1" />
                        Wedding Location
                      </label>
                      <input
                        {...register("weddingLocation")}
                        className="wedding-input"
                        placeholder="e.g. Radisson Blu, Dhaka, Bangladesh"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Currency
                      </label>
                      <select
                        {...register("currency")}
                        className="wedding-select"
                      >
                        {CURRENCIES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.symbol} {c.name} ({c.code})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>
                        Language
                      </label>
                      <select
                        {...register("language")}
                        className="wedding-select"
                      >
                        {LANGUAGES.map((l) => (
                          <option key={l.code} value={l.code}>
                            {l.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Theme */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2
                    className="text-2xl font-bold mb-6"
                    style={{ fontFamily: "Playfair Display", color: "var(--text-primary)" }}
                  >
                    🎨 Choose Your Theme
                  </h2>
                  <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                    Document theme (for print/export):
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {DOCUMENT_THEMES.map((theme) => {
                      const current = watch("documentTheme");
                      const selected = current === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => setValue("documentTheme", theme.id)}
                          className="p-3 rounded-xl border transition-all text-left"
                          style={{
                            borderColor: selected
                              ? theme.primaryColor
                              : "var(--border-color)",
                            background: selected
                              ? `${theme.primaryColor}15`
                              : "var(--bg-glass)",
                            boxShadow: selected
                              ? `0 0 0 2px ${theme.primaryColor}40`
                              : undefined,
                          }}
                        >
                          <div className="text-xl mb-1">{theme.icon}</div>
                          <div
                            className="text-xs font-semibold leading-tight"
                            style={{ color: selected ? theme.primaryColor : "var(--text-primary)" }}
                          >
                            {theme.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Summary preview */}
                  <div
                    className="mt-6 p-4 rounded-xl text-center"
                    style={{
                      background: "rgba(200,169,81,0.08)",
                      border: "1px solid rgba(200,169,81,0.2)",
                    }}
                  >
                    <div className="text-2xl mb-1">
                      {watch("brideName") || "Bride"} 💍{" "}
                      {watch("groomName") || "Groom"}
                    </div>
                    <div className="text-sm" style={{ color: "var(--text-muted)" }}>
                      {watch("weddingLocation") || "Location TBD"} •{" "}
                      {watch("weddingDate") || "Date TBD"}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={prevStep}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                  step === 1 ? "invisible" : ""
                }`}
                style={{
                  background: "var(--bg-glass)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-secondary)",
                }}
              >
                <ChevronLeft size={16} />
                Back
              </button>
              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="gold-btn flex items-center gap-2"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit(onSubmit)}
                  className="gold-btn flex items-center gap-2"
                >
                  <Gem size={16} />
                  Create Wedding Project 🎊
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
