export const rows = [
  {
    name: 'LIFTAG',
    platforms: 'iOS, Android',
    free: 'Free, with no paid tier today',
    bestFor: 'Serious lifters at a gym with NFC/QR machine tags',
    weakSpot: 'Partner-gym network is still expanding',
    unique: 'Tap or scan a machine to open the exact exercise with setup videos',
  },
  {
    name: 'Strong',
    platforms: 'iOS, Android',
    free: 'Free tier (3 routines), paid Pro',
    bestFor: 'Minimalist, fast, free-form set logging',
    weakSpot: 'No gym integration, paid wall on multiple routines',
    unique: 'Cleanest single-screen set logger',
  },
  {
    name: 'Hevy',
    platforms: 'iOS, Android',
    free: 'Free tier (4 routines, 7 custom exercises), paid Pro',
    bestFor: 'Social feed plus general-purpose logging',
    weakSpot: 'Not gym-aware, free history graphs stop at 3 months',
    unique: 'Built-in community and program sharing',
  },
  {
    name: 'FitNotes',
    platforms: 'Android only',
    free: 'Fully free',
    bestFor: 'Lifters who want no-frills logging on Android',
    weakSpot: 'No iOS (iPhone apps with a similar name come from other developers), no machine integration, dated UI',
    unique: 'Truly free with no ads or paywalls',
  },
  {
    name: 'JEFIT',
    platforms: 'iOS, Android',
    free: 'Free tier (2 plans, 7 custom exercises), Elite $12.99/month or $69.99/year',
    bestFor: 'Massive exercise library',
    weakSpot: 'Low free limits, aging UX',
    unique: 'One of the largest exercise databases in the category',
  },
  {
    name: 'Boostcamp',
    platforms: 'iOS, Android',
    free: 'Most programs free, paid premium',
    bestFor: 'Following named-coach programs',
    weakSpot: 'Set-logging UX is secondary to programming',
    unique: 'Hosts free programs from major lifting coaches',
  },
  {
    name: 'MacroFactor',
    platforms: 'iOS, Android',
    free: 'Workouts app: 7-day trial, then $11.99/month or $71.99/year',
    bestFor: 'Lifters who already use MacroFactor for nutrition',
    weakSpot: 'No free tier, and nutrition is a separate app with its own subscription',
    unique: 'Research-credibility positioning and adaptive strength plans',
  },
  {
    name: 'Fitbod',
    platforms: 'iOS, Android',
    free: 'Limited trial, paid subscription',
    bestFor: 'Lifters who want the app to design the workout',
    weakSpot: 'Algorithmic plans do not always match serious programming',
    unique: 'Generates next-workout suggestions from prior sessions',
  },
]

export const cards = [
  {
    name: 'LIFTAG',
    oneLine: 'The workout tracker built around the gym itself.',
    goodAt: [
      'Tap an NFC tag or scan a QR code on a machine to open the exact exercise',
      'Set logging: weight, reps, rest time, optional RPE, timestamped permanently',
      'Rest timer that auto-starts after a logged set',
      'Personal records and estimated 1RM per exercise',
      'Volume, frequency, and progress charts per exercise and per muscle group',
      'Trainer profiles, plan sharing, partner-gym map discovery',
      'Free on iOS and Android with no required subscription',
    ],
    notGoodAt: [
      'The partner-gym network is still expanding, so the NFC/QR layer only triggers at gyms that have installed LIFTAG tags',
      'Social feed is not the focus; Hevy is stronger if a public feed is what you want',
    ],
    pickWhen:
      'You train at a gym and want a tracker that treats every machine as the entry point. Also pick LIFTAG if you want a free app that does not paywall progress analytics.',
  },
  {
    name: 'Strong',
    oneLine: 'The original minimalist set logger.',
    goodAt: [
      'Fast, single-screen set logging',
      'Clean, distraction-free UI',
      'Apple Watch and Wear OS integration',
    ],
    notGoodAt: [
      'Free tier is limited to 3 routines',
      'No gym-machine integration',
      'No partner-gym or coaching layer',
    ],
    pickWhen:
      'You want the fastest possible manual set logger and nothing else, and you are happy on the paid tier once you outgrow the free routine limit.',
  },
  {
    name: 'Hevy',
    oneLine: 'Set logger with a social layer.',
    goodAt: [
      'One more free routine than Strong: 4 against 3',
      'Social feed and program sharing built in',
      'Trusted by 15M+ lifters, per its own App Store listing',
    ],
    notGoodAt: [
      'No machine-level gym integration',
      'Free tier stops at 4 routines, 7 custom exercises, and 3 months of history graphs',
    ],
    pickWhen: 'You want logging plus a community feel, and you do not need gym-machine integration.',
  },
  {
    name: 'FitNotes',
    oneLine: 'The cult-favorite free Android logger.',
    goodAt: [
      'Truly free, no ads, no subscription, no account required',
      'Reliable basic set/rep/weight logging',
      'Calendar history view',
    ],
    notGoodAt: [
      'Android only: iPhone apps with a similar name come from other developers',
      'No cross-device sync, no gym integration',
      'Visual design is dated',
    ],
    pickWhen:
      'You are on Android, you want zero cost or friction, and you do not need anything beyond basic logging and history.',
  },
  {
    name: 'JEFIT',
    oneLine: 'Big exercise library, old-school UX.',
    goodAt: ['Very large exercise database', 'Community programs and templates'],
    notGoodAt: [
      'Free tier stops at 2 plans, 7 custom exercises, and 10 instant workouts',
      'Aging UX compared to newer competitors',
    ],
    pickWhen: 'You want a deep exercise library and do not mind paying $12.99/month or $69.99/year once you outgrow the free limits.',
  },
  {
    name: 'Boostcamp',
    oneLine: 'Free programs from real coaches, in one app.',
    goodAt: [
      'Hosts free programs from named lifting coaches',
      'Strong for "follow this program" rather than "build my own"',
    ],
    notGoodAt: ['Logging UX is secondary to programming', 'No gym-machine integration'],
    pickWhen: 'You want to follow a specific named coach’s program and treat logging as a side effect of it.',
  },
  {
    name: 'MacroFactor',
    oneLine: 'A nutrition app and a separate workout app, each with its own subscription.',
    goodAt: ['Research-credibility brand association', 'Strong nutrition and macro tracking in the sister app'],
    notGoodAt: [
      'Workout tracking is newer than competitors’',
      'No free tier: Workouts costs $11.99/month or $71.99/year after a 7-day trial, and the bundle with nutrition is $89.99/year',
    ],
    pickWhen:
      'You care about nutrition and workouts, are happy to pay for two apps, and want the research-credibility positioning.',
  },
  {
    name: 'Fitbod',
    oneLine: 'The app that picks your workout for you.',
    goodAt: ['Algorithmic next-workout generation', 'Useful when you do not want to plan'],
    notGoodAt: ['Auto-generated plans rarely match serious programming', 'Subscription priced'],
    pickWhen: 'You want the app to plan for you, not the other way around.',
  },
]
