export type ProductCategory = 'Weed' | 'Meth' | 'Shrooms' | 'Cocaine';

export type EffectTier = 'Sultan' | 'Menengah' | 'Dasar' | 'Zonk';

export type QualityTier = 'Trash' | 'Poor' | 'Standard' | 'Premium' | 'Heavenly';

// Clean 5-Pillar Navigation!
export type NavTabId = 'home' | 'lab' | 'territory' | 'business' | 'wiki';

export type LabSubTabId = 'mix' | 'solver' | 'compare' | 'shopping' | 'nego' | 'recipes';
export type TerritorySubTabId = 'map' | 'dealers' | 'cartel';
export type BusinessSubTabId = 'routine' | 'factory' | 'ranks' | 'roadmap';
export type WikiSubTabId =
  | 'products'
  | 'ingredients'
  | 'effects'
  | 'equipment'
  | 'properties'
  | 'vehicles'
  | 'guides';

export type AccentThemeId = 'emerald' | 'cyan' | 'purple' | 'gold';

export interface BaseProduct {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  basePrice: number;
  initialEffect: string | null;
  defaultProdCost: number;
  batchSize: number;
  batchFormula: string;
  pgrCost?: number;
  pgrFormula?: string;
  addictiveness: string;
  unlockRank: string;
  supplierSlug?: string;
  how: string;
  desc: string;
  relatedSlugs?: string[];
}

export interface EffectInfo {
  mult: number;
  tier: EffectTier;
  desc: string;
  danger?: boolean;
}

export interface Ingredient {
  slug: string;
  name: string;
  cost: number;
  baseEffect: string;
  icon: string;
  unlockRankId: string;
  unlockRankLabel: string;
  reactions: Record<string, string>;
}

export interface Recipe {
  id: string;
  name: string;
  baseId: string;
  ingredients: string[];
  tier: string;
  note?: string;
  isUtility?: boolean;
  isUser?: boolean;
}

export interface WikiItem {
  slug: string;
  name: string;
  icon: string;
  price: string;
  shop: string;
  payment?: 'Cash' | 'Bank / Card' | 'Cash / Bank' | 'Gratis';
  unlockRank?: string;
  stats: Record<string, string>;
  desc: string;
  tips?: string;
  relatedSlugs?: string[];
}

export interface ShopEntry {
  slug: string;
  name: string;
  icon: string;
  district: string;
  hours: string;
  payment: 'Cash' | 'Bank / Card' | 'Cash / Bank';
  owner: string;
  sells: string[];
  tip: string;
}

export interface RankTier {
  id: string;
  order: number;
  name: string;
  tiers: string;
  xpRange: string;
  spendMultiplier: string;
  unlocks: string[];
  badgeColor: string;
}

export interface CartelDistrictInfo {
  id: string;
  name: string;
  unlockThreshold: number;
  maxInfluence: number;
  keyUnlock: string;
  dealerName: string;
  tip: string;
}

export interface GameGuideArticle {
  id: string;
  title: string;
  icon: string;
  badge: string;
  summary: string;
  sections: { heading: string; bullets: string[] }[];
}

export type MapCategory = 'Properti' | 'Toko & Supplier' | 'Cuci Uang' | 'Zona Dealer' | 'Pin Kustom';

export interface MapLocation {
  id: string;
  name: string;
  cat: MapCategory;
  district: string;
  x: number;
  y: number;
  price: string;
  icon: string;
  desc: string;
  tip: string;
  isCustom?: boolean;
}

export interface NpcProfile {
  name: string;
  district: string;
  dealerId: string;
  isVip: boolean;
  vipNote?: string;
  favorites: [string, string, string];
  minQuality: QualityTier;
  dailyBudget: string;
  hangout: string;
  referralNote?: string;
}

export interface DealerData {
  id: string;
  name: string;
  district: string;
  unlockCost: string;
  base: string;
  customers: string[];
  vips: { name: string; note: string }[];
}

export interface RoadmapTask {
  id: string;
  text: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  badge: string;
  tasks: RoadmapTask[];
}

export type AssetMode = 'auto' | 'indexeddb' | 'gdrive' | 'local' | 'icon';

export interface AssetConfig {
  mode: AssetMode;
  localPath: string;
  localMapPath: string;
  ext: 'png' | 'jpg' | 'webp';
  customLinks: Record<string, string>;
}

export interface DailyRoutineState {
  dayNumber: number;
  atmWeeklyDeposited: number;
  laundered: Record<string, boolean>;
  dealerRestocked: Record<string, boolean>;
  dealerNotes: Record<string, string>;
  suppliersPaid: Record<string, boolean>;
  lateNightDone: boolean;
}

export interface FactoryPlan {
  propertyId: 'sweatshop' | 'stash-and-dash' | 'bungalow' | 'barn' | 'docks-warehouse' | 'hyland-manor';
  pots: number;
  dryingRacks: number;
  mushroomBeds: number;
  chemStations: number;
  labOvens: number;
  cauldrons: number;
  mixingStations: number;
  packStations: number;
  brickPresses: number;
  trashCans: number;
  handlerRoutes: number;
  estimatedDailyUnits: number;
  estimatedProfitPerUnit: number;
}

export interface SaveProfile {
  id: string;
  name: string;
  createdAt: number;
  currentRankId: string;
  pinnedRecipeIds: string[];
  savedRecipes: Recipe[];
  dealerState: {
    unlocked: Record<string, boolean>;
    assigned: Record<string, boolean>;
  };
  cartelInfluence: Record<string, number>;
  roadmapDone: Record<string, boolean>;
  customMapPins: MapLocation[];
  dailyRoutine: DailyRoutineState;
  factoryPlan: FactoryPlan;
}
