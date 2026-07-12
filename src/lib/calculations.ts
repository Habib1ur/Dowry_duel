// ============================================================
// Dowry Duel – Pure Calculation Utilities
// ============================================================

import {
  DemandItem,
  SideCalculations,
  CalculationResult,
  BudgetSettings,
  Side,
} from "@/types";

// ============================================================
// SIDE CALCULATIONS
// ============================================================

export function calculateSide(
  demands: DemandItem[],
  side: Side
): SideCalculations {
  const items = demands.filter((d) => d.side === side);

  const total = items.reduce((sum, d) => sum + d.totalPrice, 0);
  const acceptedTotal = items
    .filter((d) => d.status === "accepted" || d.status === "gifted")
    .reduce((sum, d) => sum + d.totalPrice, 0);
  const rejectedTotal = items
    .filter((d) => d.status === "rejected" || d.status === "removed")
    .reduce((sum, d) => sum + d.totalPrice, 0);
  const negotiatingTotal = items
    .filter((d) => d.status === "negotiating")
    .reduce((sum, d) => sum + d.totalPrice, 0);
  const optionalTotal = items
    .filter((d) => !d.required)
    .reduce((sum, d) => sum + d.totalPrice, 0);
  const essentialTotal = items
    .filter((d) => d.required)
    .reduce((sum, d) => sum + d.totalPrice, 0);

  const oneTimeTotal = items
    .filter((d) => !d.recurring)
    .reduce((sum, d) => sum + d.totalPrice, 0);

  const monthlyRecurring = items
    .filter((d) => d.recurring && d.recurringPeriod === "monthly")
    .reduce((sum, d) => sum + d.totalPrice, 0);

  const weeklyRecurring = items
    .filter((d) => d.recurring && d.recurringPeriod === "weekly")
    .reduce((sum, d) => sum + d.totalPrice * 4, 0);

  const yearlyRecurring = items
    .filter((d) => d.recurring && d.recurringPeriod === "yearly")
    .reduce((sum, d) => sum + d.totalPrice / 12, 0);

  const annualRecurring =
    (monthlyRecurring + weeklyRecurring + yearlyRecurring) * 12;

  const byCategory: Record<string, number> = {};
  const byPriority: Record<string, number> = {};
  const byStatus: Record<string, number> = {};

  items.forEach((d) => {
    byCategory[d.category] = (byCategory[d.category] || 0) + d.totalPrice;
    byPriority[d.priority] = (byPriority[d.priority] || 0) + d.totalPrice;
    byStatus[d.status] = (byStatus[d.status] || 0) + d.totalPrice;
  });

  return {
    total,
    acceptedTotal,
    rejectedTotal,
    negotiatingTotal,
    optionalTotal,
    essentialTotal,
    oneTimeTotal,
    monthlyRecurring: monthlyRecurring + weeklyRecurring + yearlyRecurring,
    annualRecurring,
    byCategory,
    byPriority,
    byStatus,
    itemCount: items.length,
  };
}

// ============================================================
// SCORE CALCULATIONS
// ============================================================

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, value));
}

export function calculateLuxuryScore(demands: DemandItem[]): number {
  const luxuryCategories = ["vehicles", "lifestyle-luxury", "gold-jewellery"];
  const luxuryTotal = demands
    .filter((d) => luxuryCategories.includes(d.category))
    .reduce((sum, d) => sum + d.totalPrice, 0);
  const total = demands.reduce((sum, d) => sum + d.totalPrice, 0);
  if (total === 0) return 0;
  return clamp(Math.round((luxuryTotal / total) * 100));
}

export function calculatePracticalityScore(demands: DemandItem[]): number {
  const practicalCategories = [
    "traditional-items",
    "wedding-expenses",
    "property-housing",
  ];
  const practicalTotal = demands
    .filter((d) => practicalCategories.includes(d.category))
    .reduce((sum, d) => sum + d.totalPrice, 0);
  const total = demands.reduce((sum, d) => sum + d.totalPrice, 0);
  if (total === 0) return 50;
  return clamp(Math.round((practicalTotal / total) * 100));
}

export function calculateRidiculousnessScore(demands: DemandItem[]): number {
  const funnyItems = demands.filter(
    (d) =>
      d.category === "funny-emotional" ||
      d.priority === "ridiculous" ||
      d.priority === "marriage-depends-on-it"
  );
  const ridiculousNames = ["private jet", "billionaire", "yacht"];
  const nameMatches = demands.filter((d) =>
    ridiculousNames.some((r) => d.name.toLowerCase().includes(r))
  );
  return clamp(Math.min(100, (funnyItems.length + nameMatches.length) * 5));
}

export function calculateCompatibilityScore(
  brideDemands: DemandItem[],
  groomDemands: DemandItem[]
): number {
  const brideAccepted = brideDemands.filter(
    (d) => d.status === "accepted" || d.status === "gifted"
  ).length;
  const groomAccepted = groomDemands.filter(
    (d) => d.status === "accepted" || d.status === "gifted"
  ).length;
  const brideTotal = brideDemands.length || 1;
  const groomTotal = groomDemands.length || 1;
  const brideRate = brideAccepted / brideTotal;
  const groomRate = groomAccepted / groomTotal;
  return clamp(Math.round(((brideRate + groomRate) / 2) * 100));
}

export function calculateAffordabilityScore(
  total: number,
  budget: BudgetSettings
): number {
  if (budget.combinedBudget === 0) return 50;
  const ratio = total / budget.combinedBudget;
  if (ratio <= 0.5) return 100;
  if (ratio <= 1.0) return clamp(Math.round(100 - (ratio - 0.5) * 100));
  return clamp(Math.round(Math.max(0, 50 - (ratio - 1) * 50)));
}

export function calculateEqualityPercent(
  brideTotal: number,
  groomTotal: number
): number {
  const combined = brideTotal + groomTotal;
  if (combined === 0) return 100;
  const diff = Math.abs(brideTotal - groomTotal);
  return clamp(Math.round(100 - (diff / combined) * 100));
}

export function calculateRelationshipRiskScore(
  demands: DemandItem[]
): number {
  const nonNegotiableHighPriority = demands.filter(
    (d) =>
      !d.negotiable &&
      (d.priority === "essential" || d.priority === "marriage-depends-on-it")
  ).length;
  return clamp(nonNegotiableHighPriority * 10);
}

export function calculateFamilyPressureScore(
  demands: DemandItem[]
): number {
  const highValueRequired = demands.filter(
    (d) => d.required && d.totalPrice > 500000
  ).length;
  return clamp(highValueRequired * 15);
}

export function calculateMutualAgreementScore(
  demands: DemandItem[]
): number {
  const agreed = demands.filter(
    (d) => d.status === "accepted" || d.status === "gifted"
  ).length;
  const total = demands.length || 1;
  return clamp(Math.round((agreed / total) * 100));
}

// ============================================================
// FULL CALCULATION RESULT
// ============================================================

export function calculateAll(
  demands: DemandItem[],
  budgetSettings: BudgetSettings
): CalculationResult {
  const brideDemands = demands.filter((d) => d.side === "bride");
  const groomDemands = demands.filter((d) => d.side === "groom");
  const mutualDemands = demands.filter((d) => d.side === "mutual");

  const bride = calculateSide(demands, "bride");
  const groom = calculateSide(demands, "groom");
  const mutual = calculateSide(demands, "mutual");

  const combined = bride.total + groom.total + mutual.total;
  const difference = Math.abs(bride.total - groom.total);
  const equalityPercent = calculateEqualityPercent(bride.total, groom.total);

  const luxuryScore = calculateLuxuryScore(demands);
  const practicalityScore = calculatePracticalityScore(demands);
  const ridiculousnessScore = calculateRidiculousnessScore(demands);
  const compatibilityScore = calculateCompatibilityScore(
    brideDemands,
    groomDemands
  );
  const affordabilityScore = calculateAffordabilityScore(
    combined,
    budgetSettings
  );
  const relationshipRiskScore = calculateRelationshipRiskScore(demands);
  const familyPressureScore = calculateFamilyPressureScore(demands);
  const mutualAgreementScore = calculateMutualAgreementScore(demands);

  const overallScore = clamp(
    Math.round(
      (compatibilityScore +
        affordabilityScore +
        equalityPercent +
        mutualAgreementScore) /
        4
    )
  );

  const brideBudgetOverrun =
    budgetSettings.brideFamilyBudget > 0
      ? Math.max(0, bride.total - budgetSettings.brideFamilyBudget)
      : 0;
  const groomBudgetOverrun =
    budgetSettings.groomFamilyBudget > 0
      ? Math.max(0, groom.total - budgetSettings.groomFamilyBudget)
      : 0;
  const combinedOverrun =
    budgetSettings.combinedBudget > 0
      ? Math.max(0, combined - budgetSettings.combinedBudget)
      : 0;

  const demandImbalance =
    combined > 0 ? Math.round((difference / combined) * 100) : 0;

  return {
    bride,
    groom,
    mutual,
    combined,
    difference,
    equalityPercent,
    luxuryScore,
    practicalityScore,
    ridiculousnessScore,
    compatibilityScore,
    affordabilityScore,
    relationshipRiskScore,
    familyPressureScore,
    mutualAgreementScore,
    overallScore,
    budgetOverrun: {
      bride: brideBudgetOverrun,
      groom: groomBudgetOverrun,
      combined: combinedOverrun,
    },
    demandImbalance,
  };
}

// ============================================================
// FORMATTING UTILITIES
// ============================================================

export function formatCurrency(
  amount: number,
  currency: string,
  customSymbol?: string
): string {
  const symbols: Record<string, string> = {
    BDT: "৳",
    INR: "₹",
    USD: "$",
    GBP: "£",
    EUR: "€",
    AED: "د.إ",
    SAR: "﷼",
    PKR: "₨",
  };
  const symbol = customSymbol || symbols[currency] || currency;
  if (amount >= 10000000) {
    return `${symbol}${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `${symbol}${(amount / 100000).toFixed(2)} L`;
  }
  if (amount >= 1000) {
    return `${symbol}${(amount / 1000).toFixed(1)}K`;
  }
  return `${symbol}${amount.toLocaleString()}`;
}

export function formatCurrencyFull(
  amount: number,
  currency: string,
  customSymbol?: string
): string {
  const symbols: Record<string, string> = {
    BDT: "৳",
    INR: "₹",
    USD: "$",
    GBP: "£",
    EUR: "€",
    AED: "د.إ",
    SAR: "﷼",
    PKR: "₨",
  };
  const symbol = customSymbol || symbols[currency] || currency;
  return `${symbol}${amount.toLocaleString("en-IN")}`;
}

export function getScoreColor(score: number): string {
  if (score >= 80) return "#10b981";
  if (score >= 60) return "#f59e0b";
  if (score >= 40) return "#f97316";
  return "#ef4444";
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Fair";
  if (score >= 20) return "Poor";
  return "Critical";
}
