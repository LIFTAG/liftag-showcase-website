import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: '12-week-gym-workout-plan',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'beginner',
  daysPerWeek: '3',
  weeks: 12,
  minutes: [45, 65],
  equipment: {
    en: 'Machines and cables, dumbbells from week 5, one barbell lift',
    sk: 'Stroje a kladky, od 5. týždňa jednoručky a jeden cvik s veľkou činkou',
  },
  name: {
    en: '12-week gym workout plan',
    sk: '12-týždňový tréningový plán',
  },
  summary: {
    en: 'Three months in three phases: learn the machines, move on to dumbbells and the bench press, then add sets. Three full body days a week.',
    sk: 'Tri mesiace v troch fázach: najprv stroje, potom jednoručky a bench press, nakoniec viac sérií. Tri tréningy na celé telo týždenne.',
  },
  seoTitle: {
    en: '12 Week Gym Workout Plan for Beginners | LIFTAG',
    sk: '12-týždňový tréningový plán do fitka (3 mesiace) | LIFTAG',
  },
  description: {
    en: 'A 12 week workout plan for beginners in three phases: machines, then dumbbells, then more sets. With sets, reps and how to measure progress.',
    sk: '12-týždňový tréningový plán pre začiatočníkov: najprv stroje, potom jednoručky a viac sérií. Všetky tréningy, opakovania a meranie pokroku.',
  },
  h1: {
    en: '12 week gym workout plan for beginners',
    sk: '12-týždňový tréningový plán do fitka pre začiatočníkov',
  },
  answer: {
    en: 'This 12 week gym plan has three full body sessions a week, split into three phases of four weeks. In weeks 1–4 you learn the movements on machines, in weeks 5–8 you add dumbbells and the bench press, and in weeks 9–12 you do more sets. Judge it by your log: more reps or more weight on the same exercise than when you started it.',
    sk: 'Tento tréningový plán na 3 mesiace má tri tréningy na celé telo týždenne a tri fázy po štyri týždne. V 1.–4. týždni sa naučíš pohyby na strojoch, v 5.–8. týždni pribudnú jednoručky a bench press a v 9.–12. týždni urobíš viac sérií. Výsledok posudzuj podľa zápiskov: viac opakovaní alebo vyššia váha pri tom istom cviku než na začiatku.',
  },
  intro: {
    en: [
      'The plan is written for a first proper block in the gym. You need no experience with barbells, only three days a week and a gym with the usual machines.',
      'If you want to start with something shorter, take the beginner plan and come back later. If you have lifted regularly for months, the first phase will be too easy for you, so choose the 3-day full body workout.',
      'The sessions are general guidance for healthy adults. Talk to a doctor before you start if you have a heart, metabolic or kidney condition, symptoms such as chest pain or dizziness, are pregnant, or are recovering from an injury or surgery.',
    ],
    sk: [
      'Plán je určený na prvé súvislé tri mesiace vo fitku. Skúsenosti s veľkou činkou nepotrebuješ. Stačia tri dni v týždni a fitko s bežnými strojmi.',
      'Ak chceš začať niečím kratším, vezmi si plán pre začiatočníkov a k tomuto sa vráť neskôr. Ak už pár mesiacov pravidelne posilňuješ, prvá fáza bude pre teba príliš ľahká a viac ti dá full body plán 3x týždenne.',
      'Tréningy sú všeobecné odporúčanie pre zdravých dospelých. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po úraze či operácii, pred začiatkom sa poraď s lekárom.',
    ],
  },
  schedule: {
    en: ['Day A', 'Rest', 'Day B', 'Rest', 'Day C', 'Rest', 'Rest'],
    sk: ['Deň A', 'Voľno', 'Deň B', 'Voľno', 'Deň C', 'Voľno', 'Voľno'],
  },
  days: [
    {
      id: 'day-a',
      name: { en: 'Day A, weeks 1–4', sk: 'Deň A, 1.–4. týždeň' },
      focus: { en: 'Whole body on machines, leg press first', sk: 'Celé telo na strojoch, prvý je leg press' },
      slots: [
        { exercise: 'standard-leg-press', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['seated-leg-press', 'bodyweight-squat'] },
        { exercise: 'machine-chest-press', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['machine-incline-chest-press', 'incline-push-up'] },
        { exercise: 'machine-seated-row', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['seated-cable-row'] },
        { exercise: 'machine-seated-leg-curl', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['machine-lying-leg-curl', 'glute-bridge'] },
        { exercise: 'machine-lateral-raise', sets: 2, reps: [12, 15], restSeconds: 60, swaps: ['standing-dumbbell-lateral-raise'] },
        { exercise: 'plank', sets: 2, reps: [20, 40], unit: 'seconds', restSeconds: 60, swaps: ['side-plank'] },
      ],
      note: {
        en: 'In week 1 do two sets of every exercise and use the extra time to set the seats and pads.',
        sk: 'V 1. týždni urob z každého cviku dve série a čas navyše využi na nastavenie sedadiel a opierok.',
      },
    },
    {
      id: 'day-b',
      name: { en: 'Day B, weeks 1–4', sk: 'Deň B, 1.–4. týždeň' },
      focus: { en: 'Glutes, back and shoulders on machines', sk: 'Zadok, chrbát a ramená na strojoch' },
      slots: [
        { exercise: 'machine-hip-thrust', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['glute-bridge', 'cable-pull-through'] },
        { exercise: 'lat-pulldown', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['assisted-pull-up'] },
        { exercise: 'machine-shoulder-press', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['seated-dumbbell-shoulder-press'] },
        { exercise: 'machine-leg-extension', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['bodyweight-squat', 'seated-leg-press'] },
        { exercise: 'machine-incline-chest-press', sets: 2, reps: [10, 12], restSeconds: 90, swaps: ['machine-chest-press', 'pec-deck-flys'] },
        { exercise: 'dead-bug', sets: 2, reps: [8, 10], unit: 'reps-side', restSeconds: 60, swaps: ['cable-pallof-press'] },
      ],
    },
    {
      id: 'day-c',
      name: { en: 'Day C, weeks 1–4', sk: 'Deň C, 1.–4. týždeň' },
      focus: { en: 'Whole body again, plus arms', sk: 'Znova celé telo a k tomu ruky' },
      slots: [
        { exercise: 'seated-leg-press', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['standard-leg-press', 'dumbbell-goblet-squat'] },
        { exercise: 'seated-cable-row', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['machine-seated-row'] },
        { exercise: 'machine-chest-press', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['incline-push-up', 'pec-deck-flys'] },
        { exercise: 'machine-lying-leg-curl', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['machine-seated-leg-curl'] },
        { exercise: 'machine-preacher-curl', sets: 2, reps: [10, 12], restSeconds: 60, swaps: ['standing-cable-bicep-curl', 'standing-dumbbell-bicep-curl'] },
        { exercise: 'cable-triceps-pushdown', sets: 2, reps: [10, 12], restSeconds: 60, swaps: ['machine-dip'] },
      ],
    },
    {
      id: 'day-a-weeks-5-12',
      name: { en: 'Day A, weeks 5–12', sk: 'Deň A, 5.–12. týždeň' },
      focus: { en: 'Goblet squat, dumbbell bench press and a row', sk: 'Goblet drep, tlaky s jednoručkami a príťahy' },
      slots: [
        { exercise: 'dumbbell-goblet-squat', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['smith-machine-squat', 'standard-leg-press'] },
        { exercise: 'flat-dumbbell-bench-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-chest-press', 'push-up'] },
        { exercise: 'seated-cable-row', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-seated-row', 'inverted-row'] },
        { exercise: 'machine-seated-leg-curl', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['machine-lying-leg-curl'] },
        { exercise: 'standing-dumbbell-lateral-raise', sets: 2, reps: [12, 15], restSeconds: 60, swaps: ['machine-lateral-raise'] },
        { exercise: 'plank', sets: 2, reps: [30, 60], unit: 'seconds', restSeconds: 60, swaps: ['side-plank'] },
      ],
      note: {
        en: 'From week 9, do 4 sets of the first three exercises. The same goes for days B and C.',
        sk: 'Od 9. týždňa rob z prvých troch cvikov 4 série. Platí to aj pre dni B a C.',
      },
    },
    {
      id: 'day-b-weeks-5-12',
      name: { en: 'Day B, weeks 5–12', sk: 'Deň B, 5.–12. týždeň' },
      focus: { en: 'Romanian deadlift, pulldown and shoulders', sk: 'Rumunský mŕtvy ťah, horná kladka a ramená' },
      slots: [
        { exercise: 'dumbbell-romanian-deadlift', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['cable-pull-through', 'back-extension-hyperextension'] },
        { exercise: 'lat-pulldown', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['assisted-pull-up'] },
        { exercise: 'seated-dumbbell-shoulder-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-shoulder-press'] },
        { exercise: 'standard-leg-press', sets: 3, reps: [10, 12], restSeconds: 120, swaps: ['seated-leg-press', 'machine-hack-squat'] },
        { exercise: 'incline-dumbbell-press', sets: 2, reps: [8, 12], restSeconds: 90, swaps: ['machine-incline-chest-press', 'pec-deck-flys'] },
        { exercise: 'standing-dumbbell-bicep-curl', sets: 2, reps: [10, 12], restSeconds: 60, swaps: ['machine-preacher-curl', 'hammer-curls'] },
      ],
    },
    {
      id: 'day-c-weeks-5-12',
      name: { en: 'Day C, weeks 5–12', sk: 'Deň C, 5.–12. týždeň' },
      focus: { en: 'Hack squat and your first barbell lift', sk: 'Hacken drep a prvý cvik s veľkou činkou' },
      slots: [
        { exercise: 'machine-hack-squat', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['standard-leg-press', 'smith-machine-squat'] },
        { exercise: 'barbell-bench-press', sets: 3, reps: [6, 10], restSeconds: 150, swaps: ['flat-dumbbell-bench-press', 'machine-chest-press'] },
        { exercise: 'single-arm-dumbbell-row', sets: 3, reps: [8, 12], unit: 'reps-side', restSeconds: 60, swaps: ['machine-seated-row', 'seated-cable-row'] },
        { exercise: 'machine-hip-thrust', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['barbell-hip-thrust', 'cable-pull-through'] },
        { exercise: 'cable-triceps-pushdown', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['machine-dip', 'seated-overhead-dumbbell-triceps-extension'] },
        { exercise: 'cable-pallof-press', sets: 2, reps: [8, 12], unit: 'reps-side', restSeconds: 60, swaps: ['dead-bug'] },
      ],
      note: {
        en: 'Do the first bench press sessions with the empty bar and with a spotter or safety arms. An empty Olympic bar usually weighs 20 kg.',
        sk: 'Prvé tréningy bench pressu odcvič s prázdnou osou a s istením alebo bezpečnostnými dorazmi. Prázdna olympijská os váži zvyčajne 20 kg.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Weeks 1–4', sk: '1.–4. týždeň' },
      title: { en: 'Learn', sk: 'Nauč sa pohyby' },
      body: {
        en: 'Three machine sessions, repeated until the settings and movements feel familiar. Two sets of everything in week 1, the full list from week 2. Stop each set with about 3 reps left.',
        sk: 'Tri tréningy na strojoch opakuj, kým ti nastavenia aj pohyby neprejdú do krvi. V 1. týždni po dve série, od 2. týždňa celý zoznam. Každú sériu skonči asi s 3 opakovaniami v rezerve.',
      },
    },
    {
      label: { en: 'Weeks 5–8', sk: '5.–8. týždeň' },
      title: { en: 'Build', sk: 'Pridaj voľné váhy' },
      body: {
        en: 'Dumbbells and cables take over most of the main exercises and the bench press joins on Day C. Expect to use less weight than on the machines at first. Stop with 2–3 reps left.',
        sk: 'Väčšinu hlavných cvikov prevezmú jednoručky a kladky, v deň C pribudne bench press. Počítaj s tým, že zo začiatku použiješ menšiu váhu než na strojoch. Konči s 2–3 opakovaniami v rezerve.',
      },
    },
    {
      label: { en: 'Weeks 9–12', sk: '9.–12. týždeň' },
      title: { en: 'Push', sk: 'Pridaj série' },
      body: {
        en: 'Keep the exercises and add a fourth set to the first three of each day. Finish sets with 1–2 reps left. Stay at three days unless you have a good reason to add a fourth.',
        sk: 'Cviky ostávajú, pri prvých troch v každom dni pribudne štvrtá séria. Konči s 1–2 opakovaniami v rezerve. Ak nemáš dobrý dôvod pridať štvrtý deň, ostaň pri troch.',
      },
    },
  ],
  sections: [
    {
      heading: { en: 'The 12 weeks at a glance', sk: 'Prehľad 12 týždňov' },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Weeks</th><th>Main tools</th><th>Sets on the main lifts</th><th>Weekly sets: quads, chest, back</th><th>Reps left</th></tr></thead><tbody>
<tr><th>1</th><td>Machines</td><td>2</td><td>6, 6, 6</td><td>3 or more</td></tr>
<tr><th>2–4</th><td>Machines</td><td>3</td><td>9, 8, 9</td><td>about 3</td></tr>
<tr><th>5–8</th><td>Dumbbells, cables, bench press</td><td>3</td><td>9, 8, 9</td><td>2–3</td></tr>
<tr><th>9–12</th><td>The same as weeks 5–8</td><td>4</td><td>11, 10, 12</td><td>1–2</td></tr>
</tbody></table></div>
<p>The first eight weeks follow what the American College of Sports Medicine recommended for new lifters in 2009: two to three full body days a week, with one to three sets of 8–12 repetitions. The fourth set comes late on purpose. By week 9 you know the exercises, so the extra time goes into work and not into finding the right seat height.</p>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Týždne</th><th>Na čom cvičíš</th><th>Série pri hlavných cvikoch</th><th>Série za týždeň: predné stehná, hrudník, chrbát</th><th>Opakovania v rezerve</th></tr></thead><tbody>
<tr><th>1.</th><td>Stroje</td><td>2</td><td>6, 6, 6</td><td>3 a viac</td></tr>
<tr><th>2.–4.</th><td>Stroje</td><td>3</td><td>9, 8, 9</td><td>asi 3</td></tr>
<tr><th>5.–8.</th><td>Jednoručky, kladky, bench press</td><td>3</td><td>9, 8, 9</td><td>2–3</td></tr>
<tr><th>9.–12.</th><td>To isté ako v 5.–8. týždni</td><td>4</td><td>11, 10, 12</td><td>1–2</td></tr>
</tbody></table></div>
<p>Prvých osem týždňov sa drží toho, čo začiatočníkom v roku 2009 odporučila American College of Sports Medicine: dva až tri tréningy na celé telo týždenne, v nich jedna až tri série po 8–12 opakovaní. Štvrtá séria prichádza neskoro zámerne. V 9. týždni už cviky poznáš, takže čas navyše minieš na cvičenie a nie na hľadanie správnej výšky sedadla.</p>`,
      },
    },
    {
      heading: { en: 'Moving from machines to dumbbells in week 5', sk: 'Prechod zo strojov na jednoručky v 5. týždni' },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Weeks 1–4</th><th>From week 5</th><th>What feels different</th></tr></thead><tbody>
<tr><td><a href="/exercises/standard-leg-press">Leg press</a></td><td><a href="/exercises/dumbbell-goblet-squat">Goblet squat</a>, hack squat</td><td>The goblet squat needs balance, and holding the dumbbell tires your upper back</td></tr>
<tr><td><a href="/exercises/machine-chest-press">Chest press machine</a></td><td><a href="/exercises/flat-dumbbell-bench-press">Dumbbell bench press</a>, bench press</td><td>Each arm works alone and may shake in the first sessions</td></tr>
<tr><td><a href="/exercises/machine-shoulder-press">Shoulder press machine</a></td><td><a href="/exercises/seated-dumbbell-shoulder-press">Seated dumbbell press</a></td><td>Getting the dumbbells to your shoulders is part of the set</td></tr>
<tr><td><a href="/exercises/machine-seated-row">Seated row machine</a></td><td>Cable row, <a href="/exercises/single-arm-dumbbell-row">one-arm row</a></td><td>No chest pad, so you hold your own torso still</td></tr>
</tbody></table></div>
<p>A 2023 review found no difference in muscle growth between machines and free weights. If you like a machine better, keep it for all 12 weeks. The switch is there to teach you more movements, so that you can train in any gym.</p>
<p>For the first dumbbell session, take the number from the <a href="/tools/starting-weight-calculator">starting weight calculator</a> and go one pair lighter if the first set feels unsteady.</p>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>1.–4. týždeň</th><th>Od 5. týždňa</th><th>Čo bude iné</th></tr></thead><tbody>
<tr><td><a href="/exercises/standard-leg-press">Leg press</a></td><td><a href="/exercises/dumbbell-goblet-squat">Goblet drep</a>, hacken drep</td><td>Pri goblet drepe treba držať rovnováhu a jednoručka pri hrudi unaví aj horný chrbát</td></tr>
<tr><td><a href="/exercises/machine-chest-press">Tlaky na hrudník na stroji</a></td><td><a href="/exercises/flat-dumbbell-bench-press">Tlaky s jednoručkami na lavičke</a>, bench press</td><td>Každá ruka pracuje zvlášť a v prvých tréningoch sa môže triasť</td></tr>
<tr><td><a href="/exercises/machine-shoulder-press">Tlaky na ramená na stroji</a></td><td><a href="/exercises/seated-dumbbell-shoulder-press">Tlaky s jednoručkami v sede</a></td><td>K sérii patrí aj to, ako jednoručky dostaneš k ramenám</td></tr>
<tr><td><a href="/exercises/machine-seated-row">Príťahy na stroji</a></td><td>Príťahy spodnej kladky, <a href="/exercises/single-arm-dumbbell-row">príťahy jednoručky</a></td><td>Hrudník nemáš o čo oprieť, trup si držíš bez pomoci</td></tr>
</tbody></table></div>
<p>Prehľad štúdií z roku 2023 nenašiel v raste svalov rozdiel medzi strojmi a voľnými váhami. Ak ti niektorý stroj sadne viac, pokojne pri ňom ostaň celých 12 týždňov. Zmena ťa má naučiť viac pohybov, aby ti nerobilo problém cvičiť v ktoromkoľvek fitku.</p>
<p>Na prvý tréning s jednoručkami si vezmi číslo z <a href="/tools/starting-weight-calculator">kalkulačky začiatočnej váhy</a>. Ak je prvá séria neistá, zober o jeden pár ľahšie.</p>`,
      },
    },
    {
      heading: { en: 'How to measure progress over 3 months', sk: 'Ako merať pokrok počas 3 mesiacov' },
      html: {
        en: `<p>Use the reps and weights in your log. How a body looks after 12 weeks differs a lot from person to person, so a date in the calendar is a poor test. Your numbers on one exercise are easy to compare.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>When</th><th>What to write down</th><th>What to compare it with</th></tr></thead><tbody>
<tr><th>Week 2</th><td>Weight and reps on leg press, chest press, seated row and pulldown</td><td>Nothing yet, this is your starting line</td></tr>
<tr><th>Week 4</th><td>The same four exercises</td><td>Week 2</td></tr>
<tr><th>Week 5</th><td>Goblet squat, dumbbell bench press, Romanian deadlift, bench press</td><td>A new starting line for the new exercises</td></tr>
<tr><th>Weeks 8 and 12</th><td>The exercises from week 5, plus the pulldown</td><td>Week 5, and week 2 for the pulldown</td></tr>
</tbody></table></div>
<p>Add weight when you beat the top of the rep range by 1–2 reps in two sessions in a row, and add only 2–10%. If a number has not moved for three weeks, read up on <a href="/journal/progressive-overload">progressive overload</a> before you change the plan.</p>
<p>A 2016 review found that people who record their progress are more likely to reach their goals. The <a href="/tools/workout-log-template">free log template</a> is enough. If you prefer your phone, LIFTAG is a free app that keeps your sets, personal records and body weight in one place.</p>`,
        sk: `<p>Sleduj opakovania a váhy v zápiskoch. To, ako telo vyzerá po 12 týždňoch, sa medzi ľuďmi veľmi líši, preto je dátum v kalendári zlé meradlo. Výkon v jednom cviku sa porovnáva ľahko.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Kedy</th><th>Čo si zapísať</th><th>S čím to porovnať</th></tr></thead><tbody>
<tr><th>2. týždeň</th><td>Váhu a opakovania pri leg presse, tlakoch na hrudník, príťahoch v sede a hornej kladke</td><td>Zatiaľ s ničím, toto je tvoj štart</td></tr>
<tr><th>4. týždeň</th><td>Tie isté štyri cviky</td><td>S 2. týždňom</td></tr>
<tr><th>5. týždeň</th><td>Goblet drep, tlaky s jednoručkami, rumunský mŕtvy ťah, bench press</td><td>Nový štart pre nové cviky</td></tr>
<tr><th>8. a 12. týždeň</th><td>Cviky z 5. týždňa a k nim hornú kladku</td><td>S 5. týždňom, hornú kladku s 2. týždňom</td></tr>
</tbody></table></div>
<p>Váhu zvýš, keď hornú hranicu prekročíš o 1–2 opakovania v dvoch tréningoch po sebe, a pridaj len 2–10 %. Ak sa číslo tri týždne nepohlo, skôr než začneš meniť plán, prečítaj si o <a href="/journal/progressive-overload">postupnom zvyšovaní záťaže</a>.</p>
<p>Prehľad štúdií z roku 2016 zistil, že ľudia, ktorí si zaznamenávajú pokrok, dosiahnu svoj cieľ častejšie. Stačí ti <a href="/tools/workout-log-template">tréningový denník na stiahnutie zadarmo</a>. Ak máš radšej telefón, LIFTAG je bezplatná aplikácia, v ktorej máš série, osobné rekordy aj telesnú hmotnosť na jednom mieste.</p>`,
      },
    },
    {
      heading: { en: 'Three or four days in weeks 9–12', sk: 'Tri alebo štyri dni v 9.–12. týždni' },
      html: {
        en: `<p>Three days are the default until the end. The fourth set already gives you more work, and one more session is one more thing to miss. A fourth day makes sense when all of this is true:</p>
<ul>
<li>You did nearly every session in weeks 5–8.</li>
<li>You feel ready again by the next training day.</li>
<li>You can name four fixed days in your week.</li>
</ul>
<p>In that case follow the <a href="/workout-plans/upper-lower-split">upper lower split</a> in weeks 9–12. Use the weights you already know, do 3 sets wherever it lists 4, and take the listed swaps for the back squat and the deadlift if nobody has taught you those lifts yet.</p>
<h3>If you lose a week</h3>
<p>Repeat the last week you completed and move the rest of the plan by one week. Nothing breaks when 12 weeks take 13 or 14. After a gap of two weeks or longer, go back to the start of the current phase.</p>`,
        sk: `<p>Základom sú tri dni až do konca. Viac práce ti pridá už štvrtá séria a čím viac tréningov máš v týždni, tým ľahšie niektorý vypadne. Štvrtý deň má zmysel, ak platí toto všetko:</p>
<ul>
<li>Z 5.–8. týždňa máš odcvičené takmer všetky tréningy.</li>
<li>Do ďalšieho tréningového dňa sa stihneš zotaviť.</li>
<li>Vieš si v týždni určiť štyri pevné dni.</li>
</ul>
<p>Vtedy v 9.–12. týždni cvič podľa plánu <a href="/workout-plans/upper-lower-split">upper lower split</a>. Použi váhy, ktoré už poznáš, a tam, kde sú napísané 4 série, urob 3. Ak ťa drep s veľkou činkou a mŕtvy ťah ešte nikto neučil, vyber si namiesto nich uvedené náhrady.</p>
<h3>Keď ti vypadne týždeň</h3>
<p>Zopakuj posledný týždeň, ktorý máš celý, a zvyšok plánu posuň. Nič sa nestane, ak z 12 týždňov bude 13 alebo 14. Po pauze dva týždne a dlhšej sa vráť na začiatok fázy, v ktorej si.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Is 12 weeks enough to see results from the gym?',
        answer: 'It is enough to learn the main exercises and to compare your numbers fairly, for example the reps on the leg press in week 2 and week 4. How much your body changes in that time depends on your starting point, food, sleep and how many sessions you do. No plan can promise a certain look by week 12.',
      },
      {
        question: 'How many days a week should a beginner work out?',
        answer: 'Two to three full body days, with a free day in between. The American College of Sports Medicine recommends this range for novices. If you can only manage two, do days A and B in one week, then C and A in the next, and keep rotating.',
      },
      {
        question: 'Can I do the whole 12 week plan on machines?',
        answer: 'Yes. Keep the three sessions from weeks 1–4 and still add the fourth set to the first three exercises in weeks 9–12. Muscles grow on machines as well as with free weights, and you get stronger mainly at what you practise.',
      },
      {
        question: 'How long does it take before going to the gym becomes a habit?',
        answer: 'A 2024 review put the median at 59–66 days for health habits, with a range from 4 to 335 days. Averages were higher, 106–154 days. So 12 weeks (84 days) is longer than the median, and needing more time is normal. Gym habits in particular tend to take months.',
      },
      {
        question: 'Do I need to change the exercises every few weeks?',
        answer: 'No. Here they change once, in week 5, because you are ready for harder versions. The rest of the time they stay the same, since you can only see progress on an exercise you repeat.',
      },
      {
        question: 'What should I do after the 12 weeks?',
        answer: 'If three days suit you, continue with the 3-day full body workout, which brings in the back squat and the deadlift. If you want to train four days a week, take the upper lower split. Carry your last weights over, so you do not start from zero.',
      },
    ],
    sk: [
      {
        question: 'Stačia 3 mesiace na výsledky z fitka?',
        answer: 'Tri mesiace stačia na zvládnutie hlavných cvikov a na poctivé porovnanie čísel, napríklad opakovaní na leg presse v 2. a 4. týždni. To, ako sa za ten čas zmení telo, závisí od toho, odkiaľ začínaš, od jedla, spánku a počtu odcvičených tréningov. Konkrétny vzhľad do 12. týždňa ti žiadny plán sľúbiť nemôže.',
      },
      {
        question: 'Koľkokrát do týždňa má začiatočník cvičiť?',
        answer: 'Dva až tri tréningy na celé telo, medzi nimi deň voľna. Taký rozsah odporúča začiatočníkom aj American College of Sports Medicine. Ak stíhaš len dva, daj jeden týždeň dni A a B, ďalší C a A a takto ich striedaj.',
      },
      {
        question: 'Dá sa celý 12-týždňový plán odcvičiť na strojoch?',
        answer: 'Áno. Ostaň pri troch tréningoch z 1.–4. týždňa a v 9.–12. týždni aj tak pridaj štvrtú sériu k prvým trom cvikom. Svaly rastú na strojoch rovnako ako pri voľných váhach a sila sa zlepšuje hlavne v tom, čo trénuješ.',
      },
      {
        question: 'Ako dlho trvá, kým sa z fitka stane zvyk?',
        answer: 'Prehľad štúdií z roku 2024 uvádza pri návykoch spojených so zdravím medián 59–66 dní, rozpätie však bolo od 4 do 335 dní. Priemery boli vyššie, 106–154 dní. Dvanásť týždňov (84 dní) je teda viac než medián a je normálne, ak potrebuješ dlhšie. Práve pri fitku to býva otázka mesiacov.',
      },
      {
        question: 'Treba cviky každých pár týždňov meniť?',
        answer: 'Netreba. V tomto pláne sa menia raz, v 5. týždni, keď už zvládneš ťažšie verzie. Inak ostávajú rovnaké, lebo pokrok uvidíš len pri cviku, ktorý opakuješ.',
      },
      {
        question: 'Čo robiť po 12 týždňoch?',
        answer: 'Ak ti vyhovujú tri dni, pokračuj full body plánom 3x týždenne, v ktorom pribudne drep s veľkou činkou a mŕtvy ťah. Ak chceš cvičiť štyrikrát, vezmi si upper lower split. Posledné váhy si prenes, nech nezačínaš od nuly.',
      },
    ],
  },
  sources: [
    { label: 'ACSM position stand 2009, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0b013e3181915670' },
    { label: 'Haugen et al. 2023, BMC Sports Science, Medicine and Rehabilitation', url: 'https://doi.org/10.1186/s13102-023-00713-4' },
    { label: 'Harkin et al. 2016, Psychological Bulletin', url: 'https://doi.org/10.1037/bul0000025' },
    { label: 'Singh et al. 2024, Healthcare', url: 'https://doi.org/10.3390/healthcare12232488' },
    { label: 'Buyalskaya et al. 2023, PNAS', url: 'https://doi.org/10.1073/pnas.2216115120' },
    { label: 'ACSM screening, Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/workout-plans/beginner-gym-workout-plan',
    '/workout-plans/3-day-full-body-workout',
    '/journal/first-day-at-the-gym',
    '/tools/workout-log-template',
  ],
}
