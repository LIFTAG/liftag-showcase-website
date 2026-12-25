import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: 'dumbbell-full-body-workout',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'beginner',
  daysPerWeek: '3',
  weeks: 6,
  minutes: [35, 45],
  equipment: {
    en: 'One or two pairs of dumbbells and a bench',
    sk: 'Jeden alebo dva páry jednoručiek a lavička',
  },
  name: {
    en: 'Dumbbell full body plan',
    sk: 'Full body s jednoručkami',
  },
  summary: {
    en: 'Two dumbbell sessions you alternate three days a week, at home or in the gym, with a no-bench version.',
    sk: 'Dva tréningy s jednoručkami, ktoré striedaš tri dni v týždni, doma alebo vo fitku, s verziou bez lavičky.',
  },
  seoTitle: {
    en: 'Dumbbell Full Body Workout: 3 Days a Week | LIFTAG',
    sk: 'Full body s jednoručkami doma: plán na 3 dni | LIFTAG',
  },
  description: {
    en: 'A full body dumbbell workout for home or gym: two sessions, 3 days a week, 35–45 minutes. Which dumbbells you need, no-bench swaps and progression.',
    sk: 'Cvičenie s jednoručkami doma aj vo fitku: dva full body tréningy, 3x týždenne, 35–45 minút. Aké jednoručky treba, náhrady bez lavičky a ako pridávať.',
  },
  h1: {
    en: 'Dumbbell full body workout: a 3-day plan for home or gym',
    sk: 'Full body s jednoručkami: plán na 3 dni v týždni doma aj vo fitku',
  },
  answer: {
    en: 'This dumbbell full body workout has two sessions, A and B, that you alternate three days a week, 35–45 minutes each. Both contain a squat or a lunge, a press, a row and an exercise for the back of the thighs, so one or two pairs of dumbbells and a bench cover the whole body. Every exercise that uses the bench also has a floor or standing version.',
    sk: 'Tento full body plán s jednoručkami má dva tréningy, A a B, ktoré striedaš tri dni v týždni, každý na 35–45 minút. V oboch je drep alebo výpad, tlak, príťah a cvik na zadné stehná, takže na celé telo stačí jeden či dva páry jednoručiek a lavička. Každý cvik na lavičke má aj verziu na zemi alebo v stoji.',
  },
  intro: {
    en: [
      'The plan suits you if you train at home, or if you prefer the dumbbell area of the gym to the machines. It works for a first training block and for a return after time off.',
      'You need floor space for one mat, dumbbells you can hold safely, and shoes or bare feet that do not slip. A bench is useful but not required.',
      'Pick another plan if you have access to a gym and want the easiest start (machines are simpler to learn, see the 4-week beginner plan), or if your heaviest dumbbells already feel easy for 20 goblet squats.',
      'This is general information for healthy adults. If you have a heart, metabolic or kidney condition, get chest pain, dizziness or similar symptoms, are pregnant, or are recovering from an injury or surgery, ask a doctor first, above all if you train alone at home.',
    ],
    sk: [
      'Plán ti sadne, ak cvičíš doma alebo ak máš vo fitku radšej jednoručky než stroje. Hodí sa na úplný začiatok aj na návrat po pauze.',
      'Potrebuješ miesto na jednu podložku, jednoručky, ktoré bezpečne udržíš, a obuv, ktorá sa nešmýka (alebo cvič naboso). Lavička pomôže, ale nie je nutná.',
      'Iný plán si vyber, ak máš fitko po ruke a chceš čo najľahší začiatok (stroje sa učia ľahšie, pozri si 4-týždňový plán pre začiatočníkov) alebo ak s najťažšou jednoručkou bez námahy urobíš 20 goblet drepov.',
      'Ide o všeobecné informácie pre zdravých dospelých. Ak máš ochorenie srdca, obličiek alebo látkovej výmeny, bolesti na hrudníku, závraty či podobné príznaky, ak si tehotná alebo sa zotavuješ po úraze či operácii, opýtaj sa najprv lekára. Platí to najmä vtedy, keď cvičíš doma a nikto pri tebe nie je.',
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
      focus: { en: 'Squat, bench press, row, hinge', sk: 'Drep, tlaky na lavičke, príťahy, rumunský mŕtvy ťah' },
      slots: [
        { exercise: 'dumbbell-goblet-squat', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['dumbbell-bulgarian-split-squat', 'bodyweight-squat'] },
        { exercise: 'flat-dumbbell-bench-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['dumbbell-floor-press', 'push-up'] },
        { exercise: 'single-arm-dumbbell-row', sets: 3, reps: [8, 12], unit: 'reps-side', restSeconds: 60, swaps: ['inverted-row'] },
        { exercise: 'dumbbell-romanian-deadlift', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['single-leg-glute-bridge', 'glute-bridge'] },
        { exercise: 'standing-dumbbell-lateral-raise', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['bent-over-dumbbell-reverse-fly'] },
        { exercise: 'plank', sets: 2, reps: [20, 45], unit: 'seconds', restSeconds: 45, swaps: ['side-plank', 'dead-bug'] },
      ],
      note: {
        en: 'At home, warm up with 5 minutes of brisk walking on the spot or on stairs, then 10 bodyweight squats and one light set of the bench press.',
        sk: 'Doma sa rozcvič 5 minútami rezkej chôdze na mieste alebo po schodoch, potom urob 10 drepov bez váhy a jednu ľahkú sériu tlakov na lavičke.',
      },
    },
    {
      id: 'day-b',
      name: { en: 'Day B', sk: 'Deň B' },
      focus: { en: 'Lunge, shoulder press, row, core', sk: 'Výpady, tlaky na ramená, príťahy, stred tela' },
      slots: [
        { exercise: 'dumbbell-reverse-lunge', sets: 3, reps: [8, 10], unit: 'reps-side', restSeconds: 75, swaps: ['dumbbell-step-up', 'bodyweight-reverse-lunge'] },
        { exercise: 'seated-dumbbell-shoulder-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['pike-push-up'] },
        { exercise: 'single-arm-dumbbell-row', sets: 3, reps: [8, 12], unit: 'reps-side', restSeconds: 60, swaps: ['inverted-row'] },
        { exercise: 'incline-dumbbell-press', sets: 2, reps: [8, 12], restSeconds: 90, swaps: ['dumbbell-floor-press', 'incline-push-up'] },
        { exercise: 'hamstring-walkout', sets: 2, reps: [6, 10], restSeconds: 60, swaps: ['glute-bridge', 'single-leg-glute-bridge'] },
        { exercise: 'standing-dumbbell-bicep-curl', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['hammer-curls'] },
        { exercise: 'dead-bug', sets: 2, reps: [6, 10], unit: 'reps-side', restSeconds: 45, swaps: ['plank'] },
      ],
      note: {
        en: 'Before the working sets of lunges, do one set without dumbbells. It warms up your legs and shows you whether your balance is ready for the weight.',
        sk: 'Pred pracovnými sériami výpadov urob jednu bez jednoručiek. Zahreješ si nohy a zistíš, či udržíš rovnováhu aj s váhou.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Weeks 1–2', sk: '1.–2. týždeň' },
      title: { en: 'Two sets, slow and even', sk: 'Dve série, pomaly a plynulo' },
      body: {
        en: 'Alternate the sessions: A, B, A in the first week, then B, A, B. Do 2 sets of everything and stop with 3–4 reps left. Take about 2 seconds to lower the dumbbells on each rep.',
        sk: 'Tréningy striedaj: v prvom týždni A, B, A, v druhom B, A, B. Z každého cviku urob 2 série a skonči s 3–4 opakovaniami v rezerve. Jednoručky spúšťaj pri každom opakovaní asi 2 sekundy.',
      },
    },
    {
      label: { en: 'Weeks 3–4', sk: '3.–4. týždeň' },
      title: { en: 'All sets, then more reps', sk: 'Všetky série, potom viac opakovaní' },
      body: {
        en: 'Do the full table with 2–3 reps left at the end of each set. Dumbbells come in fixed steps, so progress through reps first: move from 8 towards 12 at the same weight before you reach for a heavier pair.',
        sk: 'Urob všetky série z tabuľky a na konci každej nechaj 2–3 opakovania v rezerve. Váha jednoručiek rastie po pevných krokoch, preto najprv pridávaj opakovania: s rovnakou váhou postupuj od 8 k 12 a až potom siahni po ťažšom páre.',
      },
    },
    {
      label: { en: 'Weeks 5–6', sk: '5.–6. týždeň' },
      title: { en: 'Heavier pair or a harder version', sk: 'Ťažší pár alebo ťažšia verzia' },
      body: {
        en: 'If you have beaten the top of the rep range by 1–2 reps in two sessions in a row, use the next pair of dumbbells for that exercise. If you do not own one, take the next step from the table of harder versions below. Change one exercise at a time.',
        sk: 'Ak pri cviku na dvoch tréningoch po sebe prekročíš hornú hranicu o 1–2 opakovania, zober naň ťažší pár. Ak ho nemáš, použi ďalší krok z tabuľky ťažších verzií nižšie. Meň vždy len jeden cvik naraz.',
      },
    },
    {
      label: { en: 'After week 6', sk: 'Po 6. týždni' },
      title: { en: 'Repeat with new numbers', sk: 'Znova s novými číslami' },
      body: {
        en: 'Start again at week 3 with your current weights. The plan stays useful for as long as you can still make sets harder. When goblet squats and rows no longer challenge you at any version, it is time for heavier dumbbells or a gym.',
        sk: 'Začni znova od 3. týždňa s aktuálnymi váhami. Plán má zmysel, kým vieš série ďalej sťažovať. Keď ti goblet drep ani príťahy nedajú zabrať v žiadnej verzii, je čas na ťažšie jednoručky alebo fitko.',
      },
    },
  ],
  sections: [
    {
      heading: {
        en: 'Which dumbbells you need for this plan',
        sk: 'Aké jednoručky na tento plán potrebuješ',
      },
      html: {
        en: `<p>Two pairs are enough, and one adjustable pair replaces both. Choose them by two exercises. The lighter pair is the one you can raise to the side 12–15 times without swinging. The heavier pair is the one you can row 8–12 times with each arm. The <a href="/tools/starting-weight-calculator">starting weight calculator</a> gives you a first guess before you buy.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Exercise</th><th scope="col">Which pair</th><th scope="col">If you own only one pair</th></tr></thead><tbody>
<tr><th scope="row">Goblet squat</th><td>One heavier dumbbell, held in both hands</td><td>Light pair: hold both dumbbells at your shoulders</td></tr>
<tr><th scope="row">Row, bench press, Romanian deadlift</th><td>Heavier pair</td><td>Light pair: more reps and a slower way down</td></tr>
<tr><th scope="row">Reverse lunge</th><td>Lighter pair first, heavier later</td><td>Heavy pair: hold one dumbbell and keep the other hand on a wall</td></tr>
<tr><th scope="row">Shoulder press, incline press</th><td>Whichever allows 8–12 reps</td><td>Heavy pair: do push-ups or pike push-ups instead</td></tr>
<tr><th scope="row">Lateral raise, curl</th><td>Lighter pair</td><td>Heavy pair: one arm at a time for curls, skip the raise</td></tr>
</tbody></table></div>
<p>All weights in this plan are per dumbbell. Write them down that way, so that 10 kg always means 10 kg in each hand.</p>`,
        sk: `<p>Stačia dva páry a jeden nastaviteľný pár nahradí oba. Vyber ich podľa dvoch cvikov. Ľahší pár je ten, s ktorým urobíš 12–15 upažení bez hojdania. Ťažší je ten, s ktorým zvládneš 8–12 príťahov každou rukou. Prvý odhad ešte pred kúpou ti dá <a href="/tools/starting-weight-calculator">kalkulačka začiatočnej váhy</a>.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Cvik</th><th scope="col">Ktorý pár</th><th scope="col">Ak máš len jeden pár</th></tr></thead><tbody>
<tr><th scope="row">Goblet drep</th><td>Jedna ťažšia jednoručka v oboch rukách</td><td>Ľahký pár: drž obe jednoručky na ramenách</td></tr>
<tr><th scope="row">Príťahy, tlaky na lavičke, rumunský mŕtvy ťah</th><td>Ťažší pár</td><td>Ľahký pár: viac opakovaní a pomalšie spúšťanie</td></tr>
<tr><th scope="row">Výpady vzad</th><td>Najprv ľahší pár, neskôr ťažší</td><td>Ťažký pár: drž len jednu jednoručku a druhou rukou sa pridŕžaj steny</td></tr>
<tr><th scope="row">Tlaky na ramená, tlaky hlavou hore</th><td>Ten, s ktorým dáš 8–12 opakovaní</td><td>Ťažký pár: nahraď ich kľukmi alebo pike kľukmi</td></tr>
<tr><th scope="row">Upažovanie, bicepsový zdvih</th><td>Ľahší pár</td><td>Ťažký pár: biceps cvič po jednej ruke, upažovanie vynechaj</td></tr>
</tbody></table></div>
<p>Všetky váhy v tomto pláne sú na jednu jednoručku. Zapisuj si ich rovnako, aby 10 kg vždy znamenalo 10 kg v každej ruke.</p>`,
      },
    },
    {
      heading: {
        en: 'How to do the plan without a bench',
        sk: 'Ako cvičiť bez lavičky',
      },
      html: {
        en: `<p>Four exercises use a bench. Each has a version that needs only the floor, a wall or a sturdy chair.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">With a bench</th><th scope="col">Without a bench</th><th scope="col">What to watch</th></tr></thead><tbody>
<tr><th scope="row">Bench press</th><td><a href="/exercises/dumbbell-floor-press">Dumbbell floor press</a></td><td>The floor stops your elbows, so the range is shorter. Pause there for a second.</td></tr>
<tr><th scope="row">Incline press</th><td><a href="/exercises/push-up">Push-up</a>, or an <a href="/exercises/incline-push-up">incline push-up</a> with hands on a table</td><td>Keep your body in one line. Raise your hands higher if your hips drop.</td></tr>
<tr><th scope="row">Seated shoulder press</th><td>The same press standing, or a <a href="/exercises/pike-push-up">pike push-up</a></td><td>Standing, tighten your glutes and take a lighter pair. The pike push-up is the hardest of the three.</td></tr>
<tr><th scope="row">One-arm row</th><td>The same <a href="/exercises/single-arm-dumbbell-row">row</a> with your free hand on a chair</td><td>The chair must not slide. Push it against a wall.</td></tr>
</tbody></table></div>
<p>If you train upstairs, put a mat under the dumbbells and set them down instead of dropping them.</p>`,
        sk: `<p>Lavičku používajú štyri cviky. Každý má verziu, na ktorú stačí zem, stena alebo pevná stolička.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">S lavičkou</th><th scope="col">Bez lavičky</th><th scope="col">Na čo dať pozor</th></tr></thead><tbody>
<tr><th scope="row">Tlaky na rovnej lavičke</th><td><a href="/exercises/dumbbell-floor-press">Tlaky s jednoručkami na zemi</a></td><td>Lakte zastaví zem, rozsah je preto kratší. Dole na sekundu zastav.</td></tr>
<tr><th scope="row">Tlaky hlavou hore</th><td><a href="/exercises/push-up">Kľuky</a> alebo <a href="/exercises/incline-push-up">kľuky s rukami na stole</a></td><td>Telo drž v jednej línii. Ak ti klesajú boky, daj ruky vyššie.</td></tr>
<tr><th scope="row">Tlaky na ramená v sede</th><td>Rovnaké tlaky v stoji alebo <a href="/exercises/pike-push-up">pike kľuky</a></td><td>V stoji stiahni zadok a zober ľahší pár. Pike kľuky sú z týchto troch možností najťažšie.</td></tr>
<tr><th scope="row">Príťahy jednou rukou</th><td>Rovnaké <a href="/exercises/single-arm-dumbbell-row">príťahy</a>, voľná ruka na stoličke</td><td>Stolička sa nesmie šmýkať. Opri ju o stenu.</td></tr>
</tbody></table></div>
<p>Ak bývaš na poschodí, daj pod jednoručky podložku a na zem ich klaď, nepúšťaj ich.</p>`,
      },
    },
    {
      heading: {
        en: 'What to do when your dumbbells get too light',
        sk: 'Čo robiť, keď sú jednoručky priľahké',
      },
      html: {
        en: `<p>Muscle grows across a wide range of loads, down to about 30% of the most you can lift once, as long as the sets are hard. So before you buy a heavier pair, make the same pair harder. Take one step at a time. The lighter the weight, the closer to your limit you need to go: on sets above 15 reps, stop when you could do one more at most.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Exercise</th><th scope="col">Step 1</th><th scope="col">Step 2</th><th scope="col">Step 3</th></tr></thead><tbody>
<tr><th scope="row">Goblet squat</th><td>15–20 reps</td><td>3 seconds down, 1 second pause at the bottom</td><td><a href="/exercises/dumbbell-bulgarian-split-squat">Bulgarian split squat</a></td></tr>
<tr><th scope="row">Bench press</th><td>15–20 reps</td><td>3 seconds down, pause at the chest</td><td>A set of <a href="/exercises/push-up">push-ups</a> straight after each set</td></tr>
<tr><th scope="row">Row</th><td>15–20 reps per arm</td><td>2 second hold with the elbow at your hip</td><td>Add a fourth set</td></tr>
<tr><th scope="row">Romanian deadlift</th><td>15–20 reps</td><td>3 seconds down</td><td>One leg at a time, with one hand on a wall</td></tr>
<tr><th scope="row">Reverse lunge</th><td>12–15 reps per leg</td><td>3 seconds down</td><td><a href="/exercises/dumbbell-step-up">Step-up</a> on a higher bench</td></tr>
</tbody></table></div>
<p>Note the version next to the weight, because 12 slow reps are harder than 12 quick ones. In LIFTAG or in a notebook, one word such as “pause” is enough. More ways to progress are in <a href="/journal/progressive-overload">progressive overload</a>, and if you decide to add machines, start with the <a href="/workout-plans/beginner-gym-workout-plan">beginner gym plan</a>.</p>`,
        sk: `<p>Svaly rastú pri širokom rozsahu váh, približne už od 30 % toho, čo zdvihneš raz, ak sú série náročné. Skôr než kúpiš ťažší pár, sťaž si cviky s tým, ktorý máš. Postupuj po jednom kroku. Čím ľahšia váha, tým bližšie k hranici síl treba ísť: pri sériách nad 15 opakovaní skonči, až keď ti ostáva najviac jedno opakovanie v rezerve.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Cvik</th><th scope="col">1. krok</th><th scope="col">2. krok</th><th scope="col">3. krok</th></tr></thead><tbody>
<tr><th scope="row">Goblet drep</th><td>15–20 opakovaní</td><td>Spúšťanie 3 sekundy, dole 1 sekunda pauza</td><td><a href="/exercises/dumbbell-bulgarian-split-squat">Bulharský drep</a></td></tr>
<tr><th scope="row">Tlaky na lavičke</th><td>15–20 opakovaní</td><td>Spúšťanie 3 sekundy, pauza pri hrudníku</td><td>Hneď po každej sérii séria <a href="/exercises/push-up">kľukov</a></td></tr>
<tr><th scope="row">Príťahy</th><td>15–20 opakovaní na ruku</td><td>Výdrž 2 sekundy s lakťom pri boku</td><td>Pridaj štvrtú sériu</td></tr>
<tr><th scope="row">Rumunský mŕtvy ťah</th><td>15–20 opakovaní</td><td>Spúšťanie 3 sekundy</td><td>Na jednej nohe, jednou rukou sa pridŕžaj steny</td></tr>
<tr><th scope="row">Výpady vzad</th><td>12–15 opakovaní na nohu</td><td>Spúšťanie 3 sekundy</td><td><a href="/exercises/dumbbell-step-up">Výstupy</a> na vyššiu lavičku</td></tr>
</tbody></table></div>
<p>K váhe si zapíš aj verziu, lebo 12 pomalých opakovaní je ťažších než 12 rýchlych. V LIFTAGu alebo v zošite stačí jedno slovo, napríklad „pauza“. Ďalšie možnosti nájdeš v článku o <a href="/journal/progressive-overload">progresívnom preťažení</a>. Ak sa rozhodneš pridať stroje, začni <a href="/workout-plans/beginner-gym-workout-plan">plánom do fitka pre začiatočníkov</a>.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Can you build muscle with only dumbbells?',
        answer: 'Yes. Your muscles respond to hard sets, and dumbbells can provide them for every large muscle group. This plan gives the front of the thighs and the back 9 sets a week each and the chest 7–8, which is a solid amount for a beginner. The limit comes later, when your heaviest pair is too light for legs.',
      },
      {
        question: 'How heavy should my dumbbells be?',
        answer: 'Heavy enough that 8–12 reps leave you with 2–3 more in reserve. That weight is different for each exercise: a goblet squat needs far more than a lateral raise. If you can buy only one thing, an adjustable pair saves you from guessing.',
      },
      {
        question: 'Is a dumbbell workout 3 days a week enough?',
        answer: 'Yes. Adults are advised to do muscle strengthening on at least 2 days a week, and with three sessions you train every large muscle on two or three of them. With equal weekly sets, spreading them over more days makes little difference to muscle growth (Schoenfeld and colleagues, 2019).',
      },
      {
        question: 'Can I do a full body dumbbell workout every day?',
        answer: 'It is better to leave a day between sessions, because each one trains the same large muscles. If you want to do something daily, walk or cycle on the days between. If you only have 20 minutes a day, split Day A into two halves and do them on different days.',
      },
      {
        question: 'Can I do this workout with one dumbbell?',
        answer: 'Mostly, yes. The goblet squat and the one-arm row need only one. Press, curl and lunge one side at a time, and hold the dumbbell with both hands for the Romanian deadlift. Expect the session to take about 10 minutes longer.',
      },
      {
        question: 'Do I need a bench for a dumbbell workout at home?',
        answer: 'No. Floor presses replace the bench press, push-ups replace the incline press, and you can do the shoulder press standing. A bench adds range of motion and comfort, so it is a sensible second purchase after the dumbbells.',
      },
    ],
    sk: [
      {
        question: 'Dajú sa svaly nabrať len s jednoručkami?',
        answer: 'Áno. Svaly reagujú na náročné série a tie s jednoručkami urobíš na každú veľkú partiu. V tomto pláne majú predné stehná aj chrbát po 9 sérií týždenne a hrudník 7–8, čo je na začiatok poctivá dávka. Strop príde neskôr, keď bude najťažší pár priľahký na nohy.',
      },
      {
        question: 'Aké ťažké jednoručky si kúpiť?',
        answer: 'Také, s ktorými urobíš 8–12 opakovaní a ešte ti ostanú 2–3 v rezerve. Pri každom cviku je to iná váha: na goblet drep treba oveľa viac než na upažovanie. Ak si môžeš kúpiť len jednu vec, nastaviteľný pár ti ušetrí hádanie.',
      },
      {
        question: 'Stačí cvičiť s jednoručkami 3x týždenne?',
        answer: 'Áno. Dospelým sa odporúča posilňovať aspoň 2 dni v týždni a pri troch tréningoch precvičíš každý veľký sval na dvoch alebo troch z nich. Pri rovnakom počte sérií za týždeň má ich rozdelenie na viac dní na rast svalov len malý vplyv (Schoenfeld a kolegovia, 2019).',
      },
      {
        question: 'Môžem robiť full body s jednoručkami každý deň?',
        answer: 'Lepšie je nechať medzi tréningami deň voľna, lebo každý z nich zaťažuje tie isté veľké svaly. Ak chceš niečo robiť denne, v dňoch medzi nimi choď na prechádzku alebo bicykel. Ak máš denne len 20 minút, rozdeľ deň A na dve polovice a urob ich v rôzne dni.',
      },
      {
        question: 'Dá sa tento tréning odcvičiť s jednou jednoručkou?',
        answer: 'Z väčšej časti áno. Na goblet drep a príťahy jednou rukou stačí jedna. Tlaky, biceps a výpady rob po jednej strane a pri rumunskom mŕtvom ťahu drž jednoručku oboma rukami. Počítaj s tým, že tréning potrvá asi o 10 minút dlhšie.',
      },
      {
        question: 'Potrebujem na cvičenie s jednoručkami doma lavičku?',
        answer: 'Nie. Tlaky na lavičke nahradíš tlakmi na zemi, tlaky hlavou hore kľukmi a tlaky na ramená urobíš v stoji. Lavička pridá rozsah pohybu a pohodlie, takže je to rozumný druhý nákup po jednoručkách.',
      },
    ],
  },
  sources: [
    { label: 'Lopez et al. 2021, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000002585' },
    { label: 'Schoenfeld et al. 2021, Sports', url: 'https://doi.org/10.3390/sports9020032' },
    { label: 'Grgic et al. 2022, Journal of Sport and Health Science', url: 'https://doi.org/10.1016/j.jshs.2021.01.007' },
    { label: 'Schoenfeld et al. 2019, Journal of Sports Sciences', url: 'https://doi.org/10.1080/02640414.2018.1555906' },
    { label: 'American College of Sports Medicine 2009, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0b013e3181915670' },
    { label: 'WHO guidelines 2020, British Journal of Sports Medicine', url: 'https://doi.org/10.1136/bjsports-2020-102955' },
    { label: 'Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/workout-plans/3-day-full-body-workout',
    '/workout-plans/beginner-gym-workout-plan',
    '/tools/starting-weight-calculator',
    '/tools/workout-log-template',
  ],
}
