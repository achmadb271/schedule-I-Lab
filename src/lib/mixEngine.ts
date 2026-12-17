import { EFFECTS } from '../data/effects';
import { INGREDIENT_MAP } from '../data/ingredients';
import type { BaseProduct, Ingredient } from '../types';

export interface MixSimulationResult {
  effects: string[];
  totalIngCost: number;
  totalMultiplier: number;
  suggestedPrice: number;
}

export interface MutationPreview {
  from: string;
  to: string;
}

export function fmtMoney(val: number, showSign = false): string {
  const rounded = Math.round(val * 100) / 100;
  const str = Number.isInteger(rounded)
    ? Math.abs(rounded).toString()
    : Math.abs(rounded).toFixed(2).replace(/\.00$/, '');
  if (rounded < 0) return `-$${str}`;
  return showSign ? `+$${str}` : `$${str}`;
}

export function simulateMix(baseProduct: BaseProduct, ingredientNames: string[]): MixSimulationResult {
  let effects: string[] = baseProduct.initialEffect ? [baseProduct.initialEffect] : [];
  let totalIngCost = 0;

  for (let stepIdx = 0; stepIdx < ingredientNames.length; stepIdx++) {
    const ing = INGREDIENT_MAP[ingredientNames[stepIdx]];
    if (!ing) continue;
    totalIngCost += ing.cost;
    const snapshot = [...effects];
    const nextEffects = [...effects];
    for (let i = 0; i < snapshot.length; i++) {
      const target = ing.reactions[snapshot[i]];
      if (target && !nextEffects.includes(target)) {
        nextEffects[i] = target;
      }
    }
    if (nextEffects.length < 8 && !nextEffects.includes(ing.baseEffect)) {
      nextEffects.push(ing.baseEffect);
    }
    effects = nextEffects;
  }

  const totalMultiplier = effects.reduce((sum, e) => sum + (EFFECTS[e]?.mult || 0), 0);
  const suggestedPrice = Math.round(baseProduct.basePrice * (1 + totalMultiplier));
  return { effects, totalIngCost, totalMultiplier, suggestedPrice };
}

export function previewMutations(currentEffects: string[], ing: Ingredient): MutationPreview[] {
  const temp = [...currentEffects];
  const muts: MutationPreview[] = [];
  for (let i = 0; i < currentEffects.length; i++) {
    const target = ing.reactions[currentEffects[i]];
    if (target && !temp.includes(target)) {
      temp[i] = target;
      muts.push({ from: currentEffects[i], to: target });
    }
  }
  return muts;
}

export interface ProfitBreakdown {
  qty: number;
  baseRev: number;
  suggestedRev: number;
  effectAdd: number;
  costProd: number;
  costIng: number;
  costPack: number;
  totalModal: number;
  profitStd: number;
  marginPct: number;
  mult: number;
  hpUnitPrice: number;
  hpRev: number;
  markupAdd: number;
  curfewAddIfOn: number;
  curfewAdd: number;
  totalFinalRev: number;
  finalProfit: number;
  profitNoCurfew: number;
  profitWithCurfew: number;
}

export function calculateProfitBreakdown(params: {
  base: BaseProduct;
  sim: MixSimulationResult;
  mode: 'unit' | 'batch';
  prodCostUnit: number;
  packagingCost: number;
  markupMult: number;
  curfewOn: boolean;
}): ProfitBreakdown {
  const { base, sim, mode, prodCostUnit, packagingCost, markupMult, curfewOn } = params;
  const qty = mode === 'batch' ? base.batchSize : 1;

  const baseRev = base.basePrice * qty;
  const suggestedRev = sim.suggestedPrice * qty;
  const effectAdd = suggestedRev - baseRev;

  const costProd = prodCostUnit * qty;
  const costIng = sim.totalIngCost * qty;
  const costPack = packagingCost * qty;
  const totalModal = costProd + costIng + costPack;
  const profitStd = suggestedRev - totalModal;
  const marginPct = totalModal > 0 ? Math.round((profitStd / totalModal) * 100) : 0;

  const mult = markupMult / 100;
  const hpUnitPrice = Math.round(sim.suggestedPrice * mult);
  const hpRev = hpUnitPrice * qty;
  const markupAdd = hpRev - suggestedRev;
  const curfewAddIfOn = Math.round(hpUnitPrice * 0.2) * qty;
  const curfewAdd = curfewOn ? curfewAddIfOn : 0;
  const totalFinalRev = hpRev + curfewAdd;
  const finalProfit = totalFinalRev - totalModal;
  const profitNoCurfew = hpRev - totalModal;
  const profitWithCurfew = hpRev + curfewAddIfOn - totalModal;

  return {
    qty,
    baseRev,
    suggestedRev,
    effectAdd,
    costProd,
    costIng,
    costPack,
    totalModal,
    profitStd,
    marginPct,
    mult,
    hpUnitPrice,
    hpRev,
    markupAdd,
    curfewAddIfOn,
    curfewAdd,
    totalFinalRev,
    finalProfit,
    profitNoCurfew,
    profitWithCurfew,
  };
}

export interface ShoppingItem {
  name: string;
  slug: string;
  icon: string;
  unitCost: number;
  countPerUnit: number;
  totalQty: number;
  totalCost: number;
  stacksNeeded: number; // 1 stack = 20 pcs in Schedule I
}

export interface ShoppingPlan {
  items: ShoppingItem[];
  totalCost: number;
  totalItems: number;
  totalStacks: number;
  veeperTrips: number; // 16 slots per Veeper van
  playerBagTrips: number; // 8 hotbar slots
  deliveryVans: number; // 16 slots per delivery
}

export function calculateShoppingList(ingredientNames: string[], targetUnits: number): ShoppingPlan {
  const counts: Record<string, number> = {};
  for (const name of ingredientNames) {
    counts[name] = (counts[name] || 0) + 1;
  }

  const items: ShoppingItem[] = Object.entries(counts).map(([name, countPerUnit]) => {
    const ing = INGREDIENT_MAP[name];
    const totalQty = countPerUnit * targetUnits;
    const unitCost = ing?.cost || 0;
    return {
      name,
      slug: ing?.slug || name.toLowerCase(),
      icon: ing?.icon || '🧪',
      unitCost,
      countPerUnit,
      totalQty,
      totalCost: totalQty * unitCost,
      stacksNeeded: Math.ceil(totalQty / 20),
    };
  });

  const totalCost = items.reduce((s, i) => s + i.totalCost, 0);
  const totalItems = items.reduce((s, i) => s + i.totalQty, 0);
  const totalStacks = items.reduce((s, i) => s + i.stacksNeeded, 0);

  return {
    items,
    totalCost,
    totalItems,
    totalStacks,
    veeperTrips: Math.ceil(totalStacks / 16),
    playerBagTrips: Math.ceil(totalStacks / 8),
    deliveryVans: Math.ceil(totalStacks / 16),
  };
}
