import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: 'gym-workout-plan-for-weight-loss',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'beginner',
  daysPerWeek: '3–5',
  weeks: 8,
  minutes: [50, 60],
  equipment: {
    en: 'Machines, cables, light dumbbells, any cardio machine',
    sk: 'Stroje, kladka, ľahšie jednoručky a ľubovoľný kardio stroj',
  },
  name: {
    en: 'Gym workout plan for weight loss',
    sk: 'Tréningový plán na chudnutie',
  },
  summary: {
    en: 'Three beginner strength days with 10 minutes of cardio after each, plus one or two optional cardio days. No calorie targets and no promises by a date.',
    sk: 'Tri silové tréningy pre začiatočníkov, po každom 10 minút kardia a k tomu jeden či dva voliteľné kardio dni. Bez kalorických cieľov a bez sľúbených termínov.',
  },
  seoTitle: {
    en: 'Gym Workout Plan for Weight Loss: 3 Days + Cardio | LIFTAG',
    sk: 'Tréningový plán na chudnutie do fitka | LIFTAG',
  },
  description: {
    en: 'A gym workout plan for weight loss for beginners: 3 strength days, cardio you can build up, and what training can and cannot do without food changes.',
    sk: 'Tréningový plán na chudnutie do fitka pre začiatočníkov: 3 silové dni, kardio, ktoré postupne pridávaš, a čo tréning bez zmeny jedla nedokáže.',
  },
  h1: {
    en: 'Gym workout plan for weight loss',
    sk: 'Tréningový plán na chudnutie do fitka',
  },
  answer: {
    en: 'Lift weights three days a week, do 10 minutes of easy cardio after each session and add one or two longer cardio days when you are ready. Training alone lowers body fat only a little on average, and food decides most of the change in weight. The lifting is still worth keeping, because it makes you stronger and helps you hold on to muscle while you lose weight.',
    sk: 'Trikrát do týždňa posilňuj, po každom tréningu pridaj 10 minút ľahkého kardia a neskôr jeden alebo dva dlhšie kardio dni. Samotné cvičenie znižuje telesný tuk v priemere len málo a o zmene hmotnosti rozhoduje najmä jedlo. Posilňovanie má aj tak v pláne svoje miesto, lebo pri ňom silnieš a pri chudnutí ti pomáha udržať svaly.',
  },
  intro: {
    en: [
      'This is a beginner plan. Most exercises are on machines, the dumbbells stay light and you can do the cardio on whichever machine you like best.',
      'If weight is not your main goal, you do not need this version. The beginner gym plan has the same kind of strength work without the cardio days.',
      'It is general information for healthy adults. If you have a heart, metabolic or kidney condition, get chest pain or feel dizzy, are pregnant, or are recovering from an injury or surgery, ask a doctor before you start.',
    ],
    sk: [
      'Je to plán pre začiatočníkov. Väčšina cvikov je na strojoch, jednoručky sú ľahké a kardio si daj na stroji, ktorý ti najviac vyhovuje.',
      'Ak ti o hmotnosť v prvom rade nejde, túto verziu nepotrebuješ. Tréningový plán pre začiatočníkov má podobné posilňovanie, len bez kardio dní.',
      'Sú to všeobecné informácie pre zdravých dospelých. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolí ťa na hrudi, mávaš závraty, si tehotná alebo sa zotavuješ po úraze či operácii, pred začiatkom sa opýtaj lekára.',
    ],
  },
  schedule: {
    en: ['Day A', 'Cardio', 'Day B', 'Rest', 'Day C', 'Cardio', 'Rest'],
    sk: ['Deň A', 'Kardio', 'Deň B', 'Voľno', 'Deň C', 'Kardio', 'Voľno'],
  },
  days: [
    {
      id: 'day-a',
      name: { en: 'Day A', sk: 'Deň A' },
      focus: { en: 'Leg press, chest and back, then a walk uphill', sk: 'Leg press, hrudník a chrbát, na záver chôdza do kopca' },
      slots: [
        { exercise: 'standard-leg-press', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['seated-leg-press', 'bodyweight-squat'] },
        { exercise: 'machine-chest-press', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['incline-push-up', 'pec-deck-flys'] },
        { exercise: 'dumbbell-romanian-deadlift', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['cable-pull-through', 'machine-lying-leg-curl'] },
        { exercise: 'lat-pulldown', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['assisted-pull-up', 'machine-seated-row'] },
        { exercise: 'plank', sets: 2, reps: [20, 40], unit: 'seconds', restSeconds: 45, swaps: ['side-plank'] },
        { exercise: 'treadmill-running-incline-walking', sets: 1, reps: [10, 10], unit: 'minutes', restSeconds: 0, swaps: ['elliptical-trainer', 'stationary-bike-cycling'] },
      ],
      note: {
        en: 'On the treadmill, raise the incline first and keep a speed at which you do not need the handrails.',
        sk: 'Na páse najprv zvýš sklon a rýchlosť drž takú, pri ktorej sa nemusíš pridŕžať madiel.',
      },
    },
    {
      id: 'day-b',
      name: { en: 'Day B', sk: 'Deň B' },
      focus: { en: 'Goblet squat, row and shoulders, then the bike', sk: 'Goblet drep, príťahy a ramená, na záver bicykel' },
      slots: [
        { exercise: 'dumbbell-goblet-squat', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['seated-leg-press', 'bodyweight-squat'] },
        { exercise: 'machine-seated-row', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['seated-cable-row', 'single-arm-dumbbell-row'] },
        { exercise: 'machine-shoulder-press', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['seated-dumbbell-shoulder-press'] },
        { exercise: 'machine-seated-leg-curl', sets: 3, reps: [10, 12], restSeconds: 60, swaps: ['machine-lying-leg-curl', 'glute-bridge'] },
        { exercise: 'cable-pallof-press', sets: 2, reps: [8, 10], unit: 'reps-side', restSeconds: 45, swaps: ['dead-bug'] },
        { exercise: 'stationary-bike-cycling', sets: 1, reps: [10, 10], unit: 'minutes', restSeconds: 0, swaps: ['treadmill-running-incline-walking', 'rowing-machine-cardio'] },
      ],
    },
    {
      id: 'day-c',
      name: { en: 'Day C', sk: 'Deň C' },
      focus: { en: 'Step-ups, chest, back and glutes, then the elliptical', sk: 'Výstupy, hrudník, chrbát a zadok, na záver eliptický trenažér' },
      slots: [
        { exercise: 'dumbbell-step-up', sets: 3, reps: [8, 10], unit: 'reps-side', restSeconds: 75, swaps: ['standard-leg-press', 'bodyweight-reverse-lunge'] },
        { exercise: 'machine-incline-chest-press', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['machine-chest-press', 'incline-push-up'] },
        { exercise: 'seated-cable-row', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['machine-seated-row', 'lat-pulldown'] },
        { exercise: 'machine-hip-thrust', sets: 3, reps: [10, 12], restSeconds: 75, swaps: ['glute-bridge', 'cable-pull-through'] },
        { exercise: 'machine-lateral-raise', sets: 2, reps: [12, 15], restSeconds: 45, swaps: ['standing-dumbbell-lateral-raise'] },
        { exercise: 'elliptical-trainer', sets: 1, reps: [10, 10], unit: 'minutes', restSeconds: 0, swaps: ['stationary-bike-cycling', 'stair-climber-cardio'] },
      ],
      note: {
        en: 'Do the first step-ups without dumbbells and on a low step. If they bother your knees, use the leg press instead.',
        sk: 'Prvé výstupy skús bez jednoručiek a na nízkom stupienku. Ak ich nepríjemne cítiš v kolenách, daj namiesto nich leg press.',
      },
    },
    {
      id: 'cardio',
      name: { en: 'Cardio', sk: 'Kardio' },
      focus: { en: 'One longer, steady session (optional)', sk: 'Jeden dlhší tréning v rovnomernom tempe (voliteľný)' },
      slots: [
        { exercise: 'treadmill-running-incline-walking', sets: 1, reps: [30, 45], unit: 'minutes', restSeconds: 0, swaps: ['stationary-bike-cycling', 'elliptical-trainer', 'rowing-machine-cardio'] },
      ],
      note: {
        en: 'Pick a pace at which you can still talk in sentences. A brisk walk outside does the same job.',
        sk: 'Zvoľ tempo, pri ktorom sa ešte dokážeš rozprávať v celých vetách. Rovnako dobre poslúži svižná prechádzka vonku.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Weeks 1–2', sk: '1.–2. týždeň' },
      title: { en: 'Three visits a week', sk: 'Tri návštevy týždenne' },
      body: {
        en: 'Two sets of each strength exercise and 10 minutes of cardio after them. Leave the separate cardio days out for now.',
        sk: 'Z každého silového cviku dve série a po nich 10 minút kardia. Samostatné kardio dni zatiaľ vynechaj.',
      },
    },
    {
      label: { en: 'Weeks 3–5', sk: '3.–5. týždeň' },
      title: { en: 'Full sets, one cardio day', sk: 'Všetky série a jeden kardio deň' },
      body: {
        en: 'Do every set on the list and stop with 2–3 reps left. Add one cardio day of 30 minutes, on Tuesday or Saturday.',
        sk: 'Urob všetky série zo zoznamu a konči s 2–3 opakovaniami v rezerve. Pridaj jeden kardio deň na 30 minút, v utorok alebo v sobotu.',
      },
    },
    {
      label: { en: 'Weeks 6–8', sk: '6.–8. týždeň' },
      title: { en: 'A second cardio day if it fits', sk: 'Druhý kardio deň, ak sa zmestí' },
      body: {
        en: 'Add the second cardio day and, if you like, stretch either of them to 45 minutes. If your strength numbers start to fall, go back to one.',
        sk: 'Pridaj druhý kardio deň a ak chceš, predĺž ich až na 45 minút. Ak začneš pri posilňovaní dvíhať menej než predtým, vráť sa k jednému.',
      },
    },
    {
      label: { en: 'After week 8', sk: 'Po 8. týždni' },
      title: { en: 'Keep what you would do anyway', sk: 'Nechaj si to, čo ti vyhovuje' },
      body: {
        en: 'Nothing ends here. Repeat the plan with a few swaps, or keep the three strength days and choose cardio you like enough to repeat.',
        sk: 'Plán sa tu nekončí. Zopakuj ho s pár vymenenými cvikmi alebo si nechaj tri silové dni a k nim kardio, ktoré ťa baví natoľko, že pri ňom vydržíš.',
      },
    },
  ],
  sections: [
    {
      heading: { en: 'What the gym does and what food does', sk: 'Čo zmôže fitko a čo jedlo' },
      html: {
        en: `<p>People often expect the gym to do the whole job. The research says it does a part of it, and it helps to know which part.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Part of the plan</th><th>What it does</th><th>Where its limit is</th></tr></thead><tbody>
<tr><th>Lifting</th><td>Makes you stronger and helps you keep muscle while you lose weight</td><td>On its own it lowered body fat by 1.46 percentage points on average in a 2022 review</td></tr>
<tr><th>Cardio</th><td>Trains your heart and adds activity to the week</td><td>If you eat the same as before, cardio alone rarely changes your weight by much</td></tr>
<tr><th>Food</th><td>Decides most of the change in body weight</td><td>It does not make you stronger or fitter without training</td></tr>
<tr><th>Ab exercises</th><td>Strengthen your trunk</td><td>Do not count on them to remove belly fat</td></tr>
</tbody></table></div>
<p>You will not find a calorie number on this page. What suits you depends on your health, medication and history with food, and that is a conversation for a registered dietitian or your doctor.</p>`,
        sk: `<p>Od fitka sa často čaká, že vybaví všetko. Podľa výskumu zvládne časť a oplatí sa vedieť ktorú.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Časť plánu</th><th>Čo robí</th><th>Kde má hranicu</th></tr></thead><tbody>
<tr><th>Posilňovanie</th><td>Silnieš a pri chudnutí ti pomáha udržať svaly</td><td>Samo osebe znížilo telesný tuk v priemere o 1,46 percentuálneho bodu (prehľad štúdií z roku 2022)</td></tr>
<tr><th>Kardio</th><td>Trénuje srdce a pridá ti do týždňa pohyb</td><td>Ak ješ rovnako ako doteraz, samotné kardio hmotnosť zvyčajne veľmi nezmení</td></tr>
<tr><th>Jedlo</th><td>Rozhoduje o väčšine zmeny hmotnosti</td><td>Bez tréningu ti silu ani kondíciu nezlepší</td></tr>
<tr><th>Cviky na brucho</th><td>Spevnia trup</td><td>Na tuk z brucha sa na ne nespoliehaj</td></tr>
</tbody></table></div>
<p>Počet kalórií tu nenájdeš. Čo je vhodné pre teba, závisí od zdravia, liekov aj od tvojho vzťahu k jedlu. S tým ti poradí nutričný terapeut alebo lekár.</p>`,
      },
    },
    {
      heading: { en: 'Cardio: after lifting or on its own day', sk: 'Kardio: po posilňovaní alebo v samostatný deň' },
      html: {
        en: `<p>The World Health Organization recommends 150–300 minutes of moderate activity a week for adults, plus strength training on two or more days. The three lifting days cover the second part. The cardio builds up like this:</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Weeks</th><th>After lifting</th><th>Separate days</th><th>Total a week</th></tr></thead><tbody>
<tr><th>1–2</th><td>3 × 10 min</td><td>None</td><td>30 min</td></tr>
<tr><th>3–5</th><td>3 × 10 min</td><td>1 × 30 min</td><td>60 min</td></tr>
<tr><th>6–8</th><td>3 × 10 min</td><td>2 × 30–45 min</td><td>90–120 min</td></tr>
</tbody></table></div>
<p>Everyday brisk walking counts towards the 150 minutes, so the gym does not have to cover all of it. If two extra trips a week do not fit, make the block after lifting 20 minutes and skip the separate days. Lift first and do the longer cardio afterwards, because tired legs make step-ups and squats harder to control. If you are not sure which machine is which, see <a href="/gym-machine-names/cardio">cardio machines with photos</a>.</p>`,
        sk: `<p>Svetová zdravotnícka organizácia odporúča dospelým 150–300 minút strednej aktivity týždenne a k tomu posilňovanie aspoň v dvoch dňoch. Druhú časť pokryjú tri silové tréningy. Kardio pribúda takto:</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Týždne</th><th>Po posilňovaní</th><th>Samostatné dni</th><th>Spolu za týždeň</th></tr></thead><tbody>
<tr><th>1.–2.</th><td>3 × 10 min</td><td>Žiadny</td><td>30 min</td></tr>
<tr><th>3.–5.</th><td>3 × 10 min</td><td>1 × 30 min</td><td>60 min</td></tr>
<tr><th>6.–8.</th><td>3 × 10 min</td><td>2 × 30–45 min</td><td>90–120 min</td></tr>
</tbody></table></div>
<p>Do 150 minút sa ráta aj svižná chôdza počas bežného dňa, takže všetky nemusíš odcvičiť vo fitku. Ak sa ti dve cesty navyše do týždňa nezmestia, predĺž kardio po posilňovaní na 20 minút a samostatné dni vynechaj. Najprv posilňuj a dlhšie kardio nechaj na koniec, lebo s unavenými nohami sa výstupy aj drepy horšie kontrolujú. Ak nevieš, ktorý trenažér je ktorý, pozri si <a href="/gym-machine-names/cardio">kardio stroje s fotkami</a>.</p>`,
      },
    },
    {
      heading: { en: 'Which exercises to pick for weight loss', sk: 'Cviky na chudnutie vo fitku: čo si vybrať' },
      html: {
        en: `<p>Do not count on an exercise to take fat from one chosen place. A 2022 review compared trained arms and legs with untrained ones and found no extra fat loss in the trained limb. So choose exercises that use a lot of muscle at once and that you can make harder over the weeks:</p>
<ul>
<li><strong>Legs:</strong> <a href="/exercises/standard-leg-press">leg press</a>, <a href="/exercises/dumbbell-goblet-squat">goblet squat</a>, <a href="/exercises/dumbbell-step-up">step-up</a></li>
<li><strong>Glutes and hamstrings:</strong> <a href="/exercises/dumbbell-romanian-deadlift">Romanian deadlift</a>, <a href="/exercises/machine-hip-thrust">hip thrust machine</a></li>
<li><strong>Push:</strong> <a href="/exercises/machine-chest-press">chest press</a>, <a href="/exercises/machine-shoulder-press">shoulder press</a></li>
<li><strong>Pull:</strong> <a href="/exercises/lat-pulldown">lat pulldown</a>, <a href="/exercises/machine-seated-row">seated row</a></li>
</ul>
<p>Very light weights with endless reps are not a special weight-loss method. Take a weight that makes the last two or three reps slow, and find the first number with the <a href="/tools/starting-weight-calculator">starting weight calculator</a>.</p>`,
        sk: `<p>Nespoliehaj sa na to, že cvik uberie tuk z jedného vybraného miesta. Prehľad štúdií z roku 2022 porovnal cvičené ruky a nohy s necvičenými a väčší úbytok tuku na cvičenej strane nenašiel. Vyberaj preto cviky, ktoré naraz zapoja veľa svalov a pri ktorých vieš postupne pridávať:</p>
<ul>
<li><strong>Nohy:</strong> <a href="/exercises/standard-leg-press">leg press</a>, <a href="/exercises/dumbbell-goblet-squat">goblet drep</a>, <a href="/exercises/dumbbell-step-up">výstupy na lavičku</a></li>
<li><strong>Zadok a zadné stehná:</strong> <a href="/exercises/dumbbell-romanian-deadlift">rumunský mŕtvy ťah</a>, <a href="/exercises/machine-hip-thrust">hip thrust na stroji</a></li>
<li><strong>Tlaky:</strong> <a href="/exercises/machine-chest-press">tlaky na hrudník</a>, <a href="/exercises/machine-shoulder-press">tlaky na ramená</a></li>
<li><strong>Ťahy:</strong> <a href="/exercises/lat-pulldown">sťahovanie hornej kladky</a>, <a href="/exercises/machine-seated-row">príťahy v sede</a></li>
</ul>
<p>Veľmi ľahké váhy a nekonečné opakovania nie sú žiadna špeciálna metóda na chudnutie. Vezmi si váhu, pri ktorej sa posledné dve či tri opakovania spomalia. Prvé číslo ti navrhne <a href="/tools/starting-weight-calculator">kalkulačka začiatočnej váhy</a>.</p>`,
      },
    },
    {
      heading: { en: 'What to track besides the scale', sk: 'Čo sledovať okrem čísla na váhe' },
      html: {
        en: `<p>Body weight moves up and down from day to day for reasons that have nothing to do with fat, such as water, salt or a late dinner. Two other numbers say more about your training:</p>
<ul>
<li><strong>Your lifts.</strong> The same weight for more reps, or a heavier plate, means the training works. For when to add weight, see <a href="/journal/progressive-overload">progressive overload</a>.</li>
<li><strong>Your cardio.</strong> Note the speed, incline and how hard it felt. The same setting should feel easier after a few weeks.</li>
</ul>
<p>You can write both on the <a href="/tools/workout-log-template">free workout log</a> or in LIFTAG, which also has a place for body weight if you want to record it. If weighing yourself makes you anxious, leave it out. The plan works the same without it.</p>`,
        sk: `<p>Telesná hmotnosť sa zo dňa na deň hýbe hore-dole aj z dôvodov, ktoré s tukom nesúvisia, napríklad kvôli vode, soli alebo neskorej večeri. O tréningu ti viac povedia dva iné údaje:</p>
<ul>
<li><strong>Váhy pri cvikoch.</strong> Viac opakovaní s rovnakou váhou alebo o platničku viac znamená, že tréning funguje. Kedy pridať, vysvetľuje článok o <a href="/journal/progressive-overload">postupnom zvyšovaní záťaže</a>.</li>
<li><strong>Kardio.</strong> Zapíš si rýchlosť, sklon a to, aké ťažké to bolo. Rovnaké nastavenie by ti po pár týždňoch malo pripadať ľahšie.</li>
</ul>
<p>Oboje si môžeš písať do <a href="/tools/workout-log-template">tréningového denníka zadarmo</a> alebo do aplikácie LIFTAG, kde si vieš zaznamenať aj telesnú hmotnosť, ak chceš. Ak ťa váženie stresuje, vynechaj ho. Plán funguje rovnako aj bez neho.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Is cardio or weight training better for weight loss?',
        answer: 'They do different jobs, so this plan has both. Cardio adds activity and trains your heart, while lifting makes you stronger and helps you keep muscle as your weight goes down. Neither replaces a change in how you eat.',
      },
      {
        question: 'How many days a week should I go to the gym to lose weight?',
        answer: 'Three strength days are a good base for a beginner. Add one or two cardio days once the first weeks feel manageable. More days are not automatically better, because the sessions you keep doing for months count for more than one very full week.',
      },
      {
        question: 'What exercise burns the most belly fat?',
        answer: 'There is no exercise you can count on for that. Crunches and planks train the muscles underneath. A 2022 review found no extra fat loss in a trained arm or leg, and the belly itself has been studied much less. Pick exercises that use a lot of muscle and that you will keep doing.',
      },
      {
        question: 'How long until I see a change?',
        answer: 'We give no date, because it depends mostly on food, and also on your starting point, sleep, health and medication. What you can check sooner is the log: more reps with the same weight, or an easier 10 minutes on the treadmill.',
      },
      {
        question: 'Should I do cardio before or after weights?',
        answer: 'After, if you do both in one visit. Five to ten easy minutes before lifting are fine as a warm-up. If you prefer a longer run or ride, give it its own day.',
      },
      {
        question: 'Can I follow this plan if I have never been to a gym?',
        answer: 'Yes, the machines guide most of the movements and the first two weeks have only two sets per exercise. Go through the setup of each machine without weight first. If you have a health condition or symptoms such as chest pain or dizziness, see your doctor before the first session.',
      },
    ],
    sk: [
      {
        question: 'Je na chudnutie lepšie kardio alebo posilňovanie?',
        answer: 'Každé robí niečo iné, preto sú v pláne obe. Kardio pridá pohyb a trénuje srdce, pri posilňovaní silnieš a ľahšie si udržíš svaly, keď hmotnosť klesá. Zmenu v jedení nenahradí ani jedno.',
      },
      {
        question: 'Koľkokrát do týždňa chodiť do fitka, keď chcem schudnúť?',
        answer: 'Pre začiatočníka sú dobrý základ tri silové tréningy. Jeden alebo dva kardio dni pridaj, keď prvé týždne v pohode zvládaš. Viac dní neznamená automaticky lepší výsledok. Tréningy, ktoré vydržíš robiť mesiace, znamenajú viac než jeden nabitý týždeň.',
      },
      {
        question: 'Aké cviky sú najlepšie na chudnutie brucha?',
        answer: 'Na žiadny cvik sa v tomto nedá spoľahnúť. Skracovačky aj plank trénujú svaly pod tukom. Prehľad z roku 2022 nezistil, že by na cvičenej ruke či nohe ubudlo viac tuku, a priamo pri bruchu je štúdií oveľa menej. Vyber si cviky, ktoré zapoja veľa svalov a pri ktorých vydržíš.',
      },
      {
        question: 'Za ako dlho uvidím zmenu?',
        answer: 'Dátum ti nedáme, lebo záleží najmä na jedle a tiež na tom, odkiaľ začínaš, na spánku, zdraví a liekoch. Skôr sa niečo dá vyčítať zo zápiskov: viac opakovaní s rovnakou váhou alebo desať minút na páse, ktoré ti idú ľahšie.',
      },
      {
        question: 'Kardio pred posilňovaním alebo po ňom?',
        answer: 'Ak robíš oboje v jeden deň, tak po ňom. Päť až desať ľahkých minút pred posilňovaním je v poriadku ako rozcvička. Dlhšiemu behu alebo bicyklu daj radšej samostatný deň.',
      },
      {
        question: 'Je plán vhodný aj pre niekoho, kto vo fitku nikdy nebol?',
        answer: 'Áno. Pri väčšine cvikov ti pohyb vedie stroj a v prvých dvoch týždňoch sú z každého len dve série. Každý stroj si najprv nastav a vyskúšaj bez záťaže. Ak máš zdravotné ťažkosti alebo príznaky ako bolesť na hrudi či závraty, pred prvým tréningom zájdi za lekárom.',
      },
    ],
  },
  sources: [
    { label: 'Wewege et al. 2022, Sports Medicine', url: 'https://doi.org/10.1007/s40279-021-01562-2' },
    { label: 'Ramirez-Campillo et al. 2022, Human Movement', url: 'https://doi.org/10.5114/HM.2022.110373' },
    { label: 'WHO guidelines 2020, British Journal of Sports Medicine', url: 'https://doi.org/10.1136/bjsports-2020-102955' },
    { label: 'ACSM screening, Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/workout-plans/beginner-gym-workout-plan',
    '/journal/how-often-should-you-go-to-the-gym',
    '/gym-machine-names/cardio',
    '/tools/starting-weight-calculator',
  ],
}
