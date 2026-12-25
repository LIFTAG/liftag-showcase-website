import type { WeightUnit } from './oneRepMax.ts'

export const PLATES: Record<WeightUnit, readonly number[]> = {
  kg: [25, 20, 15, 10, 5, 2.5, 1.25],
  lb: [45, 35, 25, 10, 5, 2.5],
}

export const BARS: Record<WeightUnit, readonly number[]> = {
  kg: [20, 15, 10],
  lb: [45, 35, 25],
}

export const MAX_TARGET: Record<WeightUnit, number> = { kg: 500, lb: 1100 }

export interface PlateLoad {
  /** Plates for one side, heaviest first. */
  perSide: number[]
  /** What the loaded bar weighs. */
  total: number
  /** False when the target cannot be made with these plates. */
  exact: boolean
}

const clean = (value: number) => Math.round(value * 1000) / 1000

/** Every plate is a multiple of a quarter, so whole quarters keep the sums exact. */
const QUARTERS = 4

/**
 * For each weight on one side, in quarters, the largest plate of the shortest
 * way to build it; 0 when these plates cannot make it. Taking the biggest plate
 * that fits is not enough once sizes are missing: with 25, 20, 15 and 10 kg,
 * 30 kg is 20 + 10, not 25 and a gap.
 */
function firstPlates(limit: number, plates: readonly number[]): number[] {
  const sizes = plates.map(plate => Math.round(plate * QUARTERS)).sort((a, b) => b - a)
  const count = [0]
  const first = [0]
  for (let weight = 1; weight <= limit; weight++) {
    count[weight] = Infinity
    first[weight] = 0
    for (const size of sizes) {
      const next = size <= weight ? count[weight - size]! + 1 : Infinity
      if (next < count[weight]!) {
        count[weight] = next
        first[weight] = size
      }
    }
  }
  return first
}

/** Heaviest load at or below the target, with as few plates as possible. */
export function loadBar(target: number, bar: number, plates: readonly number[]): PlateLoad {
  const limit = Math.max(0, Math.floor((target - bar) / 2 * QUARTERS + 1e-6))
  const first = firstPlates(limit, plates)
  let left = limit
  while (left > 0 && !first[left]) left--
  const total = clean(bar + 2 * left / QUARTERS)
  const perSide: number[] = []
  for (; left > 0; left -= first[left]!) perSide.push(first[left]! / QUARTERS)
  return { perSide, total, exact: Math.abs(total - target) < 1e-6 }
}

/** The next load up when the target falls between two loadable weights. */
export function nextLoadAbove(target: number, bar: number, plates: readonly number[]): number | null {
  if (!plates.length) return null
  if (target <= bar) return bar
  const from = Math.ceil((target - bar) / 2 * QUARTERS - 1e-6)
  // One more of the smallest plate always gets past the target.
  const limit = from + Math.round(Math.min(...plates) * QUARTERS)
  const first = firstPlates(limit, plates)
  for (let weight = from; weight <= limit; weight++) {
    if (first[weight]) return clean(bar + 2 * weight / QUARTERS)
  }
  return null
}

export interface WarmUpSet {
  /** Share of the working weight; null for the empty bar. */
  percent: number | null
  reps: number
  load: PlateLoad
}

const RAMP = [
  { percent: 50, reps: 5 },
  { percent: 70, reps: 3 },
  { percent: 85, reps: 2 },
] as const

/**
 * Empty bar, then up to three short sets that climb towards the work weight.
 * Steps that would repeat the previous load are dropped, so light work weights
 * get a short warm-up. A common coaching ramp, not a tested protocol.
 */
export function warmUpSets(work: number, bar: number, plates: readonly number[]): WarmUpSet[] {
  if (work <= bar) return []
  const sets: WarmUpSet[] = [{ percent: null, reps: 10, load: { perSide: [], total: bar, exact: true } }]
  for (const { percent, reps } of RAMP) {
    const load = loadBar(work * percent / 100, bar, plates)
    if (load.total <= sets[sets.length - 1]!.load.total || load.total >= work) continue
    sets.push({ percent, reps, load })
  }
  return sets
}
