// ============================================================
// Dowry Duel – Rule-Based AI Wedding Analyst
// ============================================================

import { DemandItem, CalculationResult, AIAnalysisResult } from "@/types";
import { AI_ANALYST_COMMENTS } from "@/lib/constants";

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getMostExpensive(demands: DemandItem[]): DemandItem | undefined {
  return demands.reduce<DemandItem | undefined>((max, d) =>
    !max || d.totalPrice > max.totalPrice ? d : max
  , undefined);
}

function getFunniest(demands: DemandItem[]): DemandItem | undefined {
  const funny = demands.filter(
    (d) =>
      d.category === "funny-emotional" ||
      d.priority === "ridiculous" ||
      d.priority === "marriage-depends-on-it" ||
      d.name.toLowerCase().includes("jet") ||
      d.name.toLowerCase().includes("biryani")
  );
  return funny.length > 0 ? pickRandom(funny) : undefined;
}

function getMostPractical(demands: DemandItem[]): DemandItem | undefined {
  const practical = demands.filter(
    (d) =>
      d.totalPrice > 0 &&
      (d.category === "traditional-items" ||
        d.category === "wedding-expenses" ||
        d.priority === "essential")
  );
  return practical.length > 0
    ? practical.reduce((min, d) =>
        d.totalPrice < min.totalPrice ? d : min
      )
    : undefined;
}

function getMostUnreasonable(demands: DemandItem[]): DemandItem | undefined {
  const unreasonable = demands.filter(
    (d) =>
      d.totalPrice > 5000000 ||
      d.priority === "marriage-depends-on-it" ||
      (!d.negotiable && d.priority === "essential")
  );
  return unreasonable.length > 0
    ? unreasonable.reduce((max, d) =>
        d.totalPrice > max.totalPrice ? d : max
      )
    : undefined;
}

function getBestEmotionalPromise(demands: DemandItem[]): DemandItem | undefined {
  const emotional = demands.filter(
    (d) => d.category === "funny-emotional" && d.totalPrice === 0
  );
  return emotional.length > 0 ? pickRandom(emotional) : undefined;
}

function generateFunnyComments(
  demands: DemandItem[],
  result: CalculationResult
): string[] {
  const comments: string[] = [];

  const groomDemands = demands.filter((d) => d.side === "groom");
  const brideDemands = demands.filter((d) => d.side === "bride");

  const groomTechItems = groomDemands.filter((d) =>
    d.category === "electronics-tech"
  );
  const brideGoldItems = brideDemands.filter((d) =>
    d.category === "gold-jewellery"
  );
  const hasPrivateJet = demands.some((d) =>
    d.name.toLowerCase().includes("jet")
  );

  if (groomTechItems.length > 3) {
    comments.push(pickRandom(AI_ANALYST_COMMENTS.groomTechHeavy));
  }
  if (brideGoldItems.length > 3) {
    comments.push(pickRandom(AI_ANALYST_COMMENTS.brideGoldHeavy));
  }
  if (result.equalityPercent > 85) {
    comments.push(pickRandom(AI_ANALYST_COMMENTS.bothEqual));
  }
  if (result.budgetOverrun.combined > 0) {
    comments.push(pickRandom(AI_ANALYST_COMMENTS.budgetOverrun));
  }
  if (hasPrivateJet) {
    comments.push(pickRandom(AI_ANALYST_COMMENTS.privateJet));
  }
  if (result.combined < 100000) {
    comments.push(pickRandom(AI_ANALYST_COMMENTS.lowTotal));
  }

  const funnyItems = demands.filter((d) => d.category === "funny-emotional");
  if (funnyItems.length > 5) {
    comments.push(pickRandom(AI_ANALYST_COMMENTS.funnyDemands));
  }

  if (comments.length === 0) {
    comments.push(
      "The demand list is surprisingly reasonable. Are you sure you're doing this right?"
    );
  }

  return comments;
}

function generateSummary(
  demands: DemandItem[],
  result: CalculationResult
): string {
  const totalItems = demands.length;
  const funnyCount = demands.filter(
    (d) => d.category === "funny-emotional"
  ).length;
  const materialCount = totalItems - funnyCount;

  if (totalItems === 0) {
    return "No demands have been added yet. The cleanest wedding negotiation in history!";
  }

  const bridalName = "the bride's side";
  const groomName = "the groom's side";

  if (result.equalityPercent > 90) {
    return `With ${totalItems} total demands, this wedding negotiation is remarkably balanced. ${bridalName} and ${groomName} are either very fair or equally unreasonable — hard to tell which is more impressive.`;
  }

  const higherSide =
    result.bride.total > result.groom.total ? bridalName : groomName;
  return `This wedding features ${materialCount} material demands and ${funnyCount} emotional promises. ${
    higherSide.charAt(0).toUpperCase() + higherSide.slice(1)
  } leads with a ${Math.round(
    (Math.max(result.bride.total, result.groom.total) /
      (result.combined || 1)) *
      100
  )}% share of the total demands. Budget advisors are weeping softly in the background.`;
}

function generateVerdict(result: CalculationResult): string {
  const verdicts: string[] = [];

  if (result.overallScore >= 80) {
    verdicts.push(
      "🏆 VERDICT: This is actually a reasonable wedding plan. We're almost impressed.",
      "🎉 VERDICT: Both families have shown remarkable restraint. Counsellor not required!",
      "✅ VERDICT: Balanced, fair, and achievable. Are you sure you're planning a wedding?"
    );
  } else if (result.overallScore >= 60) {
    verdicts.push(
      "⚠️ VERDICT: Not bad, but that one item about the luxury SUV is raising eyebrows.",
      "🤔 VERDICT: Mostly reasonable with a few 'creative' choices. Love conquers all... probably.",
      "📊 VERDICT: Above average for a wedding negotiation. The bank says 'we'll see'."
    );
  } else if (result.overallScore >= 40) {
    verdicts.push(
      "😅 VERDICT: The demands have exceeded the hope. A budget intervention is recommended.",
      "💸 VERDICT: Financially adventurous. Emotionally optimistic. Practically questionable.",
      "🎪 VERDICT: This plan reads more like a circus budget than a wedding plan."
    );
  } else {
    verdicts.push(
      "🚨 VERDICT: We've alerted economists. This wedding will be studied for decades.",
      "😱 VERDICT: The combined demands have achieved sentience and are now negotiating themselves.",
      "💀 VERDICT: Both sides have agreed on exactly one thing: spending money they don't have."
    );
  }

  return pickRandom(verdicts);
}

function generateWarnings(
  demands: DemandItem[],
  result: CalculationResult
): string[] {
  const warnings: string[] = [];

  if (result.budgetOverrun.bride > 0) {
    warnings.push(
      `⚠️ The bride's demands exceed the family budget. Someone call the accountant.`
    );
  }
  if (result.budgetOverrun.groom > 0) {
    warnings.push(
      `⚠️ The groom's demands are writing cheques the bank isn't sure about.`
    );
  }
  if (result.luxuryScore > 70) {
    warnings.push(
      `💎 Luxury items make up ${result.luxuryScore}% of demands. Priorities? Never heard of them.`
    );
  }
  if (result.demandImbalance > 40) {
    warnings.push(
      `⚖️ One side is contributing significantly more. The equality alarm is going off.`
    );
  }

  const nonNegotiable = demands.filter((d) => !d.negotiable).length;
  if (nonNegotiable > 5) {
    warnings.push(
      `🔒 ${nonNegotiable} non-negotiable items found. Flexibility is apparently optional.`
    );
  }

  return warnings;
}

// ============================================================
// MAIN ANALYSIS FUNCTION
// ============================================================

export function generateAIAnalysis(
  demands: DemandItem[],
  result: CalculationResult
): AIAnalysisResult {
  const funnyComments = generateFunnyComments(demands, result);
  const mostExpensiveDemand = getMostExpensive(
    demands.filter((d) => d.totalPrice > 0)
  );
  const mostPracticalDemand = getMostPractical(demands);
  const funniestDemand = getFunniest(demands);
  const mostUnreasonableDemand = getMostUnreasonable(demands);
  const bestEmotionalPromise = getBestEmotionalPromise(demands);

  const suggestedCompromise =
    demands.length > 0
      ? `Consider reducing the top 3 most expensive items by 30% each. This would save approximately ${Math.round(
          ([...demands]
            .sort((a, b) => b.totalPrice - a.totalPrice)
            .slice(0, 3)
            .reduce((sum, d) => sum + d.totalPrice, 0)) * 0.3
        ).toLocaleString()} — enough for an extra honeymoon destination!`
      : "Add some demands first, then we can suggest compromises!";

  const budgetSavingSuggestion =
    result.luxuryScore > 50
      ? `Moving ${Math.round(result.luxuryScore - 30)}% of luxury items to 'optional' status would dramatically improve your affordability score and your family's blood pressure.`
      : "Your demand list is surprisingly budget-conscious. You might actually be able to afford this wedding!";

  return {
    summary: generateSummary(demands, result),
    mostExpensiveDemand,
    mostPracticalDemand,
    funniestDemand,
    mostUnreasonableDemand,
    bestEmotionalPromise,
    suggestedCompromise,
    budgetSavingSuggestion,
    finalVerdict: generateVerdict(result),
    funnyComments,
    warningMessages: generateWarnings(demands, result),
    encouragements: [
      "Every great marriage starts with honest communication about money.",
      "The fact that you're using a calculator is already a good sign!",
      "Remember: The best gift is a happy, healthy partnership.",
    ],
    scoreCommentary: {
      compatibility:
        result.compatibilityScore > 70
          ? "Great mutual agreement!"
          : "Still room for negotiation...",
      equality:
        result.equalityPercent > 80
          ? "Beautifully balanced!"
          : "One side is pulling ahead in demands.",
      affordability:
        result.affordabilityScore > 70
          ? "Within reasonable budget!"
          : "This might need a financial miracle.",
    },
  };
}
