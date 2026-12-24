import { CAP, GLYPHS } from './metrics.ts'

/** Width-axis limits of the display face. */
export const MIN_WIDTH = 50
export const MAX_WIDTH = 150

export { CAP }

const FALLBACK = GLYPHS.H!

function glyph(ch: string) {
  return GLYPHS[ch] ?? FALLBACK
}

/** Ink width of a line in em at a given width-axis value, side bearings trimmed. */
export function inkWidth(text: string, width: number, tracking = 0) {
  const chars = [...text]
  if (!chars.length) return 0
  const t = (width - MIN_WIDTH) / (MAX_WIDTH - MIN_WIDTH)
  const at = (g: readonly number[], i: number) => g[i]! + (g[i + 1]! - g[i]!) * t
  let sum = 0
  for (const ch of chars) sum += at(glyph(ch), 0)
  sum -= at(glyph(chars[0]!), 2) + at(glyph(chars[chars.length - 1]!), 4)
  return sum / 1000 + tracking * (chars.length - 1)
}

/** Left side bearing in em, so the first letter's ink can sit exactly on the margin. */
export function leftBearing(text: string, width: number) {
  const g = glyph([...text][0] ?? 'H')
  const t = (width - MIN_WIDTH) / (MAX_WIDTH - MIN_WIDTH)
  return (g[2]! + (g[3]! - g[2]!) * t) / 1000
}

/**
 * Width-axis value that makes `text` exactly `target` em wide.
 * Advances are linear in the axis, so this is a division, not a search.
 */
export function fitWidth(text: string, target: number, tracking = 0) {
  const narrow = inkWidth(text, MIN_WIDTH, tracking)
  const wide = inkWidth(text, MAX_WIDTH, tracking)
  if (wide <= narrow) return 100
  const width = MIN_WIDTH + ((target - narrow) / (wide - narrow)) * (MAX_WIDTH - MIN_WIDTH)
  return Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, width))
}

export interface FittedLine {
  text: string
  /** Horizontal scale for engines painting the default cut at every width. */
  scale: number
  /** `wdth` value. */
  width: number
  /** Font size as a fraction of the block width. */
  size: number
  /** Margin that removes the first letter's side bearing, in em. */
  inset: number
}

/**
 * Set every line of a heading to the same measure, like plates in a stack.
 * One size for the block; a line that would have to go below `floor` on the
 * width axis pulls the size down, a line too short to reach the measure at the
 * widest setting simply stays short.
 */
export function fitStack(lines: readonly string[], options: { floor?: number, maxSize?: number, tracking?: number } = {}): FittedLine[] {
  const { floor = 58, maxSize = 1, tracking = 0 } = options
  // Localized totals can contain non-breaking thousands separators.
  const upper = lines.map(line => line.toLocaleUpperCase('sk').replace(/\s/g, ' '))
  const size = Math.min(maxSize, ...upper.map(line => 1 / inkWidth(line, floor, tracking)))
  return upper.map((text, i) => {
    const width = fitWidth(text, 1 / size, tracking)
    const scale = inkWidth(text, width, tracking) / (inkWidth(text, 100, tracking) || 1)
    return { text: lines[i]!, width: Math.round(width * 10) / 10, size, inset: -leftBearing(text, width), scale }
  })
}
