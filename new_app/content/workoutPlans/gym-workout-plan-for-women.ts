import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: 'gym-workout-plan-for-women',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'beginner',
  daysPerWeek: '3',
  weeks: 8,
  minutes: [45, 60],
  equipment: {
    en: 'Machines, cables and dumbbells',
    sk: 'Stroje, kladky a jednoručky',
  },
  name: {
    en: 'Gym plan for women',
    sk: 'Plán do fitka pre ženy',
  },
  summary: {
    en: 'Eight weeks, three days a week: a glute-focused lower day, an upper day and a full-body day, with machine swaps.',
    sk: 'Osem týždňov, tri dni v týždni: nohy s dôrazom na zadok, vrch tela a celé telo, s náhradami na strojoch.',
  },
  seoTitle: {
    en: 'Gym Workout Plan for Women: 3 Days, 8 Weeks | LIFTAG',
    sk: 'Tréningový plán do fitka pre ženy na 8 týždňov | LIFTAG',
  },
  description: {
    en: 'A beginner gym workout plan for women: 3 days a week for 8 weeks, extra glute and leg sets, a full upper body day, and machine swaps for each lift.',
    sk: 'Tréningový plán do fitka pre ženy začiatočníčky: 3x týždenne, 8 týždňov, viac sérií na zadok a nohy, celý vrch tela a náhradné cviky na strojoch.',
  },
  h1: {
    en: 'Gym workout plan for women: 3 days a week, 8 weeks',
    sk: 'Tréningový plán do fitka pre ženy: 3x týždenne, 8 týždňov',
  },
  answer: {
    en: 'This gym workout plan for women has three sessions a week for 8 weeks: a lower-body day that starts with the glutes, an upper-body day and a full-body day, 45–60 minutes each. The training rules are the same as for men. The difference is where the sets go: glutes get 11 sets a week, more than any other muscle, and the upper body is still fully covered.',
    sk: 'Tento tréningový plán do fitka pre ženy má tri tréningy týždenne počas 8 týždňov: spodok tela s dôrazom na zadok, vrch tela a celé telo, každý na 45–60 minút. Pravidlá tréningu sú rovnaké ako pre mužov. Rozdiel je v rozdelení sérií: zadok ich má 11 týždenne, najviac zo všetkých svalov, a vrch tela pritom nevynechávaš.',
  },
  intro: {
    en: [
      'Use this plan if you are new to the gym or back after a break, and you want stronger legs and glutes without skipping your back, chest and shoulders.',
      'Most exercises are on machines or cables. Five use dumbbells, and each of those has a machine or cable swap in the table, so you can start in the part of the gym where you feel comfortable.',
      'If you only manage two sessions in a week, do Day C (full body) and whichever of the other two you skipped last time. If you want just two sessions to learn, start with the 4-week beginner plan. If you already lift with a barbell and want the sets spread evenly, take the 3-day full body plan.',
      'The plan is general information for healthy adults. With a heart, metabolic or kidney condition, symptoms such as chest pain or dizziness, a pregnancy, a recent birth, or an injury or surgery you are recovering from, talk to a doctor first.',
    ],
    sk: [
      'Plán je pre teba, ak si vo fitku nová alebo sa vraciaš po pauze a chceš silnejšie nohy a zadok, no zároveň nechceš vynechať chrbát, hrudník a ramená.',
      'Väčšina cvikov je na strojoch alebo kladkách. Päť cvikov je s jednoručkami a každý z nich má v tabuľke náhradu na stroji alebo kladke. Začať tak môžeš v tej časti fitka, kde sa cítiš dobre.',
      'Ak jeden týždeň stihneš len dva tréningy, odcvič deň C (celé telo) a z dní A a B ten, ktorý minule vypadol. Ak sa chceš na začiatok naučiť len dva tréningy, vyber si 4-týždňový plán pre začiatočníkov. Ak už cvičíš s veľkou činkou a chceš série rozdelené rovnomerne, vyber si full body plán 3x týždenne.',
      'Plán je všeobecná informácia pre zdravé dospelé ženy. Ak máš ochorenie srdca, obličiek alebo látkovej výmeny, príznaky ako bolesť na hrudníku či závraty, ak si tehotná, krátko po pôrode alebo sa zotavuješ po úraze či operácii, poraď sa najprv s lekárom.',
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
      focus: { en: 'Lower body, glutes first', sk: 'Spodok tela, najprv zadok' },
      slots: [
        { exercise: 'machine-hip-thrust', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['glute-bridge', 'cable-pull-through'] },
        { exercise: 'standard-leg-press', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['seated-leg-press', 'machine-hack-squat'] },
        { exercise: 'dumbbell-romanian-deadlift', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['cable-pull-through', 'back-extension-hyperextension'] },
        { exercise: 'machine-seated-leg-curl', sets: 3, reps: [10, 15], restSeconds: 75, swaps: ['machine-lying-leg-curl'] },
        { exercise: 'seated-machine-hip-abduction', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['cable-glute-kickback'] },
        { exercise: 'machine-standing-calf-raise', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['seated-calf-raise', 'standing-dumbbell-calf-raise'] },
      ],
      note: {
        en: 'If the hip thrust station is busy, start with the leg press and come back. Both are main lifts, so the order can change.',
        sk: 'Ak je stroj na hip thrust obsadený, začni leg pressom a vráť sa k nemu. Oba cviky sú hlavné, takže poradie môžeš vymeniť.',
      },
    },
    {
      id: 'day-b',
      name: { en: 'Day B', sk: 'Deň B' },
      focus: { en: 'Upper body: chest, back, shoulders, arms', sk: 'Vrch tela: hrudník, chrbát, ramená, ruky' },
      slots: [
        { exercise: 'machine-chest-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['flat-dumbbell-bench-press', 'incline-push-up'] },
        { exercise: 'lat-pulldown', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['assisted-pull-up'] },
        { exercise: 'machine-shoulder-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['seated-dumbbell-shoulder-press'] },
        { exercise: 'seated-cable-row', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-seated-row', 'single-arm-dumbbell-row'] },
        { exercise: 'standing-dumbbell-lateral-raise', sets: 3, reps: [10, 15], restSeconds: 60, swaps: ['machine-lateral-raise'] },
        { exercise: 'cable-triceps-pushdown', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['machine-dip'] },
        { exercise: 'standing-dumbbell-bicep-curl', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['standing-cable-bicep-curl', 'machine-preacher-curl'] },
      ],
      note: {
        en: 'If you are short on time, alternate the last two exercises, one set of each in turn, and rest only after the pair.',
        sk: 'Ak sa ponáhľaš, posledné dva cviky striedaj po jednej sérii a oddychuj až po oboch.',
      },
    },
    {
      id: 'day-c',
      name: { en: 'Day C', sk: 'Deň C' },
      focus: { en: 'Full body with extra glute work', sk: 'Celé telo a navyše zadok' },
      slots: [
        { exercise: 'dumbbell-goblet-squat', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['smith-machine-squat', 'machine-hack-squat'] },
        { exercise: 'machine-seated-row', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['seated-cable-row', 'lat-pulldown'] },
        { exercise: 'machine-hip-thrust', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['cable-pull-through', 'glute-bridge'] },
        { exercise: 'machine-incline-chest-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['incline-dumbbell-press', 'machine-chest-press'] },
        { exercise: 'dumbbell-reverse-lunge', sets: 2, reps: [8, 12], unit: 'reps-side', restSeconds: 75, swaps: ['machine-leg-extension', 'bodyweight-reverse-lunge'] },
        { exercise: 'cable-glute-kickback', sets: 2, reps: [12, 15], unit: 'reps-side', restSeconds: 45, swaps: ['seated-machine-hip-abduction'] },
        { exercise: 'plank', sets: 3, reps: [20, 45], unit: 'seconds', restSeconds: 45, swaps: ['dead-bug', 'cable-pallof-press'] },
      ],
      note: {
        en: 'This is the longest day. If you have 45 minutes, drop the kickback and one plank set.',
        sk: 'Toto je najdlhší deň. Ak máš len 45 minút, vynechaj zanožovanie a jednu sériu planku.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Weeks 1–2', sk: '1.–2. týždeň' },
      title: { en: 'Two sets of everything', sk: 'Z každého cviku dve série' },
      body: {
        en: 'Do 2 sets of each exercise, even where the table says 3, and stop with 3–4 reps left. Use the spare time for set-up: where the hip pad sits, how far the seat goes, where your feet feel stable. Write it down once and you will not have to search again.',
        sk: 'Z každého cviku urob 2 série, aj keď je v tabuľke 3, a skonči s 3–4 opakovaniami v rezerve. Zvyšný čas venuj nastaveniu: kde má ležať opora cez boky, ako ďaleko dať sedadlo, kde máš stabilné chodidlá. Raz si to zapíš a nabudúce už nehľadáš.',
      },
    },
    {
      label: { en: 'Weeks 3–4', sk: '3.–4. týždeň' },
      title: { en: 'The full number of sets', sk: 'Plný počet sérií' },
      body: {
        en: 'Do every set in the table and stop with 2–3 reps left. When you beat the top of the rep range by 1 or 2 reps in two sessions in a row, take the smallest step up on that exercise.',
        sk: 'Urob všetky série z tabuľky a skonči s 2–3 opakovaniami v rezerve. Keď pri cviku na dvoch tréningoch po sebe prekročíš hornú hranicu o 1–2 opakovania, pridaj pri ňom najmenší možný krok.',
      },
    },
    {
      label: { en: 'Weeks 5–6', sk: '5.–6. týždeň' },
      title: { en: 'Heavier on the first two lifts', sk: 'Prvé dva cviky ťažšie' },
      body: {
        en: 'On the first two exercises of each day, choose a weight you can lift 8–10 times and rest a full 2 minutes. Everything else stays in the table range. Keep the same clean form as in week 3, only the weight changes.',
        sk: 'Pri prvých dvoch cvikoch každého dňa si daj váhu na 8–10 opakovaní a oddychuj celé 2 minúty. Ostatné cviky nechaj podľa tabuľky. Technika ostáva rovnako čistá ako v treťom týždni, mení sa len váha.',
      },
    },
    {
      label: { en: 'Weeks 7–8', sk: '7.–8. týždeň' },
      title: { en: 'One extra set where you want it', sk: 'Jedna séria navyše podľa teba' },
      body: {
        en: 'Add one set to one exercise for the muscle you care about most, for example glutes, shoulders or back. In week 8, compare the hip thrust, leg press and lat pulldown with week 3. Then run the plan again from week 3 with your new weights, or switch to the 12-week plan.',
        sk: 'Pridaj jednu sériu pri jednom cviku na sval, na ktorom ti záleží najviac, napríklad na zadok, ramená alebo chrbát. V 8. týždni porovnaj hip thrust, leg press a sťahovanie kladky s 3. týždňom. Potom začni znova od 3. týždňa s novými váhami alebo prejdi na 12-týždňový plán.',
      },
    },
  ],
  sections: [
    {
      heading: {
        en: 'Same rules, more sets for glutes and legs',
        sk: 'Rovnaké pravidlá, viac sérií na zadok a nohy',
      },
      html: {
        en: `<p>Women do not need special exercises or special rep ranges. A plan is about priorities, and this one puts its extra sets on the glutes and legs. If you would rather have a stronger back or shoulders, move sets there and the plan still works.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Main muscle</th><th scope="col">Sets a week</th><th scope="col">Where they come from</th></tr></thead><tbody>
<tr><th scope="row">Glutes</th><td>11</td><td>Hip thrust twice, hip abduction, cable kickback</td></tr>
<tr><th scope="row">Back</th><td>9</td><td>Lat pulldown, two rows</td></tr>
<tr><th scope="row">Front of the thighs</th><td>8</td><td>Leg press, goblet squat, reverse lunge</td></tr>
<tr><th scope="row">Back of the thighs</th><td>6</td><td>Romanian deadlift, leg curl</td></tr>
<tr><th scope="row">Chest</th><td>6</td><td>Chest press, incline press</td></tr>
<tr><th scope="row">Shoulders</th><td>6</td><td>Shoulder press, lateral raise</td></tr>
<tr><th scope="row">Abs</th><td>3</td><td>Plank</td></tr>
<tr><th scope="row">Biceps, triceps, calves</th><td>2 each</td><td>One exercise each, plus every pull and press for the arms</td></tr>
</tbody></table></div>
<p>The count includes only the main muscle of each exercise. The leg press, squat, lunge and Romanian deadlift train the glutes as well. The 2026 position stand of the American College of Sports Medicine puts muscle growth at about 10 or more sets per muscle a week, and with the full table the glutes are the one muscle here above that line.</p>`,
        sk: `<p>Ženy nepotrebujú špeciálne cviky ani špeciálny počet opakovaní. Plán je o prioritách a tento má série navyše na zadok a nohy. Ak je pre teba dôležitejší silný chrbát alebo ramená, presuň série k nim. Plán bude fungovať ďalej.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Hlavný sval</th><th scope="col">Série týždenne</th><th scope="col">Z ktorých cvikov</th></tr></thead><tbody>
<tr><th scope="row">Zadok</th><td>11</td><td>Dvakrát hip thrust, abduktor, zanožovanie na kladke</td></tr>
<tr><th scope="row">Chrbát</th><td>9</td><td>Sťahovanie hornej kladky, dvakrát príťahy</td></tr>
<tr><th scope="row">Predné stehná</th><td>8</td><td>Leg press, goblet drep, výpady vzad</td></tr>
<tr><th scope="row">Zadné stehná</th><td>6</td><td>Rumunský mŕtvy ťah, zakopávanie</td></tr>
<tr><th scope="row">Hrudník</th><td>6</td><td>Tlaky na hrudník, tlaky na vrchný hrudník</td></tr>
<tr><th scope="row">Ramená</th><td>6</td><td>Tlaky na ramená, upažovanie</td></tr>
<tr><th scope="row">Brucho</th><td>3</td><td>Plank</td></tr>
<tr><th scope="row">Biceps, triceps, lýtka</th><td>po 2</td><td>Po jednom cviku, ruky navyše pri každom ťahu a tlaku</td></tr>
</tbody></table></div>
<p>Počítame len hlavný sval každého cviku. Zadok pracuje aj pri leg presse, drepe, výpadoch a rumunskom mŕtvom ťahu. Stanovisko ACSM z roku 2026 spája rast svalov s približne 10 a viac sériami na sval týždenne a pri plnom počte sérií je tu nad touto hranicou jedine zadok.</p>`,
      },
    },
    {
      heading: {
        en: 'Glute machines and where they fit in this plan',
        sk: 'Stroje na zadok a ich miesto v pláne',
      },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Machine</th><th scope="col">How to recognise it</th><th scope="col">Use it for</th></tr></thead><tbody>
<tr><th scope="row"><a href="/machines/hip-thrust-machine">Hip thrust machine</a></th><td>A padded bar or belt across your hips and a pad behind your upper back</td><td>Main glute lift on Days A and C</td></tr>
<tr><th scope="row"><a href="/machines/hip-abductor-machine">Hip abductor</a></th><td>A seat with two pads that press against the outside of your knees</td><td>Day A, or instead of the kickback on Day C</td></tr>
<tr><th scope="row"><a href="/machines/functional-trainer-cable-station">Cable station</a></th><td>One or two tall columns with a pulley you can slide up and down</td><td>Kickback with an ankle strap, pull-through with a rope</td></tr>
<tr><th scope="row"><a href="/machines/standing-glute-kickback-machine">Standing kickback machine</a></th><td>You stand, lean on a chest support and push one foot back</td><td>Instead of the cable kickback on Day C</td></tr>
<tr><th scope="row"><a href="/machines/leg-press-machine">Leg press</a></th><td>A reclined seat and a large platform for your feet</td><td>Day A, front of the thighs together with the glutes</td></tr>
<tr><th scope="row"><a href="/machines/smith-machine-multi-press">Smith machine</a></th><td>A barbell that slides on two vertical rails</td><td>Squat swap on Day C, or a hip thrust with a bench if there is no hip thrust machine</td></tr>
</tbody></table></div>
<p>Photos, seat settings and the usual mistakes are on the page about <a href="/gym-machine-names/glutes">glute machines and their names</a>.</p>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Stroj</th><th scope="col">Ako ho spoznáš</th><th scope="col">Na čo ho použiješ</th></tr></thead><tbody>
<tr><th scope="row"><a href="/machines/hip-thrust-machine">Stroj na hip thrust</a></th><td>Polstrovaná tyč alebo pás cez boky a opierka za hornou časťou chrbta</td><td>Hlavný cvik na zadok v dňoch A a C</td></tr>
<tr><th scope="row"><a href="/machines/hip-abductor-machine">Abduktor</a></th><td>Sedadlo a dva vankúše, ktoré tlačia na kolená z vonkajšej strany</td><td>Deň A alebo namiesto zanožovania v deň C</td></tr>
<tr><th scope="row"><a href="/machines/functional-trainer-cable-station">Kladka</a></th><td>Jeden alebo dva vysoké stĺpy s kladkou, ktorú posúvaš hore a dole</td><td>Zanožovanie s popruhom na členku, pull-through s lanom</td></tr>
<tr><th scope="row"><a href="/machines/standing-glute-kickback-machine">Stroj na zanožovanie v stoji</a></th><td>Stojíš, trupom sa opieraš a jednou nohou tlačíš dozadu</td><td>Namiesto zanožovania na kladke v deň C</td></tr>
<tr><th scope="row"><a href="/machines/leg-press-machine">Leg press</a></th><td>Naklonené sedadlo a veľká platforma pre chodidlá</td><td>Deň A, predné stehná spolu so zadkom</td></tr>
<tr><th scope="row"><a href="/machines/smith-machine-multi-press">Multipress</a></th><td>Veľká činka, ktorá sa posúva po dvoch zvislých koľajniciach</td><td>Náhrada za drep v deň C, prípadne hip thrust s lavičkou, ak fitko nemá stroj</td></tr>
</tbody></table></div>
<p>Fotky, nastavenie a najčastejšie chyby nájdeš na stránke <a href="/gym-machine-names/glutes">stroje na zadok a ich názvy</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'Training around your menstrual cycle',
        sk: 'Tréning počas menštruačného cyklu',
      },
      html: {
        en: `<p>This plan does not change by cycle phase. You can train on every day of your cycle if you feel well. Let the day decide:</p>
<ul>
<li><strong>You feel normal:</strong> follow the table.</li>
<li><strong>Cramps, bad sleep or low energy:</strong> keep the exercises, take a lighter weight and do 2 sets instead of 3.</li>
<li><strong>You do not feel up to training:</strong> move the session by a day or two. The order of the days stays the same.</li>
</ul>
<p>If you like, note the day of your cycle next to your sets. After a few months you can see whether there is a pattern for you, and plan the heavier sessions around it. If pain or bleeding regularly keeps you from training, talk to a doctor.</p>`,
        sk: `<p>Plán sa podľa fázy cyklu nemení. Ak sa cítiš dobre, cvičiť môžeš v ktorýkoľvek deň vrátane menštruácie. Riaď sa tým, ako ti v daný deň je:</p>
<ul>
<li><strong>Cítiš sa ako vždy:</strong> choď podľa tabuľky.</li>
<li><strong>Máš kŕče, zlý spánok alebo málo energie:</strong> cviky nechaj rovnaké, zober si menšiu váhu a namiesto 3 sérií urob 2.</li>
<li><strong>Na tréning sa vôbec necítiš:</strong> posuň tréning o deň alebo dva. Poradie dní ostáva rovnaké.</li>
</ul>
<p>Ak chceš, píš si k sériám aj deň cyklu. Po niekoľkých mesiacoch uvidíš, či sa u teba niečo opakuje, a ťažšie tréningy si podľa toho naplánuješ. Ak ti bolesť alebo krvácanie pravidelne bráni v tréningu, poraď sa s lekárom.</p>`,
      },
    },
    {
      heading: {
        en: 'Before your first session',
        sk: 'Pred prvým tréningom',
      },
      html: {
        en: `<ul>
<li><strong>Weights.</strong> A leg press takes many times the weight of a lateral raise, so do not guess one from the other. The <a href="/tools/starting-weight-calculator">starting weight calculator</a> gives you a cautious first number for each lift.</li>
<li><strong>Warm-up.</strong> 5–10 easy minutes on a bike or a treadmill, then one light set of the first exercise. On Day A, add 10 glute bridges on a mat so the hip thrust feels familiar.</li>
<li><strong>Small jumps.</strong> On upper-body lifts one step can be a lot. Stay with the same dumbbells for a few more sessions and add reps first. More on this in <a href="/journal/progressive-overload">progressive overload</a>.</li>
<li><strong>Notes.</strong> With 20 exercise slots over three days, memory is not enough. Log the sets in LIFTAG (free, iPhone and Android) or on the printable <a href="/tools/workout-log-template">workout log</a>.</li>
</ul>`,
        sk: `<ul>
<li><strong>Váhy.</strong> Na leg presse zvládneš niekoľkonásobne viac než pri upažovaní, preto váhu neodhaduj z jedného cviku na druhý. Opatrný prvý odhad pre každý cvik ti dá <a href="/tools/starting-weight-calculator">kalkulačka začiatočnej váhy</a>.</li>
<li><strong>Rozcvička.</strong> 5–10 minút voľným tempom na bicykli alebo páse a jedna ľahká séria prvého cviku. V deň A pridaj 10 opakovaní glute bridge na podložke, hip thrust ti potom pôjde prirodzenejšie.</li>
<li><strong>Malé kroky.</strong> Pri cvikoch na vrch tela býva aj jeden krok veľký. Ostaň pri rovnakých jednoručkách ešte pár tréningov a najprv pridávaj opakovania. Viac v článku o <a href="/journal/progressive-overload">progresívnom preťažení</a>.</li>
<li><strong>Zápisky.</strong> V troch tréningoch je spolu 20 cvikov a čísla ku všetkým si nezapamätáš. Série si píš do aplikácie LIFTAG (zadarmo, iPhone aj Android) alebo do <a href="/tools/workout-log-template">tréningového denníka na vytlačenie</a>.</li>
</ul>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Will lifting weights make me bulky?',
        answer: 'Not by accident. Building a lot of muscle takes years of many hard sets and enough food, and it happens slowly enough for you to see it coming. You stay in control: if a muscle is where you want it, stop adding weight and sets for it and keep what you have.',
      },
      {
        question: 'Do women need a different gym plan than men?',
        answer: 'No. The same exercises, rep ranges and way of adding weight apply to everyone. What differs from person to person is the starting weight and the goal. This plan gives extra sets to the glutes and legs, and a man with the same goal could follow it as it is.',
      },
      {
        question: 'How many times a week should a woman go to the gym?',
        answer: 'At least two strength sessions a week is the advice for all adults. Three is a good number for this plan because the lower body, the upper body and the whole body each get a day. If you want to move more, add walking or cycling on the days between.',
      },
      {
        question: 'Is three days a week enough to grow glutes?',
        answer: 'Yes, if there are enough hard sets in those days. With the same number of weekly sets, how often you train a muscle makes little difference (Schoenfeld and colleagues, 2019). Here the glutes get 11 sets over two days, plus the work they do in squats, lunges and the leg press.',
      },
      {
        question: 'Can I do this plan only on machines?',
        answer: 'Yes. Use the swaps: cable pull-through for the Romanian deadlift, hack squat for the goblet squat, leg extension for the lunge, and the lateral raise and preacher curl machines for the dumbbell versions. You can move to dumbbells later, one exercise at a time.',
      },
      {
        question: 'Do glute and leg exercises burn fat from those areas?',
        answer: 'Do not count on it. A 2022 review by Ramirez-Campillo and colleagues found no extra fat loss in a trained arm or leg. These exercises build muscle and strength there. Changes in body fat happen across the whole body and depend mostly on food and overall activity.',
      },
    ],
    sk: [
      {
        question: 'Budem po cvičení s váhami príliš svalnatá?',
        answer: 'Náhodou sa to nestane. Na veľké svaly treba roky ťažkých sérií a dostatok jedla. Rastú pomaly, takže si zmenu všimneš včas. Rozhoduješ o tom ty: keď je sval taký, aký chceš, prestaň naň pridávať váhu a série a len si ho udržiavaj.',
      },
      {
        question: 'Potrebujú ženy iný tréningový plán ako muži?',
        answer: 'Nie. Cviky, počty opakovaní aj spôsob pridávania váhy platia pre všetkých rovnako. Líši sa začiatočná váha a cieľ. Tento plán dáva viac sérií na zadok a nohy a muž s rovnakým cieľom by ho mohol cvičiť bez zmeny.',
      },
      {
        question: 'Koľkokrát do týždňa má žena cvičiť vo fitku?',
        answer: 'Aspoň dva silové tréningy týždenne sa odporúčajú všetkým dospelým. Pre tento plán sú ideálne tri, lebo spodok tela, vrch tela a celé telo majú každý svoj deň. Ak sa chceš hýbať viac, v dňoch medzi nimi pridaj chôdzu alebo bicykel.',
      },
      {
        question: 'Stačia tri tréningy týždenne na rast zadku?',
        answer: 'Áno, ak je v nich dosť poctivých sérií. Pri rovnakom počte sérií za týždeň záleží len málo na tom, na koľko dní ich rozdelíš (Schoenfeld a kolegovia, 2019). Tu má zadok 11 sérií v dvoch dňoch a k tomu pracuje pri drepoch, výpadoch a leg presse.',
      },
      {
        question: 'Dá sa tento plán cvičiť len na strojoch?',
        answer: 'Áno, použi náhrady: pull-through na kladke namiesto rumunského mŕtveho ťahu, hacken drep namiesto goblet drepu, predkopávanie namiesto výpadov a stroje na upažovanie a biceps namiesto jednoručiek. K jednoručkám môžeš prejsť neskôr, po jednom cviku.',
      },
      {
        question: 'Spália cviky na zadok a nohy tuk práve na týchto miestach?',
        answer: 'Nespoliehaj sa na to. Prehľad štúdií od Ramireza-Campilla a kolegov z roku 2022 nezistil, že by na cvičenej ruke či nohe ubudlo viac tuku. Tieto cviky tam budujú svaly a silu. Telesný tuk sa mení na celom tele a najviac závisí od jedla a celkového pohybu.',
      },
    ],
  },
  sources: [
    { label: 'Currier et al. 2026 (ACSM position stand), Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000003897' },
    { label: 'American College of Sports Medicine 2009, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0b013e3181915670' },
    { label: 'Schoenfeld et al. 2019, Journal of Sports Sciences', url: 'https://doi.org/10.1080/02640414.2018.1555906' },
    { label: 'Ramirez-Campillo et al. 2022, Human Movement', url: 'https://doi.org/10.5114/HM.2022.110373' },
    { label: 'WHO guidelines 2020, British Journal of Sports Medicine', url: 'https://doi.org/10.1136/bjsports-2020-102955' },
    { label: 'Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/gym-machine-names/glutes',
    '/workout-plans/beginner-gym-workout-plan',
    '/workout-plans/12-week-gym-workout-plan',
    '/tools/starting-weight-calculator',
  ],
}
