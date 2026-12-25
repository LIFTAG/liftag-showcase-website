import type { WorkoutPlan } from './types.ts'

export const plan: WorkoutPlan = {
  slug: 'push-pull-legs',
  datePublished: '2026-12-24',
  dateModified: '2026-12-24',
  level: 'some-experience',
  daysPerWeek: '3–6',
  weeks: null,
  minutes: [60, 75],
  equipment: {
    en: 'Barbell and rack, dumbbells, cables, leg machines',
    sk: 'Veľká činka a stojan, jednoručky, kladky, stroje na nohy',
  },
  name: {
    en: 'Push pull legs',
    sk: 'Push pull legs',
  },
  summary: {
    en: 'One session for pressing muscles, one for pulling muscles and one for legs, with a 3 day and a 6 day version of the week.',
    sk: 'Jeden tréning na tlaky, jeden na ťahy a jeden na nohy. S rozpisom na 3 aj 6 dní v týždni.',
  },
  seoTitle: {
    en: 'Push Pull Legs Workout Plan: 3 and 6 Day Split | LIFTAG',
    sk: 'Push pull legs: tréningový plán na 3 a 6 dní | LIFTAG',
  },
  description: {
    en: 'Push pull legs workout plan with a 3 day and a 6 day schedule, exercises, sets, reps and rest times, and an honest look at when PPL is a bad idea.',
    sk: 'Push pull legs plán na 3 a 6 dní v týždni: cviky, série, opakovania, prestávky a kedy sa ti tento split neoplatí a lepší bude full body.',
  },
  h1: {
    en: 'Push pull legs workout plan for 3 or 6 days',
    sk: 'Push pull legs tréning: plán na 3 alebo 6 dní',
  },
  answer: {
    en: 'Push pull legs (PPL) splits training into three sessions: chest, shoulders and triceps on push day, back and biceps on pull day, and the whole lower body on leg day. It works best with six sessions a week, because every muscle is then trained twice. With three sessions each muscle gets only one day a week, and a full body plan is the simpler choice.',
    sk: 'Push pull legs (PPL) delí tréning na tri časti: push je hrudník, ramená a triceps, pull chrbát a biceps, legs celý spodok tela. Najlepšie funguje pri šiestich tréningoch týždenne, keď každý sval cvičíš dvakrát. Pri troch tréningoch príde každý sval na rad len raz do týždňa a jednoduchší je full body plán.',
  },
  intro: {
    en: [
      'PPL suits you if you have lifted for at least several months, like longer sessions for fewer muscles and can train five or six days in most weeks.',
      'It is a poor first plan. If you are new, repeat a full body routine until the basic lifts feel steady. With four days a week, go for the upper lower split.',
      'The plan is meant for healthy adults. See a doctor first if you have a heart, metabolic or kidney condition, symptoms such as chest pain or dizziness, are pregnant, or are coming back after an injury or surgery.',
    ],
    sk: [
      'PPL ti sadne, ak posilňuješ aspoň niekoľko mesiacov, vyhovujú ti dlhšie tréningy na menej svalov a vo väčšine týždňov zvládneš prísť päť- až šesťkrát.',
      'Ako prvý plán sa nehodí. Ak začínaš, opakuj radšej full body, kým nebudeš mať základné cviky isté. Pri štyroch dňoch v týždni siahni po upper lower splite.',
      'Plán je určený zdravým dospelým. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa vraciaš po úraze či operácii, choď najprv za lekárom.',
    ],
  },
  schedule: {
    en: ['Push', 'Rest', 'Pull', 'Rest', 'Legs', 'Rest', 'Rest'],
    sk: ['Push', 'Voľno', 'Pull', 'Voľno', 'Legs', 'Voľno', 'Voľno'],
  },
  days: [
    {
      id: 'push',
      name: { en: 'Push', sk: 'Push' },
      focus: { en: 'Chest, shoulders and triceps', sk: 'Tlaky: hrudník, ramená a triceps' },
      slots: [
        { exercise: 'barbell-bench-press', sets: 4, reps: [6, 8], restSeconds: 150, swaps: ['flat-dumbbell-bench-press', 'machine-chest-press'] },
        { exercise: 'incline-dumbbell-press', sets: 3, reps: [8, 12], restSeconds: 120, swaps: ['machine-incline-chest-press'] },
        { exercise: 'seated-dumbbell-shoulder-press', sets: 3, reps: [8, 10], restSeconds: 120, swaps: ['machine-shoulder-press', 'standing-barbell-overhead-press'] },
        { exercise: 'pec-deck-flys', sets: 3, reps: [12, 15], restSeconds: 75, swaps: ['push-up', 'machine-chest-press'] },
        { exercise: 'standing-dumbbell-lateral-raise', sets: 4, reps: [12, 15], restSeconds: 60, swaps: ['machine-lateral-raise'] },
        { exercise: 'cable-triceps-pushdown', sets: 3, reps: [10, 12], restSeconds: 60, swaps: ['machine-dip', 'bench-triceps-dip'] },
        { exercise: 'seated-overhead-dumbbell-triceps-extension', sets: 3, reps: [10, 12], restSeconds: 60, swaps: ['cable-triceps-pushdown'] },
      ],
      note: {
        en: 'If time runs out, skip the last exercise first. Your triceps has already worked in three presses and on the cable.',
        sk: 'Ak nestíhaš, vynechaj najskôr posledný cvik. Triceps už pracoval pri troch tlakoch aj na kladke.',
      },
    },
    {
      id: 'pull',
      name: { en: 'Pull', sk: 'Pull' },
      focus: { en: 'Back, rear shoulders and biceps, abs at the end', sk: 'Ťahy: chrbát, zadné ramená a biceps, na záver brucho' },
      slots: [
        { exercise: 'barbell-bent-over-row', sets: 4, reps: [6, 10], restSeconds: 150, swaps: ['machine-seated-row', 'single-arm-dumbbell-row'] },
        { exercise: 'lat-pulldown', sets: 4, reps: [8, 12], restSeconds: 120, swaps: ['pull-up', 'assisted-pull-up'] },
        { exercise: 'seated-cable-row', sets: 3, reps: [10, 12], restSeconds: 90, swaps: ['machine-seated-row', 'inverted-row'] },
        { exercise: 'shoulder-facepulls', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['machine-rear-delt-fly', 'bent-over-dumbbell-reverse-fly'] },
        { exercise: 'barbell-curl', sets: 3, reps: [8, 12], restSeconds: 75, swaps: ['standing-cable-bicep-curl', 'machine-preacher-curl'] },
        { exercise: 'hammer-curls', sets: 3, reps: [10, 12], restSeconds: 60, swaps: ['standing-dumbbell-bicep-curl'] },
        { exercise: 'hanging-knee-raise', sets: 3, reps: [8, 15], restSeconds: 60, swaps: ['kneeling-cable-crunch', 'machine-ab-crunch'] },
      ],
      note: {
        en: 'If your lower back is still tired from leg day, use the seated row machine for the first exercise.',
        sk: 'Ak máš spodný chrbát ešte unavený po tréningu nôh, prvý cvik nahraď príťahmi na stroji v sede.',
      },
    },
    {
      id: 'legs',
      name: { en: 'Legs', sk: 'Legs' },
      focus: { en: 'Quads, hamstrings, glutes and calves', sk: 'Nohy: predné a zadné stehná, zadok a lýtka' },
      slots: [
        { exercise: 'barbell-back-squat', sets: 4, reps: [5, 8], restSeconds: 180, swaps: ['machine-hack-squat', 'smith-machine-squat'] },
        { exercise: 'barbell-romanian-deadlift-rdl', sets: 4, reps: [8, 10], restSeconds: 150, swaps: ['dumbbell-romanian-deadlift', 'machine-hip-thrust'] },
        { exercise: 'standard-leg-press', sets: 3, reps: [10, 12], restSeconds: 120, swaps: ['dumbbell-bulgarian-split-squat', 'seated-leg-press'] },
        { exercise: 'machine-lying-leg-curl', sets: 4, reps: [10, 12], restSeconds: 75, swaps: ['machine-seated-leg-curl'] },
        { exercise: 'machine-leg-extension', sets: 3, reps: [12, 15], restSeconds: 60, swaps: ['dumbbell-step-up'] },
        { exercise: 'machine-standing-calf-raise', sets: 4, reps: [10, 15], restSeconds: 60, swaps: ['seated-calf-raise', 'standing-dumbbell-calf-raise'] },
      ],
      note: {
        en: 'This is the longest of the three. Set up the squat rack first and do the calf raises while you wait for a machine.',
        sk: 'Z troch tréningov je tento najdlhší. Najprv si obsaď stojan na drepy a výpony si daj vtedy, keď čakáš na stroj.',
      },
    },
  ],
  phases: [
    {
      label: { en: 'Week 1', sk: '1. týždeň' },
      title: { en: 'Two sets of everything', sk: 'Z každého cviku dve série' },
      body: {
        en: 'Even if you train regularly, six or seven exercises for the same muscles will make you sore. Do two sets of each and leave 3 reps in reserve.',
        sk: 'Aj keď cvičíš pravidelne, po šiestich či siedmich cvikoch na tie isté svaly príde svalovica. Z každého urob dve série a nechaj si v rezerve 3 opakovania.',
      },
    },
    {
      label: { en: 'Weeks 2–7', sk: '2.–7. týždeň' },
      title: { en: 'Move the first lift, then the rest', sk: 'Najprv posúvaj prvý cvik, potom ostatné' },
      body: {
        en: 'Do the listed sets with 1–2 reps left. Try to beat last week on the first exercise of the day; on the smaller ones, one more rep somewhere is enough.',
        sk: 'Rob predpísané série s 1–2 opakovaniami v rezerve. Pri prvom cviku dňa sa snaž prekonať minulý týždeň, pri menších stačí, ak niekde pribudne jedno opakovanie.',
      },
    },
    {
      label: { en: 'Week 8', sk: '8. týždeň' },
      title: { en: 'An easier week', sk: 'Ľahší týždeň' },
      body: {
        en: 'Drop the last two exercises of each day, keep the weights and do two sets of the others. In the 6 day version, take three sessions off as well.',
        sk: 'V každom dni vynechaj posledné dva cviky, váhy nechaj a z ostatných urob dve série. Pri verzii na 6 dní vynechaj aj tri tréningy.',
      },
    },
    {
      label: { en: 'From week 9', sk: 'Od 9. týždňa' },
      title: { en: 'Repeat with small changes', sk: 'Zopakuj s malými zmenami' },
      body: {
        en: 'Start again from week 2 with the weights you have now. Replace an exercise only if it hurts, bores you or has stood still for the whole block.',
        sk: 'Začni znova 2. týždňom s váhami, na ktorých si teraz. Cvik vymeň len vtedy, keď ti spôsobuje bolesť, nebaví ťa alebo sa pri ňom za celý blok nič nepohlo.',
      },
    },
  ],
  sections: [
    {
      heading: { en: 'The 3 day and the 6 day PPL schedule', sk: 'Rozpis push pull legs na 3 a na 6 dní' },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Day</th><th>3 day version</th><th>6 day version</th></tr></thead><tbody>
<tr><th>Monday</th><td>Push</td><td>Push</td></tr>
<tr><th>Tuesday</th><td>Rest</td><td>Pull</td></tr>
<tr><th>Wednesday</th><td>Pull</td><td>Legs</td></tr>
<tr><th>Thursday</th><td>Rest</td><td>Push</td></tr>
<tr><th>Friday</th><td>Legs</td><td>Pull</td></tr>
<tr><th>Saturday</th><td>Rest</td><td>Legs</td></tr>
<tr><th>Sunday</th><td>Rest</td><td>Rest</td></tr>
<tr><th>Sets</th><td>As listed in the plan</td><td>One set fewer on every exercise</td></tr>
<tr><th>Session length</th><td>60–75 min</td><td>45–60 min</td></tr>
</tbody></table></div>
<p>The set rule for six days matters. The full list done twice would mean 20 sets for the chest and 22 for the back every week, which is a lot to recover from.</p>
<h3>Four or five days</h3>
<p>Keep the order and let it roll over the week: Push, Pull, Legs, Push this week, then Pull, Legs, Push, Pull the next. Use the listed sets at four days and drop one per exercise at five.</p>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Deň</th><th>Verzia na 3 dni</th><th>Verzia na 6 dní</th></tr></thead><tbody>
<tr><th>Pondelok</th><td>Push</td><td>Push</td></tr>
<tr><th>Utorok</th><td>Voľno</td><td>Pull</td></tr>
<tr><th>Streda</th><td>Pull</td><td>Legs</td></tr>
<tr><th>Štvrtok</th><td>Voľno</td><td>Push</td></tr>
<tr><th>Piatok</th><td>Legs</td><td>Pull</td></tr>
<tr><th>Sobota</th><td>Voľno</td><td>Legs</td></tr>
<tr><th>Nedeľa</th><td>Voľno</td><td>Voľno</td></tr>
<tr><th>Série</th><td>Podľa plánu</td><td>Z každého cviku o jednu menej</td></tr>
<tr><th>Dĺžka tréningu</th><td>60–75 min</td><td>45–60 min</td></tr>
</tbody></table></div>
<p>Pravidlo o sériách pri šiestich dňoch nepreskakuj. Celý zoznam odcvičený dvakrát by znamenal 20 sérií na hrudník a 22 na chrbát každý týždeň a z toho sa zotavuje ťažko.</p>
<h3>Štyri alebo päť dní</h3>
<p>Drž poradie a ďalší týždeň len nadviaž na posledný tréning: teraz Push, Pull, Legs, Push, nabudúce Pull, Legs, Push, Pull. Pri štyroch dňoch rob série podľa plánu, pri piatich z každého cviku jednu uber.</p>`,
      },
    },
    {
      heading: { en: 'Weekly sets in both versions', sk: 'Série za týždeň v oboch verziách' },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Muscle</th><th>3 days</th><th>6 days</th></tr></thead><tbody>
<tr><th>Chest</th><td>10</td><td>14</td></tr>
<tr><th>Back</th><td>11</td><td>16</td></tr>
<tr><th>Shoulders</th><td>10</td><td>14</td></tr>
<tr><th>Quads</th><td>10</td><td>14</td></tr>
<tr><th>Hamstrings</th><td>8</td><td>12</td></tr>
<tr><th>Biceps</th><td>6</td><td>8</td></tr>
<tr><th>Triceps</th><td>6</td><td>8</td></tr>
<tr><th>Calves</th><td>4</td><td>6</td></tr>
</tbody></table></div>
<p>Each exercise is counted once, for its main muscle. For growth, the American College of Sports Medicine points to about 10 or more weekly sets per muscle. The 3 day version sits right at that mark for the big muscles, so skipping one session takes a muscle from 10 sets to none.</p>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Sval</th><th>3 dni</th><th>6 dní</th></tr></thead><tbody>
<tr><th>Hrudník</th><td>10</td><td>14</td></tr>
<tr><th>Chrbát</th><td>11</td><td>16</td></tr>
<tr><th>Ramená</th><td>10</td><td>14</td></tr>
<tr><th>Predné stehná</th><td>10</td><td>14</td></tr>
<tr><th>Zadné stehná</th><td>8</td><td>12</td></tr>
<tr><th>Biceps</th><td>6</td><td>8</td></tr>
<tr><th>Triceps</th><td>6</td><td>8</td></tr>
<tr><th>Lýtka</th><td>4</td><td>6</td></tr>
</tbody></table></div>
<p>Každý cvik rátame raz, k jeho hlavnému svalu. Pre rast svalov uvádza American College of Sports Medicine približne 10 a viac sérií na sval za týždeň. Verzia na 3 dni je pri veľkých svaloch tesne na tejto hranici, takže keď jeden tréning vynecháš, sval má v tom týždni namiesto 10 sérií nulu.</p>`,
      },
    },
    {
      heading: { en: 'When push pull legs is a bad idea', sk: 'Kedy sa push pull legs neoplatí' },
      html: {
        en: `<ul>
<li><strong>You train three days a week or fewer.</strong> Each muscle gets one session, and all its sets have to fit into that hour. The <a href="/workout-plans/3-day-full-body-workout">3-day full body workout</a> spreads the same work over three sessions.</li>
<li><strong>You often miss a day.</strong> A lost leg day means no leg training that week. On a full body plan you would still have two sessions left for legs.</li>
<li><strong>You are in your first months.</strong> While you are still learning the squat, practising it once a week is not much.</li>
<li><strong>You have exactly four days.</strong> The <a href="/workout-plans/upper-lower-split">upper lower split</a> fits them without a rolling calendar.</li>
</ul>
<p>The split itself is not magic in either direction. A 2019 review found that with equal weekly sets, training a muscle once, twice or three times a week leads to similar growth. Choose PPL because it fits your week and you like the sessions.</p>`,
        sk: `<ul>
<li><strong>Cvičíš trikrát do týždňa alebo menej.</strong> Každý sval má jediný tréning a všetky jeho série sa musia zmestiť do tej jednej hodiny. <a href="/workout-plans/3-day-full-body-workout">Full body plán 3x týždenne</a> rozdelí rovnakú prácu na tri tréningy.</li>
<li><strong>Tréningy ti často vypadávajú.</strong> Keď vypadne deň nôh, nohy v tom týždni necvičíš vôbec. Pri full body by ti na ne ostali ešte dva tréningy.</li>
<li><strong>Si vo fitku prvé mesiace.</strong> Kým sa drep ešte len učíš, jeden tréning týždenne je naň málo.</li>
<li><strong>Máš presne štyri dni.</strong> <a href="/workout-plans/upper-lower-split">Upper lower split</a> sa do nich zmestí bez posúvania kalendára.</li>
</ul>
<p>Samotné delenie nie je zázrak ani chyba. Prehľad štúdií z roku 2019 ukázal, že pri rovnakom počte sérií za týždeň rastú svaly podobne, či ich cvičíš raz, dvakrát alebo trikrát. PPL si vyber vtedy, keď ti sedí do týždňa a tréningy ťa bavia.</p>`,
      },
    },
    {
      heading: { en: 'How hard to train on each day', sk: 'Ako tvrdo cvičiť v jednotlivé dni' },
      html: {
        en: `<p>With this many sets for one muscle group, going all out from the first exercise ruins the last three. Spread the effort:</p>
<ol>
<li><strong>First lift of the day:</strong> stop with 2 reps left. This is where you add weight over the weeks, so the reps have to stay clean.</li>
<li><strong>Second and third exercise:</strong> 1–2 reps left.</li>
<li><strong>Isolation work at the end:</strong> the last set can go close to failure, because when a lateral raise or a curl fails, you simply lower the weight.</li>
</ol>
<p>Training to failure on every set is not required for strength or size, according to a 2022 review. If you want a number for how hard a set was, use the <a href="/journal/what-is-rpe-lifting">RPE scale</a>. For the bench press, squat and row, the <a href="/tools/plate-calculator">plate calculator</a> tells you what goes on each side.</p>
<p>Six or seven exercises a day are hard to keep in your head. In the free LIFTAG app you can save Push, Pull and Legs as three routines and start whichever is next.</p>`,
        sk: `<p>Pri takom počte sérií na jednu skupinu svalov ti prvý cvik odcvičený naplno pokazí posledné tri. Námahu si rozlož:</p>
<ol>
<li><strong>Prvý cvik dňa:</strong> skonči s 2 opakovaniami v rezerve. Pri ňom počas týždňov pridávaš váhu, preto musia opakovania ostať čisté.</li>
<li><strong>Druhý a tretí cvik:</strong> 1–2 opakovania v rezerve.</li>
<li><strong>Izolované cviky na záver:</strong> poslednú sériu môžeš dotiahnuť takmer do zlyhania, lebo keď ti upažovanie či bicepsový zdvih nevyjde, činky jednoducho spustíš.</li>
</ol>
<p>Cvičiť každú sériu do zlyhania netreba ani pre silu, ani pre objem svalov, vyplýva z prehľadu štúdií z roku 2022. Ak chceš námahu vyjadriť číslom, použi <a href="/journal/what-is-rpe-lifting">stupnicu RPE</a>. Pri bench presse, drepe a príťahoch ti <a href="/tools/plate-calculator">kalkulačka kotúčov</a> povie, čo patrí na každú stranu.</p>
<p>Šesť či sedem cvikov na deň sa ťažko drží v hlave. V bezplatnej aplikácii LIFTAG si vieš uložiť Push, Pull a Legs ako tri rutiny a vždy spustiť tú, ktorá je na rade.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Is a 3 day push pull legs split enough?',
        answer: 'It can work, since this version still has about 10 weekly sets for the chest, back and quads. The weak point is that each muscle has a single chance per week. If you sometimes miss a session, a full body plan on the same three days is safer.',
      },
      {
        question: 'Is a 6 day PPL split too much?',
        answer: 'For many people it is, mostly because six free days are rare. If you have the time, use one set fewer per exercise, sleep enough and take the full rest day. When your first lifts go down two weeks in a row, drop to four or five days.',
      },
      {
        question: 'Where do deadlifts go in push pull legs?',
        answer: 'On leg day in this plan, in the form of Romanian deadlifts. If you prefer the conventional deadlift, use it instead of the barbell row at the start of pull day and do 3 sets of 4–6 reps. In the 6 day version stay with the Romanian one, because leg day and its squats come right after pull day.',
      },
      {
        question: 'Does the order push, pull, legs matter?',
        answer: 'Not much. What matters is that the same muscles do not work hard two days in a row. If your lower back feels tired when barbell rows and squats come on neighbouring days, do the rows on the seated row machine. The order pull, push, legs helps only if you have a day off after leg day, because otherwise the next pull day follows the squats.',
      },
      {
        question: 'Can beginners do push pull legs?',
        answer: 'They can, but they gain little from it. Someone new does well with two to three full body days, fewer exercises and more practice of the same movements. Move to PPL when you want more sets than fit into full body sessions.',
      },
      {
        question: 'How long should a PPL workout take?',
        answer: 'Count on 60–75 minutes with the listed sets, including the warm-up and rests of 2–3 minutes on barbell lifts. In the 6 day version it is 45–60 minutes. If you need much longer, you are probably resting longer than planned between small exercises.',
      },
    ],
    sk: [
      {
        question: 'Stačí push pull legs 3x týždenne?',
        answer: 'Môže stačiť, aj táto verzia má na hrudník, chrbát a predné stehná približne 10 sérií týždenne. Slabinou je, že každý sval má za týždeň jedinú šancu. Ak ti občas tréning vypadne, istejší je v tie isté tri dni full body plán.',
      },
      {
        question: 'Nie je PPL na 6 dní priveľa?',
        answer: 'Pre mnohých áno, hlavne preto, že šesť voľných dní v týždni má málokto. Ak ich máš, uber z každého cviku jednu sériu, dopraj si spánok a siedmy deň naozaj oddychuj. Keď ti váhy pri prvých cvikoch klesajú dva týždne po sebe, prejdi na štyri alebo päť dní.',
      },
      {
        question: 'Kam v push pull legs patrí mŕtvy ťah?',
        answer: 'V tomto pláne je v deň nôh, a to vo forme rumunského mŕtveho ťahu. Ak máš radšej klasický, daj ho na začiatok pull dňa namiesto príťahov veľkej činky a urob 3 série po 4–6 opakovaní. Vo verzii na 6 dní ostaň pri rumunskom, lebo hneď po pull dni prídu nohy a s nimi drep.',
      },
      {
        question: 'Záleží na poradí push, pull, legs?',
        answer: 'Veľmi nie. Dôležité je, aby tie isté svaly nepracovali naplno dva dni po sebe. Ak máš unavený spodný chrbát, keď príťahy veľkej činky a drepy vyjdú na dva dni po sebe, rob príťahy radšej na stroji v sede. Poradie pull, push, legs pomôže len vtedy, keď máš po dni nôh voľno, inak ide ďalší pull hneď po drepoch.',
      },
      {
        question: 'Je push pull legs vhodný pre začiatočníkov?',
        answer: 'Cvičiť sa podľa neho dá, no začiatočníkovi veľa neprinesie. Na začiatku stačia dva až tri tréningy na celé telo, menej cvikov a viac opakovania tých istých pohybov. Na PPL prejdi, keď chceš viac sérií, než sa zmestí do full body tréningu.',
      },
      {
        question: 'Ako dlho má trvať PPL tréning?',
        answer: 'S predpísanými sériami počítaj so 60–75 minútami vrátane rozcvičky a prestávok 2–3 minúty pri veľkej činke. Vo verzii na 6 dní je to 45–60 minút. Ak ti to trvá oveľa dlhšie, pravdepodobne naťahuješ prestávky pri malých cvikoch.',
      },
    ],
  },
  sources: [
    { label: 'Schoenfeld et al. 2019, Journal of Sports Sciences', url: 'https://doi.org/10.1080/02640414.2018.1555906' },
    { label: 'ACSM position stand, Currier et al. 2026, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000003897' },
    { label: 'Grgic et al. 2022, Journal of Sport and Health Science', url: 'https://doi.org/10.1016/j.jshs.2021.01.007' },
    { label: 'ACSM screening, Riebe et al. 2015, Medicine & Science in Sports & Exercise', url: 'https://doi.org/10.1249/MSS.0000000000000664' },
  ],
  related: [
    '/workout-plans/3-day-full-body-workout',
    '/workout-plans/upper-lower-split',
    '/journal/what-is-rpe-lifting',
    '/tools/plate-calculator',
  ],
}
