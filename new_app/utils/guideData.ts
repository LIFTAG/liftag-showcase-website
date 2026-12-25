import { en as journalEn, sk as journalSk } from '../content/journal/index.ts'
import { en as guidesEn, sk as guidesSk } from '../i18n/messages/guides.ts'
import { machineGuideMain } from '../content/machineGuide/main.ts'
import { multi } from '../content/machineGuide/multi.ts'
import { TOOLS, TOOLS_PATH } from '../content/tools/index.ts'
import type { SiteLocale } from '../types/locale.ts'
import { localize } from './localize.ts'
import {
  alsoOnPart, isMachinePart, machineAlt, machineEntryPath, machineGuideEntry, MACHINE_GUIDE, MACHINE_GUIDE_PATH, MACHINE_PART_GUIDES, MACHINE_PARTS,
  machinePartPath, machinePhoto, machinePhotoSrcset, type MachineGuideEntry, type MachinePart,
} from './machineGuide.ts'
import { exercisePhoto, slotView } from './slotView.ts'
import { WORKOUT_PLANS, WORKOUT_PLANS_PATH, workoutPlan, workoutPlanPath } from './workoutPlans.ts'

/**
 * Everything the plan and machine pages show, in one language. Pages import
 * this module inside `useAsyncData`, so the full bilingual library stays out of
 * the browser bundle and only the rendered page's data is sent.
 */

export interface GuideCard {
  path: string
  title: string
  body: string
}

export function guideCard(path: string, locale: SiteLocale): GuideCard {
  if (path === WORKOUT_PLANS_PATH) {
    const { plans } = (locale === 'sk' ? guidesSk : guidesEn).guides
    return { path, title: plans.h1, body: plans.description }
  }
  if (path === MACHINE_GUIDE_PATH) {
    return { path, title: machineGuideMain.h1[locale], body: machineGuideMain.description[locale] }
  }
  if (path.startsWith(`${MACHINE_GUIDE_PATH}/`)) {
    const part = path.slice(MACHINE_GUIDE_PATH.length + 1)
    if (isMachinePart(part)) {
      const { page } = MACHINE_PART_GUIDES[part]
      return { path, title: page.label[locale], body: page.description[locale] }
    }
  }
  const plan = path.startsWith(`${WORKOUT_PLANS_PATH}/`) ? workoutPlan(path.slice(WORKOUT_PLANS_PATH.length + 1)) : undefined
  if (plan) return { path, title: plan.name[locale], body: plan.summary[locale] }
  const tool = TOOLS.find(item => item.path === path)
  if (tool) return { path, title: tool.name[locale], body: tool.body[locale] }
  const article = (locale === 'sk' ? journalSk : journalEn).find(item => item.href === path)
  if (article) return { path, title: article.title, body: article.body }
  throw new Error(`No card for ${path}`)
}

/** Title and line for the share image of a known page, or null for anything else. */
export function guideOgCard(path: string, locale: SiteLocale): { section: string, title: string, note: string } | null {
  const { machines, plans, toolsHub } = (locale === 'sk' ? guidesSk : guidesEn).guides
  if (path === TOOLS_PATH) return { section: toolsHub.crumb, title: toolsHub.h1, note: 'liftag.fit' }
  if (path === WORKOUT_PLANS_PATH) return { section: plans.crumb, title: plans.h1, note: 'liftag.fit' }
  if (path === MACHINE_GUIDE_PATH) return { section: machines.crumb, title: machineGuideMain.h1[locale], note: machines.count.replace('{count}', String(MACHINE_GUIDE.length)) }
  const part = MACHINE_PARTS.find(item => machinePartPath(item) === path)
  if (part) return { section: machines.crumb, title: MACHINE_PART_GUIDES[part].page.h1[locale], note: 'liftag.fit' }
  const plan = WORKOUT_PLANS.find(item => workoutPlanPath(item.slug) === path)
  if (plan) return { section: plans.crumb, title: plan.h1[locale], note: plan.equipment[locale] }
  const tool = TOOLS.find(item => item.path === path)
  return tool ? { section: toolsHub.crumb, title: tool.name[locale], note: 'liftag.fit' } : null
}

function machineView(machine: MachineGuideEntry, locale: SiteLocale) {
  return {
    ...localize({ slug: machine.slug, name: machine.name, alsoCalled: machine.alsoCalled, muscles: machine.muscles, spot: machine.spot, setup: machine.setup, mistake: machine.mistake }, locale),
    firstMonth: machine.firstMonth,
    alt: machineAlt(machine, locale),
    photo: machinePhoto(machine.slug),
    srcset: machinePhotoSrcset(machine.slug),
    entryPath: machineEntryPath(machine),
    machinePath: `/machines/${machine.slug}`,
    exercisePath: `/exercises/${machine.exercise}`,
  }
}
export type MachineView = ReturnType<typeof machineView>

/** Setup notes for `/machines/<slug>`, or null for a catalog machine without a written guide. */
export function machineDetailData(slug: string, locale: SiteLocale) {
  const machine = machineGuideEntry(slug)
  if (!machine) return null
  const { alsoCalled, muscles, spot, setup, mistake, entryPath } = machineView(machine, locale)
  const [group] = machine.groups
  return {
    alsoCalled, muscles, spot, setup, mistake,
    partPath: entryPath,
    partLabel: group === 'multi' ? machineGuideMain.h1[locale] : MACHINE_PART_GUIDES[group].page.label[locale],
  }
}
export type MachineDetailGuide = NonNullable<ReturnType<typeof machineDetailData>>

function machineCard(machine: MachineGuideEntry, locale: SiteLocale) {
  const { slug, name, alsoCalled, muscles, alt, photo, srcset, entryPath, firstMonth } = machineView(machine, locale)
  return { slug, name, alsoCalled, muscles, alt, photo, srcset, entryPath, firstMonth }
}
export type MachineCard = ReturnType<typeof machineCard>

const partLink = (part: MachinePart, locale: SiteLocale) => ({
  part, path: machinePartPath(part), label: MACHINE_PART_GUIDES[part].page.label[locale],
})

export function machineMainData(locale: SiteLocale) {
  return {
    ...localize(machineGuideMain, locale),
    count: MACHINE_GUIDE.length,
    parts: MACHINE_PARTS.map(part => ({
      ...partLink(part, locale),
      machines: MACHINE_PART_GUIDES[part].machines.map(machine => machineCard(machine, locale)),
    })),
    multi: multi.map(machine => machineView(machine, locale)),
    related: ['/workout-plans/full-body-machine-workout', '/journal/how-to-use-gym-machines', '/journal/app-that-shows-how-to-use-gym-machines', '/tools/starting-weight-calculator'].map(path => guideCard(path, locale)),
  }
}

export function machinePartData(part: unknown, locale: SiteLocale) {
  if (!isMachinePart(part)) return null
  const guide = MACHINE_PART_GUIDES[part]
  const { starter, ...page } = guide.page
  return {
    ...localize(page, locale),
    starter: { title: starter.title[locale], lead: starter.lead[locale], items: starter.items.map(item => slotView(item, locale)) },
    machines: guide.machines.map(machine => machineView(machine, locale)),
    also: alsoOnPart(part).map(machine => machineCard(machine, locale)),
    siblings: MACHINE_PARTS.filter(other => other !== part).map(other => partLink(other, locale)),
    related: [MACHINE_GUIDE_PATH, '/workout-plans/full-body-machine-workout', '/workout-plans/beginner-gym-workout-plan', '/tools/starting-weight-calculator'].map(path => guideCard(path, locale)),
  }
}

export function planPageData(slug: unknown, locale: SiteLocale) {
  const plan = workoutPlan(slug)
  if (!plan) return null
  const { days, related, ...rest } = plan
  return {
    ...localize(rest, locale),
    path: workoutPlanPath(plan.slug),
    days: days.map(day => ({
      id: day.id, name: day.name[locale], focus: day.focus[locale], note: day.note?.[locale] ?? '',
      slots: day.slots.map(slot => slotView(slot, locale)),
    })),
    related: related.map(path => guideCard(path, locale)),
  }
}
export type PlanPageData = NonNullable<ReturnType<typeof planPageData>>

export function planIndexData(locale: SiteLocale) {
  return WORKOUT_PLANS.map(plan => ({
    ...localize({ slug: plan.slug, name: plan.name, summary: plan.summary, equipment: plan.equipment }, locale),
    path: workoutPlanPath(plan.slug),
    level: plan.level, daysPerWeek: plan.daysPerWeek, weeks: plan.weeks, minutes: plan.minutes,
    photo: exercisePhoto(plan.days[0]!.slots[0]!.exercise),
  }))
}
export type PlanCard = ReturnType<typeof planIndexData>[number]
