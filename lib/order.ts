import type { GeneratedQuote } from "@/types";

export const PROJECT_TYPES = [
  "Websites",
  "Mobile Apps",
  "Web Apps",
  "Templates",
] as const;

export const BUDGET_OPTIONS = [
  "Under $2,000",
  "$2,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000+",
  "Not sure yet",
] as const;

export const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
] as const;

export const AI_CHAT_STEPS = [
  {
    id: "projectType",
    question: "What type of project are you looking to build?",
    options: PROJECT_TYPES,
    type: "choice" as const,
  },
  {
    id: "description",
    question: "Tell me about your project. What problem does it solve?",
    type: "text" as const,
    placeholder: "Describe your idea, target audience, and goals...",
  },
  {
    id: "timeline",
    question: "What's your ideal timeline?",
    options: ["ASAP (rush)", "1–3 months", "3–6 months", "Flexible"],
    type: "choice" as const,
  },
  {
    id: "budget",
    question: "What's your budget range?",
    options: [...BUDGET_OPTIONS],
    type: "choice" as const,
  },
  {
    id: "features",
    question: "Any must-have features? (Optional — press Enter to skip)",
    type: "text" as const,
    placeholder: "e.g. User auth, payments, admin dashboard...",
    optional: true,
  },
];

const QUOTE_MAP: Record<
  string,
  { base: number; tier: string; timeline: string; features: string[] }
> = {
  Websites: {
    base: 1499,
    tier: "Professional",
    timeline: "2–4 weeks",
    features: ["Responsive design", "SEO setup", "CMS integration", "Analytics"],
  },
  "Mobile Apps": {
    base: 4999,
    tier: "Professional",
    timeline: "6–10 weeks",
    features: ["iOS & Android", "Push notifications", "Backend sync", "App store deploy"],
  },
  "Web Apps": {
    base: 7999,
    tier: "Professional",
    timeline: "8–14 weeks",
    features: ["User auth", "Admin dashboard", "API integration", "Stripe payments"],
  },
  Templates: {
    base: 299,
    tier: "Professional",
    timeline: "1–3 days setup",
    features: ["Full template bundle", "Figma files", "Commercial license", "Lifetime updates"],
  },
};

const BUDGET_MULTIPLIER: Record<string, number> = {
  "Under $2,000": 0.8,
  "$2,000 – $5,000": 1,
  "$5,000 – $15,000": 1.2,
  "$15,000 – $50,000": 1.5,
  "$50,000+": 2,
  "Not sure yet": 1,
};

const TIMELINE_ADJUSTMENT: Record<string, string> = {
  "ASAP (rush)": "Expedited delivery available (+20%)",
  "1–3 months": "Standard timeline",
  "3–6 months": "Phased rollout recommended",
  Flexible: "Timeline tailored to your pace",
};

export function generateQuote(answers: Record<string, string>): GeneratedQuote {
  const projectType = answers.projectType ?? "Websites";
  const config = QUOTE_MAP[projectType] ?? QUOTE_MAP.Websites;
  const multiplier = BUDGET_MULTIPLIER[answers.budget] ?? 1;
  const low = Math.round(config.base * multiplier);
  const high = Math.round(low * 1.6);

  const summary =
    answers.description?.trim() ||
    `A custom ${projectType.toLowerCase()} project tailored to your business needs.`;

  const extraFeatures = answers.features?.trim()
    ? answers.features.split(",").map((f) => f.trim()).filter(Boolean)
    : [];

  return {
    projectType,
    summary,
    estimatedRange: `$${low.toLocaleString()} – $${high.toLocaleString()}`,
    timeline: TIMELINE_ADJUSTMENT[answers.timeline] ?? config.timeline,
    recommendedTier: config.tier,
    features: [...config.features, ...extraFeatures.slice(0, 3)],
  };
}

export function getCalendarDays(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const days: { date: number; available: boolean; isPast: boolean; isToday: boolean }[] = [];

  for (let i = 0; i < firstDay; i++) {
    days.push({ date: 0, available: false, isPast: true, isToday: false });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateObj = new Date(year, month, d);
    const isPast = dateObj < today;
    const isToday = dateObj.getTime() === today.getTime();
    const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
    days.push({
      date: d,
      available: !isPast && !isWeekend,
      isPast,
      isToday,
    });
  }

  return days;
}

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
