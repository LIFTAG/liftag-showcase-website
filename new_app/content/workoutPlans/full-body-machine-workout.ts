import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: 'full-body-machine-workout',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'beginner',
  daysPerWeek: '2–3',
  weeks: null,
  minutes: [40, 50],
  equipment: {
    en: 'Machines and cables only',
    sk: 'Len stroje a kladky',
  },
  name: {
    en: 'Full body machine workout',
    sk: 'Full body na strojoch',
  },
  summary: {
    en: 'One session of 8 machines you repeat two or three times a week, with a swap for every machine that is taken.',
    sk: 'Jeden tréning na 8 strojoch, ktorý opakuješ dva- až trikrát týždenne, s náhradou za každý obsadený stroj.',
  },
  seoTitle: {
    en: 'Full Body Machine Workout: 8 Machines, 45 Min | LIFTAG',
    sk: 'Full body tréning na strojoch: plán s 8 strojmi | LIFTAG',
  },
  description: {
    en: 'A machine-only workout plan: 8 machines, 2–3 visits a week, 40–50 minutes. Order, sets, seat settings to note, swaps and how to add weight.',
    sk: 'Plán cvičenia na strojoch vo fitku: 8 strojov, 2–3x týždenne, 40–50 minút. Poradie, série, nastavenie sedadiel, náhrady a ako pridávať váhu.',
  },
  h1: {
    en: 'Full body machine workout: 8 machines, 40–50 minutes',
    sk: 'Full body tréning na strojoch: 8 strojov za 40–50 minút',
  },
  answer: {
    en: 'This full body machine workout uses 8 machines in one session: leg press, chest press, seated row, leg curl, shoulder press, lat pulldown, hip abduction and ab crunch. Do 2–3 sets on each, two or three times a week, with a day off between visits. With the warm-up and rests it takes 40–50 minutes.',
    sk: 'Pri tomto full body tréningu na strojoch vystriedaš 8 strojov: leg press, tlaky na hrudník, príťahy v sede, zakopávanie, tlaky na ramená, sťahovanie hornej kladky, abduktor a skracovačky. Na každom urob 2–3 série, dva- až trikrát týždenne, vždy s dňom voľna medzi tréningami. S rozcvičkou a prestávkami to zaberie 40–50 minút.',
  },
  intro: {
    en: [
      'Take this plan if you want one routine to repeat, with no barbells, no dumbbells and nothing to balance. It works in any gym with a machine area, including gyms built around machines that have few free weights or none.',
      'Two visits a week are enough to make progress. The Friday session is optional and adds sets. Do not do the workout on two days in a row.',
      'Pick another plan if you want to be told what changes each week (the 4-week beginner plan does that) or if you want to learn to squat, press and deadlift with a barbell.',
      'The session is meant for healthy adults and is general information. If you have a heart, metabolic or kidney condition, chest pain, dizziness or similar symptoms, are pregnant, or are recovering from an injury or surgery, talk to a doctor before you start.',
    ],
    sk: [
      'Tento plán si vyber, ak chceš jeden tréning, ktorý budeš opakovať, bez veľkej činky a jednoručiek, a nechceš pri ňom strážiť rovnováhu. Odcvičíš ho v každom fitku so strojmi, aj v takom, ktoré má voľných váh málo alebo žiadne.',
      'Na pokrok stačia dva tréningy týždenne. Piatkový je dobrovoľný a pridáva série. Necvič dva dni po sebe.',
      'Iný plán si vyber, ak chceš mať napísané, čo sa mení každý týždeň (to nájdeš v 4-týždňovom pláne pre začiatočníkov), alebo ak sa chceš naučiť drep, bench press a mŕtvy ťah s veľkou činkou.',
      'Tréning je pre zdravých dospelých a ide o všeobecné informácie. Ak máš ochorenie srdca, obličiek alebo látkovej výmeny, bolesti na hrudníku, závraty či podobné príznaky, ak si tehotná alebo sa zotavuješ po úraze či operácii, poraď sa pred začiatkom s lekárom.',
    ],
  },
  schedule: {
    en: ['Full body', 'Rest', 'Full body', 'Rest', 'Full body (optional)', 'Rest', 'Rest'],
    sk: ['Full body', 'Voľno', 'Full body', 'Voľno', 'Full body (ak chceš)', 'Voľno', 'Voľno'],
  },
  days: [
    {
      id: 'full-body',
      name: { en: 'Full body', sk: 'Full body' },
      focus: { en: '8 machines, whole body', sk: '8 strojov, celé telo' },
      slots: [
        { exercise: 'standard-leg-press', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['seated-leg-press', 'machine-hack-squat'] },
        { exercise: 'machine-chest-press', sets: 3, reps: [8, 12], restSeconds: 90, swaps: ['machine-incline-chest-press', 'pec-deck-flys'] },
        { exercise: 'machine-seated-row', sets: 2, reps: [8, 12], restSeconds: 90, swaps: ['seated-cable-row'] },
        { exercise: 'machine-seated-leg-curl', sets: 2, reps: [10, 15], restSeconds: 75, swaps: ['machine-lying-leg-curl', 'cable-pull-through'] },
        { exercise: 'machine-shoulder-press', sets: 2, reps: [8, 12], restSeconds: 90, swaps: ['machine-lateral-raise'] },
        { exercise: 'lat-pulldown', sets: 2, reps: [8, 12], restSeconds: 90, swaps: ['assisted-pull-up'] },
        { exercise: 'seated-machine-hip-abduction', sets: 2, reps: [12, 15], restSeconds: 60, swaps: ['machine-hip-thrust', 'cable-glute-kickback'] },
        { exercise: 'machine-ab-crunch', sets: 2, reps: [10, 15], restSeconds: 60, swaps: ['kneeling-cable-crunch', 'cable-pallof-press'] },
      ],
      note: {
        en: 'Start with 5 minutes on any cardio machine, then one light set on the leg press and one on the chest press.',
        sk: 'Začni 5 minútami na ľubovoľnom kardio stroji, potom si daj jednu ľahkú sériu na leg presse a jednu na tlakoch na hrudník.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Visits 1–2', sk: '1.–2. návšteva' },
      title: { en: 'Find your settings', sk: 'Nájdi svoje nastavenie' },
      body: {
        en: 'On every machine, do one very light set of 10 to check the seat, then one set of 10 at a weight that still feels easy. Fill in the settings table below as you go. The machines will feel strange at first, and that passes with practice.',
        sk: 'Na každom stroji urob jednu veľmi ľahkú sériu s 10 opakovaniami a over si pri nej nastavenie sedadla. Potom urob jednu sériu s 10 opakovaniami s váhou, ktorá je stále ľahká. Priebežne si vypĺňaj tabuľku nastavení nižšie. Zo začiatku to bude nezvyk, časom to prejde.',
      },
    },
    {
      label: { en: 'Visits 3–6', sk: '3.–6. návšteva' },
      title: { en: 'Two sets everywhere', sk: 'Všade dve série' },
      body: {
        en: 'Do 2 sets on all 8 machines in the same order. Choose the pin so that you finish each set with 2–3 reps left. If you had more left, go one pin heavier next time.',
        sk: 'Na všetkých 8 strojoch urob 2 série v rovnakom poradí. Kolík daj tak, aby ti na konci série ostali 2–3 opakovania v rezerve. Ak ich ostalo viac, nabudúce ho posuň o jednu platničku nižšie.',
      },
    },
    {
      label: { en: 'From visit 7', sk: 'Od 7. návštevy' },
      title: { en: 'The full table', sk: 'Celá tabuľka' },
      body: {
        en: 'Add the third set on the leg press and the chest press. From now on, each machine moves on its own: when you beat the top number by 1–2 reps in two visits in a row, that machine gets the next pin and the other seven stay where they are.',
        sk: 'Pridaj tretiu sériu na leg presse a tlakoch na hrudník. Odteraz ide každý stroj svojím tempom: keď na dvoch návštevách po sebe prekročíš horné číslo o 1–2 opakovania, posuň kolík na tomto stroji a na ostatných siedmich ho nechaj.',
      },
    },
    {
      label: { en: 'Later on', sk: 'Neskôr' },
      title: { en: 'When to change the plan', sk: 'Kedy plán zmeniť' },
      body: {
        en: 'There is no end date. If neither reps nor weight has moved on most machines for about a month, go from two visits to three. If you already do three, switch to a plan with two different sessions.',
        sk: 'Plán nemá pevný koniec. Ak sa na väčšine strojov asi mesiac nepohli opakovania ani váha, prejdi z dvoch návštev na tri. Ak už cvičíš trikrát, vyber si plán s dvoma rôznymi tréningami.',
      },
    },
  ],
  sections: [
    {
      heading: {
        en: 'Why this order, and what it adds up to',
        sk: 'Prečo práve toto poradie a koľko sérií z neho vyjde',
      },
      html: {
        en: `<p>The biggest machine comes first, while you are fresh. After that, a push is followed by a pull and the upper body by the legs, so one muscle rests while another works. That keeps the session under an hour without rushing your rests.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Main muscle</th><th scope="col">2 visits a week</th><th scope="col">3 visits a week</th></tr></thead><tbody>
<tr><th scope="row">Front of the thighs</th><td>6 sets</td><td>9 sets</td></tr>
<tr><th scope="row">Chest</th><td>6 sets</td><td>9 sets</td></tr>
<tr><th scope="row">Back</th><td>8 sets</td><td>12 sets</td></tr>
<tr><th scope="row">Back of the thighs</th><td>4 sets</td><td>6 sets</td></tr>
<tr><th scope="row">Shoulders</th><td>4 sets</td><td>6 sets</td></tr>
<tr><th scope="row">Glutes</th><td>4 sets</td><td>6 sets</td></tr>
<tr><th scope="row">Abs</th><td>4 sets</td><td>6 sets</td></tr>
</tbody></table></div>
<p>A 2021 review by Iversen and colleagues put the useful minimum for people short on time at about 4 weekly sets per muscle, and two visits reach that. The arms have no machine of their own because the biceps work in both pulls and the triceps in both presses. With 5 spare minutes, add 2 sets of <a href="/exercises/cable-triceps-pushdown">triceps pushdowns</a> or <a href="/exercises/machine-preacher-curl">preacher curls</a>.</p>`,
        sk: `<p>Najväčší stroj ide prvý, kým máš dosť síl. Potom sa strieda tlak s ťahom a vrch tela s nohami, takže jeden sval oddychuje, kým druhý pracuje. Tréning sa tak zmestí pod hodinu a prestávky netreba skracovať.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Hlavný sval</th><th scope="col">2 tréningy týždenne</th><th scope="col">3 tréningy týždenne</th></tr></thead><tbody>
<tr><th scope="row">Predné stehná</th><td>6 sérií</td><td>9 sérií</td></tr>
<tr><th scope="row">Hrudník</th><td>6 sérií</td><td>9 sérií</td></tr>
<tr><th scope="row">Chrbát</th><td>8 sérií</td><td>12 sérií</td></tr>
<tr><th scope="row">Zadné stehná</th><td>4 série</td><td>6 sérií</td></tr>
<tr><th scope="row">Ramená</th><td>4 série</td><td>6 sérií</td></tr>
<tr><th scope="row">Zadok</th><td>4 série</td><td>6 sérií</td></tr>
<tr><th scope="row">Brucho</th><td>4 série</td><td>6 sérií</td></tr>
</tbody></table></div>
<p>Prehľad štúdií od Iversena a kolegov z roku 2021 uvádza ako rozumné minimum pre ľudí s málom času asi 4 série na sval týždenne a na to stačia dva tréningy. Ruky vlastný stroj nemajú, lebo biceps pracuje pri oboch ťahoch a triceps pri oboch tlakoch. Ak ti ostane 5 minút, pridaj 2 série <a href="/exercises/cable-triceps-pushdown">sťahovania kladky na triceps</a> alebo <a href="/exercises/machine-preacher-curl">bicepsových zdvihov na Scottovej lavici</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'Seat settings to write down once',
        sk: 'Nastavenia, ktoré si stačí zapísať raz',
      },
      html: {
        en: `<p>Most machines have numbers or holes on the seat post. Note them on your first visit and set-up later takes seconds.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Machine</th><th scope="col">Write down</th><th scope="col">It fits when</th></tr></thead><tbody>
<tr><th scope="row"><a href="/machines/leg-press-machine">Leg press</a></th><td>Backrest angle, foot height</td><td>Your lower back stays flat at the bottom</td></tr>
<tr><th scope="row"><a href="/machines/chest-press-machine">Chest press</a></th><td>Seat height, handle start position</td><td>The handles are level with the middle of your chest</td></tr>
<tr><th scope="row"><a href="/machines/seated-row-machine">Seated row</a></th><td>Seat height, chest pad distance</td><td>Your arms are almost straight at the start and your chest stays on the pad</td></tr>
<tr><th scope="row"><a href="/machines/seated-leg-curl-machine">Leg curl</a></th><td>Backrest, ankle pad, thigh pad</td><td>Your knees line up with the pivot of the machine</td></tr>
<tr><th scope="row"><a href="/machines/shoulder-press-machine">Shoulder press</a></th><td>Seat height</td><td>The handles start at about ear height</td></tr>
<tr><th scope="row"><a href="/machines/lat-pulldown-machine">Lat pulldown</a></th><td>Thigh pad height</td><td>The pad holds your thighs down and your feet are flat</td></tr>
<tr><th scope="row"><a href="/machines/hip-abductor-machine">Hip abduction</a></th><td>Start width, backrest</td><td>The pads touch the outside of your knees and your back is supported</td></tr>
<tr><th scope="row"><a href="/machines/seated-ab-crunch-machine">Ab crunch</a></th><td>Seat height</td><td>You bend in the middle of your trunk, not at the hips</td></tr>
</tbody></table></div>
<p>Record the pin as well, and treat it as valid for that one machine only. The same number on another model can feel much lighter or heavier. The general routine for any new machine is in <a href="/journal/how-to-use-gym-machines">how to use gym machines</a>. In LIFTAG you can log the sets, and at participating gyms you can scan the QR code on a machine to open its exercises.</p>`,
        sk: `<p>Väčšina strojov má pri sedadle čísla alebo dierky. Zapíš si ich pri prvej návšteve a nabudúce máš stroj nastavený za pár sekúnd.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Stroj</th><th scope="col">Čo si zapísať</th><th scope="col">Sedí to, keď</th></tr></thead><tbody>
<tr><th scope="row"><a href="/machines/leg-press-machine">Leg press</a></th><td>Sklon operadla, výšku chodidiel</td><td>Spodný chrbát ostáva dole pevne na operadle</td></tr>
<tr><th scope="row"><a href="/machines/chest-press-machine">Tlaky na hrudník</a></th><td>Výšku sedadla, začiatok rukovätí</td><td>Rukoväte sú v úrovni stredu hrudníka</td></tr>
<tr><th scope="row"><a href="/machines/seated-row-machine">Príťahy v sede</a></th><td>Výšku sedadla, vzdialenosť hrudnej opory</td><td>Ruky sú na začiatku takmer vystreté a hrudník ostáva na opore</td></tr>
<tr><th scope="row"><a href="/machines/seated-leg-curl-machine">Zakopávanie</a></th><td>Operadlo, valec pri členkoch, oporu na stehnách</td><td>Kolená sú v jednej línii s osou otáčania stroja</td></tr>
<tr><th scope="row"><a href="/machines/shoulder-press-machine">Tlaky na ramená</a></th><td>Výšku sedadla</td><td>Rukoväte začínajú približne vo výške uší</td></tr>
<tr><th scope="row"><a href="/machines/lat-pulldown-machine">Horná kladka</a></th><td>Výšku valca na stehná</td><td>Valec drží stehná dole a chodidlá sú celé na zemi</td></tr>
<tr><th scope="row"><a href="/machines/hip-abductor-machine">Abduktor</a></th><td>Začiatočnú šírku, operadlo</td><td>Opierky sa dotýkajú vonkajšej strany kolien a chrbát máš opretý</td></tr>
<tr><th scope="row"><a href="/machines/seated-ab-crunch-machine">Skracovačky</a></th><td>Výšku sedadla</td><td>Ohýbaš sa v strede trupu, nie v bedrách</td></tr>
</tbody></table></div>
<p>Zapíš si aj polohu kolíka a ber ju ako platnú len pre tento jeden stroj. To isté číslo môže byť na inom modeli oveľa ľahšie alebo ťažšie. Všeobecný postup pre každý nový stroj nájdeš v článku <a href="/journal/how-to-use-gym-machines">ako používať stroje vo fitku</a>. Série si môžeš zapisovať do aplikácie LIFTAG a v zapojených fitkách naskenuješ QR kód na stroji a otvoríš si jeho cviky.</p>`,
      },
    },
    {
      heading: {
        en: 'What to do if a machine is taken',
        sk: 'Čo robiť, keď je stroj obsadený',
      },
      html: {
        en: `<p>First, do the next machine on the list and come back. The order can change, only keep the leg press in the first half. If the machine is still busy, use a swap with the same sets and reps, and start lighter than you think, because the weights do not carry over.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Taken</th><th scope="col">Use instead</th><th scope="col">What is different</th></tr></thead><tbody>
<tr><th scope="row">Leg press</th><td><a href="/exercises/seated-leg-press">Seated leg press</a> or <a href="/exercises/machine-hack-squat">hack squat</a></td><td>The hack squat is harder, take much less weight</td></tr>
<tr><th scope="row">Chest press</th><td><a href="/exercises/machine-incline-chest-press">Incline chest press</a> or <a href="/exercises/pec-deck-flys">pec deck</a></td><td>The pec deck leaves the triceps out</td></tr>
<tr><th scope="row">Seated row</th><td><a href="/exercises/seated-cable-row">Seated cable row</a></td><td>No chest pad, so hold your trunk still yourself</td></tr>
<tr><th scope="row">Seated leg curl</th><td><a href="/exercises/machine-lying-leg-curl">Lying leg curl</a> or <a href="/exercises/cable-pull-through">cable pull-through</a></td><td>The pull-through also trains the glutes</td></tr>
<tr><th scope="row">Shoulder press</th><td><a href="/exercises/machine-lateral-raise">Lateral raise machine</a></td><td>Light weight, 10–15 reps</td></tr>
<tr><th scope="row">Lat pulldown</th><td><a href="/exercises/assisted-pull-up">Assisted pull-up</a></td><td>More weight on the stack means more help</td></tr>
<tr><th scope="row">Hip abduction</th><td><a href="/exercises/machine-hip-thrust">Hip thrust machine</a> or <a href="/exercises/cable-glute-kickback">cable kickback</a></td><td>For the kickback, count reps per leg</td></tr>
<tr><th scope="row">Ab crunch</th><td><a href="/exercises/kneeling-cable-crunch">Kneeling cable crunch</a> or <a href="/exercises/cable-pallof-press">Pallof press</a></td><td>In the Pallof press you resist a turn, so go slowly</td></tr>
</tbody></table></div>
<p>If you do not know what a machine is called, find it by photo in the <a href="/gym-machine-names">gym machine names</a> list.</p>`,
        sk: `<p>Najprv urob ďalší stroj v poradí a potom sa vráť. Poradie sa môže zmeniť, len leg press nechaj v prvej polovici. Ak je stroj stále obsadený, použi náhradu s rovnakým počtom sérií a opakovaní. Začni s menšou váhou, než by ti napadlo, lebo čísla sa medzi strojmi prenášať nedajú.</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Obsadený stroj</th><th scope="col">Náhrada</th><th scope="col">V čom je iná</th></tr></thead><tbody>
<tr><th scope="row">Leg press</th><td><a href="/exercises/seated-leg-press">Leg press v sede</a> alebo <a href="/exercises/machine-hack-squat">hacken drep</a></td><td>Hacken drep je ťažší, zober oveľa menej</td></tr>
<tr><th scope="row">Tlaky na hrudník</th><td><a href="/exercises/machine-incline-chest-press">Tlaky na vrchný hrudník</a> alebo <a href="/exercises/pec-deck-flys">pec deck</a></td><td>Pri pec decku nepracuje triceps</td></tr>
<tr><th scope="row">Príťahy v sede</th><td><a href="/exercises/seated-cable-row">Príťahy spodnej kladky</a></td><td>Chýba opora hrudníka, trup drž pevne bez nej</td></tr>
<tr><th scope="row">Zakopávanie v sede</th><td><a href="/exercises/machine-lying-leg-curl">Zakopávanie v ľahu</a> alebo <a href="/exercises/cable-pull-through">pull-through na kladke</a></td><td>Pri pull-through pracuje aj zadok</td></tr>
<tr><th scope="row">Tlaky na ramená</th><td><a href="/exercises/machine-lateral-raise">Upažovanie na stroji</a></td><td>Ľahká váha, 10–15 opakovaní</td></tr>
<tr><th scope="row">Horná kladka</th><td><a href="/exercises/assisted-pull-up">Zhyby s dopomocou</a></td><td>Väčšia váha na stroji znamená väčšiu pomoc</td></tr>
<tr><th scope="row">Abduktor</th><td><a href="/exercises/machine-hip-thrust">Hip thrust na stroji</a> alebo <a href="/exercises/cable-glute-kickback">zanožovanie na kladke</a></td><td>Pri zanožovaní počítaj opakovania na každú nohu</td></tr>
<tr><th scope="row">Skracovačky</th><td><a href="/exercises/kneeling-cable-crunch">Skracovačky na kladke v kľaku</a> alebo <a href="/exercises/cable-pallof-press">Pallof press</a></td><td>Pri Pallof presse odolávaš otočeniu trupu, choď pomaly</td></tr>
</tbody></table></div>
<p>Ak nevieš, ako sa stroj volá, nájdi ho podľa fotky v prehľade <a href="/gym-machine-names">stroje vo fitku a ich názvy</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'When the next pin is too big a jump',
        sk: 'Keď je ďalšia platnička priveľký skok',
      },
      html: {
        en: `<p>The usual advice is to add 2–10% at a time. On a stack with 5 kg plates that is easy on the leg press and impossible on light machines:</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">You lift now</th><th scope="col">Next pin (+5 kg)</th><th scope="col">Jump</th></tr></thead><tbody>
<tr><th scope="row">15 kg</th><td>20 kg</td><td>33%</td></tr>
<tr><th scope="row">25 kg</th><td>30 kg</td><td>20%</td></tr>
<tr><th scope="row">40 kg</th><td>45 kg</td><td>12.5%</td></tr>
<tr><th scope="row">50 kg</th><td>55 kg</td><td>10%</td></tr>
<tr><th scope="row">100 kg</th><td>105 kg</td><td>5%</td></tr>
</tbody></table></div>
<p>Above 10%, go through these steps in order:</p>
<ol>
<li>Look for a small add-on weight on the machine, often a lever or a loose block on top of the stack. Use it as a half step.</li>
<li>If there is none, stay on the same pin and work up to 15–20 reps before you move. Muscle grows across a wide range of weights as long as the sets are hard, so those extra reps are not wasted.</li>
<li>Take the heavier pin for the first set only and do the remaining sets on the old one. When the first set reaches 8 clean reps, move the second set up too.</li>
</ol>
<p>The full logic of small steps is in <a href="/journal/progressive-overload">progressive overload</a>, and the <a href="/tools/starting-weight-calculator">starting weight calculator</a> helps you pick the first pin.</p>`,
        sk: `<p>Bežne sa odporúča pridávať po 2–10 %. Pri platničkách po 5 kg je to na leg presse ľahké, ale na strojoch, kde dvíhaš málo, to nejde:</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Teraz dvíhaš</th><th scope="col">Ďalšia platnička (+5 kg)</th><th scope="col">Skok</th></tr></thead><tbody>
<tr><th scope="row">15 kg</th><td>20 kg</td><td>33 %</td></tr>
<tr><th scope="row">25 kg</th><td>30 kg</td><td>20 %</td></tr>
<tr><th scope="row">40 kg</th><td>45 kg</td><td>12,5 %</td></tr>
<tr><th scope="row">50 kg</th><td>55 kg</td><td>10 %</td></tr>
<tr><th scope="row">100 kg</th><td>105 kg</td><td>5 %</td></tr>
</tbody></table></div>
<p>Keď skok presiahne 10 %, postupuj takto:</p>
<ol>
<li>Pozri sa, či má stroj malé prídavné závažie. Býva to páčka alebo voľný blok navrchu. Použi ho ako polovičný krok.</li>
<li>Ak ho nemá, nechaj kolík na mieste a najprv sa dostaň na 15–20 opakovaní. Svaly rastú pri širokom rozsahu váh, ak sú série náročné, takže opakovania navyše nie sú stratený čas.</li>
<li>Ťažšiu platničku si daj len v prvej sérii a ostatné urob so starou váhou. Keď v prvej sérii zvládneš 8 čistých opakovaní, pridaj aj v druhej.</li>
</ol>
<p>Prečo fungujú malé kroky, vysvetľuje článok o <a href="/journal/progressive-overload">progresívnom preťažení</a>. S prvou váhou ti pomôže <a href="/tools/starting-weight-calculator">kalkulačka začiatočnej váhy</a>.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Can you build muscle with machines only?',
        answer: 'Yes. A 2023 review by Haugen and colleagues compared machines and free weights and found no difference in muscle growth. Strength improves most in the movement you practise, so if you want a strong barbell squat, you also have to squat with a barbell.',
      },
      {
        question: 'How many machines should I use in one workout?',
        answer: 'Six to eight are enough for the whole body: one for the front of the legs, one for the back of the legs, one or two pushes, one or two pulls, and one for the abs. More machines mostly make the session longer. If you have only 20 minutes, do the leg press, chest press and seated row.',
      },
      {
        question: 'Can I do a full body machine workout every day?',
        answer: 'Better not. Leave at least one day between sessions so the same muscles can recover, which gives you a maximum of three or four visits a week. On the days between, walk, cycle or use the cardio machines at an easy pace.',
      },
      {
        question: 'Does this workout suit a gym with almost no free weights?',
        answer: 'Yes, it was put together for that. All 8 stations and every swap are machines or cables, so you never need a barbell or a dumbbell. If your gym is missing one of them, use its swap permanently and log it under its own name.',
      },
      {
        question: 'Should I do cardio before or after the machines?',
        answer: 'Before the machines, 5–10 easy minutes are enough as a warm-up. Longer cardio fits better after the machines or on another day, so that your legs are fresh for the leg press. The World Health Organization recommends 150–300 minutes of moderate activity a week in total.',
      },
      {
        question: 'How long should I rest between machines?',
        answer: 'Rest 60–120 seconds between sets, longer on the leg press than on the ab crunch. That range suits people who are new to training. Walking to the next machine and setting the seat usually covers the rest between exercises.',
      },
    ],
    sk: [
      {
        question: 'Dajú sa svaly nabrať len na strojoch?',
        answer: 'Áno. Prehľad štúdií od Haugena a kolegov z roku 2023 porovnal stroje s voľnými váhami a rozdiel v raste svalov nenašiel. Sila sa zlepšuje najviac v pohybe, ktorý trénuješ. Ak teda chceš silný drep s veľkou činkou, musíš drepovať aj s ňou.',
      },
      {
        question: 'Koľko strojov má mať jeden tréning?',
        answer: 'Na celé telo stačí šesť až osem: jeden na predné stehná, jeden na zadné, jeden alebo dva tlaky, jeden alebo dva ťahy a jeden na brucho. Ďalšie stroje tréning hlavne predĺžia. Ak máš len 20 minút, urob leg press, tlaky na hrudník a príťahy v sede.',
      },
      {
        question: 'Môžem cvičiť celé telo na strojoch každý deň?',
        answer: 'Radšej nie. Medzi tréningami nechaj aspoň jeden deň, aby sa tie isté svaly stihli zotaviť. Vyjdú z toho najviac tri až štyri návštevy týždenne. V dňoch medzi nimi choď na prechádzku, bicykel alebo si daj ľahké kardio.',
      },
      {
        question: 'Hodí sa tento tréning do fitka, kde takmer nie sú voľné váhy?',
        answer: 'Áno, je zostavený práve preň. Všetkých 8 cvikov aj všetky náhrady sú na strojoch alebo kladkách, takže veľkú činku ani jednoručky nepotrebuješ. Ak v tvojom fitku niektorý stroj chýba, používaj natrvalo jeho náhradu a zapisuj si ju pod jej vlastným názvom.',
      },
      {
        question: 'Kardio pred strojmi alebo až po nich?',
        answer: 'Pred strojmi stačí 5–10 ľahkých minút ako rozcvička. Dlhšie kardio si nechaj na koniec alebo na iný deň, aby nohy na leg presse neboli unavené. Svetová zdravotnícka organizácia odporúča spolu 150–300 minút stredne náročného pohybu týždenne.',
      },
      {
        question: 'Aké dlhé majú byť prestávky?',
        answer: 'Medzi sériami oddychuj 60–120 sekúnd, na leg presse dlhšie než pri skracovačkách. Tento rozsah vyhovuje ľuďom, ktorí s posilňovaním začínajú. Medzi cvikmi ti ako prestávka zvyčajne stačí presun k ďalšiemu stroju a nastavenie sedadla.',
      },
    ],
  },
  sources: [
    { label: 'Haugen et al. 2023, BMC Sports Science, Medicine and Rehabilitation', url: 'https://doi.org/10.1186/s13102-023-00713-4' },
    { label: 'Iversen et al. 2021, Sports Medicine', url: 'https://doi.org/10.1007/s40279-021-01490-1' },
    { label: 'American College of Sports Medicine 2009, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0b013e3181915670' },
    { label: 'Lopez et al. 2021, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000002585' },
    { label: 'Grgic et al. 2018, Sports Medicine (rest between sets)', url: 'https://doi.org/10.1007/s40279-017-0788-x' },
    { label: 'WHO guidelines 2020, British Journal of Sports Medicine', url: 'https://doi.org/10.1136/bjsports-2020-102955' },
    { label: 'Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/gym-machine-names',
    '/journal/how-to-use-gym-machines',
    '/workout-plans/beginner-gym-workout-plan',
    '/tools/workout-plan-generator',
  ],
}
