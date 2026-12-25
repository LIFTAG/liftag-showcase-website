import type { LocalizedText } from '../../types/training.ts'

export interface ToolSummary {
  path: string
  name: LocalizedText
  body: LocalizedText
}

export const TOOLS_PATH = '/tools'

/** Cards on `/tools`, most useful to a new lifter first. */
export const TOOLS: readonly ToolSummary[] = [
  {
    path: '/tools/workout-plan-generator',
    name: { en: 'Workout plan generator', sk: 'Generátor tréningového plánu' },
    body: {
      en: 'Answer six questions and get a weekly plan with sets, reps and rest that you can print or share.',
      sk: 'Odpovedz na šesť otázok a dostaneš týždenný plán so sériami, opakovaniami a prestávkami. Môžeš ho vytlačiť alebo poslať.',
    },
  },
  {
    path: '/tools/starting-weight-calculator',
    name: { en: 'Starting weight calculator', sk: 'Kalkulačka začiatočnej váhy' },
    body: {
      en: 'A first weight to try on 20 machine, dumbbell and barbell exercises, based on your body weight.',
      sk: 'Prvá váha na vyskúšanie pre 20 cvikov na strojoch, s jednoručkami a s veľkou činkou podľa tvojej hmotnosti.',
    },
  },
  {
    path: '/tools/workout-log-template',
    name: { en: 'Workout log template', sk: 'Tréningový denník na stiahnutie' },
    body: {
      en: 'A printable PDF and a spreadsheet for sets, reps and weight. No sign-up.',
      sk: 'PDF na vytlačenie a tabuľka na série, opakovania a váhy. Bez registrácie.',
    },
  },
  {
    path: '/tools/plate-calculator',
    name: { en: 'Plate calculator', sk: 'Kalkulačka kotúčov' },
    body: {
      en: 'Which plates go on each side of the bar, in kg or lb, plus the warm-up sets on the way up.',
      sk: 'Ktoré kotúče dať na každú stranu osi, v kg aj lb, a k tomu rozcvičovacie série.',
    },
  },
  {
    path: '/tools/1rm-calculator',
    name: { en: 'One-rep max calculator', sk: 'Kalkulačka 1RM' },
    body: {
      en: 'Estimate your one-rep max from a hard set, compare formulas and get training percentages.',
      sk: 'Odhadni svoje maximum podľa ťažkej série, porovnaj vzorce a zisti tréningové percentá.',
    },
  },
]
