// ============================================================
// Dowry Duel – Constants & Preset Data
// ============================================================

import { Currency, Priority, DemandStatus } from "@/types";

export const CURRENCIES: { code: Currency; symbol: string; name: string }[] = [
  { code: "BDT", symbol: "৳", name: "Bangladeshi Taka" },
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  { code: "SAR", symbol: "﷼", name: "Saudi Riyal" },
  { code: "PKR", symbol: "₨", name: "Pakistani Rupee" },
  { code: "Custom", symbol: "¤", name: "Custom Currency" },
];

export const CURRENCY_SYMBOLS: Record<string, string> = {
  BDT: "৳",
  INR: "₹",
  USD: "$",
  GBP: "£",
  EUR: "€",
  AED: "د.إ",
  SAR: "﷼",
  PKR: "₨",
  Custom: "¤",
};

export const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "bn", name: "বাংলা (Bangla)" },
  { code: "hi", name: "हिन्दी (Hindi)" },
  { code: "ur", name: "اردو (Urdu)" },
  { code: "mixed", name: "Mixed (English + Bangla)" },
];

export const PRIORITIES: { value: Priority; label: string; color: string; emoji: string }[] = [
  { value: "low", label: "Low", color: "#6b7280", emoji: "🔵" },
  { value: "medium", label: "Medium", color: "#f59e0b", emoji: "🟡" },
  { value: "high", label: "High", color: "#f97316", emoji: "🟠" },
  { value: "essential", label: "Essential", color: "#ef4444", emoji: "🔴" },
  { value: "ridiculous", label: "Ridiculous", color: "#8b5cf6", emoji: "🟣" },
  {
    value: "marriage-depends-on-it",
    label: "💍 Marriage Depends On It",
    color: "#ec4899",
    emoji: "💍",
  },
];

export const STATUSES: { value: DemandStatus; label: string; color: string }[] = [
  { value: "proposed", label: "Proposed", color: "#6b7280" },
  { value: "accepted", label: "Accepted", color: "#10b981" },
  { value: "rejected", label: "Rejected", color: "#ef4444" },
  { value: "negotiating", label: "Negotiating", color: "#f59e0b" },
  { value: "replaced", label: "Replaced", color: "#3b82f6" },
  { value: "gifted", label: "Gifted 🎁", color: "#8b5cf6" },
  { value: "removed", label: "Removed", color: "#9ca3af" },
];

// ============================================================
// DEMAND CATEGORIES
// ============================================================

export interface CategoryDef {
  id: string;
  label: string;
  icon: string;
  color: string;
  isFunny?: boolean;
  presetItems: PresetItemDef[];
}

export interface PresetItemDef {
  name: string;
  unitPrice: number;
  description?: string;
  isFunny?: boolean;
}

export const DEMAND_CATEGORIES: CategoryDef[] = [
  {
    id: "cash-financial",
    label: "Cash & Financial",
    icon: "💵",
    color: "#10b981",
    presetItems: [
      { name: "Cash Gift", unitPrice: 100000 },
      { name: "Wedding Budget Contribution", unitPrice: 500000 },
      { name: "Savings Certificate", unitPrice: 200000 },
      { name: "Fixed Deposit", unitPrice: 300000 },
      { name: "Investment Account", unitPrice: 250000 },
      { name: "Monthly Allowance", unitPrice: 20000 },
      { name: "Business Investment", unitPrice: 1000000 },
      { name: "Gold Savings", unitPrice: 150000 },
      { name: "Emergency Fund", unitPrice: 100000 },
      { name: "Honeymoon Budget", unitPrice: 200000 },
      { name: "House Down Payment", unitPrice: 500000 },
      { name: "Loan Repayment", unitPrice: 300000 },
      { name: "Education Fund", unitPrice: 200000 },
      { name: "Insurance Premium", unitPrice: 50000 },
      { name: "Charity Contribution", unitPrice: 25000 },
    ],
  },
  {
    id: "gold-jewellery",
    label: "Gold & Jewellery",
    icon: "💍",
    color: "#d97706",
    presetItems: [
      { name: "Gold Necklace", unitPrice: 200000 },
      { name: "Gold Chain", unitPrice: 150000 },
      { name: "Gold Ring", unitPrice: 50000 },
      { name: "Diamond Ring", unitPrice: 300000 },
      { name: "Earrings", unitPrice: 80000 },
      { name: "Bracelet", unitPrice: 100000 },
      { name: "Bangles (Set)", unitPrice: 120000 },
      { name: "Nose Pin", unitPrice: 30000 },
      { name: "Bridal Jewellery Set", unitPrice: 500000 },
      { name: "Groom Jewellery Set", unitPrice: 150000 },
      { name: "Luxury Watch", unitPrice: 250000 },
      { name: "Precious Stones", unitPrice: 200000 },
      { name: "Silver Items Set", unitPrice: 50000 },
    ],
  },
  {
    id: "vehicles",
    label: "Vehicles",
    icon: "🚗",
    color: "#3b82f6",
    presetItems: [
      { name: "Bicycle", unitPrice: 25000 },
      { name: "Motorcycle", unitPrice: 200000 },
      { name: "Scooter", unitPrice: 150000 },
      { name: "Car (Sedan)", unitPrice: 2000000 },
      { name: "Electric Vehicle", unitPrice: 2500000 },
      { name: "SUV", unitPrice: 3500000 },
      { name: "Luxury Car", unitPrice: 8000000 },
      { name: "Boat", unitPrice: 5000000 },
      {
        name: "Private Jet ✈️",
        unitPrice: 500000000,
        isFunny: true,
        description: "Obviously a joke. Unless...?",
      },
      { name: "Driver Salary (Annual)", unitPrice: 240000 },
      { name: "Fuel Budget (Annual)", unitPrice: 120000 },
      { name: "Registration Cost", unitPrice: 50000 },
      { name: "Insurance Cost (Annual)", unitPrice: 80000 },
    ],
  },
  {
    id: "property-housing",
    label: "Property & Housing",
    icon: "🏠",
    color: "#8b5cf6",
    presetItems: [
      { name: "Apartment (Flat)", unitPrice: 8000000 },
      { name: "House", unitPrice: 15000000 },
      { name: "Land (Decimal)", unitPrice: 500000 },
      { name: "Bedroom Furniture Set", unitPrice: 300000 },
      { name: "Living Room Furniture", unitPrice: 200000 },
      { name: "Full Kitchen Setup", unitPrice: 150000 },
      { name: "Home Appliances Package", unitPrice: 250000 },
      { name: "Interior Decoration", unitPrice: 300000 },
      { name: "Home Renovation", unitPrice: 500000 },
      { name: "Rental Deposit", unitPrice: 100000 },
      { name: "Monthly Rent (Year)", unitPrice: 360000 },
      { name: "Smart Home Setup", unitPrice: 200000 },
    ],
  },
  {
    id: "electronics-tech",
    label: "Electronics & Tech",
    icon: "📱",
    color: "#06b6d4",
    presetItems: [
      { name: "Flagship Smartphone", unitPrice: 120000 },
      { name: "Laptop (Gaming/Pro)", unitPrice: 150000 },
      { name: "Gaming PC", unitPrice: 200000 },
      { name: "Tablet (iPad Pro)", unitPrice: 100000 },
      { name: "Smartwatch", unitPrice: 50000 },
      { name: "4K Smart Television", unitPrice: 80000 },
      { name: "Refrigerator (Double Door)", unitPrice: 60000 },
      { name: "Air Conditioner", unitPrice: 50000 },
      { name: "Washing Machine", unitPrice: 40000 },
      { name: "Microwave Oven", unitPrice: 15000 },
      { name: "DSLR Camera", unitPrice: 80000 },
      { name: "Drone (Professional)", unitPrice: 100000 },
      { name: "Gaming Console", unitPrice: 60000 },
      { name: "Home Theatre System", unitPrice: 150000 },
      { name: "Robot Vacuum", unitPrice: 50000 },
      { name: "Smart Home Devices Package", unitPrice: 80000 },
      { name: "Wi-Fi Router (Premium)", unitPrice: 10000 },
      { name: "Internet Subscription (Year)", unitPrice: 12000 },
      { name: "Streaming Subscription (Year)", unitPrice: 3600 },
      { name: "AI Assistant Subscription (Year)", unitPrice: 12000 },
      { name: "Cloud Storage (Year)", unitPrice: 3000 },
    ],
  },
  {
    id: "wedding-expenses",
    label: "Wedding Expenses",
    icon: "💒",
    color: "#ec4899",
    presetItems: [
      { name: "Venue Booking", unitPrice: 500000 },
      { name: "Catering (Per Head)", unitPrice: 2000 },
      { name: "Decoration & Flowers", unitPrice: 300000 },
      { name: "Photography Package", unitPrice: 150000 },
      { name: "Videography Package", unitPrice: 100000 },
      { name: "Bridal Outfit (Full Set)", unitPrice: 200000 },
      { name: "Groom Outfit (Full Set)", unitPrice: 100000 },
      { name: "Bridal Makeup", unitPrice: 50000 },
      { name: "Jewellery Rental", unitPrice: 80000 },
      { name: "Guest Transportation", unitPrice: 100000 },
      { name: "Invitation Cards (500 pcs)", unitPrice: 50000 },
      { name: "Entertainment (Band/DJ)", unitPrice: 100000 },
      { name: "DJ Equipment", unitPrice: 80000 },
      { name: "Stage Lighting", unitPrice: 80000 },
      { name: "Security Service", unitPrice: 30000 },
      { name: "Guest Accommodation", unitPrice: 200000 },
      { name: "Honeymoon Package", unitPrice: 500000 },
      { name: "Wedding Planner", unitPrice: 200000 },
      { name: "Legal Registration", unitPrice: 10000 },
    ],
  },
  {
    id: "lifestyle-luxury",
    label: "Lifestyle & Luxury",
    icon: "✨",
    color: "#f59e0b",
    presetItems: [
      { name: "International Vacation", unitPrice: 500000 },
      { name: "Domestic Vacation", unitPrice: 100000 },
      { name: "Designer Clothing Set", unitPrice: 200000 },
      { name: "Luxury Watch Collection", unitPrice: 500000 },
      { name: "Perfume Collection", unitPrice: 50000 },
      { name: "Annual Gym Membership", unitPrice: 24000 },
      { name: "Annual Spa Membership", unitPrice: 50000 },
      { name: "Restaurant Budget (Monthly)", unitPrice: 20000 },
      { name: "Monthly Shopping Allowance", unitPrice: 30000 },
      { name: "Personal Assistant (Annual)", unitPrice: 360000 },
      { name: "Club Membership", unitPrice: 200000 },
      { name: "Premium Credit Card", unitPrice: 10000 },
    ],
  },
  {
    id: "traditional-items",
    label: "Traditional Items",
    icon: "🪔",
    color: "#92400e",
    presetItems: [
      { name: "Traditional Furniture Set", unitPrice: 200000 },
      { name: "Kitchen Utensils Set", unitPrice: 50000 },
      { name: "Premium Dinner Set", unitPrice: 30000 },
      { name: "Bedding Set (Complete)", unitPrice: 40000 },
      { name: "Traditional Clothing Set", unitPrice: 50000 },
      { name: "Religious Books Collection", unitPrice: 10000 },
      { name: "Decorative Items", unitPrice: 30000 },
      { name: "Sewing Machine", unitPrice: 25000 },
      { name: "Home Textile Collection", unitPrice: 50000 },
    ],
  },
  {
    id: "funny-emotional",
    label: "Funny & Emotional 😂",
    icon: "❤️",
    color: "#ef4444",
    isFunny: true,
    presetItems: [
      { name: "Unlimited Love (∞)", unitPrice: 0, isFunny: true },
      { name: "Daily Compliments (365/year)", unitPrice: 0, isFunny: true },
      { name: "Weekly Date Night", unitPrice: 0, isFunny: true },
      { name: "No Phone During Dinner", unitPrice: 0, isFunny: true },
      { name: "Morning Tea Every Day", unitPrice: 0, isFunny: true },
      { name: "Evening Coffee Every Day", unitPrice: 0, isFunny: true },
      { name: "Remote Control Ownership", unitPrice: 0, isFunny: true },
      { name: "Gaming Permission (5 hrs/week)", unitPrice: 0, isFunny: true },
      { name: "Unlimited Shopping Permission", unitPrice: 0, isFunny: true },
      { name: "Personal Space Hours (2/day)", unitPrice: 0, isFunny: true },
      { name: "100 Apology Coupons", unitPrice: 0, isFunny: true },
      { name: "Movie Selection Rights (50%)", unitPrice: 0, isFunny: true },
      { name: "Social Media Photo Approval", unitPrice: 0, isFunny: true },
      { name: "Festival Visit Schedule", unitPrice: 0, isFunny: true },
      { name: "Mother-in-Law Diplomacy Package", unitPrice: 0, isFunny: true },
      { name: "Father-in-Law Respect Package", unitPrice: 0, isFunny: true },
      { name: "Emergency Chocolate Supply (Lifetime)", unitPrice: 0, isFunny: true },
      { name: "Lifetime Biryani Subscription 🍛", unitPrice: 0, isFunny: true },
      { name: "Unlimited Hugs (Daily)", unitPrice: 0, isFunny: true },
      { name: "Never-Ending Patience Certificate", unitPrice: 0, isFunny: true },
      { name: "50-50 Household Chore Sharing", unitPrice: 0, isFunny: true },
      { name: "Signed Oath: Will Always Listen", unitPrice: 0, isFunny: true },
    ],
  },
];

// ============================================================
// CALCULATION THEMES
// ============================================================

export const CALCULATION_THEMES = [
  {
    id: "balanced",
    label: "Balanced",
    icon: "⚖️",
    description: "Fair and equal expectations",
  },
  {
    id: "traditional",
    label: "Traditional",
    icon: "🪔",
    description: "Classic family values",
  },
  {
    id: "modern",
    label: "Modern",
    icon: "🌟",
    description: "Contemporary equal partnership",
  },
  {
    id: "luxury",
    label: "Luxury",
    icon: "💎",
    description: "Premium lifestyle demands",
  },
  {
    id: "minimal",
    label: "Minimal",
    icon: "🕊️",
    description: "Simple & budget-conscious",
  },
  { id: "tech", label: "Tech", icon: "💻", description: "Technology-focused" },
  {
    id: "funny",
    label: "Comedy",
    icon: "😂",
    description: "Maximum ridiculous demands",
  },
];

// ============================================================
// DOCUMENT THEMES
// ============================================================

export const DOCUMENT_THEMES = [
  {
    id: "royal-gold",
    label: "Royal Gold",
    icon: "👑",
    primaryColor: "#c8a951",
    accentColor: "#8b6914",
  },
  {
    id: "floral-rose",
    label: "Floral Rose",
    icon: "🌹",
    primaryColor: "#e11d48",
    accentColor: "#be123c",
  },
  {
    id: "traditional-bengali",
    label: "Traditional Bengali",
    icon: "🎨",
    primaryColor: "#b91c1c",
    accentColor: "#92400e",
  },
  {
    id: "minimal-white",
    label: "Minimal White",
    icon: "🕊️",
    primaryColor: "#1f2937",
    accentColor: "#4b5563",
  },
  {
    id: "dark-luxury",
    label: "Dark Luxury",
    icon: "✨",
    primaryColor: "#c8a951",
    accentColor: "#7c3aed",
  },
  {
    id: "modern-gradient",
    label: "Modern Gradient",
    icon: "🌈",
    primaryColor: "#7c3aed",
    accentColor: "#ec4899",
  },
  {
    id: "vintage-certificate",
    label: "Vintage Certificate",
    icon: "📜",
    primaryColor: "#92400e",
    accentColor: "#78350f",
  },
  {
    id: "islamic-geometric",
    label: "Islamic Geometric",
    icon: "🕌",
    primaryColor: "#065f46",
    accentColor: "#c8a951",
  },
  {
    id: "hindu-wedding",
    label: "Hindu Wedding",
    icon: "🪔",
    primaryColor: "#dc2626",
    accentColor: "#f59e0b",
  },
  {
    id: "south-asian-festive",
    label: "South Asian Festive",
    icon: "🎊",
    primaryColor: "#7c3aed",
    accentColor: "#f59e0b",
  },
];

// ============================================================
// DOCUMENT TYPES
// ============================================================

export const DOCUMENT_TYPES = [
  {
    id: "gift-expectation",
    label: "Wedding Gift Expectation List",
    icon: "🎁",
  },
  {
    id: "mutual-agreement",
    label: "Mutual Wedding Contribution Agreement",
    icon: "🤝",
  },
  { id: "demand-battle", label: "Bride vs Groom Demand Battle", icon: "⚔️" },
  { id: "negotiation-summary", label: "Family Negotiation Summary", icon: "📋" },
  { id: "accepted-list", label: "Accepted Gift List", icon: "✅" },
  { id: "rejected-list", label: "Rejected Demand List", icon: "❌" },
  { id: "budget-summary", label: "Wedding Budget Summary", icon: "💰" },
  { id: "comedy-certificate", label: "Humorous Dowry Certificate 😂", icon: "😂" },
  { id: "zero-dowry", label: "Zero-Dowry Promise Certificate", icon: "🕊️" },
  { id: "mutual-respect", label: "Mutual Respect Agreement", icon: "❤️" },
];

// ============================================================
// WEDDING TEMPLATES (Basic - Full in templates.ts)
// ============================================================

export const TEMPLATE_NAMES = [
  { id: "balanced", label: "Balanced Wedding", icon: "⚖️" },
  { id: "traditional", label: "Traditional Family Agreement", icon: "🪔" },
  { id: "modern-equal", label: "Modern Equal-Contribution", icon: "🌟" },
  { id: "tech-lover", label: "Technology Lover Package", icon: "💻" },
  { id: "luxury", label: "Luxury Wedding Package", icon: "💎" },
  { id: "minimal-budget", label: "Minimal Budget Wedding", icon: "🕊️" },
  { id: "funny-bengali", label: "Funny Bengali Wedding 🎉", icon: "🎊" },
  { id: "brides-revenge", label: "Bride's Revenge Package 👸", icon: "👸" },
  { id: "grooms-dream", label: "Groom's Dream Package 🤴", icon: "🤴" },
  { id: "family-peace", label: "Family Peace Package ☮️", icon: "☮️" },
  { id: "zero-dowry", label: "Zero-Dowry Ethical Wedding 🕊️", icon: "🕊️" },
  { id: "celebrity", label: "Celebrity Wedding 🌟", icon: "⭐" },
];

// ============================================================
// HUMOR CONSTANTS
// ============================================================

export const FUNNY_SLOGANS = [
  "Because equality means both sides can make ridiculous demands.",
  "Where love meets spreadsheets.",
  "Turning 'I do' into 'I demand'.",
  "Because fairy tales need budgets too.",
  "Where romance meets ROI.",
];

export const AI_ANALYST_COMMENTS = {
  groomTechHeavy: [
    "The groom's side appears to be opening an electronics showroom.",
    "Is this a wedding or a Best Buy inventory?",
    "The groom demands more RAM than a NASA server room.",
  ],
  brideGoldHeavy: [
    "The bride's side has requested enough gold to influence the international market.",
    "Fort Knox called — they want their gold back.",
    "The bride's jewellery demands could fund a small country.",
  ],
  bothEqual: [
    "Both sides have achieved perfect equality in unreasonable expectations.",
    "Congratulations! Both sides are equally bankrupt.",
    "A perfect 50/50 split in impossible demands.",
  ],
  budgetOverrun: [
    "Your wedding budget has left the chat.",
    "This demand list requires either a billionaire uncle or a major reality check.",
    "The total exceeds most countries' GDP.",
  ],
  funnyDemands: [
    "The emotional promises are affordable, but the luxury SUV is creating tension.",
    "A lifetime biryani subscription is surprisingly the most practical item on this list.",
    "The 'never-ending patience certificate' is free but priceless.",
  ],
  privateJet: [
    "Adding a private jet to the demand list is either brave or delusional. Possibly both.",
    "Replacing the private jet with two bicycles improves compatibility by 43%.",
  ],
  lowTotal: [
    "This is the most reasonable wedding demand list we've ever seen. Are you two okay?",
    "Budget-conscious AND romantic? You're the rarest breed.",
  ],
  highEquality: [
    "A perfect equality score! Both families are equally confused.",
    "50/50 demands — the most romantic spreadsheet ever made.",
  ],
};

export const SCORE_LABELS = {
  luxuryScore: "Luxury Score",
  practicalityScore: "Practicality Score",
  ridiculousnessScore: "Ridiculousness Score",
  compatibilityScore: "Compatibility Score",
  affordabilityScore: "Affordability Score",
  relationshipRiskScore: "Relationship Risk",
  familyPressureScore: "Family Pressure",
  mutualAgreementScore: "Mutual Agreement",
  overallScore: "Overall Wedding Score",
};

export const KEYBOARD_SHORTCUTS = [
  { key: "Ctrl+S", action: "Save Project" },
  { key: "Ctrl+Z", action: "Undo" },
  { key: "Ctrl+Y", action: "Redo" },
  { key: "Ctrl+P", action: "Print Preview" },
  { key: "Ctrl+N", action: "New Demand" },
  { key: "Ctrl+F", action: "Search Demands" },
  { key: "Escape", action: "Close Modal" },
];

export const RANDOM_INTENSITY_DESCRIPTIONS: Record<string, string> = {
  simple: "A modest, realistic family wedding",
  "middle-class": "A comfortable middle-class celebration",
  luxury: "A premium luxury affair",
  celebrity: "A star-studded celebrity extravaganza",
  "tech-lover": "A tech-forward digital wedding",
  traditional: "A classic traditional ceremony",
  minimalist: "A beautifully simple minimalist wedding",
  ridiculous: "The most absurd demands imaginable",
  custom: "Your custom intensity level",
};



