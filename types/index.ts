export interface SearchSuggestion {
  label: string;
  category: string;
  href?: string;
}

export interface GroupedSearchResults {
  category: string;
  items: SearchSuggestion[];
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export interface ServiceDetail {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  gradient: string;
  features: string[];
  techStack: string[];
  timeline: string;
  pricingTiers: PricingTier[];
}

export interface ChatMessage {
  id: string;
  role: "agent" | "user";
  content: string;
}

export interface GeneratedQuote {
  projectType: string;
  summary: string;
  estimatedRange: string;
  timeline: string;
  recommendedTier: string;
  features: string[];
}

export interface EmailOrderFormData {
  name: string;
  projectType: string;
  description: string;
  budget: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  initials: string;
  gradient: string;
}
