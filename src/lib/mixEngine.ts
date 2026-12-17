import { EFFECTS } from '../data/effects';
import { INGREDIENT_MAP } from '../data/ingredients';
import type { BaseProduct, Ingredient } from '../types';

export interface MutationPreview {
  from: string;
  to: string;
  fromMult: number;
  toMult: number;
}

export interface TimelineStep {
  stepIndex: number;
  ingredientName: string;
  cost: number;
  mutations: MutationPreview[];
  addedBaseEffect: string | null;
  effectsAfter: string[];
  suggestedPriceAfter: number;
  priceDelta: number;
}

export interface MixSimulationResult {
  effects: string[];
  totalIngCost: number;
  totalMultiplier: number;
  suggestedPrice: number;
  timeline: TimelineStep[];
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
  const timeline: TimelineStep[] = [];

  const calcPrice = (effs: string[]) => {
    const mult = effs.reduce((s, e) => s + (EFFECTS[e]?.mult || 0), 0);
    return Math.round(baseProduct.basePrice * (1 + mult));
  };

  let prevPrice = calcPrice(effects);

  for (let stepIdx = 0; stepIdx < ingredientNames.length; stepIdx++) {
    const ing = INGREDIENT_MAP[ingredientNames[stepIdx]];
    if (!ing) continue;
    totalIngCost += ing.cost;
    const snapshot = [...effects];
    const nextEffects = [...effects];
    const mutations: MutationPreview[] = [];

    for (let i = 0; i < snapshot.length; i++) {
      const target = ing.reactions[snapshot[i]];
      if (target && !nextEffects.includes(target)) {
        nextEffects[i] = target;
        mutations.push({
          from: snapshot[i],
          to: target,
          fromMult: EFFECTS[snapshot[i]]?.mult || 0,
          toMult: EFFECTS[target]?.mult || 0,
        });
      }
    }

    let addedBaseEffect: string | null = null;
    if (nextEffects.length < 8 && !nextEffects.includes(ing.baseEffect)) {
      nextEffects.push(ing.baseEffect);
      addedBaseEffect = ing.baseEffect;
    }

    effects = nextEffects;
    const nextPrice = calcPrice(effects);
    timeline.push({
      stepIndex: stepIdx,
      ingredientName: ing.name,
      cost: ing.cost,
      mutations,
      addedBaseEffect,
      effectsAfter: [...effects],
      suggestedPriceAfter: nextPrice,
      priceDelta: nextPrice - prevPrice,
    });
    prevPrice = nextPrice;
  }

  const totalMultiplier = effects.reduce((sum, e) => sum + (EFFECTS[e]?.mult || 0), 0);
  const suggestedPrice = Math.round(baseProduct.basePrice * (1 + totalMultiplier));
  return { effects, totalIngCost, totalMultiplier, suggestedPrice, timeline };
}

export interface IngredientImpactPreview {
  mutations: MutationPreview[];
  priceDelta: number;
  netDelta: number;
  createsZonkOrDanger: boolean;
}

export function previewIngredientImpact(
  baseProduct: BaseProduct,
  currentEffects: string[],
  currentSuggestedPrice: number,
  ing: Ingredient
): IngredientImpactPreview {
  const next = [...currentEffects];
  const mutations: MutationPreview[] = [];
  for (let i = 0; i < currentEffects.length; i++) {
    const target = ing.reactions[currentEffects[i]];
    if (target && !next.includes(target)) {
      next[i] = target;
      mutations.push({
        from: currentEffects[i],
        to: target,
        fromMult: EFFECTS[currentEffects[i]]?.mult || 0,
        toMult: EFFECTS[target]?.mult || 0,
      });
    }
  }
  if (next.length < 8 && !next.includes(ing.baseEffect)) {
    next.push(ing.baseEffect);
  }
  const nextMult = next.reduce((s, e) => s + (EFFECTS[e]?.mult || 0), 0);
  const nextPrice = Math.round(baseProduct.basePrice * (1 + nextMult));
  const priceDelta = nextPrice - currentSuggestedPrice;
  const netDelta = priceDelta - ing.cost;
  const createsZonkOrDanger = mutations.some(
    (m) => (EFFECTS[m.to]?.mult || 0) === 0 || !!EFFECTS[m.to]?.danger
  );

  return { mutations, priceDelta, netDelta, createsZonkOrDanger };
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
  stacksNeeded: number;
}

export interface ShoppingPlan {
  items: ShoppingItem[];
  totalCost: number;
  totalItems: number;
  totalStacks: number;
  veeperTrips: number;
  playerBagTrips: number;
  deliveryVans: number;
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
