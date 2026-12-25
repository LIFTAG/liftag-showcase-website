import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: 'beginner-gym-workout-plan',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'beginner',
  daysPerWeek: '3',
  weeks: 4,
  minutes: [45, 55],
  equipment: {
    en: 'Machines, cables and light dumbbells',
    sk: 'Stroje, kladky a ľahké jednoručky',
  },
  name: {
    en: 'Beginner gym plan',
    sk: 'Plán pre začiatočníkov',
  },
  summary: {
    en: 'Four weeks, three full-body days a week, mostly on machines, with one clear change to make each week.',
    sk: 'Štyri týždne, tri tréningy celého tela týždenne, väčšinou na strojoch, a každý týždeň jedna jasná zmena.',
  },
  seoTitle: {
    en: 'Beginner Gym Workout Plan: 4 Weeks, Free PDF | LIFTAG',
    sk: 'Tréningový plán do fitka pre začiatočníkov + PDF | LIFTAG',
  },
  description: {
    en: 'A 4-week gym workout plan for beginners: 3 full-body days, mostly machines, 45–55 minutes. Sets, reps, rest, swaps and a free printable PDF.',
    sk: 'Tréningový plán do fitka pre začiatočníkov na 4 týždne: 3 dni, väčšinou stroje, 45–55 minút. Série, opakovania, náhradné cviky a PDF zadarmo.',
  },
  h1: {
    en: 'Gym workout plan for beginners: 4 weeks, 3 days a week',
    sk: 'Tréningový plán do fitka pre začiatočníkov: 4 týždne, 3x týždenne',
  },
  answer: {
    en: 'A good gym plan for a beginner is two or three full-body sessions a week with a rest day between them. This one lasts 4 weeks and alternates two sessions of 7 exercises, mostly on machines, at 45–55 minutes each. Week 1 is 2 easy sets of everything, week 2 adds a third set to the main lifts, and week 3 starts adding weight.',
    sk: 'Začiatočníkovi vo fitku stačia dva až tri tréningy celého tela týždenne s dňom voľna medzi nimi. Tento plán trvá 4 týždne a strieda dva tréningy po 7 cvikov, väčšinou na strojoch, každý na 45–55 minút. V prvom týždni robíš z každého cviku 2 ľahšie série, v druhom pridáš tretiu pri hlavných cvikoch a v treťom začneš zvyšovať váhu.',
  },
  intro: {
    en: [
      'This plan is for you if you have never followed a gym plan, or you are starting again after a long break, and you can get to a gym three times a week.',
      'Each session has the same shape: legs, a push and a pull first, while you are fresh, then smaller muscles and the core. Only two exercises use dumbbells, the goblet squat and the Romanian deadlift. Both have a machine or cable swap.',
      'Pick another plan if you can only come twice a week (the full body machine workout covers everything in one session), if you train at home (use the dumbbell plan), or if you already squat and bench press with a barbell.',
      'This is general information for healthy adults. If you have a heart, metabolic or kidney condition, get symptoms such as chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
    ],
    sk: [
      'Plán je pre teba, ak ideš do fitka prvýkrát, zatiaľ cvičíš bez plánu alebo začínaš znova po dlhej pauze a do fitka sa dostaneš trikrát do týždňa.',
      'Každý tréning má rovnakú stavbu: najprv nohy, jeden tlak a jeden ťah, kým máš dosť síl, potom menšie svaly a stred tela. S jednoručkami sú len dva cviky, goblet drep a rumunský mŕtvy ťah. Oba sa dajú vymeniť za stroj alebo kladku.',
      'Iný plán si vyber, ak stíhaš len dva tréningy týždenne (full body na strojoch pokryje celé telo jedným tréningom), ak cvičíš doma (na to je plán s jednoručkami) alebo ak už drepuješ a robíš bench press s veľkou činkou.',
      'Ide o všeobecné informácie pre zdravých dospelých. Ak máš ochorenie srdca, obličiek alebo látkovej výmeny, príznaky ako bolesť na hrudníku či závraty, ak si tehotná alebo sa zotavuješ po úraze či operácii, poraď sa najprv s lekárom.',
    ],
  },
  schedule: {
    en: ['Day A', 'Rest', 'Day B', 'Rest', 'Day A', 'Rest', 'Rest'],
    sk: ['Deň A', 'Voľno', 'Deň B', 'Voľno', 'Deň A', 'Voľno', 'Voľno'],
  },
  days: [
    {
      id: 'day-a',
      name: { en: 'Day A', sk: 'Deň A' },
      focus: {
        en: 'Full body: leg press, chest press, lat pulldown',
        sk: 'Celé telo: leg press, tlaky na hrudník, sťahovanie kladky',
      },
      slots: [
        { exercise: 'standard-leg-press', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['seated-leg-press', 'machine-hack-squat'] },
        { exercise: 'machine-chest-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-incline-chest-press', 'flat-dumbbell-bench-press'] },
        { exercise: 'lat-pulldown', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['assisted-pull-up', 'seated-cable-row'] },
        { exercise: 'machine-seated-leg-curl', sets: 2, reps: [10, 12], restSeconds: 90, swaps: ['machine-lying-leg-curl'] },
        { exercise: 'machine-lateral-raise', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['standing-dumbbell-lateral-raise'] },
        { exercise: 'cable-triceps-pushdown', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['machine-dip'] },
        { exercise: 'plank', sets: 2, reps: [20, 40], unit: 'seconds', restSeconds: 60, swaps: ['dead-bug', 'machine-ab-crunch'] },
      ],
      note: {
        en: 'Before your first real set on the leg press, chest press and lat pulldown, do one lighter set of 10 on the same machine.',
        sk: 'Pri leg presse, tlakoch na hrudník a hornej kladke si pred prvou pracovnou sériou daj na tom istom stroji jednu ľahšiu s 10 opakovaniami.',
      },
    },
    {
      id: 'day-b',
      name: { en: 'Day B', sk: 'Deň B' },
      focus: {
        en: 'Full body: goblet squat, seated row, shoulder press',
        sk: 'Celé telo: goblet drep, príťahy v sede, tlaky na ramená',
      },
      slots: [
        { exercise: 'dumbbell-goblet-squat', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['seated-leg-press', 'smith-machine-squat'] },
        { exercise: 'machine-seated-row', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['seated-cable-row'] },
        { exercise: 'machine-shoulder-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['seated-dumbbell-shoulder-press'] },
        { exercise: 'dumbbell-romanian-deadlift', sets: 2, reps: [8, 12], restSeconds: 90, swaps: ['cable-pull-through', 'machine-lying-leg-curl'] },
        { exercise: 'pec-deck-flys', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['machine-incline-chest-press'] },
        { exercise: 'standing-cable-bicep-curl', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['machine-preacher-curl', 'standing-dumbbell-bicep-curl'] },
        { exercise: 'machine-ab-crunch', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['kneeling-cable-crunch', 'dead-bug'] },
      ],
      note: {
        en: 'For the goblet squat and the Romanian deadlift, take dumbbells that feel too light in week 1. You are learning the movement first.',
        sk: 'Na goblet drep a rumunský mŕtvy ťah si v prvom týždni zober jednoručky, ktoré sa ti zdajú priľahké. Najprv sa učíš pohyb.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Week 1', sk: '1. týždeň' },
      title: { en: 'Learn the machines', sk: 'Zoznám sa so strojmi' },
      body: {
        en: 'Train Day A, Day B, Day A. Do only 2 sets of every exercise, even where the table says 3. Stop each set when you could still do 4 or 5 more reps. Write down the seat position, the weight and the reps, because every later week builds on those numbers.',
        sk: 'Poradie tréningov: A, B, A. Z každého cviku urob len 2 série, aj keď je v tabuľke 3. Každú sériu ukonči, keď ti ešte ostáva 4–5 opakovaní v rezerve. Zapíš si nastavenie sedadla, váhu a opakovania. Z týchto čísel budeš vychádzať celý mesiac.',
      },
    },
    {
      label: { en: 'Week 2', sk: '2. týždeň' },
      title: { en: 'Add a third set to the main lifts', sk: 'Tretia séria pri hlavných cvikoch' },
      body: {
        en: 'Train Day B, Day A, Day B. The first three exercises of each day go up to 3 sets, the other four stay at 2. Keep the weights from week 1 and now stop with 2–3 reps left. If the last set feels easy at 12, continue to 13 or 14 and write it down.',
        sk: 'Poradie tréningov: B, A, B. Pri prvých troch cvikoch každého dňa urob 3 série, pri zvyšných štyroch ostaň na 2. Váhy ostávajú z prvého týždňa, ale sériu už ukonči s 2–3 opakovaniami v rezerve. Ak je posledná séria pri dvanástke ľahká, pokračuj na 13 alebo 14 a zapíš si to.',
      },
    },
    {
      label: { en: 'Week 3', sk: '3. týždeň' },
      title: { en: 'Add weight by the rule', sk: 'Pridaj váhu podľa pravidla' },
      body: {
        en: 'Train Day A, Day B, Day A. The rule: if your last set beats the top of the range by 1–2 reps (13 or 14 where the table says 8–12) two sessions in a row, take the smallest step up next time. If you did not, keep the weight and try for one more rep. After a step up, dropping back to 8 or 9 reps is normal.',
        sk: 'Poradie tréningov: A, B, A. Pravidlo: ak v poslednej sérii prekročíš hornú hranicu o 1–2 opakovania (teda 13 alebo 14, keď je v tabuľke 8–12) na dvoch tréningoch po sebe, nabudúce pridaj najmenší možný krok. Ak nie, nechaj váhu a skús o jedno opakovanie viac. Po pridaní je normálne klesnúť na 8 či 9 opakovaní.',
      },
    },
    {
      label: { en: 'Week 4', sk: '4. týždeň' },
      title: { en: 'Repeat and compare with week 1', sk: 'Zopakuj a porovnaj s prvým týždňom' },
      body: {
        en: 'Train Day B, Day A, Day B with the same exercises and the same rule. After the last session, open your notes from week 1 and compare each main lift: weight, reps and number of sets. Those three numbers are your progress.',
        sk: 'Poradie tréningov: B, A, B. Cviky aj pravidlo ostávajú rovnaké. Po poslednom tréningu si otvor zápisky z prvého týždňa a porovnaj hlavné cviky: váhu, opakovania a počet sérií. Tieto tri čísla sú tvoj pokrok.',
      },
    },
    {
      label: { en: 'After week 4', sk: 'Po 4. týždni' },
      title: { en: 'Keep going or move on', sk: 'Pokračuj alebo prejdi ďalej' },
      body: {
        en: 'As long as reps or weights still go up, run the four weeks again from week 2. Change the plan when the main lifts have not moved for about three weeks, or when you want to learn barbell lifts or train on more days.',
        sk: 'Kým ti rastú opakovania alebo váhy, daj si ďalšie kolo a začni rovno druhým týždňom. Plán zmeň, keď sa hlavné cviky asi tri týždne nepohli alebo keď sa chceš učiť cviky s veľkou činkou či cvičiť viac dní.',
      },
    },
  ],
  sections: [
    {
      heading: {
        en: 'The 12 sessions at a glance',
        sk: 'Všetkých 12 tréningov v jednej tabuľke',
      },
      html: {
        en: `<p>Monday, Wednesday and Friday are only an example. Any three days work if there is a day off between them. If you miss a session, do it next time and carry on in the same order.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Week</th><th scope="col">Mon</th><th scope="col">Wed</th><th scope="col">Fri</th><th scope="col">Sets</th><th scope="col">Your one job</th></tr></thead><tbody>
<tr><th scope="row">1</th><td>A</td><td>B</td><td>A</td><td>2 of everything</td><td>Find seat positions and starting weights</td></tr>
<tr><th scope="row">2</th><td>B</td><td>A</td><td>B</td><td>3 on the first three exercises, 2 on the rest</td><td>Same weights, one more set</td></tr>
<tr><th scope="row">3</th><td>A</td><td>B</td><td>A</td><td>Same as week 2</td><td>Take the smallest step up where the rule allows it</td></tr>
<tr><th scope="row">4</th><td>B</td><td>A</td><td>B</td><td>Same as week 2</td><td>Compare your numbers with week 1</td></tr>
</tbody></table></div>
<p>From week 2 this adds up to 9 sets a week for the front of the thighs and for the back, 7–8 for the chest and the shoulders, 6 for the abs, and 6 for the back of the thighs. Biceps and triceps get 2–4 sets of their own and also work in every pull and press. The rests in the tables are 60–120 seconds, a range that suits untrained people. For the reasoning behind three days, read <a href="/journal/how-often-should-you-go-to-the-gym">how often you should go to the gym</a>.</p>`,
        sk: `<p>Pondelok, streda a piatok sú len príklad. Vyhovujú akékoľvek tri dni, ak je medzi nimi deň voľna. Keď tréning vynecháš, urob ho nabudúce a pokračuj v rovnakom poradí.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Týždeň</th><th scope="col">Po</th><th scope="col">St</th><th scope="col">Pi</th><th scope="col">Série</th><th scope="col">Tvoja jediná úloha</th></tr></thead><tbody>
<tr><th scope="row">1</th><td>A</td><td>B</td><td>A</td><td>2 z každého cviku</td><td>Nájdi nastavenie strojov a začiatočné váhy</td></tr>
<tr><th scope="row">2</th><td>B</td><td>A</td><td>B</td><td>3 pri prvých troch cvikoch, 2 pri ostatných</td><td>Rovnaké váhy, o sériu viac</td></tr>
<tr><th scope="row">3</th><td>A</td><td>B</td><td>A</td><td>Ako v 2. týždni</td><td>Pridaj najmenší možný krok tam, kde to pravidlo dovoľuje</td></tr>
<tr><th scope="row">4</th><td>B</td><td>A</td><td>B</td><td>Ako v 2. týždni</td><td>Porovnaj čísla s prvým týždňom</td></tr>
</tbody></table></div>
<p>Od druhého týždňa ti vychádza 9 sérií týždenne na predné stehná a na chrbát, 7–8 na hrudník a na ramená, 6 na brucho a 6 na zadné stehná. Biceps a triceps majú 2–4 vlastné série a okrem toho pracujú pri každom ťahu a tlaku. Prestávky v tabuľkách majú 60–120 sekúnd, čo ľuďom bez tréningovej praxe vyhovuje. Prečo práve tri dni, vysvetľuje článok <a href="/journal/how-often-should-you-go-to-the-gym">koľkokrát do týždňa cvičiť</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'When to add weight: six Day A sessions as an example',
        sk: 'Kedy pridať váhu: príklad na šiestich tréningoch A',
      },
      html: {
        en: `<p>For your first weights, the <a href="/tools/starting-weight-calculator">starting weight calculator</a> gives you a first guess for each machine. Then let your reps decide. This is how the chest press could go for someone who starts at 25 kg. The numbers are an example, yours will differ.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Session</th><th scope="col">Weight</th><th scope="col">Reps per set</th><th scope="col">What happens next</th></tr></thead><tbody>
<tr><th scope="row">Week 1, Monday</th><td>25 kg</td><td>10, 10</td><td>Easy, keep the weight</td></tr>
<tr><th scope="row">Week 1, Friday</th><td>25 kg</td><td>12, 12</td><td>Third set next time</td></tr>
<tr><th scope="row">Week 2, Wednesday</th><td>25 kg</td><td>12, 12, 13</td><td>Above 12 once, one more session to go</td></tr>
<tr><th scope="row">Week 3, Monday</th><td>25 kg</td><td>12, 12, 14</td><td>Above 12 twice in a row, step up</td></tr>
<tr><th scope="row">Week 3, Friday</th><td>27.5 kg</td><td>10, 9, 8</td><td>Fewer reps, as expected</td></tr>
<tr><th scope="row">Week 4, Wednesday</th><td>27.5 kg</td><td>11, 10, 9</td><td>Build back up to 12</td></tr>
</tbody></table></div>
<p>A step of 2–10% is what the American College of Sports Medicine suggests for this rule. For other ways to make a set harder, see <a href="/journal/progressive-overload">progressive overload</a>.</p>`,
        sk: `<p>Prvé váhy ti pomôže odhadnúť <a href="/tools/starting-weight-calculator">kalkulačka začiatočnej váhy</a>. Potom už rozhodujú opakovania. Takto môžu vyzerať tlaky na hrudník u niekoho, kto začína s 25 kg. Čísla sú len príklad, tvoje budú iné.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Tréning</th><th scope="col">Váha</th><th scope="col">Opakovania v sériách</th><th scope="col">Čo ďalej</th></tr></thead><tbody>
<tr><th scope="row">1. týždeň, pondelok</th><td>25 kg</td><td>10, 10</td><td>Ľahké, váha ostáva</td></tr>
<tr><th scope="row">1. týždeň, piatok</th><td>25 kg</td><td>12, 12</td><td>Nabudúce tretia séria</td></tr>
<tr><th scope="row">2. týždeň, streda</th><td>25 kg</td><td>12, 12, 13</td><td>Prvýkrát nad 12, treba to ešte raz</td></tr>
<tr><th scope="row">3. týždeň, pondelok</th><td>25 kg</td><td>12, 12, 14</td><td>Druhýkrát po sebe nad 12, pridaj</td></tr>
<tr><th scope="row">3. týždeň, piatok</th><td>27,5 kg</td><td>10, 9, 8</td><td>Menej opakovaní, s tým sa počíta</td></tr>
<tr><th scope="row">4. týždeň, streda</th><td>27,5 kg</td><td>11, 10, 9</td><td>Postupne späť k 12</td></tr>
</tbody></table></div>
<p>Krok 2–10 % pri tomto pravidle odporúča ACSM, americká odborná spoločnosť pre športovú medicínu. Ďalšie spôsoby, ako sériu sťažiť, nájdeš v článku o <a href="/journal/progressive-overload">progresívnom preťažení</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'Your first visit with this plan',
        sk: 'Prvá návšteva fitka s týmto plánom',
      },
      html: {
        en: `<ol>
<li>Before you go, look up the leg press, the chest press and the lat pulldown in the <a href="/gym-machine-names">list of gym machines with photos</a>, so you recognise them on the floor.</li>
<li>Warm up for 5–10 minutes on a bike or a treadmill. You should still be able to talk.</li>
<li>Do those three machines first. If that is enough for one day, go home. The other four exercises can wait until your next Day A.</li>
<li>If a machine is taken, use the swap in the table or do the next exercise and come back.</li>
<li>Write down every set. LIFTAG does it for free on iPhone and Android, and a printed <a href="/tools/workout-log-template">workout log</a> works too.</li>
</ol>
<p>Clothes, changing rooms and gym etiquette are covered in <a href="/journal/first-day-at-the-gym">first day at the gym</a>.</p>`,
        sk: `<ol>
<li>Ešte doma si v <a href="/gym-machine-names">prehľade strojov vo fitku s fotkami</a> pozri leg press, tlaky na hrudník a hornú kladku. Vo fitku ich potom spoznáš na prvý pohľad.</li>
<li>Rozcvič sa 5–10 minút na bicykli alebo páse v tempe, pri ktorom sa dá normálne rozprávať.</li>
<li>Začni týmito tromi strojmi. Ak ti to na prvý raz stačí, choď domov. Zvyšné štyri cviky počkajú na ďalší deň A.</li>
<li>Keď je stroj obsadený, použi náhradu z tabuľky alebo urob nasledujúci cvik a potom sa vráť.</li>
<li>Zapíš si každú sériu. LIFTAG to na iPhone aj Androide zvládne zadarmo a rovnako poslúži vytlačený <a href="/tools/workout-log-template">tréningový denník</a>.</li>
</ol>
<p>O oblečení, šatniach a pravidlách slušnosti vo fitku píšeme v článku <a href="/journal/first-day-at-the-gym">prvýkrát vo fitku</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'Where to go after four weeks',
        sk: 'Kam ďalej po štyroch týždňoch',
      },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">What you want next</th><th scope="col">Plan</th></tr></thead><tbody>
<tr><th scope="row">Stay at three days and learn the barbell lifts</th><td><a href="/workout-plans/3-day-full-body-workout">3-day full body workout</a></td></tr>
<tr><th scope="row">A longer block with a clear end</th><td><a href="/workout-plans/12-week-gym-workout-plan">12-week gym workout plan</a></td></tr>
<tr><th scope="row">Train four days a week</th><td><a href="/workout-plans/upper-lower-split">Upper/lower split</a></td></tr>
<tr><th scope="row">More sets for glutes and legs</th><td><a href="/workout-plans/gym-workout-plan-for-women">Gym workout plan for women</a></td></tr>
<tr><th scope="row">A plan built from your days and equipment</th><td><a href="/tools/workout-plan-generator">Workout plan generator</a></td></tr>
</tbody></table></div>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Čo chceš ďalej</th><th scope="col">Plán</th></tr></thead><tbody>
<tr><th scope="row">Ostať pri troch dňoch a naučiť sa cviky s veľkou činkou</th><td><a href="/workout-plans/3-day-full-body-workout">Full body 3x týždenne</a></td></tr>
<tr><th scope="row">Dlhší plán s jasným koncom</th><td><a href="/workout-plans/12-week-gym-workout-plan">12-týždňový tréningový plán do fitka</a></td></tr>
<tr><th scope="row">Cvičiť štyrikrát týždenne</th><td><a href="/workout-plans/upper-lower-split">Upper lower split</a></td></tr>
<tr><th scope="row">Viac sérií na zadok a nohy</th><td><a href="/workout-plans/gym-workout-plan-for-women">Tréningový plán do fitka pre ženy</a></td></tr>
<tr><th scope="row">Plán podľa tvojich dní a vybavenia</th><td><a href="/tools/workout-plan-generator">Generátor tréningového plánu</a></td></tr>
</tbody></table></div>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'How many days a week should a beginner go to the gym?',
        answer: 'Two or three full-body days are enough. The World Health Organization recommends muscle strengthening on at least 2 days a week for adults, and the American College of Sports Medicine suggests 2–3 full-body days for novices. Start with three if you can, and count two as a good week.',
      },
      {
        question: 'Is there a PDF of this beginner gym workout plan?',
        answer: 'Yes. You can download the plan as a printable PDF on this page, free of charge. If you prefer your phone, you can enter the same exercises as routines in the LIFTAG app and log your sets there.',
      },
      {
        question: 'Should beginners start with machines or free weights?',
        answer: 'Both work. A 2023 review by Haugen and colleagues found no difference in muscle growth between them, and strength improved most in whatever people practised. Machines are used here because the path of the movement is fixed, so you have less to learn in the first weeks.',
      },
      {
        question: 'How heavy should I lift as a beginner?',
        answer: 'In week 1, pick a weight you can lift 10–12 times with 4 or 5 reps left. From week 2, aim for 2–3 reps left at the end of a set. If you cannot reach 8 clean reps, take less weight.',
      },
      {
        question: 'Do I need cardio as well?',
        answer: 'It is worth adding for your health, but keep it separate from learning the lifts. The World Health Organization recommends 150–300 minutes of moderate activity a week, and brisk walking counts. Two or three walks on your days off are a simple start.',
      },
      {
        question: 'Is it normal to be sore after the first week?',
        answer: 'Yes. Soreness usually peaks 2–3 days after a session and eases as your body gets used to the exercises. You do not need to be sore to make progress. Sharp pain in a joint or pain during the movement is different: stop that exercise and have it checked if it stays.',
      },
    ],
    sk: [
      {
        question: 'Koľkokrát do týždňa má začiatočník cvičiť vo fitku?',
        answer: 'Stačia dva až tri tréningy celého tela. Svetová zdravotnícka organizácia odporúča dospelým posilňovať aspoň 2 dni v týždni a americká odborná spoločnosť ACSM radí začiatočníkom 2–3 tréningy celého tela. Ak môžeš, začni s tromi. Aj týždeň s dvoma tréningami je dobrý týždeň.',
      },
      {
        question: 'Dá sa tento tréningový plán pre začiatočníkov stiahnuť v PDF?',
        answer: 'Áno. Na tejto stránke si ho zadarmo stiahneš ako PDF na vytlačenie. Ak ti viac vyhovuje mobil, rovnaké cviky si môžeš uložiť ako tréningy v aplikácii LIFTAG a série zapisovať tam.',
      },
      {
        question: 'Má začiatočník cvičiť na strojoch alebo s voľnými váhami?',
        answer: 'Funguje oboje. Prehľad štúdií od Haugena a kolegov z roku 2023 nenašiel rozdiel v raste svalov a sila sa najviac zlepšila v tom, čo ľudia trénovali. Tento plán stavia na strojoch, lebo dráhu pohybu máš danú a v prvých týždňoch sa toho učíš menej naraz.',
      },
      {
        question: 'S akou váhou začať vo fitku?',
        answer: 'V prvom týždni si vyber váhu, ktorú zdvihneš 10- až 12-krát a ešte ti ostane 4–5 opakovaní v rezerve. Od druhého týždňa nechávaj na konci série 2–3 opakovania. Ak nedáš 8 čistých opakovaní, uber.',
      },
      {
        question: 'Potrebujem k plánu aj kardio?',
        answer: 'Pre zdravie sa ho oplatí pridať, len ho nemiešaj s učením cvikov. Svetová zdravotnícka organizácia odporúča 150–300 minút stredne náročného pohybu týždenne a počíta sa aj rýchla chôdza. Na začiatok stačia dve či tri prechádzky v dňoch voľna.',
      },
      {
        question: 'Je normálne mať po prvom týždni svalovicu?',
        answer: 'Áno. Svalovica býva najsilnejšia 2–3 dni po tréningu a slabne, ako si telo na cviky zvyká. Na pokrok ju nepotrebuješ. Ostrá bolesť v kĺbe alebo bolesť počas pohybu je iný prípad: cvik preruš, a ak bolesť neprejde, daj sa vyšetriť.',
      },
    ],
  },
  sources: [
    { label: 'American College of Sports Medicine 2009, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0b013e3181915670' },
    { label: 'WHO guidelines 2020, British Journal of Sports Medicine', url: 'https://doi.org/10.1136/bjsports-2020-102955' },
    { label: 'Haugen et al. 2023, BMC Sports Science, Medicine and Rehabilitation', url: 'https://doi.org/10.1186/s13102-023-00713-4' },
    { label: 'Grgic et al. 2018, Sports Medicine (rest between sets)', url: 'https://doi.org/10.1007/s40279-017-0788-x' },
    { label: 'Hotfiel et al. 2018, Sportverletzung Sportschaden', url: 'https://doi.org/10.1055/a-0753-1884' },
    { label: 'Flann et al. 2011, Journal of Experimental Biology', url: 'https://doi.org/10.1242/jeb.050112' },
    { label: 'Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/journal/first-day-at-the-gym',
    '/gym-machine-names',
    '/workout-plans/3-day-full-body-workout',
    '/tools/starting-weight-calculator',
  ],
}
