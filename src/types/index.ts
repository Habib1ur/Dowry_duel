// ============================================================
// Dowry Duel – TypeScript Interfaces
// ============================================================

export type Side = "bride" | "groom" | "mutual";

export type Priority =
  | "low"
  | "medium"
  | "high"
  | "essential"
  | "ridiculous"
  | "marriage-depends-on-it";

export type DemandStatus =
  | "proposed"
  | "accepted"
  | "rejected"
  | "negotiating"
  | "replaced"
  | "gifted"
  | "removed";

export type RecurringPeriod = "weekly" | "monthly" | "yearly";

export interface DemandItem {
  id: string;
  side: Side;
  name: string;
  category: string;
  categoryIcon?: string;
  description?: string;
  brand?: string;
  model?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  currency: string;
  priority: Priority;
  required: boolean;
  negotiable: boolean;
  recurring: boolean;
  recurringPeriod?: RecurringPeriod;
  status: DemandStatus;
  assignedTo?: string;
  deadline?: string;
  image?: string;
  purchaseLink?: string;
  notes?: string;
  discount?: number;
  tax?: number;
  deliveryCost?: number;
  customIcon?: string;
  customColor?: string;
  paymentResponsibility?: string;
  condition?: string;
  createdAt: string;
  updatedAt: string;
  // Gold/Jewellery specific
  weight?: number;
  weightUnit?: string;
  purity?: string;
  pricePerUnit?: number;
  makingCharge?: number;
}

export interface NegotiationRecord {
  id: string;
  demandItemId: string;
  action:
    | "accept"
    | "reject"
    | "counter"
    | "replace"
    | "split"
    | "comment"
    | "vote"
    | "agree";
  actor: string;
  actorRole: "bride" | "groom" | "bride-family" | "groom-family";
  previousValue?: number;
  newValue?: number;
  comment?: string;
  timestamp: string;
}

export interface BudgetSettings {
  brideFamilyBudget: number;
  groomFamilyBudget: number;
  combinedBudget: number;
  monthlyIncome: number;
  savings: number;
  maxAcceptableExpense: number;
  emergencyReservePercent: number;
  debtLimit: number;
  currency: string;
}

export interface CoupleInfo {
  brideName: string;
  groomName: string;
  bridePhoto?: string; // base64
  groomPhoto?: string; // base64
  weddingDate?: string;
  engagementDate?: string;
  weddingLocation?: string;
  weddingTitle?: string;
}

export interface FamilyInfo {
  brideFamilyName: string;
  groomFamilyName: string;
  brideRepresentative?: string;
  groomRepresentative?: string;
  witnesses?: string[];
}

export type Currency =
  | "BDT"
  | "INR"
  | "USD"
  | "GBP"
  | "EUR"
  | "AED"
  | "SAR"
  | "PKR"
  | "Custom";

export type Language = "en" | "bn" | "hi" | "ur" | "mixed";

export type CalculationTheme =
  | "balanced"
  | "traditional"
  | "modern"
  | "luxury"
  | "minimal"
  | "tech"
  | "funny";

export type DocumentTheme =
  | "royal-gold"
  | "floral-rose"
  | "traditional-bengali"
  | "minimal-white"
  | "dark-luxury"
  | "modern-gradient"
  | "vintage-certificate"
  | "islamic-geometric"
  | "hindu-wedding"
  | "south-asian-festive"
  | "custom";

export type DocumentType =
  | "gift-expectation"
  | "mutual-agreement"
  | "demand-battle"
  | "negotiation-summary"
  | "accepted-list"
  | "rejected-list"
  | "budget-summary"
  | "comedy-certificate"
  | "zero-dowry"
  | "mutual-respect"
  | "custom";

export type PrintSize =
  | "a4-portrait"
  | "a4-landscape"
  | "letter"
  | "mobile-share"
  | "instagram-story"
  | "square-post";

export interface PrintSettings {
  documentType: DocumentType;
  documentTheme: DocumentTheme;
  printSize: PrintSize;
  showPrices: boolean;
  showFamilyDetails: boolean;
  addWatermark: boolean;
  watermarkText: string;
  showCharts: boolean;
  showNegotiationHistory: boolean;
  customFooter?: string;
  showQRCode: boolean;
  documentNumber: string;
}

export interface ThemeSettings {
  mode: "light" | "dark";
  accentColor: string;
  weddingTheme:
    | "default"
    | "minimalist"
    | "royal"
    | "floral"
    | "modern"
    | "traditional";
  fontFamily: string;
  enableAnimations: boolean;
  enableSoundEffects: boolean;
  enableConfetti: boolean;
  reducedMotion: boolean;
}

export interface ExportSettings {
  format: "pdf" | "png" | "jpeg" | "json" | "csv";
  quality: number;
  includeCharts: boolean;
  hidePersonalInfo: boolean;
  addPassword?: boolean;
  password?: string;
}

export type WeddingIntensity =
  | "simple"
  | "middle-class"
  | "luxury"
  | "celebrity"
  | "tech-lover"
  | "traditional"
  | "minimalist"
  | "ridiculous"
  | "custom";

export interface RandomGeneratorSettings {
  intensity: WeddingIntensity;
  itemCount: number;
  side: Side;
  includeCategories: string[];
}

export interface AppProject {
  id: string;
  name: string;
  coupleInfo: CoupleInfo;
  familyInfo: FamilyInfo;
  currency: Currency;
  customCurrencySymbol?: string;
  customCurrencyCode?: string;
  language: Language;
  demands: DemandItem[];
  negotiationHistory: NegotiationRecord[];
  budgetSettings: BudgetSettings;
  printSettings: PrintSettings;
  themeSettings: ThemeSettings;
  zeroDowryMode: boolean;
  createdAt: string;
  updatedAt: string;
  isArchived: boolean;
  isFavorite: boolean;
  tags?: string[];
}

// ============================================================
// Calculation Result Interfaces
// ============================================================

export interface SideCalculations {
  total: number;
  acceptedTotal: number;
  rejectedTotal: number;
  negotiatingTotal: number;
  optionalTotal: number;
  essentialTotal: number;
  oneTimeTotal: number;
  monthlyRecurring: number;
  annualRecurring: number;
  byCategory: Record<string, number>;
  byPriority: Record<string, number>;
  byStatus: Record<string, number>;
  itemCount: number;
}

export interface CalculationResult {
  bride: SideCalculations;
  groom: SideCalculations;
  mutual: SideCalculations;
  combined: number;
  difference: number;
  equalityPercent: number;
  luxuryScore: number;
  practicalityScore: number;
  ridiculousnessScore: number;
  compatibilityScore: number;
  affordabilityScore: number;
  relationshipRiskScore: number;
  familyPressureScore: number;
  mutualAgreementScore: number;
  overallScore: number;
  budgetOverrun: {
    bride: number;
    groom: number;
    combined: number;
  };
  demandImbalance: number;
}

// ============================================================
// AI Analyst
// ============================================================

export interface AIAnalysisResult {
  summary: string;
  mostExpensiveDemand?: DemandItem;
  mostPracticalDemand?: DemandItem;
  funniestDemand?: DemandItem;
  mostUnreasonableDemand?: DemandItem;
  bestEmotionalPromise?: DemandItem;
  suggestedCompromise: string;
  budgetSavingSuggestion: string;
  finalVerdict: string;
  funnyComments: string[];
  warningMessages: string[];
  encouragements: string[];
  scoreCommentary: Record<string, string>;
}

// ============================================================
// Template
// ============================================================

export interface WeddingTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
  demands: Omit<DemandItem, "id" | "createdAt" | "updatedAt">[];
  tags: string[];
}
