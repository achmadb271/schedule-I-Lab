export type ProductCategory = 'Weed' | 'Meth' | 'Shrooms' | 'Cocaine';

export type EffectTier = 'Sultan' | 'Menengah' | 'Dasar' | 'Zonk';

export type QualityTier = 'Trash' | 'Poor' | 'Standard' | 'Premium' | 'Heavenly';

export type NavTabId =
  | 'lab'
  | 'recipes'
  | 'map'
  | 'wiki'
  | 'dealers'
  | 'operations'
  | 'roadmap';

export type LabSubTabId = 'mix' | 'solver' | 'shopping' | 'nego';
export type WikiSubTabId = 'products' | 'ingredients' | 'equipment' | 'vehicles' | 'business' | 'effects';
export type OperationsSubTabId = 'routine' | 'factory' | 'grow' | 'pack';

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
  how: string;
  desc: string;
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
  stats: Record<string, string>;
  desc: string;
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
  propertyId: 'sweatshop' | 'bungalow' | 'barn' | 'docks-warehouse';
  pots: number;
  dryingRacks: number;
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
  savedRecipes: Recipe[];
  dealerState: {
    unlocked: Record<string, boolean>;
    assigned: Record<string, boolean>;
  };
  roadmapDone: Record<string, boolean>;
  customMapPins: MapLocation[];
  dailyRoutine: DailyRoutineState;
  factoryPlan: FactoryPlan;
}
