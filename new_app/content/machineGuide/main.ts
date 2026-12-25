import type { SiteLocale } from '../../types/locale.ts'
import type { LocalizedText } from '../../types/training.ts'
import type { GuideFaq } from './types.ts'

/** Words for `/gym-machine-names`; photos, the machine table and the PDF come from the data files. */
export interface MachineGuideMain {
  seoTitle: LocalizedText
  description: LocalizedText
  h1: LocalizedText
  /** Two or three sentences that answer the query on their own. */
  answer: LocalizedText
  intro: LocalizedText
  /** Trusted HTML; internal links use unprefixed paths. */
  sections: { heading: LocalizedText, html: LocalizedText }[]
  faqs: Record<SiteLocale, GuideFaq[]>
}

export const machineGuideMain = {
  seoTitle: {
    en: 'Gym machine names with pictures and what they do | LIFTAG',
    sk: 'Stroje vo fitku: názvy, obrázky a použitie | LIFTAG',
  },
  description: {
    en: '68 gym machines and stations with photos, sorted by body part: what each one is called, what it trains and how to set it up. With a PDF to print.',
    sk: '68 strojov a stanovíšť vo fitku s fotkami podľa partií: ako sa volajú, čo precvičujú a ako si ich nastavíš. Súčasťou je tabuľka a PDF na vytlačenie.',
  },
  h1: {
    en: 'Gym machine names, with pictures',
    sk: 'Stroje vo fitku: názvy, obrázky a na čo slúžia',
  },
  answer: {
    en: 'Ten machines you will find in almost every gym are the leg press, leg extension, leg curl, hip abductor, lat pulldown, seated row, chest press, pec deck, shoulder press and cable machine. The first three train your legs, the hip abductor your glutes, the lat pulldown and seated row your back, and the chest press and pec deck your chest. The shoulder press trains shoulders and triceps, and the cable machine can train the whole body.',
    sk: 'Takmer v každom fitku nájdeš týchto desať strojov: leg press, predkopávanie, zakopávanie, abduktor, sťahovanie hornej kladky, príťahy v sede, tlaky na hrudník, pec deck, tlaky na ramená a protismerné kladky. Prvé tri precvičujú nohy, abduktor zadok, sťahovanie kladky a príťahy chrbát, tlaky na hrudník a pec deck prsné svaly. Tlaky na ramená zapájajú ramená a triceps, na kladkách precvičíš celé telo.',
  },
  intro: {
    en: 'Open this page on your phone in the gym and go to the body part you want to train. Compare the photo with the machine in front of you, read how to recognise it, then follow the setup steps. Brands look different, so compare the position of the seat, the pads and the handles, and ignore the colour. If the signal in your gym is poor, save the PDF before you go.',
    sk: 'Otvor si túto stránku vo fitku v telefóne a prejdi na partiu, ktorú chceš cvičiť. Porovnaj fotku so strojom pred sebou, prečítaj si, podľa čoho ho spoznáš, a potom si ho nastav krok za krokom. Každá značka vyzerá trochu inak, preto si všímaj polohu sedadla, opierok a rukovätí, nie farbu. Ak máš vo fitku slabý signál, ulož si PDF ešte doma.',
  },
  sections: [
    {
      heading: {
        en: 'How to tell similar machines apart',
        sk: 'Ako rozoznať stroje, ktoré sa na seba podobajú',
      },
      html: {
        en: `<p>These pairs get mixed up most easily, because the seat and the frame look almost the same. Look at where the pads touch you and which way the handles move.</p>
<div class="guide-table-wrap"><table class="guide-table">
<thead><tr><th scope="col">Machines</th><th scope="col">How to tell them apart</th><th scope="col">What they train</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="/machines/hip-abductor-machine">Hip abductor</a> or <a href="/machines/hip-adductor-machine">hip adductor</a></th><td>Abductor: the pads sit outside your knees and you push them apart. Adductor: the pads sit inside your knees and you squeeze them together.</td><td>Abductor: side of the glutes. Adductor: inner thighs.</td></tr>
<tr><th scope="row"><a href="/machines/leg-extension-machine">Leg extension</a> or <a href="/machines/seated-leg-curl-machine">seated leg curl</a></th><td>Leg extension: the roller lies on your shins and you lift it. Seated leg curl: the roller sits behind your lower legs and you pull it under the seat.</td><td>Extension: front of the thighs. Curl: back of the thighs.</td></tr>
<tr><th scope="row"><a href="/machines/seated-leg-curl-machine">Seated leg curl</a> or <a href="/machines/lying-leg-curl-machine">lying leg curl</a></th><td>Seated: a chair with a backrest. Lying: a bench where you lie face down and the rollers rest above your heels.</td><td>Both: back of the thighs.</td></tr>
<tr><th scope="row"><a href="/machines/leg-press-machine">Leg press</a> or <a href="/machines/hack-squat-machine">hack squat</a></th><td>Leg press: your back stays still and your feet push a large plate away. Hack squat: you stand on the plate and your back slides up and down with two shoulder pads.</td><td>Both: front of the thighs and glutes.</td></tr>
<tr><th scope="row"><a href="/machines/chest-press-machine">Chest press</a> or <a href="/machines/shoulder-press-machine">shoulder press</a></th><td>Chest press: the handles are level with your chest and you push forwards. Shoulder press: the handles start beside your shoulders and you push up.</td><td>Chest press: chest and triceps. Shoulder press: shoulders and triceps.</td></tr>
<tr><th scope="row"><a href="/machines/lat-pulldown-machine">Lat pulldown</a> or <a href="/machines/assisted-pull-up-dip-machine">assisted pull-up</a></th><td>Lat pulldown: you sit with your thighs under a roller and pull the handles down. Assisted pull-up: you kneel or stand on a platform that helps to lift you up.</td><td>Both: back and biceps.</td></tr>
<tr><th scope="row"><a href="/machines/seated-row-machine">Seated row</a> or <a href="/machines/low-row-machine">low row</a></th><td>Seated row: the handles are level with your chest and you pull them straight back. Low row: the handles start lower and you pull them towards your waist.</td><td>Both: back and biceps.</td></tr>
<tr><th scope="row"><a href="/machines/preacher-curl-machine">Preacher curl</a> or <a href="/machines/triceps-extension-machine">triceps extension</a></th><td>Both have a pad for your upper arms. Preacher curl: you pull the handles up to your shoulders. Triceps extension: the handles start near your face and you push them down.</td><td>Preacher curl: biceps. Triceps extension: triceps.</td></tr>
</tbody>
</table></div>
<p>Two machines have a catch. On the assisted pull-up machine, a bigger number on the stack means more help, so the exercise gets easier. Many pec decks also work the other way round: with your back on the pad you train your chest, and facing the pad you train the back of your shoulders.</p>`,
        sk: `<p>Tieto dvojice si ľudia pletú najľahšie, lebo sedadlo aj rám vyzerajú takmer rovnako. Všímaj si, kde sa ťa stroj dotýka a ktorým smerom idú rukoväte.</p>
<div class="guide-table-wrap"><table class="guide-table">
<thead><tr><th scope="col">Stroje</th><th scope="col">Ako ich rozoznáš</th><th scope="col">Čo precvičujú</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="/machines/hip-abductor-machine">Abduktor</a> alebo <a href="/machines/hip-adductor-machine">adduktor</a></th><td>Abduktor: opierky máš z vonkajšej strany kolien a tlačíš ich od seba. Adduktor: opierky máš z vnútornej strany kolien a stláčaš ich k sebe.</td><td>Abduktor: bočná časť zadku. Adduktor: vnútorné stehná.</td></tr>
<tr><th scope="row"><a href="/machines/leg-extension-machine">Predkopávanie</a> alebo <a href="/machines/seated-leg-curl-machine">zakopávanie v sede</a></th><td>Predkopávanie: valec máš na holeniach a dvíhaš ho. Zakopávanie v sede: valec máš za lýtkami a ťaháš ho pod sedadlo.</td><td>Predkopávanie: predné stehná. Zakopávanie: zadné stehná.</td></tr>
<tr><th scope="row"><a href="/machines/seated-leg-curl-machine">Zakopávanie v sede</a> alebo <a href="/machines/lying-leg-curl-machine">zakopávanie v ľahu</a></th><td>V sede: stroj má sedadlo s operadlom. V ľahu: ležíš na lavičke na bruchu a valce máš nad pätami.</td><td>Oba: zadné stehná.</td></tr>
<tr><th scope="row"><a href="/machines/leg-press-machine">Leg press</a> alebo <a href="/machines/hack-squat-machine">hacken drep</a></th><td>Leg press: chrbát zostáva na mieste a nohami odtláčaš veľkú platformu. Hacken drep: na platforme stojíš a chrbtom sa aj s opierkami na ramenách posúvaš hore a dole.</td><td>Oba: predné stehná a zadok.</td></tr>
<tr><th scope="row"><a href="/machines/chest-press-machine">Tlaky na hrudník</a> alebo <a href="/machines/shoulder-press-machine">tlaky na ramená</a></th><td>Tlaky na hrudník: rukoväte sú vo výške hrudníka a tlačíš ich pred seba. Tlaky na ramená: rukoväte začínajú pri ramenách a tlačíš ich nad hlavu.</td><td>Tlaky na hrudník: hrudník a triceps. Tlaky na ramená: ramená a triceps.</td></tr>
<tr><th scope="row"><a href="/machines/lat-pulldown-machine">Sťahovanie hornej kladky</a> alebo <a href="/machines/assisted-pull-up-dip-machine">zhyby s dopomocou</a></th><td>Sťahovanie kladky: sedíš, stehná máš pod valcom a rukoväte ťaháš dole. Zhyby s dopomocou: kľačíš alebo stojíš na plošine, ktorá ti pomáha hore.</td><td>Oba: chrbát a biceps.</td></tr>
<tr><th scope="row"><a href="/machines/seated-row-machine">Príťahy v sede</a> alebo <a href="/machines/low-row-machine">príťahy k pásu (low row)</a></th><td>Príťahy v sede: rukoväte sú vo výške hrudníka a ťaháš ich rovno k sebe. Príťahy k pásu: rukoväte začínajú nižšie a ťaháš ich smerom k pásu.</td><td>Oba: chrbát a biceps.</td></tr>
<tr><th scope="row"><a href="/machines/preacher-curl-machine">Scottova lavica</a> alebo <a href="/machines/triceps-extension-machine">stroj na triceps</a></th><td>Oba majú podložku na nadlaktia. Scottova lavica: rukoväte priťahuješ hore k ramenám. Stroj na triceps: rukoväte začínajú pri tvári a tlačíš ich dole.</td><td>Scottova lavica: biceps. Stroj na triceps: triceps.</td></tr>
</tbody>
</table></div>
<p>Pri dvoch strojoch pozor. Pri zhyboch s dopomocou znamená väčšie číslo na závaží väčšiu pomoc, takže cvik je ľahší. A pec deck sa často dá používať oboma smermi: keď sa opieraš chrbtom, cvičíš hrudník, keď sedíš tvárou k opierke, cvičíš zadnú časť ramien.</p>`,
      },
    },
    {
      heading: {
        en: 'Six machines that cover the whole body',
        sk: 'Šesť strojov, ktorými precvičíš celé telo',
      },
      html: {
        en: `<p>You do not have to learn all of these machines. For your first full-body workouts, six are enough:</p>
<ul>
<li><a href="/machines/leg-press-machine">Leg press</a>: front of the thighs and glutes</li>
<li><a href="/machines/seated-leg-curl-machine">Seated leg curl</a>: back of the thighs</li>
<li><a href="/machines/chest-press-machine">Chest press</a>: chest and triceps</li>
<li><a href="/machines/lat-pulldown-machine">Lat pulldown</a>: back and biceps</li>
<li><a href="/machines/shoulder-press-machine">Shoulder press</a>: shoulders and triceps</li>
<li><a href="/machines/seated-ab-crunch-machine">Ab crunch machine</a>: abs</li>
</ul>
<p>When you are short on time, keep three: the leg press, the chest press and the lat pulldown. A <a href="https://doi.org/10.1007/s40279-021-01490-1" target="_blank" rel="noopener">2021 review of time-saving strength training</a> also builds its minimum around one leg exercise, one push and one pull.</p>
<p>Start with 2 to 3 sets of 8 to 12 reps on each machine, two or three days a week, with a rest day between. The <a href="/workout-plans/full-body-machine-workout">full-body machine workout</a> builds on these machines and gives you the order, the rest times and when to add weight. If you have no idea what to put on the stack, try the <a href="/tools/starting-weight-calculator">starting weight calculator</a>. If you have a heart, metabolic or kidney condition, symptoms such as chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.</p>`,
        sk: `<p>Nemusíš sa naučiť všetky stroje naraz. Na prvé tréningy celého tela ti stačí šesť:</p>
<ul>
<li><a href="/machines/leg-press-machine">Leg press</a>: predné stehná a zadok</li>
<li><a href="/machines/seated-leg-curl-machine">Zakopávanie v sede</a>: zadné stehná</li>
<li><a href="/machines/chest-press-machine">Tlaky na hrudník</a>: hrudník a triceps</li>
<li><a href="/machines/lat-pulldown-machine">Sťahovanie hornej kladky</a>: chrbát a biceps</li>
<li><a href="/machines/shoulder-press-machine">Tlaky na ramená</a>: ramená a triceps</li>
<li><a href="/machines/seated-ab-crunch-machine">Stroj na skracovačky</a>: brucho</li>
</ul>
<p>Keď máš málo času, nechaj si tri: leg press, tlaky na hrudník a sťahovanie hornej kladky. Aj <a href="https://doi.org/10.1007/s40279-021-01490-1" target="_blank" rel="noopener">prehľad z roku 2021 o silovom tréningu pri nedostatku času</a> stavia minimum na jednom cviku na nohy, jednom tlaku a jednom ťahu.</p>
<p>Na každom stroji začni s 2 až 3 sériami po 8 až 12 opakovaní, dva alebo tri dni v týždni a vždy s dňom voľna medzi nimi. Vychádza z nich aj <a href="/workout-plans/full-body-machine-workout">tréning celého tela na strojoch</a>. Nájdeš v ňom poradie, prestávky a to, kedy pridať váhu. Ak nevieš, akú váhu si nastaviť, skús <a href="/tools/starting-weight-calculator">kalkulačku začiatočnej váhy</a>. Ak máš ochorenie srdca, obličiek alebo metabolizmu, príznaky ako bolesť na hrudi či závraty, si tehotná alebo sa zotavuješ po zranení či operácii, poraď sa najprv s lekárom.</p>`,
      },
    },
    {
      heading: {
        en: 'How to set up any machine you have never used',
        sk: 'Ako si nastaviť stroj, ktorý vidíš prvýkrát',
      },
      html: {
        en: `<ol>
<li><strong>Read the sticker.</strong> Many machines have a drawing of the start and end position with the working muscle coloured in.</li>
<li><strong>Set the seat.</strong> Find the round pivot where the machine turns. The joint that bends (knee, elbow or hip) should be level with it. On presses and rows, set the seat so the handles match the height of your chest.</li>
<li><strong>Move the pads.</strong> They should touch you firmly and hold the part of the body that stays still.</li>
<li><strong>Choose the weight.</strong> Push the pin all the way in, on one of the lightest plates. If the machine takes loose plates, try it empty first.</li>
<li><strong>Check the range.</strong> You should be able to start and finish without the stack pulling you into a stretch that hurts. Many machines have a lever for the starting position.</li>
<li><strong>Do one light set of 10.</strong> If a joint pinches, stop and change the seat by one notch. If it still pinches, use another machine.</li>
</ol>
<p>Write down the seat number together with the weight and next time you are ready in seconds. Our guide on <a href="/journal/how-to-use-gym-machines">how to use gym machines</a> goes through the first visit in more detail.</p>`,
        sk: `<ol>
<li><strong>Pozri si nálepku.</strong> Na mnohých strojoch je nakreslená začiatočná aj koncová poloha a farebne vyznačený sval, ktorý pracuje.</li>
<li><strong>Nastav sedadlo.</strong> Nájdi okrúhlu os, okolo ktorej sa stroj otáča. Kĺb, ktorý ohýbaš (koleno, lakeť alebo bedro), má byť v jej výške. Pri tlakoch a príťahoch si sedadlo nastav tak, aby boli rukoväte vo výške hrudníka.</li>
<li><strong>Posuň opierky.</strong> Majú sa ťa pevne dotýkať a držať tú časť tela, ktorá sa nehýbe.</li>
<li><strong>Zvoľ váhu.</strong> Kolík zasuň až na doraz do jednej z najľahších platničiek. Ak sa na stroj nakladajú kotúče, najprv ho skús prázdny.</li>
<li><strong>Over si rozsah.</strong> Na začiatku ani na konci ťa závažie nemá ťahať do bolestivého natiahnutia. Mnohé stroje majú páčku na nastavenie východiskovej polohy.</li>
<li><strong>Urob jednu ľahkú sériu s 10 opakovaniami.</strong> Ak ťa v kĺbe niečo pichá, prestaň a posuň sedadlo o jeden stupeň. Ak to nepomôže, choď na iný stroj.</li>
</ol>
<p>Zapíš si číslo sedadla spolu s váhou a nabudúce máš stroj nastavený za pár sekúnd. Prvú návštevu podrobnejšie rozoberá náš návod, <a href="/journal/how-to-use-gym-machines">ako používať stroje vo fitku</a>.</p>`,
      },
    },
    {
      heading: {
        en: 'What to do when a machine has no label',
        sk: 'Čo robiť, keď na stroji nie je názov',
      },
      html: {
        en: `<p>The movement tells you what the machine trains, even if you never find out its name:</p>
<ul>
<li>You push away from your chest: <a href="/gym-machine-names/chest">chest</a></li>
<li>You push up above your head or lift your arms to the sides: <a href="/gym-machine-names/shoulders">shoulders</a></li>
<li>You pull something towards you or down: <a href="/gym-machine-names/back">back</a></li>
<li>Only your elbows bend: <a href="/gym-machine-names/arms">arms</a></li>
<li>You straighten or bend your knees: <a href="/gym-machine-names/legs">legs</a></li>
<li>You push your hips forward or one leg back: <a href="/gym-machine-names/glutes">glutes</a></li>
<li>You curl forward or twist: <a href="/gym-machine-names/abs">abs</a></li>
</ul>
<p>Still not sure? Ask the staff what the machine is called and how to set the seat. They hear that question often, and it takes a minute. You can also take a photo of the machine, without other people in it, and compare it with this page later.</p>
<p>Look for a QR code on the frame too. At gyms that work with LIFTAG, you scan it with the free app and see the exercises for that machine. Other brands and gym chains have their own codes, and we compare them in <a href="/journal/app-that-shows-how-to-use-gym-machines">apps that show how to use gym machines</a>.</p>`,
        sk: `<p>Aj keď sa nedozvieš, ako sa stroj volá, podľa pohybu zistíš, čo precvičuje:</p>
<ul>
<li>Tlačíš od hrudníka pred seba: <a href="/gym-machine-names/chest">hrudník</a></li>
<li>Tlačíš nad hlavu alebo dvíhaš ruky do strán: <a href="/gym-machine-names/shoulders">ramená</a></li>
<li>Ťaháš niečo k sebe alebo dole: <a href="/gym-machine-names/back">chrbát</a></li>
<li>Ohýbajú sa ti len lakte: <a href="/gym-machine-names/arms">ruky</a></li>
<li>Vystieraš alebo ohýbaš kolená: <a href="/gym-machine-names/legs">nohy</a></li>
<li>Tlačíš panvu dopredu alebo nohu dozadu: <a href="/gym-machine-names/glutes">zadok</a></li>
<li>Skláňaš trup dopredu alebo ho vytáčaš: <a href="/gym-machine-names/abs">brucho</a></li>
</ul>
<p>Ak ti to nepomohlo, spýtaj sa personálu, ako sa stroj volá a ako sa nastavuje sedadlo. Túto otázku počúvajú často a odpoveď trvá minútu. Stroj si môžeš aj odfotiť, bez ďalších ľudí na zábere, a neskôr ho porovnať s touto stránkou.</p>
<p>Pozri sa aj, či na ráme nie je QR kód. Vo fitkách, ktoré spolupracujú s LIFTAGom, ho naskenuješ v bezplatnej aplikácii a zobrazia sa ti cviky na danom stroji. Iné značky a siete fitiek majú vlastné kódy, porovnávame ich v článku o <a href="/journal/app-that-shows-how-to-use-gym-machines">aplikáciách, ktoré ukážu, ako používať stroje</a>.</p>`,
      },
    },
  ],
  faqs: {
    en: [
      {
        question: 'What is the machine called where you pull a bar down to your chest?',
        answer: 'That is the lat pulldown. You sit with your thighs under a roller and pull a bar or two handles from above your head to your upper chest, which trains your back and biceps. If you kneel on a platform that pushes you up instead, it is the assisted pull-up machine.',
      },
      {
        question: 'What is the difference between a Smith machine and a squat rack?',
        answer: 'On a Smith machine the bar is fixed to rails and moves only up and down. In a squat rack the barbell is loose, so you also have to balance it. The Smith machine is easier to learn alone, but strength improves most in the exercise you practise, so one does not fully replace the other.',
      },
      {
        question: 'Are gym machines or free weights better for beginners?',
        answer: 'For building muscle, both work equally well: a 2023 meta-analysis found no difference in growth (Haugen et al., doi.org/10.1186/s13102-023-00713-4). Machines guide the movement, so most people learn them faster. A common way to start is with machines, adding dumbbells once the basic movements feel familiar.',
      },
      {
        question: 'Which gym machines are best for losing weight?',
        answer: 'No machine takes fat off one chosen place. Pick a cardio machine you are happy to use for longer, such as the treadmill, bike or elliptical, and add strength machines for the whole body. The World Health Organization recommends 150 to 300 minutes of moderate activity a week plus strength training on two or more days.',
      },
      {
        question: 'Is there a PDF with gym machine names and pictures?',
        answer: 'Yes, this page has a printable PDF. Save it to your phone or print it and take it to the gym, which helps when the signal is bad. The setup steps for each machine are here on the website.',
      },
      {
        question: 'Is there an app that tells you what a gym machine is?',
        answer: 'Yes, there are two kinds. Gymeo (subscription) recognises a machine from a photo with AI, and GymDex (iPhone, first 5 machines free) reads its instruction plate. Life Fitness Connect and LIFTAG read a QR code on the machine: the first on supported Life Fitness, Hammer Strength and Cybex machines, LIFTAG at participating gyms, for free. We checked this in December 2026.',
      },
    ],
    sk: [
      {
        question: 'Ako sa volá stroj, na ktorom sťahuješ tyč k hrudníku?',
        answer: 'Je to sťahovanie hornej kladky, po anglicky lat pulldown. Sedíš so stehnami pod valcom a tyč alebo dve rukoväte ťaháš zhora k hornej časti hrudníka, čím precvičuješ chrbát a biceps. Ak namiesto toho kľačíš na plošine, ktorá ťa tlačí hore, sú to zhyby s dopomocou.',
      },
      {
        question: 'Aký je rozdiel medzi multipressom a klietkou na drepy?',
        answer: 'Na multipresse je os uchytená na koľajniciach a ide len hore a dole. V klietke je činka voľná, takže musíš udržať aj rovnováhu. Multipress sa ľahšie naučíš bez pomoci, sila však rastie najviac v tom cviku, ktorý trénuješ, preto jeden druhého úplne nenahradí.',
      },
      {
        question: 'Sú pre začiatočníkov lepšie stroje, alebo voľné váhy?',
        answer: 'Na budovanie svalov fungujú rovnako dobre: metaanalýza z roku 2023 nenašla v raste svalov rozdiel (Haugen a kol., doi.org/10.1186/s13102-023-00713-4). Stroj vedie pohyb za teba, preto sa ho väčšina ľudí naučí rýchlejšie. Bežný postup je začať na strojoch a jednoručky pridať, keď si na základné pohyby zvykneš.',
      },
      {
        question: 'Ktoré stroje vo fitku sú najlepšie na chudnutie?',
        answer: 'Žiadny stroj neuberie tuk na jednom vybranom mieste. Vyber si kardio stroj, na ktorom vydržíš dlhšie, napríklad bežecký pás, bicykel alebo eliptický trenažér, a pridaj posilňovacie stroje na celé telo. Svetová zdravotnícka organizácia odporúča 150 až 300 minút stredne náročného pohybu týždenne a k tomu posilňovanie aspoň dva dni v týždni.',
      },
      {
        question: 'Existuje PDF s názvami a obrázkami strojov vo fitku?',
        answer: 'Áno, na tejto stránke nájdeš PDF na vytlačenie. Ulož si ho do telefónu alebo si ho vytlač a zober so sebou, hodí sa najmä vtedy, keď je vo fitku slabý signál. Postup nastavenia každého stroja máš tu na webe.',
      },
      {
        question: 'Existuje aplikácia, ktorá zistí, čo je to za stroj?',
        answer: 'Áno, sú dva druhy. Gymeo (predplatné) rozpozná stroj z fotky pomocou AI a GymDex (iPhone, prvých 5 strojov zadarmo) prečíta štítok s návodom. Life Fitness Connect a LIFTAG čítajú QR kód na stroji: prvá na podporovaných strojoch Life Fitness, Hammer Strength a Cybex, LIFTAG zadarmo v zapojených fitkách. Údaje sme overili v decembri 2026.',
      },
    ],
  },
} satisfies MachineGuideMain
