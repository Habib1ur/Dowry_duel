// ============================================================
// Dowry Duel – Zustand Project Store
// ============================================================

import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import {
  AppProject,
  DemandItem,
  BudgetSettings,
  CoupleInfo,
  FamilyInfo,
  PrintSettings,
  ThemeSettings,
  NegotiationRecord,
  Side,
  DemandStatus,
} from "@/types";
import { saveProject, setCurrentProjectId } from "@/lib/storage";
import { calculateAll } from "@/lib/calculations";
import type { CalculationResult } from "@/types";

const DEFAULT_BUDGET: BudgetSettings = {
  brideFamilyBudget: 0,
  groomFamilyBudget: 0,
  combinedBudget: 0,
  monthlyIncome: 0,
  savings: 0,
  maxAcceptableExpense: 0,
  emergencyReservePercent: 10,
  debtLimit: 0,
  currency: "BDT",
};

const DEFAULT_PRINT_SETTINGS: PrintSettings = {
  documentType: "gift-expectation",
  documentTheme: "royal-gold",
  printSize: "a4-portrait",
  showPrices: true,
  showFamilyDetails: true,
  addWatermark: true,
  watermarkText: "For Entertainment Only",
  showCharts: true,
  showNegotiationHistory: false,
  showQRCode: true,
  documentNumber: crypto.randomUUID().substring(0, 8).toUpperCase(),
};

const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  mode: "dark",
  accentColor: "#c8a951",
  weddingTheme: "default",
  fontFamily: "Playfair Display",
  enableAnimations: true,
  enableSoundEffects: false,
  enableConfetti: true,
  reducedMotion: false,
};

export function createDefaultProject(partial?: Partial<AppProject>): AppProject {
  return {
    id: crypto.randomUUID(),
    name: "My Wedding Project",
    coupleInfo: {
      brideName: "",
      groomName: "",
    },
    familyInfo: {
      brideFamilyName: "",
      groomFamilyName: "",
    },
    currency: "BDT",
    language: "en",
    demands: [],
    negotiationHistory: [],
    budgetSettings: DEFAULT_BUDGET,
    printSettings: DEFAULT_PRINT_SETTINGS,
    themeSettings: DEFAULT_THEME_SETTINGS,
    zeroDowryMode: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    isArchived: false,
    isFavorite: false,
    ...partial,
  };
}

// ============================================================
// UNDO/REDO
// ============================================================

interface HistoryEntry {
  demands: DemandItem[];
  negotiationHistory: NegotiationRecord[];
}

interface ProjectStore {
  // Core project state
  project: AppProject;
  isLoaded: boolean;

  // Calculations cache
  calculations: CalculationResult | null;

  // UI state
  activeTab: "bride" | "groom" | "mutual";
  searchQuery: string;
  selectedCategory: string;
  sortBy: "name" | "price" | "priority" | "status" | "date";
  sortDir: "asc" | "desc";
  zeroDowryMode: boolean;
  showBudgetPanel: boolean;

  // Undo/redo
  history: HistoryEntry[];
  historyIndex: number;

  // Auto-save timer
  autoSaveTimer: ReturnType<typeof setTimeout> | null;

  // Actions – Project
  setProject: (project: AppProject) => void;
  updateCoupleInfo: (info: Partial<CoupleInfo>) => void;
  updateFamilyInfo: (info: Partial<FamilyInfo>) => void;
  updateBudgetSettings: (settings: Partial<BudgetSettings>) => void;
  updatePrintSettings: (settings: Partial<PrintSettings>) => void;
  updateThemeSettings: (settings: Partial<ThemeSettings>) => void;
  updateCurrency: (currency: string) => void;
  toggleZeroDowryMode: () => void;
  saveCurrentProject: () => void;

  // Actions – Demands
  addDemand: (item: Omit<DemandItem, "id" | "createdAt" | "updatedAt">) => void;
  updateDemand: (id: string, updates: Partial<DemandItem>) => void;
  removeDemand: (id: string) => void;
  duplicateDemand: (id: string) => void;
  setDemandStatus: (id: string, status: DemandStatus) => void;
  bulkSetStatus: (ids: string[], status: DemandStatus) => void;
  bulkRemove: (ids: string[]) => void;
  addManyDemands: (items: Omit<DemandItem, "id" | "createdAt" | "updatedAt">[]) => void;
  reorderDemands: (activeId: string, overId: string) => void;

  // Actions – Negotiation
  addNegotiationRecord: (record: Omit<NegotiationRecord, "id" | "timestamp">) => void;

  // Actions – UI
  setActiveTab: (tab: "bride" | "groom" | "mutual") => void;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: string) => void;
  setSortBy: (sort: "name" | "price" | "priority" | "status" | "date") => void;
  setSortDir: (dir: "asc" | "desc") => void;
  toggleBudgetPanel: () => void;
  recalculate: () => void;

  // Undo/Redo
  undo: () => void;
  redo: () => void;
  pushHistory: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;

  // Reset
  resetProject: () => void;
}

function recalcFromProject(project: AppProject): CalculationResult {
  return calculateAll(project.demands, project.budgetSettings);
}

export const useProjectStore = create<ProjectStore>()(
  subscribeWithSelector((set, get) => ({
    project: createDefaultProject(),
    isLoaded: false,
    calculations: null,
    activeTab: "bride",
    searchQuery: "",
    selectedCategory: "all",
    sortBy: "date",
    sortDir: "desc",
    zeroDowryMode: false,
    showBudgetPanel: false,
    history: [],
    historyIndex: -1,
    autoSaveTimer: null,

    setProject: (project) => {
      set({ project, isLoaded: true, calculations: recalcFromProject(project) });
      setCurrentProjectId(project.id);
    },

    updateCoupleInfo: (info) => {
      set((s) => {
        const project = {
          ...s.project,
          coupleInfo: { ...s.project.coupleInfo, ...info },
        };
        return { project };
      });
      get().saveCurrentProject();
    },

    updateFamilyInfo: (info) => {
      set((s) => {
        const project = {
          ...s.project,
          familyInfo: { ...s.project.familyInfo, ...info },
        };
        return { project };
      });
      get().saveCurrentProject();
    },

    updateBudgetSettings: (settings) => {
      set((s) => {
        const project = {
          ...s.project,
          budgetSettings: { ...s.project.budgetSettings, ...settings },
        };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    updatePrintSettings: (settings) => {
      set((s) => ({
        project: {
          ...s.project,
          printSettings: { ...s.project.printSettings, ...settings },
        },
      }));
    },

    updateThemeSettings: (settings) => {
      set((s) => ({
        project: {
          ...s.project,
          themeSettings: { ...s.project.themeSettings, ...settings },
        },
      }));
    },

    updateCurrency: (currency) => {
      set((s) => ({ project: { ...s.project, currency: currency as AppProject["currency"] } }));
    },

    toggleZeroDowryMode: () => {
      set((s) => ({
        zeroDowryMode: !s.zeroDowryMode,
        project: { ...s.project, zeroDowryMode: !s.zeroDowryMode },
      }));
    },

    saveCurrentProject: () => {
      const { project, autoSaveTimer } = get();
      if (autoSaveTimer) clearTimeout(autoSaveTimer);
      const timer = setTimeout(() => {
        saveProject(project);
      }, 1000);
      set({ autoSaveTimer: timer });
    },

    pushHistory: () => {
      const { project, history, historyIndex } = get();
      const entry: HistoryEntry = {
        demands: JSON.parse(JSON.stringify(project.demands)),
        negotiationHistory: JSON.parse(JSON.stringify(project.negotiationHistory)),
      };
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(entry);
      // Limit history to 50 entries
      if (newHistory.length > 50) newHistory.shift();
      set({ history: newHistory, historyIndex: newHistory.length - 1 });
    },

    addDemand: (item) => {
      get().pushHistory();
      const newItem: DemandItem = {
        ...item,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      set((s) => {
        const project = {
          ...s.project,
          demands: [...s.project.demands, newItem],
        };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    updateDemand: (id, updates) => {
      get().pushHistory();
      set((s) => {
        const demands = s.project.demands.map((d) =>
          d.id === id
            ? { ...d, ...updates, updatedAt: new Date().toISOString() }
            : d
        );
        const project = { ...s.project, demands };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    removeDemand: (id) => {
      get().pushHistory();
      set((s) => {
        const project = {
          ...s.project,
          demands: s.project.demands.filter((d) => d.id !== id),
        };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    duplicateDemand: (id) => {
      const demand = get().project.demands.find((d) => d.id === id);
      if (!demand) return;
      get().pushHistory();
      const copy: DemandItem = {
        ...demand,
        id: crypto.randomUUID(),
        name: `${demand.name} (Copy)`,
        status: "proposed",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      set((s) => {
        const project = {
          ...s.project,
          demands: [...s.project.demands, copy],
        };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    setDemandStatus: (id, status) => {
      get().updateDemand(id, { status });
    },

    bulkSetStatus: (ids, status) => {
      get().pushHistory();
      set((s) => {
        const demands = s.project.demands.map((d) =>
          ids.includes(d.id)
            ? { ...d, status, updatedAt: new Date().toISOString() }
            : d
        );
        const project = { ...s.project, demands };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    bulkRemove: (ids) => {
      get().pushHistory();
      set((s) => {
        const project = {
          ...s.project,
          demands: s.project.demands.filter((d) => !ids.includes(d.id)),
        };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    addManyDemands: (items) => {
      get().pushHistory();
      const newItems: DemandItem[] = items.map((item) => ({
        ...item,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }));
      set((s) => {
        const project = {
          ...s.project,
          demands: [...s.project.demands, ...newItems],
        };
        return { project, calculations: recalcFromProject(project) };
      });
      get().saveCurrentProject();
    },

    reorderDemands: (activeId, overId) => {
      set((s) => {
        const demands = [...s.project.demands];
        const activeIndex = demands.findIndex((d) => d.id === activeId);
        const overIndex = demands.findIndex((d) => d.id === overId);
        if (activeIndex === -1 || overIndex === -1) return {};
        const [moved] = demands.splice(activeIndex, 1);
        demands.splice(overIndex, 0, moved);
        const project = { ...s.project, demands };
        return { project };
      });
    },

    addNegotiationRecord: (record) => {
      const newRecord: NegotiationRecord = {
        ...record,
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
      };
      set((s) => ({
        project: {
          ...s.project,
          negotiationHistory: [...s.project.negotiationHistory, newRecord],
        },
      }));
      get().saveCurrentProject();
    },

    setActiveTab: (tab) => set({ activeTab: tab }),
    setSearchQuery: (q) => set({ searchQuery: q }),
    setSelectedCategory: (cat) => set({ selectedCategory: cat }),
    setSortBy: (sort) => set({ sortBy: sort }),
    setSortDir: (dir) => set({ sortDir: dir }),
    toggleBudgetPanel: () => set((s) => ({ showBudgetPanel: !s.showBudgetPanel })),

    recalculate: () => {
      const { project } = get();
      set({ calculations: recalcFromProject(project) });
    },

    undo: () => {
      const { history, historyIndex, project } = get();
      if (historyIndex <= 0) return;
      const newIndex = historyIndex - 1;
      const entry = history[newIndex];
      const updatedProject = {
        ...project,
        demands: entry.demands,
        negotiationHistory: entry.negotiationHistory,
      };
      set({
        historyIndex: newIndex,
        project: updatedProject,
        calculations: recalcFromProject(updatedProject),
      });
    },

    redo: () => {
      const { history, historyIndex, project } = get();
      if (historyIndex >= history.length - 1) return;
      const newIndex = historyIndex + 1;
      const entry = history[newIndex];
      const updatedProject = {
        ...project,
        demands: entry.demands,
        negotiationHistory: entry.negotiationHistory,
      };
      set({
        historyIndex: newIndex,
        project: updatedProject,
        calculations: recalcFromProject(updatedProject),
      });
    },

    canUndo: () => get().historyIndex > 0,
    canRedo: () => get().historyIndex < get().history.length - 1,

    resetProject: () => {
      const fresh = createDefaultProject();
      set({
        project: fresh,
        calculations: null,
        history: [],
        historyIndex: -1,
        activeTab: "bride",
        searchQuery: "",
        selectedCategory: "all",
      });
    },
  }))
);
