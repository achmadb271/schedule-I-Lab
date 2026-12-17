import { EFFECTS } from '../data/effects';
import { INGREDIENTS } from '../data/ingredients';
import type { BaseProduct } from '../types';
import { simulateMix } from './mixEngine';

export interface SolverResult {
  ingredients: string[];
  effects: string[];
  suggestedPrice: number;
  ingCost: number;
  netProfit: number;
  matchedTargets: string[];
  totalMultiplier: number;
}

interface SearchNode {
  effects: string[];
  ingredients: string[];
  ingCost: number;
  score: number;
}

function stepEffects(currentEffects: string[], ingIdx: number): string[] {
  const ing = INGREDIENTS[ingIdx];
  const next = [...currentEffects];
  for (let i = 0; i < currentEffects.length; i++) {
    const target = ing.reactions[currentEffects[i]];
    if (target && !next.includes(target)) {
      next[i] = target;
    }
  }
  if (next.length < 8 && !next.includes(ing.baseEffect)) {
    next.push(ing.baseEffect);
  }
  return next;
}

function getEffectsKey(effects: string[]): string {
  return [...effects].sort().join('|');
}

/**
 * Beam-search optimizer to find highest net-profit recipes for a base product
 * within `maxSteps` ingredients (1..6). Runs in <25ms in browser!
 */
export function solveMaxProfit(
  base: BaseProduct,
  maxSteps: number,
  avoidDanger = true,
  limit = 6
): SolverResult[] {
  const steps = Math.max(1, Math.min(6, maxSteps));
  const initialEffects = base.initialEffect ? [base.initialEffect] : [];

  let frontier: SearchNode[] = [
    { effects: initialEffects, ingredients: [], ingCost: 0, score: 0 },
  ];

  const allCandidates: SolverResult[] = [];
  const beamWidth = steps <= 3 ? 280 : 180;

  for (let depth = 1; depth <= steps; depth++) {
    const nextMap = new Map<string, SearchNode>();

    for (const node of frontier) {
      for (let i = 0; i < INGREDIENTS.length; i++) {
        const ing = INGREDIENTS[i];
        const nextEff = stepEffects(node.effects, i);
        if (avoidDanger && (nextEff.includes('Explosive') || nextEff.includes('Lethal'))) {
          continue;
        }
        const ingCost = node.ingCost + ing.cost;
        const mult = nextEff.reduce((s, e) => s + (EFFECTS[e]?.mult || 0), 0);
        const suggestedPrice = Math.round(base.basePrice * (1 + mult));
        const netProfit = suggestedPrice - base.defaultProdCost - ingCost;

        const key = getEffectsKey(nextEff);
        const existing = nextMap.get(key);
        if (!existing || netProfit > existing.score) {
          nextMap.set(key, {
            effects: nextEff,
            ingredients: [...node.ingredients, ing.name],
            ingCost,
            score: netProfit,
          });
        }
      }
    }

    const sorted = Array.from(nextMap.values()).sort((a, b) => b.score - a.score);
    frontier = sorted.slice(0, beamWidth);

    if (depth === steps) {
      for (const n of sorted.slice(0, limit * 2)) {
        const sim = simulateMix(base, n.ingredients);
        allCandidates.push({
          ingredients: n.ingredients,
          effects: sim.effects,
          suggestedPrice: sim.suggestedPrice,
          ingCost: sim.totalIngCost,
          netProfit: sim.suggestedPrice - base.defaultProdCost - sim.totalIngCost,
          matchedTargets: [],
          totalMultiplier: sim.totalMultiplier,
        });
      }
    }
  }

  return allCandidates
    .sort((a, b) => b.netProfit - a.netProfit)
    .slice(0, limit);
}

/**
 * Target-effect solver: finds shortest/highest-profit ingredient chains
 * that achieve as many of `targetEffects` as possible (ideal for NPC favorites or custom utility mixes!).
 */
export function solveTargetEffects(
  base: BaseProduct,
  targetEffects: string[],
  maxSteps = 4,
  limit = 6
): SolverResult[] {
  const targets = Array.from(new Set(targetEffects)).filter((t) => !!EFFECTS[t]);
  if (targets.length === 0) return [];

  const steps = Math.max(1, Math.min(5, maxSteps));
  const initialEffects = base.initialEffect ? [base.initialEffect] : [];

  // Build reverse 1-step reachability hints to guide beam scoring
  const oneStepPredecessors = new Set<string>();
  for (const ing of INGREDIENTS) {
    for (const [from, to] of Object.entries(ing.reactions)) {
      if (targets.includes(to)) oneStepPredecessors.add(from);
    }
  }

  let frontier: SearchNode[] = [
    { effects: initialEffects, ingredients: [], ingCost: 0, score: 0 },
  ];

  const found = new Map<string, SolverResult>();
  const beamWidth = 320;

  for (let depth = 1; depth <= steps; depth++) {
    const nextMap = new Map<string, SearchNode>();

    for (const node of frontier) {
      for (let i = 0; i < INGREDIENTS.length; i++) {
        const ing = INGREDIENTS[i];
        const nextEff = stepEffects(node.effects, i);
        const ingCost = node.ingCost + ing.cost;

        const matched = targets.filter((t) => nextEff.includes(t));
        const nearHits = nextEff.filter((e) => oneStepPredecessors.has(e)).length;
        const mult = nextEff.reduce((s, e) => s + (EFFECTS[e]?.mult || 0), 0);
        const suggestedPrice = Math.round(base.basePrice * (1 + mult));
        const netProfit = suggestedPrice - base.defaultProdCost - ingCost;

        // Prioritize hitting targets, then near-hits for intermediate depths, then net profit
        const heuristic = matched.length * 10000 + nearHits * 250 + netProfit - depth * 15;
        const key = getEffectsKey(nextEff);
        const existing = nextMap.get(key);
        if (!existing || heuristic > existing.score) {
          nextMap.set(key, {
            effects: nextEff,
            ingredients: [...node.ingredients, ing.name],
            ingCost,
            score: heuristic,
          });
        }

        if (matched.length > 0) {
          const resultKey = `${matched.sort().join(',')}|${nextEff.length}|${depth}`;
          const prev = found.get(resultKey);
          if (!prev || netProfit > prev.netProfit) {
            found.set(resultKey, {
              ingredients: [...node.ingredients, ing.name],
              effects: nextEff,
              suggestedPrice,
              ingCost,
              netProfit,
              matchedTargets: matched,
              totalMultiplier: mult,
            });
          }
        }
      }
    }

    frontier = Array.from(nextMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, beamWidth);
  }

  return Array.from(found.values())
    .sort((a, b) => {
      if (b.matchedTargets.length !== a.matchedTargets.length) {
        return b.matchedTargets.length - a.matchedTargets.length;
      }
      if (a.ingredients.length !== b.ingredients.length) {
        return a.ingredients.length - b.ingredients.length;
      }
      return b.netProfit - a.netProfit;
    })
    .slice(0, limit);
}
