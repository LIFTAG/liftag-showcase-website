import type { MachinePartGuide } from './types.ts'

export const back = {
  page: {
    part: 'back',
    label: { en: 'Back machines', sk: 'Stroje na chrbát' },
    seoTitle: {
      en: 'Back machines at the gym: names and pictures | LIFTAG',
      sk: 'Stroje na chrbát vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Names and photos of 10 back machines, from the lat pulldown to the seated row: how to spot each one, set it up and avoid the usual mistake.',
      sk: 'Názvy a fotky 10 strojov na chrbát, od hornej kladky po príťahy v sede: ako stroj spoznáš, ako si ho nastavíš a akej chybe sa vyhneš.',
    },
    h1: {
      en: 'Back machines at the gym: names, pictures and how to use them',
      sk: 'Stroje na chrbát vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The main back machines at the gym are the lat pulldown, the seated row, the low row, the high row and the assisted pull-up machine. The lower back has its own equipment: the back extension bench, also called a Roman chair, and the seated back extension machine. If you are new, start with one pull from above (lat pulldown) and one pull from the front (seated row).',
      sk: 'Hlavné stroje na chrbát vo fitku sú horná kladka, príťahy v sede, low row, high row a stroj na zhyby s dopomocou. Spodný chrbát má vlastné náradie: lavicu na hyperextenzie (rímsku stoličku) a stroj na spodný chrbát v sede. Ak začínaš, vyber si jeden ťah zhora (horná kladka) a jeden ťah spredu (príťahy v sede).',
    },
    intro: {
      en: 'Look at where the handles are. Handles above your head mean a pulldown or a pull-up, which works mostly the lats, the wide muscles at the sides of your back. Handles in front of you mean a row, which gives the muscles between your shoulder blades more to do. Some machines use a weight stack with a pin and others take loose plates, so the model in your gym can look a little different from the photo.',
      sk: 'Pozri sa, kde má stroj rukoväte. Ak sú nad hlavou, ide o sťahovanie alebo zhyby a pracuje najmä široký sval chrbta po stranách trupu. Ak sú pred tebou, ide o príťahy a viac práce dostanú svaly medzi lopatkami. Niektoré stroje majú závažie s kolíkom, na iné sa nakladajú kotúče, takže stroj v tvojom fitku môže vyzerať trochu inak než na fotke.',
    },
    starter: {
      title: { en: 'A first back session on machines', sk: 'Prvý tréning chrbta na strojoch' },
      lead: {
        en: 'Do one lighter set of each exercise first, then the sets below. Rest 60–120 seconds and stop each set while you could still do 2–3 more reps. Write the weight and reps down, on paper or in the free LIFTAG app, so you know where to start next time. If you have a heart, metabolic or kidney condition, get chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Z každého cviku si daj najprv jednu ľahšiu sériu, potom série nižšie. Medzi sériami oddychuj 60–120 sekúnd a každú ukonči, keď máš v zásobe ešte 2–3 opakovania. Váhu a opakovania si zapíš na papier alebo do bezplatnej aplikácie LIFTAG, nech nabudúce vieš, kde začať. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po zranení či operácii, poraď sa najprv s lekárom.',
      },
      items: [
        { exercise: 'lat-pulldown', sets: 3, reps: [8, 12] },
        { exercise: 'machine-seated-row', sets: 3, reps: [8, 12] },
        { exercise: 'back-extension-hyperextension', sets: 2, reps: [8, 12] },
      ],
    },
    faqs: {
      en: [
        {
          question: 'What is the machine called where you pull the bar down?',
          answer: 'It is the lat pulldown machine. You sit with your thighs held under round pads and pull a wide bar from above your head to your upper chest. It trains mainly the lats, and the biceps help.',
        },
        {
          question: 'What is the difference between a lat pulldown and a seated row?',
          answer: 'The direction of the pull. On a lat pulldown you pull down from above your head, which puts more of the work on the lats. On a seated row you pull towards your body from the front, which works more of the middle of the back. The two cover different jobs, so a simple plan has one of each.',
        },
        {
          question: 'Which back machine is best for beginners?',
          answer: 'The seated row with a chest pad is the easiest to learn, because the pad keeps your body still and you only think about your elbows. The lat pulldown is a good second one. Together they are enough back work for your first month.',
        },
        {
          question: 'What is the difference between a high row, a low row and a seated row?',
          answer: 'The name tells you where the handles start and where you pull them. On a high row they start above you and you pull down and back. On a seated row they are at chest height and come straight towards you. On a low row they start low and finish at your waist. All three train the lats, the middle of the back and the biceps, so one of them per session is enough.',
        },
        {
          question: 'Which gym machine works the lower back?',
          answer: 'The back extension bench (Roman chair), where you bend at the hips with your ankles held, and the seated back extension machine, where you push a roller back with your torso. Start on the bench without extra weight or on the machine with a light one. If your back already hurts, see a doctor or a physiotherapist before you train it.',
        },
      ],
      sk: [
        {
          question: 'Ako sa volá stroj, na ktorom sa ťahá tyč zhora dole?',
          answer: 'Je to horná kladka, po anglicky lat pulldown. Sedíš so stehnami zapretými pod valcami a širokú tyč ťaháš zhora k hornej časti hrudníka. Pracuje najmä široký sval chrbta a pomáha mu biceps.',
        },
        {
          question: 'Aký je rozdiel medzi sťahovaním hornej kladky a príťahmi v sede?',
          answer: 'V smere ťahu. Na hornej kladke ťaháš zhora dole a najviac pracuje široký sval chrbta. Pri príťahoch v sede ťaháš spredu k telu a viac sa zapája stred chrbta. Každý cvik má inú úlohu, preto do jednoduchého plánu patrí jeden z každého.',
        },
        {
          question: 'Ktorý stroj na chrbát je najlepší pre začiatočníkov?',
          answer: 'Najľahšie sa naučíš príťahy v sede s opierkou na hrudník. Opierka ti drží telo na mieste a sústredíš sa len na lakte. Ako druhý si pridaj hornú kladku. Na prvý mesiac ti tieto dva stroje na chrbát stačia.',
        },
        {
          question: 'Čo je high row, low row a seated row?',
          answer: 'Sú to tri stroje na príťahy a líšia sa tým, odkiaľ ťaháš. Pri high row sú rukoväte vysoko a ťaháš ich dole a dozadu. Pri seated row sú vo výške hrudníka a idú rovno k tebe. Pri low row začínajú nízko a končia pri páse. Všetky tri precvičia široký sval chrbta, stred chrbta aj biceps, takže na jeden tréning stačí jeden z nich.',
        },
        {
          question: 'Ktorý stroj vo fitku je na spodný chrbát?',
          answer: 'Lavica na hyperextenzie, na ktorej sa predkláňaš v bedrách a členky máš zapreté, a stroj na spodný chrbát v sede, kde trupom tlačíš valec dozadu. Na lavici začni bez záťaže, na stroji s ľahkou váhou. Ak ťa chrbát už bolí, zájdi najprv k lekárovi alebo fyzioterapeutovi.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'lat-pulldown-machine',
      groups: ['back'],
      name: { en: 'Lat pulldown', sk: 'Sťahovanie hornej kladky' },
      alsoCalled: {
        en: ['pulldown machine', 'lat machine', 'lat pull-down'],
        sk: ['lat pulldown', 'horná kladka', 'kladka na chrbát'],
      },
      muscles: { en: 'Lats, upper back, biceps', sk: 'Široký sval chrbta, horný chrbát, biceps' },
      spot: {
        en: 'A seat with two round pads for your thighs and a wide bar hanging high above it on a cable. Some versions have two separate handles on steel arms.',
        sk: 'Sedadlo s dvoma polstrovanými valcami na stehná a vysoko nad ním široká tyč na lanku. Niektoré stroje majú namiesto tyče dve samostatné rukoväte na kovových pákach.',
      },
      setup: {
        en: [
          'Set the thigh pads so they hold your legs down without squeezing.',
          'Stand up, grip the bar slightly wider than your shoulders and sit down with it.',
          'Pull the bar to your upper chest and lead with your elbows.',
          'Let it rise slowly until your arms are straight.',
        ],
        sk: [
          'Valce nastav tak, aby ti stehná držali pevne, ale netlačili.',
          'Postav sa, chyť tyč o niečo širšie, než máš ramená, a sadni si s ňou.',
          'Ťahaj tyč k hornej časti hrudníka a pohyb veď lakťami.',
          'Pomaly ju púšťaj hore, kým nemáš vystreté ruky.',
        ],
      },
      mistake: {
        en: 'Leaning far back and swinging the weight down. Go lighter, keep your chest up and pull the bar in front of your face, never behind your neck.',
        sk: 'Veľký záklon a sťahovanie švihom. Uber váhu, hrudník drž hore a tyč ťahaj vždy pred tvárou, nikdy nie za hlavu.',
      },
      firstMonth: true,
      exercise: 'lat-pulldown',
    },
    {
      slug: 'seated-row-machine',
      groups: ['back'],
      name: { en: 'Seated row machine', sk: 'Príťahy v sede na stroji' },
      alsoCalled: {
        en: ['machine row', 'chest-supported row machine'],
        sk: ['seated row', 'veslovanie v sede na stroji'],
      },
      muscles: { en: 'Middle back, lats, biceps', sk: 'Stred chrbta, široký sval chrbta, biceps' },
      spot: {
        en: 'A seat with an upright pad in front of your chest and two handles beyond it, at about chest height. You face the machine and nothing supports your back.',
        sk: 'Sedadlo, pred ním zvislá opierka na hrudník a za ňou dve rukoväte približne vo výške hrudníka. Sedíš tvárou k stroju a za chrbtom nemáš nič.',
      },
      setup: {
        en: [
          'Set the seat so the handles are level with your lower chest.',
          'Move the chest pad so your arms are straight when you hold the handles.',
          'Keep your chest on the pad and pull your elbows back.',
          'Return slowly until your arms are straight again.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli rukoväte v úrovni spodnej časti hrudníka.',
          'Opierku posuň tak, aby boli ruky pri uchopení rukovätí vystreté.',
          'Hrudník drž na opierke a ťahaj lakte dozadu.',
          'Pomaly sa vracaj, kým nie sú ruky opäť vystreté.',
        ],
      },
      mistake: {
        en: 'Coming off the pad to get the weight moving. If your chest lifts, go one plate lighter and pause for a second at the end of each pull.',
        sk: 'Hrudník sa odlepí od opierky, lebo váha je priveľká. Uber jednu platničku a na konci každého príťahu na sekundu zastav.',
      },
      firstMonth: true,
      exercise: 'machine-seated-row',
    },
    {
      slug: 'assisted-pull-up-dip-machine',
      groups: ['back', 'arms'],
      name: { en: 'Assisted pull-up and dip machine', sk: 'Zhyby a bradlá s dopomocou' },
      alsoCalled: {
        en: ['assisted pull-up machine', 'assisted dip machine', 'Gravitron'],
        sk: ['gravitron', 'stroj na zhyby', 'assisted pull-up'],
      },
      muscles: {
        en: 'Lats and biceps (pull-ups), chest and triceps (dips)',
        sk: 'Chrbát a biceps (zhyby), hrudník a triceps (bradlá)',
      },
      spot: {
        en: 'A tall frame with pull-up handles at the top, two parallel dip bars lower down and a padded platform that moves up and down. You kneel or stand on the platform.',
        sk: 'Vysoký rám s rukoväťami na zhyby hore, bradlami nižšie a polstrovanou plošinou, ktorá sa hýbe hore a dole. Na plošine kľačíš alebo stojíš.',
      },
      setup: {
        en: [
          'Choose the weight: a bigger number gives you more help.',
          'Climb the steps, hold the handles and get onto the platform one knee at a time.',
          'Pull until your chin reaches the handles, then lower to straight arms.',
          'Step off onto the steps and let the platform come up slowly.',
        ],
        sk: [
          'Nastav závažie: čím vyššie číslo, tým väčšia pomoc.',
          'Vystúp na schodíky, chyť sa rukovätí a kľakni si na plošinu, najprv jedným kolenom, potom druhým.',
          'Priťahuj sa, kým nemáš bradu pri rukovätiach, a spusti sa do vystretých rúk.',
          'Zostúp späť na schodíky a plošinu nechaj pomaly vyjsť hore.',
        ],
      },
      mistake: {
        en: 'Picking a light weight because you are new. Here the stack lifts part of your body, so a light weight makes it harder: start with more help and reduce it over time.',
        sk: 'Nastavíš si nízku váhu a čakáš, že to bude ľahšie. Závažie tu však nadľahčuje tvoje telo, preto začni s väčšou pomocou a postupne ju znižuj.',
      },
      firstMonth: true,
      exercise: 'assisted-pull-up',
    },
    {
      slug: 'low-row-machine',
      groups: ['back'],
      name: { en: 'Low row machine', sk: 'Príťahy k pásu na stroji' },
      alsoCalled: {
        en: ['iso-lateral low row', 'plate-loaded low row'],
        sk: ['low row'],
      },
      muscles: { en: 'Lats, middle back, biceps', sk: 'Široký sval chrbta, stred chrbta, biceps' },
      spot: {
        en: 'A seat with a chest pad and two long arms that hang from the top of the frame, with the handles low in front of you. Many have footrests and pegs for weight plates.',
        sk: 'Sedadlo s opierkou na hrudník a dve dlhé páky, ktoré visia z vrchu rámu, s rukoväťami nízko pred tebou. Často má aj opierky na nohy a tŕne na kotúče.',
      },
      setup: {
        en: [
          'Load the same plates on both sides.',
          'Set the seat so your chest rests comfortably on the pad.',
          'Brace your feet and take the handles with straight arms.',
          'Pull the handles to your waist with your elbows close to your body.',
        ],
        sk: [
          'Na obe strany nalož rovnaké kotúče.',
          'Sedadlo nastav tak, aby sa ti hrudník pohodlne opieral o opierku.',
          'Zapri sa nohami a chyť rukoväte s vystretými rukami.',
          'Rukoväte ťahaj k pásu a lakte drž pri tele.',
        ],
      },
      mistake: {
        en: 'Shrugging your shoulders towards your ears at the end of the pull. Keep them down and imagine putting your elbows into your back pockets.',
        sk: 'Dvíhanie ramien k ušiam na konci príťahu. Drž ich dole a predstav si, že si lakte dávaš do zadných vreciek.',
      },
      firstMonth: true,
      exercise: 'machine-low-row',
    },
    {
      slug: 'high-row-machine',
      groups: ['back'],
      name: { en: 'High row machine', sk: 'Príťahy zhora na stroji' },
      alsoCalled: {
        en: ['iso-lateral high row', 'plate-loaded high row'],
        sk: ['high row'],
      },
      muscles: { en: 'Lats, upper back, biceps', sk: 'Široký sval chrbta, horný chrbát, biceps' },
      spot: {
        en: 'Long arms reach out over the seat and the handles hang high in front of you. It resembles a lat pulldown with a chest pad, and you pull down and back at an angle.',
        sk: 'Nad sedadlom trčia dlhé páky a rukoväte visia vysoko pred tebou. Pripomína hornú kladku s opierkou na hrudník, ale ťaháš šikmo dole a dozadu.',
      },
      setup: {
        en: [
          'Load both sides equally.',
          'Set the seat so you reach the handles with almost straight arms.',
          'Put your thighs under the rollers and rest your chest on the pad.',
          'Pull your elbows down and back towards your ribs.',
        ],
        sk: [
          'Obe strany nalož rovnako.',
          'Sedadlo nastav tak, aby boli ruky pri uchopení rukovätí takmer vystreté.',
          'Stehná zapri pod valce a hrudník opri o opierku.',
          'Lakte ťahaj dole a dozadu smerom k rebrám.',
        ],
      },
      mistake: {
        en: 'Letting the handles fly back up so they yank your shoulders. Take two to three seconds on the way up and keep your chest on the pad.',
        sk: 'Rukoväte vyletia hore a trhnú ti ramenami. Cestou hore spomaľ na dve až tri sekundy a hrudník nechaj na opierke.',
      },
      firstMonth: true,
      exercise: 'machine-high-row',
    },
    {
      slug: 'chest-supported-t-bar-row-machine',
      groups: ['back'],
      name: { en: 'Chest-supported T-bar row', sk: 'Príťahy T-osi s oporou hrudníka' },
      alsoCalled: {
        en: ['T-bar row machine', 'incline T-bar row'],
        sk: ['T-bar row', 'T-osa'],
      },
      muscles: { en: 'Middle back, lats, biceps', sk: 'Stred chrbta, široký sval chrbta, biceps' },
      spot: {
        en: 'A sloping pad you lean on face down, a footplate at the lower end and handles under the pad. The weight plates go on a single post at the head end.',
        sk: 'Šikmá opierka, na ktorú sa oprieš hrudníkom, dole plošina na nohy a pod opierkou rukoväte. Kotúče sa nakladajú na jeden tŕň pred hlavou.',
      },
      setup: {
        en: [
          'Load the post, lighter at first than on a seated row.',
          'Stand on the footplate so the top of the pad supports your upper chest.',
          'Take the handles and start with straight arms.',
          'Pull your elbows back, pause briefly and lower slowly.',
        ],
        sk: [
          'Nalož kotúče na tŕň, na začiatok menej než pri príťahoch v sede.',
          'Postav sa na plošinu tak, aby ti vrch opierky podopieral hornú časť hrudníka.',
          'Chyť rukoväte a začni s vystretými rukami.',
          'Ťahaj lakte dozadu, krátko zastav a pomaly spúšťaj.',
        ],
      },
      mistake: {
        en: 'Lifting your chest off the pad and jerking the weight up. Keep your breastbone on the pad, and take a plate off if you cannot.',
        sk: 'Odlepenie hrudníka od opierky a trhanie váhy. Hrudnú kosť drž na opierke, a ak to nejde, jeden kotúč zlož.',
      },
      firstMonth: false,
      exercise: 'chest-supported-t-bar-row',
    },
    {
      slug: 'linear-row-machine',
      groups: ['back'],
      name: { en: 'Linear row machine', sk: 'Lineárne príťahy na stroji' },
      alsoCalled: { en: [], sk: ['linear row'] },
      muscles: { en: 'Middle back, lats, biceps', sk: 'Stred chrbta, široký sval chrbta, biceps' },
      spot: {
        en: 'Two slanted rails with a set of handles that slides along them on a carriage. In front there is a sloping footplate, and you sit leaning slightly forwards.',
        sk: 'Dve šikmé koľajnice, po ktorých sa na vozíku posúva tyč s rukoväťami. Vpredu je šikmá plošina na nohy a sedíš v miernom predklone.',
      },
      setup: {
        en: [
          'Load the same plates on both sides of the carriage.',
          'Sit down, brace both feet on the footplate and lean slightly forwards.',
          'Release the safety catch, if there is one, and start with straight arms.',
          'Pull the handles along the rails to your lower ribs.',
        ],
        sk: [
          'Na obe strany vozíka nalož rovnaké kotúče.',
          'Sadni si, nohy zapri do plošiny a mierne sa predkloň.',
          'Ak má stroj poistku, uvoľni ju a začni s vystretými rukami.',
          'Rukoväte ťahaj po koľajniciach k spodným rebrám.',
        ],
      },
      mistake: {
        en: 'Rocking your whole body back to start each rep. Hold the same lean from start to finish and use a weight that moves without a swing.',
        sk: 'Každé opakovanie začínaš záklonom celého trupu. Jeho sklon drž od začiatku do konca rovnaký a zober váhu, ktorú potiahneš bez švihu.',
      },
      firstMonth: false,
      exercise: 'machine-linear-row',
    },
    {
      slug: 'pullover-machine',
      groups: ['back'],
      name: { en: 'Pullover machine', sk: 'Pullover na stroji' },
      alsoCalled: {
        en: ['lat pullover machine', 'Nautilus pullover'],
        sk: ['stroj na pullover'],
      },
      muscles: { en: 'Lats, chest, triceps', sk: 'Široký sval chrbta, hrudník, triceps' },
      spot: {
        en: 'A seat with a tall backrest and a bar that swings in an arc from above your head down to your waist. Many have elbow pads and a foot pedal in front.',
        sk: 'Sedadlo s vysokým operadlom a tyč, ktorá ide oblúkom sponad hlavy až k pásu. Veľa strojov má aj opierky na lakte a pedál pred sedadlom.',
      },
      setup: {
        en: [
          'Set the seat so your shoulders are level with the pivot of the machine.',
          'Sit back and press the pedal, if there is one, to bring the bar closer.',
          'Put your elbows on the pads and hold the bar loosely.',
          'Press your elbows down in an arc to your waist, then return slowly.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli ramená v úrovni osi otáčania stroja.',
          'Opri sa, a ak má stroj pedál, stlač ho, aby sa tyč priblížila.',
          'Lakte daj na opierky a tyč drž len zľahka.',
          'Lakte tlač oblúkom dole k pásu a pomaly sa vracaj.',
        ],
      },
      mistake: {
        en: 'Letting the bar drag your arms so far back that your lower back arches. Stop the stretch earlier and stay close to the backrest.',
        sk: 'Tyč ti stiahne ruky priďaleko za hlavu a prehneš sa v krížoch. Zastav skôr a spodný chrbát drž pri operadle.',
      },
      firstMonth: false,
      exercise: 'machine-pullover',
    },
    {
      slug: 'back-extension-station-roman-chair',
      groups: ['back', 'glutes'],
      name: { en: 'Back extension bench', sk: 'Lavica na hyperextenzie' },
      alsoCalled: {
        en: ['Roman chair', 'hyperextension bench', '45-degree back extension'],
        sk: ['hyperextenzia', 'rímska stolička', 'rímska lavička'],
      },
      muscles: { en: 'Lower back, glutes, hamstrings', sk: 'Spodný chrbát, zadok, zadné stehná' },
      spot: {
        en: 'A slanted frame with no weights: two pads for the front of your hips and a footplate with rollers that hold your ankles. Your upper body hangs free in front.',
        sk: 'Šikmý rám bez závažia: dve opierky, o ktoré sa opieraš prednou stranou bokov, a plošina s valcami, ktoré ti držia členky. Trup máš vpredu voľne vo vzduchu.',
      },
      setup: {
        en: [
          'Set the pads just below your hip crease so you can bend freely.',
          'Put your feet on the plate with your ankles against the rollers.',
          'Cross your arms and lower your upper body with a straight back.',
          'Come up until your body forms one line.',
        ],
        sk: [
          'Opierky nastav tesne pod ohyb bedier, aby sa dalo voľne predkloniť.',
          'Chodidlá polož na plošinu a členky zapri o valce.',
          'Ruky prekríž na hrudníku a s rovným chrbtom sa predkloň.',
          'Dvíhaj sa, kým telo nie je v jednej línii.',
        ],
      },
      mistake: {
        en: 'Bending backwards at the top. Stop when your head, hips and heels are in line, and hold a plate to your chest only once your own body weight feels easy.',
        sk: 'Zakláňanie v hornej polohe. Zastav, keď sú hlava, boky a päty v jednej línii, a kotúč si k hrudníku pridaj až vtedy, keď ti vlastná váha nestačí.',
      },
      firstMonth: true,
      exercise: 'back-extension-hyperextension',
    },
    {
      slug: 'seated-back-extension-machine',
      groups: ['back'],
      name: { en: 'Seated back extension machine', sk: 'Stroj na spodný chrbát v sede' },
      alsoCalled: {
        en: ['lower back machine', 'lumbar extension machine'],
        sk: ['stroj na kríže', 'extenzia chrbta v sede'],
      },
      muscles: { en: 'Lower back', sk: 'Spodný chrbát' },
      spot: {
        en: 'A seat next to a weight stack, with a padded roller behind your upper back and supports for your feet. You push the roller backwards with your torso.',
        sk: 'Sedadlo vedľa závažia, za chrbtom polstrovaný valec vo výške lopatiek a vpredu opierky na nohy. Valec tlačíš trupom dozadu.',
      },
      setup: {
        en: [
          'Set the roller level with your shoulder blades.',
          'Sit right back and put your feet on the supports.',
          'Choose a light weight and start bent slightly forwards.',
          'Straighten up slowly until you sit tall, then return.',
        ],
        sk: [
          'Valec nastav do výšky lopatiek.',
          'Sadni si úplne dozadu a nohy polož na opierky.',
          'Zvoľ ľahkú váhu a začni v miernom predklone.',
          'Pomaly sa vystri do vzpriameného sedu a vráť sa späť.',
        ],
      },
      mistake: {
        en: 'Leaning far back at the end or throwing yourself against the roller. Stop when you sit upright and move slowly in both directions.',
        sk: 'Veľký záklon na konci alebo prudké narážanie do valca. Skonči vo vzpriamenom sede a hýb sa pomaly oboma smermi.',
      },
      firstMonth: true,
      exercise: 'seated-machine-back-extension',
    },
  ],
} satisfies MachinePartGuide
