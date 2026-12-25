import type { MachinePartGuide } from './types.ts'

export const cardio = {
  page: {
    part: 'cardio',
    label: { en: 'Cardio machines', sk: 'Kardio stroje' },
    seoTitle: {
      en: 'Cardio machines at the gym: names and pictures | LIFTAG',
      sk: 'Kardio stroje vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Cardio machines at the gym with photos: treadmill, elliptical, bike, rower, stair climber and more. Their names, setup and the easiest to start on.',
      sk: 'Kardio stroje vo fitku s fotkami: bežecký pás, orbitrek, bicykel, veslo, schody a ďalšie. Ako sa volajú, ako si ich nastaviť a čím začať.',
    },
    h1: {
      en: 'Cardio machines at the gym: names, pictures and how to use them',
      sk: 'Kardio stroje vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The main cardio machines are the treadmill, elliptical (cross trainer), stationary bike, rowing machine, stair climber, air bike and SkiErg. If you are new, start with the treadmill, the bike or the elliptical, because you can go slowly and need almost no technique. Keep a pace at which you can still speak in full sentences.',
      sk: 'Základné kardio stroje sú bežecký pás, eliptický trenažér (orbitrek), stacionárny bicykel, veslársky trenažér, schody (stairmaster), air bike a SkiErg. Ak začínaš, choď na pás, bicykel alebo eliptický trenažér, lebo na nich môžeš ísť pomaly a netreba takmer žiadnu techniku. Drž tempo, pri ktorom ešte dokážeš hovoriť celými vetami.',
    },
    intro: {
      en: 'Adults are advised to get 150–300 minutes of moderate activity a week (WHO, 2020), and time on any of these machines counts. They differ in how much of your body works and in impact. On a treadmill you land on your feet, on the elliptical your feet never leave the pedals, and on a bike the saddle carries your weight. The rower, air bike and SkiErg also use your arms.',
      sk: 'Dospelým sa odporúča 150–300 minút stredne náročného pohybu týždenne (WHO, 2020) a počíta sa doň čas na každom z týchto strojov. Líšia sa tým, koľko svalov zapoja a koľko je pri nich nárazov. Na páse dopadáš na nohy, na eliptickom trenažéri chodidlá neopustia pedále a na bicykli tvoju váhu nesie sedlo. Veslo, air bike a SkiErg zapoja aj ruky.',
    },
    starter: {
      title: { en: 'A first cardio session: three machines, one try each', sk: 'Prvé kardio: vyskúšaj tri stroje za sebou' },
      lead: {
        en: 'It takes 24–30 minutes in total. Stay at a pace where you can talk, and treat the first two minutes on each machine as a warm-up. Next time, stay on the one you liked best and add a few minutes when it feels easy. If you have a heart, metabolic or kidney condition, get chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Celé to trvá 24–30 minút. Drž tempo, pri ktorom sa dá rozprávať, a prvé dve minúty na každom stroji ber ako rozcvičku. Nabudúce ostaň na tom, ktorý ti sadol najviac, a keď ti to pôjde ľahko, pridaj pár minút. Pri ochorení srdca, obličiek alebo metabolizmu, pri bolesti na hrudi či závratoch, v tehotenstve a po zranení alebo operácii sa najprv poraď s lekárom.',
      },
      items: [
        { exercise: 'treadmill-running-incline-walking', sets: 1, reps: [8, 10], unit: 'minutes' },
        { exercise: 'stationary-bike-cycling', sets: 1, reps: [8, 10], unit: 'minutes' },
        { exercise: 'elliptical-trainer', sets: 1, reps: [8, 10], unit: 'minutes' },
      ],
    },
    faqs: {
      en: [
        {
          question: 'What is the stair machine at the gym called?',
          answer: 'It is a stair climber or stepmill. Most people call it a Stairmaster, which is a brand name. A stepper is a different machine: it has two pedals that go up and down and no moving staircase.',
        },
        {
          question: 'Is an elliptical the same as a cross trainer?',
          answer: 'Yes, they are two names for the same machine, and cross trainer is the common one in the UK. Your feet stay on two pedals that move in an oval, and most models have handles that move with them. That makes it lower impact than running on a treadmill.',
        },
        {
          question: 'How long should a beginner do cardio at the gym?',
          answer: 'Start with a length you can finish while still able to talk, even if that is 10 minutes, and add a few minutes at a time. The long-term target for adults is 150–300 minutes of moderate activity a week (WHO, 2020), and brisk walking outside counts too. As a warm-up before weights, 5–10 easy minutes are enough.',
        },
        {
          question: 'Which cardio machine is best for weight loss?',
          answer: 'No machine is clearly best, so choose the one you will use several times a week. How hard and how long you go matters more than the type, and your weight also depends on what you eat. Keep some strength training in the week as well: on its own it lowered body fat by about 1.5 percentage points on average in a 2022 review (Wewege and colleagues).',
        },
        {
          question: 'Should I do cardio before or after weights?',
          answer: 'If getting stronger is your main goal, do 5–10 easy minutes before weights and keep longer cardio for afterwards or for another day. That way your legs are fresh for the lifting. If you are training for a run or a ride, do the cardio first.',
        },
      ],
      sk: [
        {
          question: 'Ako sa volajú schody vo fitku?',
          answer: 'Je to schodový trenažér, ale skoro každý mu hovorí stairmaster alebo jednoducho schody. Stairmaster je pôvodne názov značky. Steper je iný stroj: má dva pedále, ktoré idú hore a dole, a žiadne pohyblivé schody.',
        },
        {
          question: 'Je orbitrek to isté ako eliptický trenažér?',
          answer: 'Áno, sú to dva názvy pre ten istý stroj, niekde uvidíš aj označenie crosstrainer. Chodidlá máš stále na dvoch pedáloch, ktoré opisujú ovál, a väčšina modelov má aj pohyblivé rukoväte. Nárazy sú preto menšie než pri behu na páse.',
        },
        {
          question: 'Ako dlho má začiatočník robiť kardio vo fitku?',
          answer: 'Začni časom, ktorý zvládneš tak, že sa pri ňom ešte dá rozprávať, pokojne aj 10 minút, a postupne pridávaj po pár minútach. Dlhodobý cieľ pre dospelých je 150–300 minút stredne náročného pohybu týždenne (WHO, 2020) a ráta sa aj rýchla chôdza vonku. Na zahriatie pred posilňovaním stačí 5–10 ľahkých minút.',
        },
        {
          question: 'Ktorý kardio stroj je najlepší na chudnutie?',
          answer: 'Žiadny stroj nie je jednoznačne najlepší, preto si vyber ten, na ktorý budeš chodiť viackrát do týždňa. Viac než na type stroja záleží na tom, ako dlho a s akou námahou cvičíš, a váha závisí aj od jedla. Nechaj si v týždni aj posilňovanie: samo osebe znížilo podiel telesného tuku v priemere asi o 1,5 percentuálneho bodu (prehľad z roku 2022, Wewege a kol.).',
        },
        {
          question: 'Kardio pred posilňovaním, alebo po ňom?',
          answer: 'Ak chceš hlavne zosilnieť, pred posilňovaním daj 5–10 ľahkých minút a dlhšie kardio si nechaj na koniec alebo na iný deň. Na cviky tak pôjdeš s oddýchnutými nohami. Ak sa pripravuješ na beh alebo bicykel, začni kardiom.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'treadmill',
      groups: ['cardio'],
      name: { en: 'Treadmill', sk: 'Bežecký pás' },
      alsoCalled: {
        en: ['running machine'],
        sk: ['bežiaci pás'],
      },
      muscles: { en: 'Thighs, calves, glutes', sk: 'Stehná, lýtka, zadok' },
      spot: {
        en: 'A flat moving belt with a narrow rail on each side, and handrails and a screen at the front. You set the speed and incline with buttons.',
        sk: 'Rovný pohyblivý pás s úzkou lištou po oboch stranách, vpredu sú madlá a displej. Rýchlosť a sklon nastavuješ tlačidlami.',
      },
      setup: {
        en: [
          'Stand on the side rails while the belt is still.',
          'Clip the safety key to your clothes.',
          'Start the belt at a slow walk, then step on.',
          'Raise the incline first and the speed second, one step at a time.',
        ],
        sk: [
          'Postav sa na bočné lišty, kým pás stojí.',
          'Bezpečnostný kľúč si pripni na oblečenie.',
          'Pás spusti na pomalú chôdzu a až potom naň stúp.',
          'Najprv pridávaj sklon, potom rýchlosť, vždy len o stupeň.',
        ],
      },
      mistake: {
        en: 'Hanging on to the rails because the belt is too fast or too steep. Slow it down until you can let go and swing your arms.',
        sk: 'Visíš na madlách, lebo je pás prirýchly alebo pristrmý. Spomaľ ho, kým sa nedokážeš pustiť a voľne hýbať rukami.',
      },
      firstMonth: true,
      exercise: 'treadmill-running-incline-walking',
    },
    {
      slug: 'elliptical-machine',
      groups: ['cardio'],
      name: { en: 'Elliptical', sk: 'Eliptický trenažér' },
      alsoCalled: {
        en: ['cross trainer', 'elliptical trainer'],
        sk: ['orbitrek', 'crosstrainer'],
      },
      muscles: { en: 'Thighs, glutes, arms a little', sk: 'Stehná, zadok, trochu aj ruky' },
      spot: {
        en: 'Two long foot pedals and two tall handles that swing with them. Your feet stay on the pedals and move in a stretched oval, as if you were skiing on the spot.',
        sk: 'Dva dlhé pedále a dve vysoké rukoväte, ktoré sa hýbu spolu s nimi. Chodidlá ostávajú na pedáloch a opisujú pretiahnutý ovál, ako pri bežkovaní na mieste.',
      },
      setup: {
        en: [
          'Hold the fixed handles and step onto the lower pedal first.',
          'Start moving slowly, then take hold of the moving handles.',
          'Stand tall and keep your whole foot on the pedal.',
          'Add resistance until your legs have to work at a steady rhythm.',
        ],
        sk: [
          'Chyť sa pevných madiel a stúp najprv na nižší pedál.',
          'Pomaly sa rozhýb a až potom chyť pohyblivé rukoväte.',
          'Stoj vzpriamene a na pedáloch nechaj celé chodidlá.',
          'Pridávaj odpor, kým pri rovnomernom tempe necítiš, že nohy pracujú.',
        ],
      },
      mistake: {
        en: 'Leaning on the handles and bouncing on your toes. Stand upright, hold on lightly and raise the resistance by one level.',
        sk: 'Opieraš sa o rukoväte a pružíš na špičkách. Vystri sa, drž sa len zľahka a zvýš odpor o jeden stupeň.',
      },
      firstMonth: true,
      exercise: 'elliptical-trainer',
    },
    {
      slug: 'stationary-bike',
      groups: ['cardio'],
      name: { en: 'Stationary bike', sk: 'Stacionárny bicykel (rotoped)' },
      alsoCalled: {
        en: ['exercise bike', 'spin bike', 'indoor bike'],
        sk: ['spinningový bicykel', 'cyklotrenažér'],
      },
      muscles: { en: 'Thighs, calves, glutes', sk: 'Stehná, lýtka, zadok' },
      spot: {
        en: 'A bike that stands still, with a saddle, pedals, a handlebar and a flywheel instead of wheels. The recumbent version has a wide seat with a backrest and the pedals in front of you.',
        sk: 'Bicykel, ktorý stojí na mieste: sedlo, pedále, riadidlá a namiesto kolies zotrvačník. Ležatá verzia má široké sedadlo s operadlom a pedále pred tebou.',
      },
      setup: {
        en: [
          'Stand beside it and set the saddle level with your hip.',
          'Sit down and check that your knee stays slightly bent at the bottom.',
          'Set the handlebar so you reach it without rounding your back.',
          'Start with light resistance and add more after a few minutes.',
        ],
        sk: [
          'Postav sa vedľa neho a sedlo nastav do výšky bokov.',
          'Sadni si a skontroluj, či je koleno dole ešte mierne pokrčené.',
          'Riadidlá nastav tak, aby sa na ne dalo dosiahnuť bez hrbenia.',
          'Začni s ľahkým odporom a po pár minútach pridaj.',
        ],
      },
      mistake: {
        en: 'A saddle that is too low, so your knees come up high on every turn. Raise it until your leg is almost straight at the bottom.',
        sk: 'Sedlo máš prinízko a kolená ti pri každom šliapnutí idú vysoko. Zdvihni ho, kým nie je noha dole takmer vystretá.',
      },
      firstMonth: true,
      exercise: 'stationary-bike-cycling',
    },
    {
      slug: 'rowing-machine-ergometer',
      groups: ['cardio'],
      name: { en: 'Rowing machine', sk: 'Veslársky trenažér' },
      alsoCalled: {
        en: ['rower', 'ergometer', 'erg'],
        sk: ['veslo', 'veslovací trenažér', 'ergometer'],
      },
      muscles: { en: 'Thighs, back, glutes, arms', sk: 'Stehná, chrbát, zadok, ruky' },
      spot: {
        en: 'A long, low rail with a sliding seat, straps for your feet and a handle on a chain or cord. Many models have a round fan at the front.',
        sk: 'Dlhá nízka koľajnica s posuvným sedadlom, popruhy na nohy a rukoväť na reťazi alebo lanku. Veľa modelov má vpredu okrúhly ventilátor.',
      },
      setup: {
        en: [
          'Tighten the straps across the widest part of your shoes.',
          'If there is a lever on the fan, set it low to middle.',
          'Push with your legs, lean back slightly, then pull to your lower ribs.',
          'Go back in reverse order: arms, body, knees.',
        ],
        sk: [
          'Popruhy utiahni cez najširšiu časť topánok.',
          'Ak je na ventilátore páčka, nastav ju na nízky až stredný stupeň.',
          'Zatlač nohami, mierne sa zakloň a pritiahni rukoväť k spodným rebrám.',
          'Vracaj sa v opačnom poradí: ruky, trup, kolená.',
        ],
      },
      mistake: {
        en: 'Pulling with your arms first. Start every stroke with your legs and keep your arms straight until the legs are nearly done.',
        sk: 'Ako prvé ťaháš rukami. Každý záber začni nohami a ruky nechaj vystreté, kým nie sú nohy takmer vystreté.',
      },
      firstMonth: true,
      exercise: 'rowing-machine-cardio',
    },
    {
      slug: 'stairmaster-stair-climber',
      groups: ['cardio'],
      name: { en: 'Stair climber', sk: 'Schody (stairmaster)' },
      alsoCalled: {
        en: ['Stairmaster', 'stepmill', 'stair machine'],
        sk: ['nekonečné schody', 'schodový trenažér'],
      },
      muscles: { en: 'Glutes, thighs, calves', sk: 'Zadok, stehná, lýtka' },
      spot: {
        en: 'A short staircase that keeps rolling down towards you like an escalator, with handrails on both sides and a screen at the top.',
        sk: 'Krátke schodisko, ktoré sa pod tebou stále posúva dole ako eskalátor. Po stranách má madlá a hore displej.',
      },
      setup: {
        en: [
          'Hold the rails and step on while the stairs are still.',
          'Choose the slowest level and find the rhythm first.',
          'Put most of your foot on each step and stand tall.',
          'Stop the stairs completely before you step off.',
        ],
        sk: [
          'Chyť sa madiel a nastúp, kým schody stoja.',
          'Zvoľ najpomalší stupeň a najprv si zvykni na rytmus.',
          'Na každý schod polož väčšinu chodidla a stoj vzpriamene.',
          'Zostúp až vtedy, keď schody úplne zastavia.',
        ],
      },
      mistake: {
        en: 'Resting your weight on the rails. Lower the level until you can climb with only your fingertips on them.',
        sk: 'Celou váhou sa opieraš o madlá. Zníž stupeň, kým nedokážeš stúpať a dotýkať sa ich len končekmi prstov.',
      },
      firstMonth: false,
      exercise: 'stair-climber-cardio',
    },
    {
      slug: 'air-bike-assault-bike',
      groups: ['cardio'],
      name: { en: 'Air bike', sk: 'Air bike' },
      alsoCalled: {
        en: ['assault bike', 'fan bike'],
        sk: ['assault bike', 'airbike'],
      },
      muscles: { en: 'Thighs, shoulders, back, arms', sk: 'Stehná, ramená, chrbát, ruky' },
      spot: {
        en: 'An exercise bike with a large caged fan at the front and two long handles that move back and forth with the pedals.',
        sk: 'Bicykel s veľkým ventilátorom v kryte vpredu a dvoma dlhými rukoväťami, ktoré sa hýbu dopredu a dozadu spolu s pedálmi.',
      },
      setup: {
        en: [
          'Set the saddle so your knee is slightly bent at the bottom.',
          'Sit upright and hold both moving handles.',
          'Start slowly, pushing and pulling in time with the pedals.',
          'Pedal faster when you want more resistance.',
        ],
        sk: [
          'Sedlo nastav tak, aby bolo koleno dole mierne pokrčené.',
          'Seď vzpriamene a chyť sa oboch pohyblivých rukovätí.',
          'Začni pomaly a tlač aj ťahaj rukami v rytme pedálov.',
          'Ak chceš väčší odpor, šliap rýchlejšie.',
        ],
      },
      mistake: {
        en: 'Sprinting from the first second and running out of breath. Ride easily for a few minutes, then try short, faster efforts with rest between them.',
        sk: 'Od prvej sekundy šprintuješ a hneď ti dôjde dych. Pár minút šliap zľahka a až potom skús krátke rýchle úseky s oddychom medzi nimi.',
      },
      firstMonth: false,
      exercise: 'air-bike-sprint',
    },
    {
      slug: 'skierg-machine',
      groups: ['cardio'],
      name: { en: 'Ski machine (SkiErg)', sk: 'Lyžiarsky trenažér (SkiErg)' },
      alsoCalled: {
        en: ['ski erg', 'ski ergometer'],
        sk: ['ski erg', 'bežkársky trenažér'],
      },
      muscles: { en: 'Back, shoulders, triceps, abs', sk: 'Chrbát, ramená, triceps, brucho' },
      spot: {
        en: 'A tall upright column with two short handles on cords at the top and a round fan near the floor. You stand and pull both handles down.',
        sk: 'Vysoký stĺp, na ktorom hore visia na lankách dve krátke rukoväte a dole pri zemi je okrúhly ventilátor. Stojíš a obe rukoväte ťaháš dole.',
      },
      setup: {
        en: [
          'Stand facing the machine with your feet about hip-width apart.',
          'Take the handles with bent arms and hands above eye level.',
          'Pull down past your thighs while you bend at the hips and knees.',
          'Stand up tall again as the handles rise.',
        ],
        sk: [
          'Postav sa čelom k stroju, chodidlá približne na šírku bokov.',
          'Chyť rukoväte, ruky maj pokrčené a dlane nad úrovňou očí.',
          'Ťahaj dole popri stehnách a zároveň sa ohni v bedrách a kolenách.',
          'Keď idú rukoväte hore, znova sa vystri.',
        ],
      },
      mistake: {
        en: 'Pulling only with your arms. Tighten your stomach and fold at the hips, so your body weight helps with every pull.',
        sk: 'Ťaháš len rukami. Spevni brucho a ohni sa v bedrách, aby pri každom zábere pomáhala váha tela.',
      },
      firstMonth: false,
      exercise: 'skierg-cardio',
    },
    {
      slug: 'self-powered-resistance-treadmill',
      groups: ['cardio'],
      name: { en: 'Curved treadmill (no motor)', sk: 'Bezmotorový bežecký pás' },
      alsoCalled: {
        en: ['manual treadmill', 'non-motorised treadmill', 'self-powered treadmill'],
        sk: ['zakrivený bežecký pás', 'mechanický bežecký pás'],
      },
      muscles: { en: 'Thighs, calves, glutes', sk: 'Stehná, lýtka, zadok' },
      spot: {
        en: 'A treadmill with a slatted belt that is usually curved like a shallow bowl, and no buttons for speed. The belt moves only when your feet push it.',
        sk: 'Pás z priečnych lamiel, zvyčajne prehnutý ako plytká miska, bez tlačidiel na rýchlosť. Hýbe sa len vtedy, keď ho poháňaš nohami.',
      },
      setup: {
        en: [
          'Hold the rails and step onto the middle of the belt.',
          'Take short, slow steps until the belt rolls smoothly.',
          'Step further forward to speed up and drift back to slow down.',
          'Hold the rails again and wait for the belt to stop before stepping off.',
        ],
        sk: [
          'Chyť sa madiel a postav sa do stredu pásu.',
          'Rob krátke a pomalé kroky, kým sa pás nerozbehne plynulo.',
          'Zrýchliš krokom viac dopredu, spomalíš posunom dozadu.',
          'Pred zostúpením sa chyť madiel a počkaj, kým pás zastaví.',
        ],
      },
      mistake: {
        en: 'Starting too fast and losing control of the belt. Walk for the first few minutes and let go of the rails only when the rhythm is steady.',
        sk: 'Začneš prirýchlo a pás ti utečie. Prvé minúty len kráčaj a madiel sa pusti, až keď máš ustálený rytmus.',
      },
      firstMonth: false,
      exercise: 'self-powered-treadmill-walking-running',
    },
  ],
} satisfies MachinePartGuide
