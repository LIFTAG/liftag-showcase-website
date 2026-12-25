import type { JournalArticle } from './types'

export const en = {
  slug: 'import-hevy-or-strong-history',
  path: '/journal/import-hevy-or-strong-history',
  titleHtml: 'Export Hevy or Strong data to <span class="lime">another app</span>',
  titleText: 'Export Hevy or Strong data to another app',
  description:
    'Where to find the CSV export in Hevy and Strong, what the file contains, how to import it into LIFTAG and what to check before you delete the old app.',
  seoTitle: 'Export Hevy or Strong Data and Move It (CSV) | LIFTAG',
  datePublished: '2026-12-24',
  category: 'GUIDE',
  dateUpdated: '2026-12',
  citations: [
    'https://help.hevyapp.com/hc/en-us/articles/43708290987415-Exporting-Your-Data-from-Hevy',
    'https://help.hevyapp.com/hc/en-us/articles/38001424401943-How-to-Import-Strong-App-CSV-Files-and-Export-Your-Data-in-Hevy',
    'https://help.hevyapp.com/hc/en-us/articles/35687878672663-Importing-Strong-Data-into-Hevy',
    'https://help.strongapp.io/article/235-export-workout-data',
    'https://help.strongapp.io/article/248-how-do-i-delete-my-account',
  ],
  body: `<section><h2>Where the export is</h2><p>Both apps export your workouts as a CSV file, a plain table that opens in Excel or Google Sheets.</p><ul><li><strong>Hevy:</strong> Profile → Settings → Export &amp; Import Data → Export Data → Export Workouts.</li><li><strong>Strong on iPhone:</strong> Settings → Export Strong Data.</li><li><strong>Strong on Android:</strong> Settings → Export Data.</li></ul><p>These paths come from the help pages of <a href="https://help.hevyapp.com/hc/en-us/articles/43708290987415-Exporting-Your-Data-from-Hevy">Hevy</a> and <a href="https://help.strongapp.io/article/235-export-workout-data">Strong</a>, checked on 24 December 2026. The Strong page was last updated in 2021, so a label may have changed. If you cannot find it, look in the app’s settings for the word “export”.</p><p>LIFTAG is our app and it can import both files. It is not connected to Hevy or Strong.</p></section>
<section><h2>Export your workouts step by step</h2><h3>From Hevy</h3><ol><li>Open Profile, then Settings, then Export &amp; Import Data.</li><li>Tap Export Data and choose Export Workouts.</li><li>If you logged body measurements, go back and choose Export Measurements. That is a separate file.</li><li>Save both files outside the app, for example in cloud storage.</li></ol><h3>From Strong</h3><ol><li>Open Settings inside the Strong app.</li><li>Tap Export Strong Data on iPhone or Export Data on Android.</li><li>Save the file outside the app. Strong says an exported file cannot be imported back into Strong, so keep the file safe.</li></ol></section>
<section><h2>What moves and what does not</h2><div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Data</th><th scope="col">Does it move?</th><th scope="col">What to do</th></tr></thead><tbody><tr><th scope="row">Finished workouts with exercises, sets, weight and reps</th><td>Yes</td><td>Compare a few workouts after the import</td></tr><tr><th scope="row">Dates, kg or lb</th><td>Check by hand</td><td>Look at the oldest and the newest workout in the review</td></tr><tr><th scope="row">Exercise names</th><td>Check by hand</td><td>Apps name the same lift differently, so confirm each match</td></tr><tr><th scope="row">Your own custom exercises</th><td>Check by hand</td><td>Match them to a similar exercise in the new app</td></tr><tr><th scope="row">Notes, RPE, time and distance</th><td>Check by hand</td><td>Open one workout where you used them</td></tr><tr><th scope="row">Saved routines</th><td>Not in the workout history</td><td>Take screenshots of the ones you still use</td></tr><tr><th scope="row">Body measurements</th><td>Not in the Hevy workout file</td><td>Export them separately and keep the file</td></tr><tr><th scope="row">Progress photos</th><td>No, a CSV holds only text</td><td>Save them to your phone’s gallery</td></tr></tbody></table></div><p>We found no full list of columns from either company. Open the file and read its first row, which shows what your export contains. Do not save changes to that copy, because a spreadsheet can rewrite dates and decimals.</p></section>
<section><h2>Import the file into LIFTAG</h2><ol><li>Save the original CSV on the phone where you use LIFTAG.</li><li>Open Settings → Import and export → Import workouts.</li><li>Choose Hevy or Strong, then tap Choose CSV file. The file has to be the original English export and can be up to 50 MB.</li><li>Confirm the time zone and the units if the app asks. Then match every exercise it could not match itself, and check dates and set values, because an automatic match can be wrong.</li><li>Decide about workouts marked as possible duplicates: skip them or import them separately. Then go through the Routines step.</li><li>Tap Import workouts. If something looks wrong afterwards, Undo import removes the imported workouts again.</li></ol><p>Notes in the file can mention injuries or other health details. Read them before you import, because a trainer you connect in LIFTAG can see imported workouts with their notes.</p><p>LIFTAG does not import files from FitNotes or other apps. If you use FitNotes, read the guide to <a href="/journal/fitnotes-for-iphone">FitNotes and iPhone</a>.</p></section>
<section><h2>Moving from Strong to Hevy</h2><p>Hevy has its own importer for Strong files. Its <a href="https://help.hevyapp.com/hc/en-us/articles/35687878672663-Importing-Strong-Data-into-Hevy">help page</a> asks for a direct export from Strong, with the Strong app set to English and weights in kilograms. In Hevy, go to Profile → Settings → Export &amp; Import Data → Import Data → Import Strong CSV.</p><p>Saved routines do not come across. Hevy suggests opening an imported workout and saving it as a routine.</p><p>The other direction does not work the same way: Strong’s help says that even its own exported files cannot be imported back.</p></section>
<section><h2>Before you delete the old app</h2><ul><li>Keep the original CSV in two places, for example cloud storage and your email.</li><li>Compare three workouts with the old app: the oldest, the newest and one with a personal record. If the numbers differ, keep using the old app until you know why.</li><li>Save screenshots of your routines, and any photos you want to keep.</li><li>Cancel a paid subscription in the App Store or Google Play. Strong warns that <a href="https://help.strongapp.io/article/248-how-do-i-delete-my-account">deleting the account does not cancel it</a>.</li><li>Train for a week or two in the new app before you delete the old account. Deleting a Hevy account is permanent.</li></ul><p>If you are still deciding, compare <a href="/alternatives/hevy">LIFTAG and Hevy</a>, <a href="/vs/strong">LIFTAG and Strong</a> or <a href="/journal/strong-vs-hevy-vs-liftag">all three</a> first.</p></section>
<section><h2>How to get your data out of LIFTAG</h2><p>The same menu works in the other direction. Open Settings → Import and export and download your workout history as a CSV. Do it a few times a year with any app you use, so your training record does not depend on one company.</p></section>`,
  howTo: {
    name: 'How to move your workout history from Hevy or Strong to LIFTAG',
    description: 'Export a CSV from the old app, import it into LIFTAG and check the result before you delete anything.',
    steps: [
      'In Hevy, open Profile → Settings → Export & Import Data → Export Data → Export Workouts. In Strong, open Settings → Export Strong Data (iPhone) or Export Data (Android).',
      'Save the original CSV outside the old app and on the phone where you use LIFTAG.',
      'In LIFTAG, open Settings → Import and export → Import workouts.',
      'Choose Hevy or Strong and select the original English CSV file (up to 50 MB).',
      'In Review, match the exercises and check dates, units and set values.',
      'Go through the Routines step and confirm the import.',
      'Compare a few workouts with the old app before you delete it.',
    ],
  },
  faqs: [
    {
      question: 'How do I export Hevy or Strong data to another app?',
      answer:
        'In Hevy, go to Profile → Settings → Export & Import Data → Export Data → Export Workouts. In Strong, go to Settings → Export Strong Data on iPhone or Export Data on Android. Then import that CSV file into an app that reads it, such as LIFTAG, and check the exercises and units before you confirm.',
    },
    {
      question: 'Can I import Strong data into Hevy?',
      answer:
        'Yes. Hevy has an Import Strong CSV option in its settings. It needs a direct export from Strong in English with weights in kilograms, and it does not bring over saved routines.',
    },
    {
      question: 'Does the Hevy CSV export include body measurements?',
      answer:
        'Not in the workout file. Hevy has a separate option called Export Measurements, so you need to export twice if you want both.',
    },
    {
      question: 'Do my routines move together with the CSV?',
      answer:
        'Do not count on it. The export holds finished workouts, and Hevy says that a Strong file does not contain saved routines. Take screenshots of the routines you use and rebuild them in the new app.',
    },
    {
      question: 'Can I import a CSV back into Strong?',
      answer:
        'No. Strong’s help page says exported files cannot be imported back into Strong. Keep your Strong account until you are sure the new app has everything you need.',
    },
    {
      question: 'Which apps can LIFTAG import workouts from?',
      answer:
        'Hevy and Strong, from their CSV exports. Files from FitNotes and other apps are not supported. You can also export your LIFTAG history as a CSV from the same menu.',
    },
  ],
  ctaPath: '/get',
  ctaLabel: 'Get LIFTAG free',
  secondaryPath: '/best-workout-tracking-app',
  secondaryLabel: 'Compare workout apps',
} satisfies JournalArticle

export const sk = {
  slug: 'import-hevy-or-strong-history',
  path: '/journal/import-hevy-or-strong-history',
  titleHtml: 'Export dát z Hevy a Strongu do <span class="lime">inej aplikácie</span>',
  titleText: 'Export dát z Hevy a Strongu do inej aplikácie',
  description:
    'Kde nájdeš export do CSV v Hevy a Strongu, čo súbor obsahuje, ako ho nahráš do aplikácie LIFTAG a čo skontrolovať pred vymazaním starej aplikácie.',
  seoTitle: 'Export dát z Hevy a Strongu: prenos tréningov | LIFTAG',
  datePublished: '2026-12-24',
  category: 'NÁVOD',
  dateUpdated: '2026-12',
  citations: [
    'https://help.hevyapp.com/hc/en-us/articles/43708290987415-Exporting-Your-Data-from-Hevy',
    'https://help.hevyapp.com/hc/en-us/articles/38001424401943-How-to-Import-Strong-App-CSV-Files-and-Export-Your-Data-in-Hevy',
    'https://help.hevyapp.com/hc/en-us/articles/35687878672663-Importing-Strong-Data-into-Hevy',
    'https://help.strongapp.io/article/235-export-workout-data',
    'https://help.strongapp.io/article/248-how-do-i-delete-my-account',
  ],
  body: `<section><h2>Kde export nájdeš</h2><p>Obe aplikácie vyexportujú tréningy do súboru CSV. Je to obyčajná tabuľka, ktorú otvoríš v Exceli aj v Tabuľkách Google.</p><ul><li><strong>Hevy:</strong> Profile → Settings → Export &amp; Import Data → Export Data → Export Workouts.</li><li><strong>Strong na iPhone:</strong> Settings → Export Strong Data.</li><li><strong>Strong na Androide:</strong> Settings → Export Data.</li></ul><p>Názvy uvádzame po anglicky tak, ako ich majú v pomocníkovi <a href="https://help.hevyapp.com/hc/en-us/articles/43708290987415-Exporting-Your-Data-from-Hevy">Hevy</a> a <a href="https://help.strongapp.io/article/235-export-workout-data">Strong</a>. Overili sme ich 24. decembra 2026. Stránka Strongu bola naposledy upravená v roku 2021, takže sa niektorý názov mohol zmeniť. Ak ho nevidíš, hľadaj v nastaveniach slovo „export“.</p><p>LIFTAG je naša aplikácia a oba súbory vie importovať. S Hevy ani Strongom nie je prepojený.</p></section>
<section><h2>Ako exportovať tréningy krok za krokom</h2><h3>Z Hevy</h3><ol><li>Otvor Profile, potom Settings a Export &amp; Import Data.</li><li>Ťukni na Export Data a vyber Export Workouts.</li><li>Ak si zapisuješ aj telesné miery, vráť sa a zvoľ Export Measurements. Je to samostatný súbor.</li><li>Oba súbory si ulož mimo aplikácie, napríklad do cloudu.</li></ol><h3>Zo Strongu</h3><ol><li>V aplikácii Strong otvor Settings.</li><li>Na iPhone ťukni na Export Strong Data, na Androide na Export Data.</li><li>Súbor si ulož mimo aplikácie. Strong uvádza, že exportovaný súbor sa do neho už nedá nahrať späť, preto si ho dobre odlož.</li></ol></section>
<section><h2>Čo sa prenesie a čo nie</h2><div class="guide-table-wrap"><table class="guide-table"><thead><tr><th scope="col">Údaje</th><th scope="col">Prenesú sa?</th><th scope="col">Čo s nimi</th></tr></thead><tbody><tr><th scope="row">Dokončené tréningy s cvikmi, sériami, váhou a opakovaniami</th><td>Áno</td><td>Po importe porovnaj niekoľko tréningov</td></tr><tr><th scope="row">Dátumy, kg alebo lb</th><td>Treba skontrolovať</td><td>Pri kontrole si pozri najstarší a najnovší tréning</td></tr><tr><th scope="row">Názvy cvikov</th><td>Treba skontrolovať</td><td>Aplikácie nazývajú ten istý cvik rôzne, preto potvrď každé priradenie</td></tr><tr><th scope="row">Vlastné cviky</th><td>Treba skontrolovať</td><td>Priraď ich k podobnému cviku v novej aplikácii</td></tr><tr><th scope="row">Poznámky, RPE, čas a vzdialenosť</th><td>Treba skontrolovať</td><td>Otvor tréning, v ktorom ich máš zapísané</td></tr><tr><th scope="row">Uložené zostavy</th><td>V histórii tréningov nie sú</td><td>Urob si snímky obrazovky tých, ktoré ešte používaš</td></tr><tr><th scope="row">Telesné miery</th><td>V súbore s tréningami z Hevy nie sú</td><td>Vyexportuj ich zvlášť a súbor si nechaj</td></tr><tr><th scope="row">Fotky pokroku</th><td>Nie, CSV obsahuje iba text</td><td>Ulož si ich do galérie v telefóne</td></tr></tbody></table></div><p>Úplný zoznam stĺpcov sme nenašli ani u jednej z firiem. Otvor si súbor a pozri si prvý riadok. Z neho zistíš, čo tvoj export obsahuje. Zmeny v súbore neukladaj, tabuľkový program totiž môže prepísať dátumy a desatinné čísla.</p></section>
<section><h2>Import do aplikácie LIFTAG</h2><ol><li>Pôvodný súbor CSV si ulož do telefónu, v ktorom používaš LIFTAG.</li><li>Otvor Nastavenia → Import a export → Import tréningov.</li><li>Zvoľ Hevy alebo Strong a ťukni na Vybrať súbor CSV. Musí to byť pôvodný export v angličtine, najviac 50 MB.</li><li>Ak sa aplikácia spýta, potvrď časové pásmo a jednotky. Potom priraď cviky, ktoré nespoznala sama, a pozri si aj dátumy a hodnoty sérií, lebo automatické priradenie sa môže pomýliť.</li><li>Pri tréningoch označených ako možné duplikáty rozhodni, či ich vynecháš, alebo importuješ samostatne. Potom prejdi krok s rutinami (tak LIFTAG volá zostavy).</li><li>Ťukni na Importovať tréningy. Ak potom niečo nesedí, voľba Vrátiť import tréningy zase odstráni.</li></ol><p>V poznámkach môžeš mať zmienku o zranení alebo iné údaje o zdraví. Pred importom si ich prečítaj, pretože tréner, s ktorým sa v aplikácii LIFTAG spojíš, uvidí importované tréningy aj s poznámkami.</p><p>Súbory z FitNotes ani z iných aplikácií LIFTAG neimportuje. Ak používaš FitNotes, prečítaj si článok o <a href="/journal/fitnotes-for-iphone">FitNotes a iPhone</a>.</p></section>
<section><h2>Prenos tréningov zo Strongu do Hevy</h2><p>Hevy má na súbory zo Strongu vlastný import. Podľa <a href="https://help.hevyapp.com/hc/en-us/articles/35687878672663-Importing-Strong-Data-into-Hevy">pomocníka Hevy</a> potrebuješ export priamo zo Strongu, ktorý máš prepnutý do angličtiny, a váhy v kilogramoch. V Hevy potom otvor Profile → Settings → Export &amp; Import Data → Import Data → Import Strong CSV.</p><p>Uložené zostavy sa neprenesú. Hevy radí otvoriť importovaný tréning a uložiť si ho ako zostavu.</p><p>Opačným smerom to takto nejde. Strong podľa svojho pomocníka nenačíta späť ani vlastné exporty.</p></section>
<section><h2>Skôr než starú aplikáciu vymažeš</h2><ul><li>Pôvodný súbor CSV si nechaj na dvoch miestach, napríklad v cloude a v e-maile.</li><li>Porovnaj so starou aplikáciou tri tréningy: najstarší, najnovší a jeden s osobným rekordom. Ak čísla nesedia, zostaň pri starej aplikácii, kým nezistíš prečo.</li><li>Odlož si snímky obrazovky so zostavami a fotky, ktoré si chceš nechať.</li><li>Platené predplatné zruš v App Store alebo Google Play. Strong upozorňuje, že <a href="https://help.strongapp.io/article/248-how-do-i-delete-my-account">vymazaním účtu sa predplatné nezruší</a>.</li><li>Kým starý účet vymažeš, odcvič týždeň alebo dva s novou aplikáciou. Vymazanie účtu v Hevy sa nedá vrátiť.</li></ul><p>Ak ešte váhaš, pozri si najprv porovnanie <a href="/alternatives/hevy">LIFTAG a Hevy</a>, <a href="/vs/strong">LIFTAG a Strong</a> alebo <a href="/journal/strong-vs-hevy-vs-liftag">všetkých troch</a>.</p></section>
<section><h2>Ako dostaneš dáta z aplikácie LIFTAG</h2><p>To isté menu funguje aj opačne. Otvor Nastavenia → Import a export a históriu tréningov si vyexportuj do CSV. Pri každej aplikácii to urob niekoľkokrát do roka, aby tvoje záznamy nezáviseli od jednej firmy.</p></section>`,
  howTo: {
    name: 'Ako preniesť históriu tréningov z Hevy alebo Strongu do aplikácie LIFTAG',
    description: 'Vyexportuj CSV zo starej aplikácie, nahraj ho do aplikácie LIFTAG a výsledok skontroluj skôr, než niečo vymažeš.',
    steps: [
      'V Hevy otvor Profile → Settings → Export & Import Data → Export Data → Export Workouts. V Strongu otvor Settings → Export Strong Data (iPhone) alebo Export Data (Android).',
      'Pôvodný súbor CSV si ulož mimo starej aplikácie a do telefónu, v ktorom používaš LIFTAG.',
      'V aplikácii LIFTAG otvor Nastavenia → Import a export → Import tréningov.',
      'Vyber Hevy alebo Strong a potom pôvodný súbor CSV v angličtine (najviac 50 MB).',
      'V kroku kontroly priraď cviky a pozri si dátumy, jednotky a hodnoty sérií.',
      'Prejdi krok s rutinami a import potvrď.',
      'Porovnaj niekoľko tréningov so starou aplikáciou, až potom ju vymaž.',
    ],
  },
  faqs: [
    {
      question: 'Ako exportovať tréningy z Hevy alebo zo Strongu do inej aplikácie?',
      answer:
        'V Hevy otvor Profile → Settings → Export & Import Data → Export Data → Export Workouts. V Strongu otvor Settings → Export Strong Data na iPhone alebo Export Data na Androide. Súbor CSV potom nahraj do aplikácie, ktorá ho vie načítať, napríklad LIFTAG, a pred potvrdením skontroluj cviky a jednotky.',
    },
    {
      question: 'Dajú sa dáta zo Strongu importovať do Hevy?',
      answer:
        'Áno. Hevy má v nastaveniach možnosť Import Strong CSV. Potrebuje priamy export zo Strongu v angličtine s váhami v kilogramoch a uložené zostavy neprenesie.',
    },
    {
      question: 'Sú v exporte z Hevy aj telesné miery?',
      answer:
        'V súbore s tréningami nie. Hevy má na ne samostatnú voľbu Export Measurements, takže ak chceš oboje, exportuj dvakrát.',
    },
    {
      question: 'Prenesú sa s CSV aj moje zostavy?',
      answer:
        'Nespoliehaj sa na to. Export obsahuje dokončené tréningy a Hevy uvádza, že v súbore zo Strongu uložené zostavy nie sú. Urob si snímky obrazovky tých, ktoré používaš, a v novej aplikácii si ich vytvor znova.',
    },
    {
      question: 'Dá sa CSV nahrať späť do Strongu?',
      answer:
        'Nie. Strong v pomocníkovi píše, že exportované súbory sa do neho späť importovať nedajú. Účet v Strongu si preto nechaj, kým nemáš istotu, že v novej aplikácii je všetko, čo potrebuješ.',
    },
    {
      question: 'Z ktorých aplikácií vie LIFTAG importovať tréningy?',
      answer:
        'Z Hevy a Strongu, a to z ich exportov do CSV. Súbory z FitNotes ani z iných aplikácií nepodporuje. V tom istom menu si do CSV vyexportuješ aj históriu z aplikácie LIFTAG.',
    },
  ],
  ctaPath: '/get',
  ctaLabel: 'Stiahnuť LIFTAG zadarmo',
  secondaryPath: '/best-workout-tracking-app',
  secondaryLabel: 'Porovnať aplikácie na cvičenie',
} satisfies typeof en
