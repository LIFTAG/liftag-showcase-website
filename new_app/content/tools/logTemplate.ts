import type { ToolPageCopy } from './types.ts'

export const logTemplateCopy = {
  seoTitle: {
    en: 'Workout Log Template: Free PDF and Excel Sheet | LIFTAG',
    sk: 'Tréningový denník na stiahnutie zadarmo: PDF, Excel | LIFTAG',
  },
  description: {
    en: 'Free workout log template to print or edit: a PDF page for sets, reps and weight, and an Excel sheet that adds up your training. No sign-up.',
    sk: 'Tréningový denník na stiahnutie zadarmo: PDF na vytlačenie so sériami, opakovaniami a váhami a Excel, ktorý tréningy sám spočíta. Bez registrácie.',
  },
  h1: {
    en: 'Workout log template: free PDF and Excel',
    sk: 'Tréningový denník na stiahnutie: PDF a Excel',
  },
  lead: {
    en: 'Download a workout log as a PDF to print or as a spreadsheet for Excel, Google Sheets or LibreOffice. Both have space for the date, exercise, weight and reps of every set, plus a note such as the seat setting. They are free and there is no email form.',
    sk: 'Stiahni si tréningový denník ako PDF na vytlačenie alebo ako tabuľku pre Excel, Tabuľky Google či LibreOffice. V oboch je miesto na dátum, cvik, váhu a opakovania v každej sérii a na poznámku, napríklad nastavenie sedadla. Sú zadarmo a bez zadávania e-mailu.',
  },
  sections: [
    {
      heading: {
        en: 'What to write down after each set',
        sk: 'Čo si po každej sérii zapísať',
      },
      html: {
        en: `<p>Four things are enough: exercise, weight, reps and anything you need to repeat the setup. This is what two exercises look like filled in:</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Exercise</th><th scope="col">Set 1</th><th scope="col">Set 2</th><th scope="col">Set 3</th><th scope="col">Note</th></tr></thead><tbody>
<tr><th scope="row">Chest press</th><td>25 kg × 12</td><td>25 kg × 11</td><td>25 kg × 10</td><td>Seat 4</td></tr>
<tr><th scope="row">Lat pulldown</th><td>35 kg × 12</td><td>35 kg × 12</td><td>35 kg × 13</td><td>Add weight next time</td></tr>
</tbody></table></div>
<p>Write it down during the rest, before you forget the last set. Do not count warm-up sets as work sets, or you will compare numbers that mean different things. More on this in <a href="/journal/how-to-track-workouts">how to track workouts</a>.</p>`,
        sk: `<p>Stačia štyri veci: cvik, váha, opakovania a to, čo potrebuješ na rovnaké nastavenie nabudúce. Takto vyzerajú dva vyplnené cviky:</p>
<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Cvik</th><th scope="col">1. séria</th><th scope="col">2. séria</th><th scope="col">3. séria</th><th scope="col">Poznámka</th></tr></thead><tbody>
<tr><th scope="row">Tlaky na hrudník</th><td>25 kg × 12</td><td>25 kg × 11</td><td>25 kg × 10</td><td>Sedadlo 4</td></tr>
<tr><th scope="row">Horná kladka</th><td>35 kg × 12</td><td>35 kg × 12</td><td>35 kg × 13</td><td>Nabudúce pridať</td></tr>
</tbody></table></div>
<p>Zapisuj počas prestávky, kým si poslednú sériu pamätáš. Rozcvičovacie série nemiešaj s pracovnými, inak budeš porovnávať čísla, ktoré znamenajú niečo iné. Viac v článku <a href="/journal/how-to-track-workouts">ako zaznamenávať tréningy</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'What the spreadsheet does',
        sk: 'Čo vie tabuľka',
      },
      html: {
        en: `<p>The Excel file has two sheets. In <strong>Log</strong> you add one row per set, and the estimated one-rep max is filled in for you with the Epley formula. In <strong>Summary</strong> you type the name of an exercise and see how many sets you did, your heaviest weight, your best estimated max and the total weight lifted.</p>
<p>It has room for 1,000 sets, no macros and no locked cells. In Google Sheets, open the file through File, then Import.</p>`,
        sk: `<p>Súbor má dva hárky. Do hárka <strong>Denník</strong> pridávaš jeden riadok na sériu a odhad maxima na jedno opakovanie sa doplní sám podľa Epleyho vzorca. V hárku <strong>Prehľad</strong> napíšeš názov cviku a uvidíš počet sérií, najťažšiu váhu, najlepší odhad maxima a celkovú zdvihnutú váhu.</p>
<p>Zmestí sa doň 1 000 sérií, nemá makrá ani zamknuté bunky. V Tabuľkách Google ho otvoríš cez Súbor a Importovať.</p>`,
      },
    },
    {
      heading: {
        en: 'Paper, spreadsheet or app?',
        sk: 'Papier, tabuľka alebo aplikácia?',
      },
      html: {
        en: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col"></th><th scope="col">Paper</th><th scope="col">Spreadsheet</th><th scope="col">App</th></tr></thead><tbody>
<tr><th scope="row">In the gym</th><td>Fast, no battery</td><td>Slow on a phone</td><td>Fast, with a rest timer</td></tr>
<tr><th scope="row">Last weight at a glance</th><td>You turn pages</td><td>You filter or search</td><td>Shown next to the set</td></tr>
<tr><th scope="row">Charts and records</th><td>No</td><td>You build them</td><td>Automatic</td></tr>
<tr><th scope="row">Your data</th><td>One copy</td><td>Your file</td><td>Check that it can export</td></tr>
</tbody></table></div>
<p>Paper is a good choice if you want your phone in the locker. If you would like the numbers added up for you, LIFTAG is our free app for iPhone and Android, and it exports your history to a CSV file you can open in Excel. We compare the free options in <a href="/journal/best-free-workout-tracker">best free workout trackers</a>.</p>`,
        sk: `<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col"></th><th scope="col">Papier</th><th scope="col">Tabuľka</th><th scope="col">Aplikácia</th></tr></thead><tbody>
<tr><th scope="row">Vo fitku</th><td>Rýchly, bez batérie</td><td>V mobile pomalá</td><td>Rýchla, stopuje aj prestávku</td></tr>
<tr><th scope="row">Posledná váha</th><td>Listuješ</td><td>Filtruješ alebo hľadáš</td><td>Vidíš ju pri sérii</td></tr>
<tr><th scope="row">Grafy a rekordy</th><td>Nie</td><td>Vyrobíš si ich</td><td>Automaticky</td></tr>
<tr><th scope="row">Tvoje údaje</th><td>Jedna kópia</td><td>Tvoj súbor</td><td>Over si, či sa dajú exportovať</td></tr>
</tbody></table></div>
<p>Papier je dobrá voľba, ak chceš nechať mobil v skrinke. Ak chceš, aby sa čísla spočítali samy, LIFTAG je naša bezplatná aplikácia pre iPhone a Android a históriu ti vyexportuje do súboru CSV, ktorý otvoríš v Exceli. Ďalšie bezplatné možnosti porovnávame v článku <a href="/journal/best-free-workout-tracker">najlepšie bezplatné aplikácie na zapisovanie tréningu</a>.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'Is the workout log template free?',
        answer: 'Yes. The PDF and the spreadsheet download straight away, without an account or an email address. You can print as many copies as you want and change the spreadsheet for your own use.',
      },
      {
        question: 'Does the template work in Google Sheets?',
        answer: 'Yes. Open an empty sheet, choose File and Import, and upload the file. The formulas are simple ones that Google Sheets, LibreOffice and Excel all understand.',
      },
      {
        question: 'What should a workout log include?',
        answer: 'The date, the exercise, and the weight and reps of every work set. A short note helps with machine settings, pain or a bad night’s sleep. Rest times and effort ratings are optional extras.',
      },
      {
        question: 'Does writing down workouts help?',
        answer: 'It tells you what to beat next time, so you do not have to guess. A review of 138 studies found that prompting people to monitor their progress helped them reach their goals (Harkin 2016). Those were goals of many kinds, so it is no proof of faster muscle growth.',
      },
      {
        question: 'How do I move my log into an app later?',
        answer: 'Keep one row per set with a date, exercise, weight and reps, as in the spreadsheet. LIFTAG imports CSV exports from Hevy and Strong. A log you made yourself has to be entered by hand, so start with the last weight for each exercise.',
      },
    ],
    sk: [
      {
        question: 'Je tréningový denník zadarmo?',
        answer: 'Áno. PDF aj tabuľka sa stiahnu hneď, bez účtu a bez e-mailu. Môžeš si vytlačiť, koľko kópií chceš, a tabuľku si pre seba upraviť.',
      },
      {
        question: 'Funguje tabuľka aj v Tabuľkách Google?',
        answer: 'Áno. Otvor prázdnu tabuľku, zvoľ Súbor a Importovať a nahraj stiahnutý súbor. Vzorce sú jednoduché a rozumejú im Tabuľky Google, LibreOffice aj Excel.',
      },
      {
        question: 'Čo má obsahovať tréningový denník?',
        answer: 'Dátum, cvik a váhu s opakovaniami v každej pracovnej sérii. Krátka poznámka pomôže pri nastavení stroja, bolesti alebo po zle prespatej noci. Prestávky a hodnotenie námahy sú navyše.',
      },
      {
        question: 'Pomáha zapisovanie tréningov?',
        answer: 'Povie ti, čo máš nabudúce prekonať, takže nemusíš hádať. Prehľad 138 štúdií zistil, že sledovanie vlastného pokroku ľuďom pomáhalo dosiahnuť cieľ (Harkin 2016). Išlo o rôzne ciele, takže to nie je dôkaz rýchlejšieho rastu svalov.',
      },
      {
        question: 'Ako neskôr prenesiem denník do aplikácie?',
        answer: 'Drž sa jedného riadku na sériu s dátumom, cvikom, váhou a opakovaniami, ako je to v tabuľke. LIFTAG vie importovať exporty CSV z aplikácií Hevy a Strong. Vlastný denník treba prepísať ručne, preto začni poslednou váhou pri každom cviku.',
      },
    ],
  },
  sources: [
    { label: 'Harkin et al. 2016, Psychological Bulletin (monitoring progress)', url: 'https://doi.org/10.1037/bul0000025' },
  ],
  related: [
    '/journal/how-to-track-workouts',
    '/workout-plans/beginner-gym-workout-plan',
    '/tools/workout-plan-generator',
    '/journal/best-free-workout-tracker',
  ],
} satisfies ToolPageCopy
