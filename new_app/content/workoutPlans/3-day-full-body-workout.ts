import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: '3-day-full-body-workout',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'some-experience',
  daysPerWeek: '3',
  weeks: 8,
  minutes: [55, 70],
  equipment: {
    en: 'Rack, bench, dumbbells, cable station, a few machines',
    sk: 'Stojan, lavička, jednoručky, kladka a pár strojov',
  },
  name: {
    en: '3-day full body workout',
    sk: 'Full body 3x týždenne',
  },
  summary: {
    en: 'Three different full body days built around the squat, the deadlift and the overhead press, for people who already know the basic lifts.',
    sk: 'Tri rôzne tréningy na celé telo postavené na drepe, mŕtvom ťahu a tlaku nad hlavu. Pre tých, čo už základné cviky poznajú.',
  },
  seoTitle: {
    en: '3 Day Full Body Workout: 8-Week Gym Plan | LIFTAG',
    sk: 'Tréningový plán 3x týždenne: full body do fitka | LIFTAG',
  },
  description: {
    en: 'A 3 day full body workout with a squat, a deadlift and a press day. Exercises, sets, reps, rest times and 8 weeks of progression.',
    sk: 'Tréningový plán 3x týždenne na celé telo: jeden deň drep, druhý mŕtvy ťah, tretí tlak nad hlavu. Série, opakovania, prestávky a postup na 8 týždňov.',
  },
  h1: {
    en: '3 day full body workout for the gym',
    sk: 'Tréningový plán 3x týždenne: full body do fitka',
  },
  answer: {
    en: 'Train your whole body three times a week, for example on Monday, Wednesday and Friday. Day A starts with squats, Day B with deadlifts and Day C with overhead presses. A session takes 55–70 minutes, and the week adds up to 10–13 working sets each for quads, hamstrings, chest and back.',
    sk: 'Celé telo trénuj trikrát do týždňa, napríklad v pondelok, stredu a piatok. Deň A začína drepom, deň B mŕtvym ťahom a deň C tlakom nad hlavu. Jeden tréning trvá 55–70 minút a za týždeň ti vyjde 10–13 pracovných sérií na predné aj zadné stehná, hrudník a chrbát.',
  },
  intro: {
    en: [
      'The plan is for you if you have trained for a few months, can squat and bench press with a bar on your own, and have three free days a week.',
      'In your first weeks at the gym, start with the beginner plan, which uses mostly machines. If you can train four days a week, look at the upper lower split, where each half of the body has its own days.',
      'This is general information for healthy adults. If you have a heart, metabolic or kidney condition, symptoms such as chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
    ],
    sk: [
      'Plán je pre teba, ak cvičíš už pár mesiacov, drep aj bench press s veľkou činkou zvládneš bez pomoci a v týždni si nájdeš tri voľné dni.',
      'Ak si vo fitku len prvé týždne, začni plánom pre začiatočníkov, ktorý stojí hlavne na strojoch. Ak môžeš chodiť štyrikrát do týždňa, pozri si upper lower split. Každá polovica tela v ňom má vlastné dni.',
      'Ide o všeobecné informácie pre zdravých dospelých. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po úraze či operácii, poraď sa najprv s lekárom.',
    ],
  },
  schedule: {
    en: ['Day A', 'Rest', 'Day B', 'Rest', 'Day C', 'Rest', 'Rest'],
    sk: ['Deň A', 'Voľno', 'Deň B', 'Voľno', 'Deň C', 'Voľno', 'Voľno'],
  },
  days: [
    {
      id: 'day-a',
      name: { en: 'Day A', sk: 'Deň A' },
      focus: { en: 'Squat first, then bench press and a row', sk: 'Najprv drep, potom bench press a príťahy' },
      slots: [
        { exercise: 'barbell-back-squat', sets: 4, reps: [5, 8], restSeconds: 150, swaps: ['machine-hack-squat', 'smith-machine-squat', 'standard-leg-press'] },
        { exercise: 'barbell-bench-press', sets: 3, reps: [6, 10], restSeconds: 150, swaps: ['flat-dumbbell-bench-press', 'machine-chest-press'] },
        { exercise: 'seated-cable-row', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-seated-row', 'barbell-bent-over-row'] },
        { exercise: 'machine-seated-leg-curl', sets: 3, reps: [10, 15], restSeconds: 75, swaps: ['machine-lying-leg-curl', 'hamstring-walkout'] },
        { exercise: 'standing-dumbbell-lateral-raise', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['machine-lateral-raise'] },
        { exercise: 'plank', sets: 3, reps: [30, 60], unit: 'seconds', restSeconds: 60, swaps: ['side-plank'] },
      ],
      note: {
        en: 'Before the first working set of squats, do two or three lighter sets: the empty bar, then about half and about three quarters of your working weight.',
        sk: 'Pred prvou pracovnou sériou drepu si daj dve až tri ľahšie série: prázdnu os, potom približne polovicu a tri štvrtiny pracovnej váhy.',
      },
    },
    {
      id: 'day-b',
      name: { en: 'Day B', sk: 'Deň B' },
      focus: { en: 'Deadlift and back, with leg press and an incline press', sk: 'Mŕtvy ťah a chrbát, k tomu leg press a tlaky hlavou hore' },
      slots: [
        { exercise: 'conventional-deadlift', sets: 3, reps: [4, 6], restSeconds: 180, swaps: ['barbell-romanian-deadlift-rdl', 'dumbbell-romanian-deadlift'] },
        { exercise: 'lat-pulldown', sets: 4, reps: [8, 12], restSeconds: 90, swaps: ['assisted-pull-up', 'pull-up'] },
        { exercise: 'incline-dumbbell-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-incline-chest-press'] },
        { exercise: 'standard-leg-press', sets: 3, reps: [10, 12], restSeconds: 120, swaps: ['seated-leg-press', 'machine-hack-squat'] },
        { exercise: 'shoulder-facepulls', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['machine-rear-delt-fly', 'bent-over-dumbbell-reverse-fly'] },
        { exercise: 'standing-dumbbell-bicep-curl', sets: 3, reps: [10, 12], restSeconds: 60, swaps: ['standing-cable-bicep-curl', 'barbell-curl'] },
      ],
      note: {
        en: 'Stop a deadlift set as soon as your back position changes, even if the plan still lists reps. With one of the swaps, do 8–10 reps.',
        sk: 'Sériu mŕtveho ťahu ukonči hneď, ako sa ti začne meniť poloha chrbta, aj keď ti podľa plánu ešte ostávajú opakovania. Pri náhradnom cviku urob 8–10 opakovaní.',
      },
    },
    {
      id: 'day-c',
      name: { en: 'Day C', sk: 'Deň C' },
      focus: { en: 'Overhead and dumbbell press, then one-sided work', sk: 'Tlak nad hlavu a tlaky s jednoručkami, potom jednostranné cviky' },
      slots: [
        { exercise: 'standing-barbell-overhead-press', sets: 3, reps: [5, 8], restSeconds: 150, swaps: ['seated-dumbbell-shoulder-press', 'machine-shoulder-press'] },
        { exercise: 'flat-dumbbell-bench-press', sets: 4, reps: [8, 10], restSeconds: 120, swaps: ['machine-chest-press', 'push-up'] },
        { exercise: 'dumbbell-romanian-deadlift', sets: 4, reps: [8, 12], restSeconds: 120, swaps: ['barbell-romanian-deadlift-rdl', 'cable-pull-through'] },
        { exercise: 'single-arm-dumbbell-row', sets: 3, reps: [8, 12], unit: 'reps-side', restSeconds: 60, swaps: ['machine-seated-row', 'inverted-row'] },
        { exercise: 'dumbbell-bulgarian-split-squat', sets: 3, reps: [8, 10], unit: 'reps-side', restSeconds: 90, swaps: ['dumbbell-reverse-lunge', 'dumbbell-step-up'] },
        { exercise: 'cable-triceps-pushdown', sets: 3, reps: [10, 15], restSeconds: 60, swaps: ['seated-overhead-dumbbell-triceps-extension', 'machine-dip'] },
      ],
      note: {
        en: 'On rows and split squats, start with your weaker side and do the same number of reps on the other one. Rest after both sides.',
        sk: 'Pri príťahoch jednoručky a bulharských drepoch začni slabšou stranou a druhou urob rovnaký počet opakovaní. Prestávku si daj až po oboch stranách.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Weeks 1–2', sk: '1.–2. týždeň' },
      title: { en: 'Find your weights', sk: 'Nájdi si pracovné váhy' },
      body: {
        en: 'Choose weights that leave about 3 reps in reserve and write them down. Note the seat and pin settings too, so week 3 starts without guessing.',
        sk: 'Vyber si váhy, pri ktorých ti na konci série ostanú v rezerve asi 3 opakovania, a zapíš si ich. Poznač si aj nastavenie sedadiel a dorazov, nech v 3. týždni nič nehádaš.',
      },
    },
    {
      label: { en: 'Weeks 3–5', sk: '3.–5. týždeň' },
      title: { en: 'Fill the rep range', sk: 'Doplň opakovania' },
      body: {
        en: 'Keep the weight and add reps until every set reaches the top number. Then take the smallest step up and start again from the bottom number.',
        sk: 'Váhu nechaj a pridávaj opakovania, kým sa vo všetkých sériách nedostaneš na horné číslo. Potom pridaj najmenší možný krok a začni znova od dolného čísla.',
      },
    },
    {
      label: { en: 'Weeks 6–7', sk: '6.–7. týždeň' },
      title: { en: 'The two hardest weeks', sk: 'Dva najťažšie týždne' },
      body: {
        en: 'End most sets with 1–2 reps left. Keep 2 in reserve on squats and deadlifts, where a failed rep costs the most.',
        sk: 'Väčšinu sérií konči s 1–2 opakovaniami v rezerve. Pri drepe a mŕtvom ťahu si nechaj vždy 2, tam ťa nevydarené opakovanie stojí najviac.',
      },
    },
    {
      label: { en: 'Week 8', sk: '8. týždeň' },
      title: { en: 'Half the sets, then decide', sk: 'Polovica sérií a rozhodnutie' },
      body: {
        en: 'Use your week 7 weights for about half the sets. Compare the log with week 2, then repeat the plan with one or two swapped exercises or move to four days.',
        sk: 'Ostaň pri váhach zo 7. týždňa, ale urob asi polovicu sérií. Porovnaj zápisky s 2. týždňom. Potom plán zopakuj s jedným či dvoma vymenenými cvikmi alebo prejdi na štyri tréningy.',
      },
    },
  ],
  sections: [
    {
      heading: { en: 'What makes days A, B and C different', sk: 'Čím sa líšia dni A, B a C' },
      html: {
        en: `<p>Every session trains your legs, a push and a pull. The change is in what comes first, while you have the most energy. The squat, the deadlift and the overhead press each get a day when they are not left for the end.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Day</th><th>First lift</th><th>Legs</th><th>Push</th><th>Pull</th></tr></thead><tbody>
<tr><th>A</th><td>Back squat, 5–8 reps</td><td>Squat, leg curl</td><td>Bench press</td><td>Seated cable row</td></tr>
<tr><th>B</th><td>Deadlift, 4–6 reps</td><td>Deadlift, leg press</td><td>Incline dumbbell press</td><td>Lat pulldown</td></tr>
<tr><th>C</th><td>Overhead press, 5–8 reps</td><td>Romanian deadlift, split squat</td><td>Overhead press, dumbbell bench press</td><td>One-arm row</td></tr>
</tbody></table></div>
<p>The heavy barbell work is limited to one or two lifts a day. The rest uses dumbbells, cables and machines, which are quicker to set up and easier on you when you are tired.</p>`,
        sk: `<p>V každom tréningu máš nohy, tlaky aj ťahy. Mení sa to, čo príde na rad ako prvé, keď máš najviac síl. Drep, mŕtvy ťah aj tlak nad hlavu majú svoj deň, v ktorom neostanú na koniec.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Deň</th><th>Prvý cvik</th><th>Nohy</th><th>Tlaky</th><th>Ťahy</th></tr></thead><tbody>
<tr><th>A</th><td>Drep, 5–8 opakovaní</td><td>Drep, zakopávanie</td><td>Bench press</td><td>Príťahy spodnej kladky</td></tr>
<tr><th>B</th><td>Mŕtvy ťah, 4–6 opakovaní</td><td>Mŕtvy ťah, leg press</td><td>Tlaky s jednoručkami hlavou hore</td><td>Sťahovanie hornej kladky</td></tr>
<tr><th>C</th><td>Tlak nad hlavu, 5–8 opakovaní</td><td>Rumunský mŕtvy ťah, bulharský drep</td><td>Tlak nad hlavu, tlaky s jednoručkami</td><td>Príťahy jednoručky</td></tr>
</tbody></table></div>
<p>Ťažké cviky s veľkou činkou sú v jednom dni najviac dva. Zvyšok tvoria jednoručky, kladky a stroje. Rýchlejšie ich nastavíš a ľahšie ich zvládneš aj v únave.</p>`,
      },
    },
    {
      heading: { en: 'Weekly sets per muscle', sk: 'Koľko sérií na sval vyjde za týždeň' },
      html: {
        en: `<p>The 2026 position stand of the American College of Sports Medicine links muscle growth with about 10 or more sets per muscle a week. This is how the plan spreads them.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Muscle</th><th>Day A</th><th>Day B</th><th>Day C</th><th>Week</th></tr></thead><tbody>
<tr><th>Quads</th><td>4</td><td>3</td><td>3</td><td>10</td></tr>
<tr><th>Hamstrings</th><td>3</td><td>3</td><td>4</td><td>10</td></tr>
<tr><th>Chest</th><td>3</td><td>3</td><td>4</td><td>10</td></tr>
<tr><th>Back</th><td>3</td><td>7</td><td>3</td><td>13</td></tr>
<tr><th>Shoulders</th><td>3</td><td>3</td><td>3</td><td>9</td></tr>
<tr><th>Biceps</th><td>0</td><td>3</td><td>0</td><td>3</td></tr>
<tr><th>Triceps</th><td>0</td><td>0</td><td>3</td><td>3</td></tr>
</tbody></table></div>
<p>The three deadlift sets on Day B are counted for both the hamstrings and the back. Arms look low on paper because every row and every press trains them as well. If you want to compare your own week, see <a href="/journal/weekly-set-distribution">how weekly sets add up</a>.</p>`,
        sk: `<p>Stanovisko organizácie American College of Sports Medicine z roku 2026 spája rast svalov s približne 10 a viac sériami na sval za týždeň. V tomto pláne sú rozdelené takto.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Sval</th><th>Deň A</th><th>Deň B</th><th>Deň C</th><th>Týždeň</th></tr></thead><tbody>
<tr><th>Predné stehná</th><td>4</td><td>3</td><td>3</td><td>10</td></tr>
<tr><th>Zadné stehná</th><td>3</td><td>3</td><td>4</td><td>10</td></tr>
<tr><th>Hrudník</th><td>3</td><td>3</td><td>4</td><td>10</td></tr>
<tr><th>Chrbát</th><td>3</td><td>7</td><td>3</td><td>13</td></tr>
<tr><th>Ramená</th><td>3</td><td>3</td><td>3</td><td>9</td></tr>
<tr><th>Biceps</th><td>0</td><td>3</td><td>0</td><td>3</td></tr>
<tr><th>Triceps</th><td>0</td><td>0</td><td>3</td><td>3</td></tr>
</tbody></table></div>
<p>Tri série mŕtveho ťahu v deň B rátame k zadným stehnám aj k chrbtu. Na ruky je sérií na papieri málo, lebo pracujú aj pri všetkých príťahoch a tlakoch. Ak si chceš porovnať vlastný týždeň, pozri si, <a href="/journal/weekly-set-distribution">ako sa týždenné série sčítavajú</a>.</p>`,
      },
    },
    {
      heading: { en: 'Fitting three sessions into a real week', sk: 'Ako si tri tréningy rozložiť v týždni' },
      html: {
        en: `<ul>
<li><strong>Best case:</strong> a free day after each session. Tuesday, Thursday and Saturday work as well as Monday, Wednesday and Friday.</li>
<li><strong>Two days in a row:</strong> pair A with C, so squats and deadlifts stay at least a day apart. For example Monday A, Tuesday C, Friday B.</li>
<li><strong>A missed session:</strong> do it on the next training day and continue in order. Do not merge two days into one.</li>
<li><strong>Only two sessions this week:</strong> do A and B, then open next week with C.</li>
</ul>
<h3>When you have 40 minutes</h3>
<p>Do the first four exercises and skip the last two. Keep the long rests on barbell lifts, because cutting them mostly costs you reps on the lifts that matter most here.</p>`,
        sk: `<ul>
<li><strong>Ideálne:</strong> po každom tréningu deň voľna. Utorok, štvrtok a sobota fungujú rovnako dobre ako pondelok, streda a piatok.</li>
<li><strong>Dva dni po sebe:</strong> spoj A a C, aby medzi drepom a mŕtvym ťahom ostal aspoň jeden deň. Napríklad pondelok A, utorok C, piatok B.</li>
<li><strong>Vynechaný tréning:</strong> urob ho v najbližší tréningový deň a pokračuj v poradí. Dva tréningy do jedného nespájaj.</li>
<li><strong>Tento týždeň stihneš len dva:</strong> daj A a B a ďalší týždeň začni dňom C.</li>
</ul>
<h3>Keď máš len 40 minút</h3>
<p>Urob prvé štyri cviky a posledné dva vynechaj. Dlhé prestávky pri veľkej činke si nechaj. Keď ich skrátiš, prídeš o opakovania práve pri cvikoch, na ktorých plán stojí.</p>`,
      },
    },
    {
      heading: { en: 'When to add weight', sk: 'Kedy pridať váhu' },
      html: {
        en: `<p>Wait until every set reaches the top of its rep range with a rep or two to spare. Then use the step for that type of lift.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Lift</th><th>Next step</th><th>If the step is too big</th></tr></thead><tbody>
<tr><th>Squat, deadlift</th><td>2.5–5 kg in total</td><td>Add one rep per set first</td></tr>
<tr><th>Bench press, overhead press</th><td>2.5 kg in total (two 1.25 kg plates)</td><td>Repeat the weight for one more week</td></tr>
<tr><th>Dumbbells</th><td>The next pair on the rack</td><td>Go 2 reps over the range, then try again</td></tr>
<tr><th>Machines and cables</th><td>One plate on the stack</td><td>Use the small add-on weight if there is one</td></tr>
</tbody></table></div>
<p>The <a href="/tools/plate-calculator">plate calculator</a> shows what to load on each side, and the <a href="/tools/starting-weight-calculator">starting weight calculator</a> gives you a first number for exercises you have not done yet. More ways to progress are in the guide to <a href="/journal/progressive-overload">progressive overload</a>.</p>
<p>None of this works from memory. Write down weight and reps after each set, on the <a href="/tools/workout-log-template">free printed log</a> or in an app such as LIFTAG.</p>`,
        sk: `<p>Počkaj, kým všetky série urobíš na hornej hranici opakovaní a jedno či dve ti ešte ostanú v rezerve. Potom pridaj podľa toho, o aký cvik ide.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Cvik</th><th>Ďalší krok</th><th>Ak je krok priveľký</th></tr></thead><tbody>
<tr><th>Drep, mŕtvy ťah</th><td>Spolu 2,5–5 kg</td><td>Najprv pridaj v každej sérii jedno opakovanie</td></tr>
<tr><th>Bench press, tlak nad hlavu</th><td>Spolu 2,5 kg (dva kotúče po 1,25 kg)</td><td>Ostaň na rovnakej váhe ešte týždeň</td></tr>
<tr><th>Jednoručky</th><td>Najbližší ťažší pár v stojane</td><td>Prekroč rozsah o 2 opakovania a skús to znova</td></tr>
<tr><th>Stroje a kladky</th><td>Jedna platnička na stroji</td><td>Použi malé prídavné závažie, ak ho stroj má</td></tr>
</tbody></table></div>
<p><a href="/tools/plate-calculator">Kalkulačka kotúčov</a> ti ukáže, čo naložiť na každú stranu. Pri cvikoch, ktoré ešte nepoznáš, ti prvé číslo navrhne <a href="/tools/starting-weight-calculator">kalkulačka začiatočnej váhy</a>. Ďalšie spôsoby, ako sa posúvať, nájdeš v článku o <a href="/journal/progressive-overload">postupnom zvyšovaní záťaže</a>.</p>
<p>Spamäti sa to ustrážiť nedá. Po každej sérii si zapíš váhu a opakovania, do <a href="/tools/workout-log-template">tréningového denníka na vytlačenie</a> alebo do aplikácie, napríklad LIFTAG.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Is a 3 day full body workout enough to build muscle?',
        answer: 'Yes, if the weekly sets and the effort are there. This plan has 10 or more weekly sets for the legs, chest and back, the level the American College of Sports Medicine connects with growth. Protein matters too: for people who lift, the benefit levels off at around 1.6 g per kg of body weight a day.',
      },
      {
        question: 'Can I do full body workouts three days in a row?',
        answer: 'You can get through it, but the second and third day will suffer, because the same muscles work each time. If two sessions have to follow each other, keep the squat day and the deadlift day apart. If your week allows only consecutive days, a split by muscle groups fits better.',
      },
      {
        question: 'How many exercises should a full body workout have?',
        answer: 'Six are enough: two for the legs, one or two pushes, one pull and one or two smaller exercises. With more than that you either rush the rests or stay well over an hour.',
      },
      {
        question: 'Is full body or a split better for three days a week?',
        answer: 'Studies that compare the same number of weekly sets find little difference between training a muscle once and several times a week. Full body is more practical on three days, because a missed session does not leave one muscle without any work that week.',
      },
      {
        question: 'Can I do cardio on the rest days?',
        answer: 'Yes. Walking, cycling or an easy run on free days counts towards the 150–300 minutes of moderate activity a week that the WHO recommends for adults. Avoid a hard run or intervals the day before squats or deadlifts.',
      },
      {
        question: 'How do I do this plan with only dumbbells?',
        answer: 'Use goblet squats, Romanian deadlifts, dumbbell presses and one-arm rows for the barbell lifts, and lunges for the leg press. If you train only with dumbbells all the time, the separate dumbbell full body plan is easier to follow than a list of swaps.',
      },
    ],
    sk: [
      {
        question: 'Stačí cvičiť 3x týždenne, ak chcem nabrať svaly?',
        answer: 'Áno, ak sedí počet sérií a námaha. V pláne je na nohy, hrudník aj chrbát 10 a viac sérií za týždeň, teda úroveň, ktorú American College of Sports Medicine spája s rastom svalov. Dôležité sú aj bielkoviny. U ľudí, ktorí posilňujú, sa ich prínos zastaví približne pri 1,6 g na kilogram telesnej hmotnosti denne.',
      },
      {
        question: 'Môžem cvičiť full body tri dni po sebe?',
        answer: 'Odcvičiť sa to dá, ale druhý a tretí deň budú slabšie, lebo zakaždým pracujú tie isté svaly. Ak musia ísť dva tréningy hneď za sebou, nech to nie je deň s drepom a deň s mŕtvym ťahom. Ak môžeš chodiť len dni po sebe, viac ti sadne split rozdelený podľa svalových skupín.',
      },
      {
        question: 'Koľko cvikov má mať full body tréning?',
        answer: 'Stačí šesť: dva na nohy, jeden alebo dva tlaky, jeden ťah a jeden či dva menšie cviky. Pri väčšom počte začneš skracovať prestávky alebo vo fitku ostaneš oveľa dlhšie než hodinu.',
      },
      {
        question: 'Je pri troch tréningoch lepší full body alebo split?',
        answer: 'Štúdie, ktoré porovnávali rovnaký počet sérií za týždeň, našli len malý rozdiel medzi tým, či sval cvičíš raz alebo viackrát. Pri troch dňoch je full body praktickejší, lebo keď jeden tréning vypadne, žiadny sval neostane celý týždeň bez práce.',
      },
      {
        question: 'Môžem v dňoch voľna robiť kardio?',
        answer: 'Áno. Chôdza, bicykel alebo ľahký beh sa ti rátajú do 150–300 minút strednej aktivity týždenne, ktoré dospelým odporúča WHO. Ostrému behu a intervalom sa vyhni deň pred drepom alebo mŕtvym ťahom.',
      },
      {
        question: 'Dá sa tento plán odcvičiť len s jednoručkami?',
        answer: 'Cviky s veľkou činkou nahraď goblet drepom, rumunským mŕtvym ťahom, tlakmi s jednoručkami a príťahmi jednoručky, leg press zasa výpadmi. Ak cvičíš s jednoručkami stále, jednoduchší než zoznam náhrad bude samostatný full body plán s jednoručkami.',
      },
    ],
  },
  sources: [
    { label: 'ACSM position stand, Currier et al. 2026, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000003897' },
    { label: 'Schoenfeld et al. 2019, Journal of Sports Sciences', url: 'https://doi.org/10.1080/02640414.2018.1555906' },
    { label: 'Morton et al. 2018, British Journal of Sports Medicine', url: 'https://doi.org/10.1136/bjsports-2017-097608' },
    { label: 'WHO guidelines 2020, British Journal of Sports Medicine', url: 'https://doi.org/10.1136/bjsports-2020-102955' },
    { label: 'ACSM screening, Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/workout-plans/upper-lower-split',
    '/workout-plans/beginner-gym-workout-plan',
    '/workout-plans/dumbbell-full-body-workout',
    '/tools/workout-log-template',
  ],
}
