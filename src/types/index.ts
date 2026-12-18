export type ColorMode = 'dark' | 'light';

export type ProductCategory = 'Weed' | 'Meth' | 'Shrooms' | 'Cocaine';
export type EffectTier = 'Sultan' | 'Menengah' | 'Dasar' | 'Zonk';
export type QualityTier = 'Trash' | 'Poor' | 'Standard' | 'Premium' | 'Heavenly';
export type PaymentMethod = 'Cash' | 'Bank / Card' | 'Cash / Bank' | 'Gratis';

export interface ProductionStep {
  step: number;
  title: string;
  detail: string;
  station?: string;
}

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
  supplierSlug: string;
  summary: string;
  how: string;
  pipeline: ProductionStep[];
  tips: string[];
  relatedLinks: { label: string; to: string }[];
}

export interface EffectInfo {
  slug: string;
  name: string;
  mult: number;
  tier: EffectTier;
  desc: string;
  gameplayNote: string;
  danger?: boolean;
}

export interface Ingredient {
  slug: string;
  name: string;
  cost: number;
  baseEffect: string;
  unlockRankId: string;
  unlockRankLabel: string;
  summary: string;
  reactions: Record<string, string>;
}

export type EquipmentGroup =
  | 'Cultivation'
  | 'Shrooms'
  | 'Lab & Packing'
  | 'Storage & Buildables';

export interface EquipmentItem {
  slug: string;
  name: string;
  group: EquipmentGroup;
  price: string;
  shopSlug: string;
  shopName: string;
  payment: PaymentMethod;
  unlockRank: string;
  patchBadge?: string;
  stats: Record<string, string>;
  summary: string;
  details: string[];
  tips: string[];
  relatedLinks: { label: string; to: string }[];
}

export interface VehicleItem {
  slug: string;
  name: string;
  kind: 'Skateboard' | 'Mobil & Van';
  price: string;
  shopSlug: string;
  shopName: string;
  payment: PaymentMethod;
  slots: number;
  speedRating: string;
  summary: string;
  details: string[];
  tips: string[];
}

export interface WeaponItem {
  slug: string;
  name: string;
  kind: 'Melee' | 'Firearm' | 'Explosive';
  price: string;
  shopSlug: string;
  shopName: string;
  payment: PaymentMethod;
  unlockRank: string;
  patchBadge?: string;
  stats: Record<string, string>;
  summary: string;
  details: string[];
  tips: string[];
}

export interface DistrictNpc {
  name: string;
  isVip: boolean;
  favorites: [string, string, string];
  minQuality: QualityTier;
  dailyBudget: string;
  personality: string;
  hangout: string;
  dealerNote: string;
}

export interface DistrictEntry {
  slug: string;
  name: string;
  order: number;
  minQuality: QualityTier;
  cartelThreshold: number | null; // null for Northtown (unlocked by default)
  dealerSlug: string;
  dealerName: string;
  summary: string;
  atmosphere: string;
  strategyTips: string[];
  keyLocations: { label: string; to: string }[];
  npcs: DistrictNpc[];
}

export interface PropertyEntry {
  slug: string;
  name: string;
  districtSlug: string;
  districtName: string;
  price: string;
  payment: PaymentMethod;
  unlockRank: string;
  maxStaff: number;
  loadingBays: number;
  summary: string;
  recommendedSetup: string[];
  tips: string[];
}

export interface LaunderingBusiness {
  slug: string;
  id: string;
  name: string;
  districtSlug: string;
  districtName: string;
  price: number;
  dailyLimit: number;
  patchBadge?: string;
  summary: string;
  tips: string[];
}

export interface ShopInventoryRow {
  itemName: string;
  price: string;
  category: string;
  unlockRank?: string;
  note?: string;
  to?: string;
}

export interface ShopEntry {
  slug: string;
  name: string;
  districtSlug: string;
  districtName: string;
  hours: string;
  payment: PaymentMethod;
  owner: string;
  summary: string;
  tip: string;
  inventory: ShopInventoryRow[];
}

export interface SupplierEntry {
  slug: string;
  id: string;
  name: string;
  specialty: string;
  deadDropLocation: string;
  unlockCondition: string;
  summary: string;
  supplies: { name: string; price: string; note: string }[];
  tips: string[];
}

export interface DealerEntry {
  slug: string;
  id: string;
  name: string;
  districtSlug: string;
  districtName: string;
  unlockCost: string;
  baseLocation: string;
  cutPercent: number;
  recommendedCustomers: string[];
  keepAsVip: { name: string; reason: string }[];
  summary: string;
  tips: string[];
}

export interface EmployeeEntry {
  slug: string;
  name: string;
  hireCost: string;
  dailyWage: string;
  capacity: string;
  recruiter: string;
  summary: string;
  tasks: string[];
  tips: string[];
}

export interface SpecialCustomerGroup {
  slug: string;
  id: string;
  name: string;
  leader: string;
  meetingSpot: string;
  bulkVolume: string;
  preferredProducts: string[];
  preferredEffectsNote: string;
  consoleCommand: string;
  summary: string;
  strategy: string[];
}

export interface RankTier {
  id: string;
  order: number;
  name: string;
  tiers: string;
  xpRange: string;
  spendMultiplier: string;
  unlocks: string[];
}

export interface PatchRelease {
  version: string;
  date: string;
  title: string;
  highlights: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  category: string;
  readMinutes: number;
  summary: string;
  tldr: string[];
  sections: {
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
  }[];
  relatedLinks: { label: string; to: string }[];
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

export type MapCategory =
  | 'Properti'
  | 'Toko & Supplier'
  | 'Cuci Uang'
  | 'Zona Dealer'
  | 'Special Group'
  | 'Pin Kustom';

export interface MapLocation {
  id: string;
  name: string;
  cat: MapCategory;
  district: string;
  x: number;
  y: number;
  price: string;
  shortCode: string;
  desc: string;
  tip: string;
  atlasTo?: string;
  isCustom?: boolean;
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
  specialVisited: Record<string, boolean>;
  lateNightDone: boolean;
}

export interface FactoryPlan {
  propertyId:
    | 'sweatshop'
    | 'stash-and-dash'
    | 'bungalow'
    | 'barn'
    | 'docks-warehouse'
    | 'hyland-manor';
  pots: number;
  bigSprinklers: number;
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
