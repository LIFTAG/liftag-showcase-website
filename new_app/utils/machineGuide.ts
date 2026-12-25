import type { SiteLocale } from '../types/locale.ts'
import { abs } from '../content/machineGuide/abs.ts'
import { arms } from '../content/machineGuide/arms.ts'
import { back } from '../content/machineGuide/back.ts'
import { cardio } from '../content/machineGuide/cardio.ts'
import { chest } from '../content/machineGuide/chest.ts'
import { glutes } from '../content/machineGuide/glutes.ts'
import { legs } from '../content/machineGuide/legs.ts'
import { multi } from '../content/machineGuide/multi.ts'
import { shoulders } from '../content/machineGuide/shoulders.ts'
import { MACHINE_PARTS } from '../content/machineGuide/types.ts'
import type { MachineGroup, MachineGuideEntry, MachinePart, MachinePartGuide } from '../content/machineGuide/types.ts'

export { MACHINE_PARTS }
export type { MachineGroup, MachineGuideEntry, MachinePart, MachinePartGuide }

export const MACHINE_GUIDE_PATH = '/gym-machine-names'

export const MACHINE_PART_GUIDES: Record<MachinePart, MachinePartGuide> = {
  legs, glutes, back, chest, shoulders, arms, abs, cardio,
}

/** Every machine once, in page order. */
export const MACHINE_GUIDE: MachineGuideEntry[] = [
  ...MACHINE_PARTS.flatMap(part => MACHINE_PART_GUIDES[part].machines),
  ...multi,
]

export function isMachinePart(value: unknown): value is MachinePart {
  return typeof value === 'string' && (MACHINE_PARTS as readonly string[]).includes(value)
}

export function machinePartPath(part: MachinePart): string {
  return `${MACHINE_GUIDE_PATH}/${part}`
}

/** Where the full entry for a machine lives, or the overview for whole-body stations. */
export function machineEntryPath(machine: MachineGuideEntry): string {
  const [group] = machine.groups
  return group === 'multi' ? `${MACHINE_GUIDE_PATH}#${machine.slug}` : `${machinePartPath(group)}#${machine.slug}`
}

export function machineGuideEntry(slug: string): MachineGuideEntry | undefined {
  return MACHINE_GUIDE.find(machine => machine.slug === slug)
}

/** Machines explained in full on another page that a reader of this one also looks for. */
export function alsoOnPart(part: MachinePart): MachineGuideEntry[] {
  return MACHINE_GUIDE.filter(machine => machine.groups[0] !== part && machine.groups.includes(part))
}

export function machinePhoto(slug: string, width: 480 | 960 = 960): string {
  return `/assets/gym-machines/${slug}-${width}.webp`
}

export function machinePhotoSrcset(slug: string): string {
  return `${machinePhoto(slug, 480)} 480w, ${machinePhoto(slug, 960)} 960w`
}

export function machineAlt(machine: MachineGuideEntry, locale: SiteLocale): string {
  const [alias] = machine.alsoCalled[locale]
  return alias ? `${machine.name[locale]} (${alias})` : machine.name[locale]
}
