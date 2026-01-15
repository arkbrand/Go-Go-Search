export enum IntentType {
  Informational = 'Informational',
  Commercial = 'Commercial',
  Transactional = 'Transactional',
  ProblemSolving = 'ProblemSolving'
}

export interface PersonaInput {
  age: number;
  gender: string;
  country: string;
  language: string;
  average_income: string;
  main_interests: string;
  main_pain_points: string;
  desires: string;
  buying_behavior: string;
  digital_sophistication: 'Low' | 'Medium' | 'High';
}

export interface MarketOpportunity {
  title: string;
  description: string;
  type: 'Physical' | 'Digital';
  confidenceScore: number;
  estimatedMargin: string;
  saturation: 'Low' | 'Medium' | 'High';
  competitionOverview: string;
  gapAnalysis: string;
  searchLinks: { label: string; url: string }[];
}

export interface TrendMetrics {
  growth90d: number;
  growth30d: number;
  growth7d: number;
}

export interface KeywordTrend {
  keyword: string;
  metrics: TrendMetrics;
  competitionLevel: number; // 0-100
  intent: IntentType;
  isProblemDriven: boolean;
  isPurchaseIntent: boolean;
  reason: string;
}

export interface GoogleAdsAd {
  headlines: string[];
  descriptions: string[];
  path1: string;
  path2: string;
}

export interface GoogleAdsKeyword {
  keyword: string;
  matchType: 'Exact' | 'Phrase' | 'Broad';
  intentExplanation: string;
}

export interface GoogleAdsGroup {
  name: string;
  focus: string;
  keywords: GoogleAdsKeyword[];
  ads: GoogleAdsAd[];
}

export interface GoogleAdsCampaign {
  campaignName: string;
  campaignObjective: string;
  campaignType: string;
  biddingStrategy: string;
  dailyBudgetSuggestion: string;
  negativeKeywords: string[];
  adGroups: GoogleAdsGroup[];
  extensions: {
    sitelinks: { text: string; description: string }[];
    callouts: string[];
    structuredSnippets: string[];
  };
  landingPageAdvice: string;
}

export interface MarketPotential {
    estimatedAudienceSize: string;
    audienceLocation: string;
    marketMaturity: 'Emerging' | 'Growing' | 'Mature' | 'Saturated';
    opportunityRating: string; // e.g. "High Potential"
}

export interface AnalysisResult {
  personaProfile: {
    psychologicalSummary: string;
    economicProfile: string;
    buyingTrigger: string;
    trustObjection: string;
    contentConsumptionStyle: string;
    colorPreferenceHex: string;
  };
  marketPotential: MarketPotential; // NEW: Replaces Avatar
  opportunities: MarketOpportunity[];
  trends: KeywordTrend[];
  googleAds: GoogleAdsCampaign;
  supplierSuggestions: {
    name: string;
    type: string;
    feasibility: string;
  }[];
}

export enum AppStep {
  Landing,
  PersonaBuilder,
  Analyzing,
  Dashboard
}

export type Language = 'en' | 'pt-BR';