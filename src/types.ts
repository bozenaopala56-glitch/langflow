// Types for the wardrobe and outfit system

export interface WardrobeItem {
  code: string;
  type: string;
  color: string;
  material: string;
  fit: string;
  role: string;
  justification: string;
}

export interface Outfit {
  id: string;
  items: WardrobeItem[];
}

export interface ScoredOutfit extends Outfit {
  score: number;
  comment: string;
}

export interface RefinedOutfit extends ScoredOutfit {
  improvementNotes: string;
}

export interface FinalOutfit {
  id: string;
  items: WardrobeItem[];
  score: number;
  comment: string;
}

export interface StatisticalSummary {
  avgScore: number;
  stdDeviation: number;
  itemUsageFrequency: Record<string, number>;
  usagePercentage: Record<string, number>;
  mostUsedCoreItems: string[];
  leastUsedAccentItems: string[];
}

export interface PipelineOutput {
  wardrobe_items_20_25: WardrobeItem[];
  outfits_top30: FinalOutfit[];
  summary_top40: StatisticalSummary;
}