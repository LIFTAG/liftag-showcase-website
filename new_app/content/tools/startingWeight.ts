import type { ToolPageCopy } from './types.ts'

export const startingWeightCopy = {
  seoTitle: {
    en: 'Starting Weight Calculator for Gym Beginners | LIFTAG',
    sk: 'S akou váhou začať vo fitku? Kalkulačka | LIFTAG',
  },
  description: {
    en: 'What weight should you start with at the gym? Enter your body weight and get a first weight to test on 20 machine, dumbbell and barbell exercises.',
    sk: 'S akou váhou začať vo fitku? Zadaj svoju hmotnosť a zisti prvú váhu na vyskúšanie pri 20 cvikoch na strojoch, s jednoručkami a s veľkou činkou.',
  },
  h1: {
    en: 'What weight should I start with at the gym?',
    sk: 'S akou váhou začať vo fitku?',
  },
  lead: {
    en: 'Start with a weight you can lift 10 to 12 times while you could still do 4 or 5 more. If you have never done the exercise, this calculator gives you a first number to test for sets of 8–12, based on your body weight. It rounds down on purpose: a set that is too light costs you two minutes, a set that is too heavy costs you good form.',
    sk: 'Začni s váhou, ktorú zdvihneš 10- až 12-krát a ešte by ti ostalo 4–5 opakovaní. Ak cvik robíš prvýkrát, kalkulačka ti podľa hmotnosti ukáže prvé číslo na vyskúšanie pre série po 8–12 opakovaní. Zámerne zaokrúhľuje nadol: priľahká séria ťa stojí dve minúty, priťažká správnu techniku.',
  },
  sections: [
    {
      heading: {
        en: 'How to check the number in one or two sets',
        sk: 'Ako si váhu overiť jednou či dvoma sériami',
      },
      html: {
        en: `<ol>
<li>Set the machine to your height, or take the dumbbells to a free spot, and do 10 slow reps with the weight from the table.</li>
<li>Ask yourself how many more reps you could have done with the same form.</li>
<li>Use the answer to choose the next set:</li>
</ol>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Reps you had left</th><th scope="col">What to do</th></tr></thead><tbody>
<tr><th scope="row">More than 5</th><td>Go up one or two steps: one or two plates on the stack, or the next pair of dumbbells.</td></tr>
<tr><th scope="row">4 or 5</th><td>Good for your first two weeks. Keep it.</td></tr>
<tr><th scope="row">2 or 3</th><td>Good for normal training from about the third week on.</td></tr>
<tr><th scope="row">0 or 1, or the form broke down</th><td>Too heavy for now. Go down one or two steps.</td></tr>
</tbody></table></div>
<p>Write down the weight, the reps and the seat setting. Next time you start from your own number and no longer need a calculator.</p>`,
        sk: `<ol>
<li>Nastav si stroj na svoju výšku alebo si zober jednoručky na voľné miesto a urob 10 pomalých opakovaní s váhou z tabuľky.</li>
<li>Povedz si, koľko opakovaní by sa ešte dalo urobiť s rovnakou technikou.</li>
<li>Podľa toho zvoľ ďalšiu sériu:</li>
</ol>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Opakovania v rezerve</th><th scope="col">Čo urobiť</th></tr></thead><tbody>
<tr><th scope="row">Viac než 5</th><td>Pridaj jeden či dva kroky: jednu alebo dve platničky na stroji, prípadne ďalší pár jednoručiek.</td></tr>
<tr><th scope="row">4 alebo 5</th><td>Dobrá váha na prvé dva týždne. Nechaj ju.</td></tr>
<tr><th scope="row">2 alebo 3</th><td>Dobrá váha na bežný tréning asi od tretieho týždňa.</td></tr>
<tr><th scope="row">0 alebo 1, prípadne sa rozpadla technika</th><td>Zatiaľ priveľa. Uber jeden či dva kroky.</td></tr>
</tbody></table></div>
<p>Zapíš si váhu, opakovania aj nastavenie sedadla. Nabudúce začneš od vlastného čísla a kalkulačku už nebudeš potrebovať.</p>`,
      },
    },
    {
      heading: {
        en: 'Where the numbers come from',
        sk: 'Odkiaľ sú tieto čísla',
      },
      html: {
        en: `<p>For each exercise we take the beginner level published by <a href="https://strengthlevel.com/strength-standards" target="_blank" rel="noopener">Strength Level</a>. That is the one-rep max which 95% of the people who log the lift there can beat, written as a share of body weight. The calculator multiplies it by your body weight and then takes 50% of the result if the exercise is new to you, or 65% if you are coming back to it. In 2009 the American College of Sports Medicine suggested 60–70% of a one-rep max for beginners who train for strength, so the first number starts a little lower.</p>
<p>Two limits are worth knowing. People who log their lifts are usually more trained than the average person, and machines differ: the same 30 kg can feel very different on two brands because of the pulleys and the starting weight of the arms. That is why the test set matters more than the number.</p>
<p>The bar is included in the barbell weights (20 kg or 45 lb). Dumbbell weights are for one dumbbell. For the leg press, the number is the plates you add, without the sled.</p>`,
        sk: `<p>Pri každom cviku vychádzame z úrovne „začiatočník“, ktorú zverejňuje <a href="https://strengthlevel.com/strength-standards" target="_blank" rel="noopener">Strength Level</a>. Je to maximum na jedno opakovanie, ktoré prekoná 95 % ľudí, čo si tam cvik zapisujú, vyjadrené ako podiel telesnej hmotnosti. Kalkulačka ho vynásobí tvojou hmotnosťou a použije 50 % výsledku, ak je cvik pre teba nový, alebo 65 %, ak sa k nemu vraciaš. Americká odborná spoločnosť ACSM v roku 2009 odporučila začiatočníkom pri tréningu sily 60–70 % maxima, prvé číslo je teda o niečo nižšie.</p>
<p>Dve veci treba vedieť. Ľudia, ktorí si výkony zapisujú, bývajú trénovanejší než priemer. A stroje sa líšia: rovnakých 30 kg môže byť na strojoch dvoch značiek úplne iná záťaž, lebo majú iné kladky a inú váhu ramien. Preto je skúšobná séria dôležitejšia než samotné číslo.</p>
<p>Pri veľkej činke je vo váhe zarátaná aj os (20 kg alebo 45 lb). Pri jednoručkách ide o váhu jednej činky. Pri leg presse je to váha naložených kotúčov bez samotnej plošiny.</p>`,
      },
    },
    {
      heading: {
        en: 'When to add weight after that',
        sk: 'Kedy potom pridať',
      },
      html: {
        en: `<p>Stay at the same weight until your last set goes 1–2 reps above the top of your range in two workouts in a row. Then add 2–10%, or the smallest step the gym has. On small exercises such as lateral raises, one step can be more than 10%. In that case collect more reps first.</p>
<p>If you want a plan that uses these weights, take the <a href="/workout-plans/beginner-gym-workout-plan">4-week beginner gym plan</a> or let the <a href="/tools/workout-plan-generator">workout plan generator</a> build one for your days and equipment.</p>`,
        sk: `<p>Pri rovnakej váhe ostaň, kým v poslednej sérii neprekročíš hornú hranicu rozsahu o 1–2 opakovania na dvoch tréningoch po sebe. Potom pridaj 2–10 % alebo najmenší krok, ktorý vo fitku majú. Pri malých cvikoch, napríklad pri upažovaní, môže byť jeden krok viac než 10 %. Vtedy najprv pridaj opakovania.</p>
<p>Ak hľadáš plán, v ktorom tieto váhy použiješ, zober si <a href="/workout-plans/beginner-gym-workout-plan">4-týždňový plán pre začiatočníkov</a> alebo si ho podľa svojich dní a vybavenia zostav v <a href="/tools/workout-plan-generator">generátore tréningového plánu</a>.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'How heavy should dumbbells be for a beginner?',
        answer: 'It depends on the exercise more than on you. The muscles in a lateral raise are small, so many beginners start there with 2–4 kg (5–10 lb), and use far more for a goblet squat or a row. Pick the pair that lets you do 10–12 reps with 4 or 5 left.',
      },
      {
        question: 'How much should I put on the leg press as a beginner?',
        answer: 'Try the first set with the empty sled, because it already weighs something and that weight differs between machines. Then add plates in small steps until 10 reps feel like work but you still have 4 or 5 left. The table above shows a first number for your body weight.',
      },
      {
        question: 'Is it better to start too light or too heavy?',
        answer: 'Too light. Your first sessions are for learning the movement and the seat settings, and muscle can grow with a wide range of weights as long as the sets become hard later (Lopez 2021). You can add weight at the next workout.',
      },
      {
        question: 'Why does the same weight feel different on another machine?',
        answer: 'Pulleys, lever arms and the starting weight of the handles differ between brands. Some stacks also show numbers instead of kilograms. Note which machine you used and compare your numbers only on that machine.',
      },
      {
        question: 'Do women and men need different starting weights?',
        answer: 'The calculator asks because the published strength levels it uses are split into men and women. After the first test set it no longer matters. The number of reps you had left decides the weight, whoever you are.',
      },
    ],
    sk: [
      {
        question: 'Aké ťažké jednoručky pre začiatočníka?',
        answer: 'Záleží viac na cviku než na tebe. Pri upažovaní pracujú malé svaly, preto veľa ľudí začína s 2–4 kg. Pri goblet drepe alebo príťahoch zvládneš oveľa viac. Zober pár, s ktorým urobíš 10–12 opakovaní a 4–5 ti ešte ostane.',
      },
      {
        question: 'Koľko dať na leg press ako začiatočník?',
        answer: 'Prvú sériu skús s prázdnou plošinou. Tá už sama niečo váži a na každom stroji je to inak. Potom pridávaj po malých krokoch, kým ti 10 opakovaní nedá trochu zabrať, no 4–5 by ti ich ešte ostalo. Prvé číslo pre tvoju hmotnosť nájdeš v tabuľke vyššie.',
      },
      {
        question: 'Je lepšie začať s príliš ľahkou alebo príliš ťažkou váhou?',
        answer: 'S príliš ľahkou. Na prvých tréningoch sa učíš pohyb a nastavenie strojov a svaly dokážu rásť pri veľmi rôznych váhach, ak sú série neskôr dosť náročné (Lopez 2021). Pridať môžeš hneď na ďalšom tréningu.',
      },
      {
        question: 'Prečo je rovnaká váha na inom stroji iná?',
        answer: 'Značky používajú rôzne kladky, páky a rukoväte s rôznou vlastnou váhou. Niektoré stroje majú na platničkách len čísla namiesto kilogramov. Zapíš si, na ktorom stroji cvičíš, a čísla porovnávaj len na ňom.',
      },
      {
        question: 'Majú ženy a muži začínať s inou váhou?',
        answer: 'Kalkulačka sa na to pýta preto, že zverejnené silové úrovne, z ktorých počíta, sú rozdelené na mužov a ženy. Po prvej skúšobnej sérii na tom už nezáleží. O váhe rozhoduje, koľko opakovaní ti ostalo v rezerve.',
      },
    ],
  },
  sources: [
    { label: 'Strength Level, strength standards by body weight', url: 'https://strengthlevel.com/strength-standards' },
    { label: 'American College of Sports Medicine 2009, progression models in resistance training', url: 'https://doi.org/10.1249/MSS.0b013e3181915670' },
    { label: 'Lopez et al. 2021, Medicine & Science in Sports & Exercise (light and heavy loads)', url: 'https://doi.org/10.1249/MSS.0000000000002585' },
  ],
  related: [
    '/workout-plans/beginner-gym-workout-plan',
    '/gym-machine-names',
    '/tools/workout-plan-generator',
    '/journal/first-day-at-the-gym',
  ],
} satisfies ToolPageCopy
