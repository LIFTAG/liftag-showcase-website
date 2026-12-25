import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: 'upper-lower-split',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'some-experience',
  daysPerWeek: '4',
  weeks: 10,
  minutes: [55, 70],
  equipment: {
    en: 'Barbell and rack, dumbbells, cables, common machines',
    sk: 'Veľká činka a stojan, jednoručky, kladky, bežné stroje',
  },
  name: {
    en: 'Upper lower split',
    sk: 'Upper lower split',
  },
  summary: {
    en: 'Four days a week: two for the upper body and two for the lower body, one heavier and one lighter each.',
    sk: 'Štyri tréningy týždenne: dva na vršok a dva na spodok tela, z každého jeden ťažší a jeden ľahší.',
  },
  seoTitle: {
    en: 'Upper Lower Split: 4 Day Workout Plan | LIFTAG',
    sk: 'Upper lower split: tréningový plán 4x týždenne | LIFTAG',
  },
  description: {
    en: '4 day upper lower split with full sessions: Upper A, Lower A, Upper B and Lower B, sets, reps, rest times and which four days to train.',
    sk: 'Upper lower split na 4 dni: kompletné tréningy na vršok a spodok tela, série, opakovania, prestávky a tipy, ktoré štyri dni si vybrať.',
  },
  h1: {
    en: 'Upper lower split: a 4 day workout plan',
    sk: 'Upper lower split: tréningový plán 4x týždenne',
  },
  answer: {
    en: 'An upper lower split alternates upper body and lower body days, usually four sessions a week, so every muscle is trained twice. Do Upper A on Monday, Lower A on Tuesday, Upper B on Thursday and Lower B on Friday. Each session has six or seven exercises and takes 55–70 minutes.',
    sk: 'Pri upper lower splite sa striedajú tréningy na vršok a spodok tela, zvyčajne štyri za týždeň, takže každý sval cvičíš dvakrát. V pondelok daj Upper A, v utorok Lower A, vo štvrtok Upper B a v piatok Lower B. Jeden tréning má šesť alebo sedem cvikov a trvá 55–70 minút.',
  },
  intro: {
    en: [
      'Choose this plan if you can train four days in a normal week and already know how to squat, hinge and press with a barbell. After full body sessions you will probably like working on only half of the body each day.',
      'With three days a week, stay with full body. With five or six, look at push pull legs.',
      'These sessions are written for healthy adults. Check with a doctor first if you have a heart, metabolic or kidney condition, symptoms such as chest pain or dizziness, are pregnant, or are recovering from an injury or surgery.',
    ],
    sk: [
      'Plán si vyber, ak v bežnom týždni zvládneš štyri tréningy a drep, mŕtvy ťah aj bench press s veľkou činkou už poznáš. Po full body tréningoch ti zrejme padne dobre, že v jeden deň riešiš len polovicu tela.',
      'Pri troch dňoch v týždni ostaň pri full body. Pri piatich či šiestich si pozri push pull legs.',
      'Tréningy sú napísané pre zdravých dospelých. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po úraze či operácii, poraď sa najskôr s lekárom.',
    ],
  },
  schedule: {
    en: ['Upper A', 'Lower A', 'Rest', 'Upper B', 'Lower B', 'Rest', 'Rest'],
    sk: ['Upper A', 'Lower A', 'Voľno', 'Upper B', 'Lower B', 'Voľno', 'Voľno'],
  },
  days: [
    {
      id: 'upper-a',
      name: { en: 'Upper A', sk: 'Upper A' },
      focus: { en: 'Heavier upper body: bench press and barbell row', sk: 'Ťažší vršok: bench press a príťahy veľkej činky' },
      slots: [
        { exercise: 'barbell-bench-press', sets: 4, reps: [5, 8], restSeconds: 150, swaps: ['flat-dumbbell-bench-press', 'machine-chest-press'] },
        { exercise: 'barbell-bent-over-row', sets: 3, reps: [6, 10], restSeconds: 150, swaps: ['machine-seated-row', 'single-arm-dumbbell-row'] },
        { exercise: 'seated-dumbbell-shoulder-press', sets: 3, reps: [8, 10], restSeconds: 120, swaps: ['machine-shoulder-press', 'standing-barbell-overhead-press'] },
        { exercise: 'lat-pulldown', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['assisted-pull-up', 'pull-up'] },
        { exercise: 'cable-triceps-pushdown', sets: 3, reps: [10, 12], restSeconds: 60, swaps: ['machine-dip', 'seated-overhead-dumbbell-triceps-extension'] },
        { exercise: 'standing-dumbbell-bicep-curl', sets: 3, reps: [10, 12], restSeconds: 60, swaps: ['standing-cable-bicep-curl', 'barbell-curl'] },
      ],
      note: {
        en: 'Triceps and biceps can be done as a pair: one set of each, then rest. It saves a few minutes and neither gets in the way of the other.',
        sk: 'Triceps a biceps môžeš spojiť do dvojice: z každého jedna séria a až potom prestávka. Ušetríš pár minút a cviky si navzájom neprekážajú.',
      },
    },
    {
      id: 'lower-a',
      name: { en: 'Lower A', sk: 'Lower A' },
      focus: { en: 'Squat day with extra work for the quads', sk: 'Deň s drepom a väčším dôrazom na predné stehná' },
      slots: [
        { exercise: 'barbell-back-squat', sets: 4, reps: [5, 8], restSeconds: 150, swaps: ['machine-hack-squat', 'smith-machine-squat'] },
        { exercise: 'barbell-romanian-deadlift-rdl', sets: 3, reps: [8, 10], restSeconds: 150, swaps: ['dumbbell-romanian-deadlift', 'cable-pull-through'] },
        { exercise: 'standard-leg-press', sets: 3, reps: [10, 12], restSeconds: 120, swaps: ['seated-leg-press', 'dumbbell-goblet-squat'] },
        { exercise: 'machine-seated-leg-curl', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['machine-lying-leg-curl'] },
        { exercise: 'machine-standing-calf-raise', sets: 3, reps: [10, 15], restSeconds: 60, swaps: ['standing-dumbbell-calf-raise', 'seated-calf-raise'] },
        { exercise: 'hanging-knee-raise', sets: 3, reps: [8, 15], restSeconds: 60, swaps: ['machine-ab-crunch', 'kneeling-cable-crunch'] },
      ],
    },
    {
      id: 'upper-b',
      name: { en: 'Upper B', sk: 'Upper B' },
      focus: { en: 'Lighter upper body: pull-ups, incline press, shoulders', sk: 'Ľahší vršok: zhyby, tlaky hlavou hore a ramená' },
      slots: [
        { exercise: 'assisted-pull-up', sets: 3, reps: [6, 10], restSeconds: 120, swaps: ['pull-up', 'lat-pulldown'] },
        { exercise: 'incline-dumbbell-press', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['machine-incline-chest-press'] },
        { exercise: 'seated-cable-row', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['machine-seated-row', 'inverted-row'] },
        { exercise: 'machine-chest-press', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['pec-deck-flys', 'push-up'] },
        { exercise: 'standing-dumbbell-lateral-raise', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['machine-lateral-raise'] },
        { exercise: 'shoulder-facepulls', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['machine-rear-delt-fly', 'bent-over-dumbbell-reverse-fly'] },
        { exercise: 'hammer-curls', sets: 2, reps: [10, 12], restSeconds: 60, swaps: ['standing-cable-bicep-curl'] },
      ],
      note: {
        en: 'When you can do 3 sets of 6 pull-ups without help, switch to them. If you drop below 6 in the last set, do that set on the assisted machine.',
        sk: 'Keď zvládneš 3 série po 6 zhybov bez pomoci, prejdi na ne. Ak ich v poslednej sérii nedáš ani 6, urob ju na stroji s dopomocou.',
      },
    },
    {
      id: 'lower-b',
      name: { en: 'Lower B', sk: 'Lower B' },
      focus: { en: 'Deadlift, one-leg work and glutes', sk: 'Mŕtvy ťah, cviky na jednej nohe a zadok' },
      slots: [
        { exercise: 'conventional-deadlift', sets: 3, reps: [4, 6], restSeconds: 180, swaps: ['barbell-romanian-deadlift-rdl', 'dumbbell-romanian-deadlift', 'cable-pull-through'] },
        { exercise: 'dumbbell-bulgarian-split-squat', sets: 3, reps: [8, 10], unit: 'reps-side', restSeconds: 90, swaps: ['dumbbell-reverse-lunge', 'dumbbell-step-up'] },
        { exercise: 'machine-hip-thrust', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['barbell-hip-thrust', 'cable-pull-through'] },
        { exercise: 'machine-leg-extension', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['seated-leg-press'] },
        { exercise: 'machine-lying-leg-curl', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['machine-seated-leg-curl', 'hamstring-walkout'] },
        { exercise: 'seated-calf-raise', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['machine-standing-calf-raise', 'standing-dumbbell-calf-raise'] },
        { exercise: 'plank', sets: 2, reps: [30, 60], unit: 'seconds', restSeconds: 60, swaps: ['side-plank'] },
      ],
      note: {
        en: 'If you use one of the swaps for the deadlift, do 8–10 reps instead of 4–6.',
        sk: 'Ak si namiesto mŕtveho ťahu vyberieš náhradu, urob 8–10 opakovaní, nie 4–6.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Weeks 1–2', sk: '1.–2. týždeň' },
      title: { en: 'Get used to four days', sk: 'Zvykni si na štyri dni' },
      body: {
        en: 'Use 3 sets where the plan says 4 and stop with 3 reps left. The new part is training on two days in a row, so see how Tuesday feels after Monday.',
        sk: 'Kde sú v pláne 4 série, urob 3 a konči s 3 opakovaniami v rezerve. Nové je najmä to, že cvičíš dva dni po sebe, preto si všímaj, ako sa ti v utorok cvičí po pondelkovom tréningu.',
      },
    },
    {
      label: { en: 'Weeks 3–5', sk: '3.–5. týždeň' },
      title: { en: 'Full plan', sk: 'Celý plán' },
      body: {
        en: 'All sets as listed, 2 reps left. On the A days try to add weight, on the B days try to add reps.',
        sk: 'Všetky série podľa rozpisu, 2 opakovania v rezerve. V dňoch A sa snaž pridávať váhu, v dňoch B opakovania.',
      },
    },
    {
      label: { en: 'Week 6', sk: '6. týždeň' },
      title: { en: 'Two lighter sessions', sk: 'Dva ľahšie tréningy' },
      body: {
        en: 'Keep the A days as they are, but with 2 sets per exercise. Replace both B days with easy cardio or a day off.',
        sk: 'Dni A nechaj, ale z každého cviku urob len 2 série. Oba dni B nahraď ľahkým kardiom alebo voľnom.',
      },
    },
    {
      label: { en: 'Weeks 7–10', sk: '7.–10. týždeň' },
      title: { en: 'Second round', sk: 'Druhé kolo' },
      body: {
        en: 'Return to the full plan with week 5 weights and go down to 1–2 reps left. After week 10, compare the four first lifts with week 3 and swap the exercises that stopped moving.',
        sk: 'Vráť sa k celému plánu s váhami z 5. týždňa a konči s 1–2 opakovaniami v rezerve. Po 10. týždni porovnaj štyri prvé cviky s 3. týždňom a vymeň tie, pri ktorých sa nič nehýbe.',
      },
    },
  ],
  sections: [
    {
      heading: { en: 'What is different between A and B days', sk: 'Aký je rozdiel medzi dňami A a B' },
      html: {
        en: `<p>You train each half of the body twice, but not with the same session. The A days are for heavy barbell work with longer rests. The B days use more dumbbells, cables and machines, and the reps go up. On the lower body the B day still opens with deadlifts, but only for three sets.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Session</th><th>First two lifts</th><th>Reps on them</th><th>Rest</th><th>What it adds</th></tr></thead><tbody>
<tr><th>Upper A</th><td>Bench press, barbell row</td><td>5–10</td><td>2.5 min</td><td>Shoulder press, arms</td></tr>
<tr><th>Upper B</th><td>Assisted pull-up, incline dumbbell press</td><td>6–12</td><td>2 min</td><td>Side and rear shoulders</td></tr>
<tr><th>Lower A</th><td>Back squat, Romanian deadlift</td><td>5–10</td><td>2.5 min</td><td>Leg press, abs</td></tr>
<tr><th>Lower B</th><td>Deadlift, split squat</td><td>4–10</td><td>1.5–3 min</td><td>Glutes, leg extension</td></tr>
</tbody></table></div>
<p>Per week this makes 10 sets for the chest, 13 for the quads and 15 for the back, with the deadlift counted for the back. The American College of Sports Medicine puts the target for growth at about 10 or more.</p>`,
        sk: `<p>Každú polovicu tela cvičíš dvakrát, no zakaždým inak. Dni A patria ťažkým cvikom s veľkou činkou a dlhším prestávkam. V dňoch B je viac jednoručiek, kladiek a strojov a opakovaní pribudne. Na spodok tela aj deň B začína mŕtvym ťahom, ale len tromi sériami.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Tréning</th><th>Prvé dva cviky</th><th>Opakovania pri nich</th><th>Prestávka</th><th>Čo pridáva</th></tr></thead><tbody>
<tr><th>Upper A</th><td>Bench press, príťahy veľkej činky</td><td>5–10</td><td>2,5 min</td><td>Tlaky na ramená, ruky</td></tr>
<tr><th>Upper B</th><td>Zhyby s dopomocou, tlaky s jednoručkami hlavou hore</td><td>6–12</td><td>2 min</td><td>Bočné a zadné ramená</td></tr>
<tr><th>Lower A</th><td>Drep, rumunský mŕtvy ťah</td><td>5–10</td><td>2,5 min</td><td>Leg press, brucho</td></tr>
<tr><th>Lower B</th><td>Mŕtvy ťah, bulharský drep</td><td>4–10</td><td>1,5–3 min</td><td>Zadok, predkopávanie</td></tr>
</tbody></table></div>
<p>Za týždeň to vychádza na 10 sérií na hrudník, 13 na predné stehná a 15 na chrbát, ak mŕtvy ťah rátame k chrbtu. American College of Sports Medicine uvádza ako cieľ pre rast svalov približne 10 a viac.</p>`,
      },
    },
    {
      heading: { en: 'Which four days to train', sk: 'Ktoré štyri dni si vybrať' },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Training days</th><th>Free days</th><th>Good for</th></tr></thead><tbody>
<tr><th>Mon, Tue, Thu, Fri</th><td>Wed, Sat, Sun</td><td>People who want free weekends</td></tr>
<tr><th>Mon, Wed, Fri, Sat</th><td>Tue, Thu, Sun</td><td>People who want only one pair of back-to-back days</td></tr>
<tr><th>Tue, Thu, Sat, Sun</th><td>Mon, Wed, Fri</td><td>People with busy Mondays and time at the weekend</td></tr>
</tbody></table></div>
<p>The order is always Upper A, Lower A, Upper B, Lower B. There is one rule: do not train the same half on two days in a row. If a session drops out, continue with the next one on the list. A week with three sessions then simply starts the following week at a different point, and the balance between upper and lower body stays intact.</p>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Tréningové dni</th><th>Voľné dni</th><th>Komu vyhovuje</th></tr></thead><tbody>
<tr><th>Po, Ut, Št, Pi</th><td>St, So, Ne</td><td>Kto chce voľný víkend</td></tr>
<tr><th>Po, St, Pi, So</th><td>Ut, Št, Ne</td><td>Kto chce mať dva tréningy po sebe len raz za týždeň</td></tr>
<tr><th>Ut, Št, So, Ne</th><td>Po, St, Pi</td><td>Kto má nabitý pondelok a čas cez víkend</td></tr>
</tbody></table></div>
<p>Poradie je vždy Upper A, Lower A, Upper B, Lower B. Pravidlo je jedno: tú istú polovicu tela necvič dva dni po sebe. Keď tréning vypadne, pokračuj ďalším v poradí. Po týždni s tromi tréningami jednoducho začneš ďalší týždeň na inom mieste a pomer medzi vrškom a spodkom ostane zachovaný.</p>`,
      },
    },
    {
      heading: { en: 'Upper lower, full body or push pull legs', sk: 'Upper lower, full body alebo push pull legs' },
      html: {
        en: `<p>Pick by the number of days you can keep, not by the name of the split. Two reviews, one on muscle size (2019) and one on strength (2018), found that with the same weekly work it makes little difference how many sessions you spread it over. A newer analysis agrees on size, but found that practising a lift more often helps strength a little, so the second day is worth more if strength is your goal.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Days you can keep</th><th>Plan</th><th>Each muscle is trained</th></tr></thead><tbody>
<tr><th>2–3</th><td><a href="/workout-plans/3-day-full-body-workout">Full body</a></td><td>2–3 times a week</td></tr>
<tr><th>4</th><td>Upper lower split</td><td>2 times a week</td></tr>
<tr><th>5–6</th><td><a href="/workout-plans/push-pull-legs">Push pull legs</a></td><td>About 2 times a week</td></tr>
</tbody></table></div>
<p>If your weeks vary, plan for the smaller number. A full body plan done three times beats a four day split of which you do two sessions. The <a href="/tools/workout-plan-generator">workout plan generator</a> can build a week for your days and equipment.</p>`,
        sk: `<p>Rozhoduj sa podľa počtu dní, ktoré naozaj dodržíš, nie podľa názvu splitu. Dva prehľady štúdií, jeden o raste svalov (2019) a druhý o sile (2018), zistili, že pri rovnakej týždennej práci je takmer jedno, na koľko tréningov ju rozdelíš. Novšia analýza to pri raste svalov potvrdzuje, no pri sile častejší tréning toho istého cviku trochu pomáhal. Ak ti ide o silu, druhý deň má väčšiu cenu.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Koľko dní dodržíš</th><th>Plán</th><th>Ako často cvičíš každý sval</th></tr></thead><tbody>
<tr><th>2–3</th><td><a href="/workout-plans/3-day-full-body-workout">Full body</a></td><td>2–3x týždenne</td></tr>
<tr><th>4</th><td>Upper lower split</td><td>2x týždenne</td></tr>
<tr><th>5–6</th><td><a href="/workout-plans/push-pull-legs">Push pull legs</a></td><td>približne 2x týždenne</td></tr>
</tbody></table></div>
<p>Ak máš každý týždeň iný, plánuj s menším číslom. Full body odcvičený trikrát ti dá viac než štvordňový split, z ktorého stihneš dva tréningy. Týždeň podľa tvojich dní a vybavenia ti zostaví <a href="/tools/workout-plan-generator">generátor tréningového plánu</a>.</p>`,
      },
    },
    {
      heading: { en: 'When one muscle or lift falls behind', sk: 'Keď niektorý sval alebo cvik zaostáva' },
      html: {
        en: `<p>Four days leave some room for changes. Change one thing at a time and give it four weeks:</p>
<ul>
<li><strong>A muscle needs more work:</strong> add one set on each of its two days, for example on the shoulder press and the lateral raise, and take one set away from a muscle that is moving well.</li>
<li><strong>A barbell lift is stuck:</strong> check the rest first. Less than two minutes between heavy sets is a common reason. After that, use smaller jumps, which the <a href="/tools/plate-calculator">plate calculator</a> helps you load.</li>
<li><strong>Everything is stuck:</strong> look at sleep, food and missed sessions before you add sets, then read about <a href="/journal/progressive-overload">progressive overload</a>.</li>
</ul>
<p>To see which case is yours, you need the numbers from the last few weeks. LIFTAG keeps them for free together with a muscle map, and a paper log does the job too.</p>`,
        sk: `<p>Štyri dni ti nechávajú trochu priestoru na úpravy. Meň vždy len jednu vec a daj jej štyri týždne:</p>
<ul>
<li><strong>Sval potrebuje viac práce:</strong> pridaj po jednej sérii v oboch jeho dňoch, napríklad pri tlakoch na ramená a upažovaní, a jednu uber pri svale, ktorý sa posúva bez problémov.</li>
<li><strong>Cvik s veľkou činkou stojí:</strong> najprv skontroluj prestávky. Častým dôvodom sú menej než dve minúty medzi ťažkými sériami. Potom skús menšie kroky, naložiť ich ti pomôže <a href="/tools/plate-calculator">kalkulačka kotúčov</a>.</li>
<li><strong>Stojí všetko:</strong> skôr než pridáš série, pozri sa na spánok, jedlo a vynechané tréningy. Potom si prečítaj o <a href="/journal/progressive-overload">postupnom zvyšovaní záťaže</a>.</li>
</ul>
<p>Aby bolo jasné, o ktorý prípad ide, potrebuješ čísla z posledných týždňov. LIFTAG ti ich zadarmo uchová aj s mapou svalov, poslúži však aj papierový tréningový denník.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Is a 4 day upper lower split good for building muscle?',
        answer: 'Yes. Four days are enough to reach 10 or more weekly sets for the chest, back and quads without sessions longer than about 70 minutes. What decides the result is whether you add reps or weight over the weeks and turn up for most sessions.',
      },
      {
        question: 'Can I do an upper lower split 3 days a week?',
        answer: 'You can alternate: Upper A, Lower A, Upper B in one week and Lower B, Upper A, Lower A in the next. Each half then gets one or two sessions a week. If three days are your normal week, a full body plan trains everything more evenly.',
      },
      {
        question: 'Should I start the week with upper or lower body?',
        answer: 'Start with the half you care about more, because you are freshest after the days off. If your job keeps you on your feet at the start of the week, put the upper body first. The plan works both ways as long as the two halves alternate.',
      },
      {
        question: 'How long should I rest between sets?',
        answer: 'Take 2.5–3 minutes on heavy barbell lifts, about 2 minutes on big dumbbell exercises and 60–75 seconds on small ones. A 2024 review found a small benefit for growth when people rest longer than 60 seconds. If you are still out of breath, wait a little longer.',
      },
      {
        question: 'Can I add a fifth day for arms or cardio?',
        answer: 'Yes, on Wednesday or Saturday. Easy cardio is the simplest choice and does not disturb the other days. An arm day of four or five short exercises is fine too, as long as your presses and rows the next day do not get worse.',
      },
      {
        question: 'Is the upper lower split good for beginners?',
        answer: 'It is usable, but three full body days are easier to learn and to keep. If you still want four days, use the listed swaps for the bench press, squat and deadlift. After a few months, move the main lifts to the barbell one at a time.',
      },
    ],
    sk: [
      {
        question: 'Je upper lower split 4x týždenne dobrý na rast svalov?',
        answer: 'Áno. Za štyri dni sa dá dostať na 10 a viac sérií týždenne na hrudník, chrbát aj predné stehná a žiadny tréning pritom nemusí trvať dlhšie než asi 70 minút. O výsledku rozhoduje, či počas týždňov pridávaš opakovania alebo váhu a či väčšinu tréningov naozaj odcvičíš.',
      },
      {
        question: 'Dá sa upper lower split cvičiť 3x týždenne?',
        answer: 'Dá, ak tréningy striedaš: jeden týždeň Upper A, Lower A, Upper B a ďalší Lower B, Upper A, Lower A. Každá polovica tela tak má raz jeden a raz dva tréningy. Ak sú tri dni tvoj bežný týždeň, rovnomernejšie ti telo precvičí full body plán.',
      },
      {
        question: 'Začať týždeň vrškom alebo spodkom tela?',
        answer: 'Začni polovicou, na ktorej ti záleží viac, lebo po voľných dňoch máš najviac síl. Ak si začiatkom týždňa v práci stále na nohách, daj prvý vršok. Fungovať to bude oboma spôsobmi, len sa musia obe polovice striedať.',
      },
      {
        question: 'Aké dlhé majú byť prestávky medzi sériami?',
        answer: 'Pri ťažkých cvikoch s veľkou činkou 2,5–3 minúty, pri veľkých cvikoch s jednoručkami asi 2 minúty a pri malých 60–75 sekúnd. Prehľad štúdií z roku 2024 našiel malú výhodu pre rast svalov pri prestávkach nad 60 sekúnd. Ak ešte lapáš po dychu, pokojne počkaj dlhšie.',
      },
      {
        question: 'Môžem pridať piaty deň na ruky alebo kardio?',
        answer: 'Môžeš, v stredu alebo v sobotu. Najjednoduchšie je ľahké kardio, ktoré ostatné dni nenaruší. V poriadku je aj deň na ruky so štyrmi či piatimi krátkymi cvikmi, pokiaľ sa ti na druhý deň nezhoršia tlaky a príťahy.',
      },
      {
        question: 'Je upper lower split vhodný pre začiatočníkov?',
        answer: 'Použiť sa dá, no tri tréningy na celé telo sa ľahšie naučíš aj dodržíš. Ak chceš napriek tomu štyri dni, vyber si pri bench presse, drepe a mŕtvom ťahu uvedené náhrady. Po pár mesiacoch prechádzaj na veľkú činku postupne, vždy s jedným cvikom.',
      },
    ],
  },
  sources: [
    { label: 'ACSM position stand, Currier et al. 2026, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000003897' },
    { label: 'Schoenfeld et al. 2019, Journal of Sports Sciences', url: 'https://doi.org/10.1080/02640414.2018.1555906' },
    { label: 'Grgic et al. 2018, Sports Medicine', url: 'https://doi.org/10.1007/s40279-018-0872-x' },
    { label: 'Pelland et al. 2026, Sports Medicine', url: 'https://doi.org/10.1007/s40279-025-02344-w' },
    { label: 'Singer et al. 2024, Frontiers in Sports and Active Living', url: 'https://doi.org/10.3389/fspor.2024.1429789' },
    { label: 'ACSM screening, Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/workout-plans/push-pull-legs',
    '/workout-plans/3-day-full-body-workout',
    '/journal/progressive-overload',
    '/tools/workout-plan-generator',
  ],
}
