/** Test-only proposal. Do not import production statistics or use in the panel. */
import { expect } from '@playwright/test';

export type AcceptanceSurface = 'browser' | 'unit' | 'kit' | 'cli';
export interface IntegerPlan { readonly trials: number; readonly minimumWins: number; readonly maximumWins: number }
export interface ObservedBatch { completed: number; errors: number; wins: number; success: number; low: number; high: number }

export function referencePlan(ref: string, surface: AcceptanceSurface): IntegerPlan {
  if (ref === 'A8') {
    const trials = surface === 'unit' ? 800 : 600;
    return { trials, minimumWins: surface === 'unit' ? 136 : 93, maximumWins: trials };
  }
  // Preserve the existing unit (>0.95) and kit (>=0.97) gates exactly by
  // integer count. Browser containment at p=1 required all 200 successes.
  // A4 keeps those same gates, justified by its >=1-2^-128 lower bound.
  return { trials: 200, minimumWins: surface === 'unit' ? 191 : surface === 'kit' ? 194 : 200, maximumWins: 200 };
}

export function zeroControlPlan(ref: string, surface: AcceptanceSurface): IntegerPlan {
  return { trials: surface === 'kit' && ref === 'A8' ? 600 : 200, minimumWins: 0, maximumWins: 0 };
}

export function independentWilson(wins: number, trials: number): readonly [number, number] {
  const z = 1.959963984540054;
  const estimate = wins / trials;
  const scale = 1 + z * z / trials;
  const middle = (estimate + z * z / (2 * trials)) / scale;
  const radius = z * Math.sqrt(estimate * (1 - estimate) / trials + z * z / (4 * trials * trials)) / scale;
  return [Math.max(0, middle - radius), Math.min(1, middle + radius)];
}

export function assertObservedBatch(batch: ObservedBatch, plan: IntegerPlan, label: string): void {
  expect(batch.completed, `${label}: completed trials`).toBe(plan.trials);
  expect(batch.errors, `${label}: actual errors`).toBe(0);
  expect(Number.isInteger(batch.wins), `${label}: integer wins`).toBe(true);
  expect(batch.wins, `${label}: physical lower count`).toBeGreaterThanOrEqual(0);
  expect(batch.wins, `${label}: physical upper count`).toBeLessThanOrEqual(plan.trials);
  expect(batch.success, `${label}: success from this run`).toBeCloseTo(batch.wins / plan.trials, 12);
  const [low, high] = independentWilson(batch.wins, plan.trials);
  expect(batch.low, `${label}: independent Wilson lower endpoint`).toBeCloseTo(low, 12);
  expect(batch.high, `${label}: independent Wilson upper endpoint`).toBeCloseTo(high, 12);
  expect(batch.wins, `${label}: predeclared minimum`).toBeGreaterThanOrEqual(plan.minimumWins);
  expect(batch.wins, `${label}: predeclared maximum`).toBeLessThanOrEqual(plan.maximumWins);
}
