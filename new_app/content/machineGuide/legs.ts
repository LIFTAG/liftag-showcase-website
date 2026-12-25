import type { MachinePartGuide } from './types.ts'

export const legs = {
  page: {
    part: 'legs',
    label: { en: 'Leg machines', sk: 'Stroje na nohy' },
    seoTitle: {
      en: 'Leg machines at the gym: names and pictures | LIFTAG',
      sk: 'Stroje na nohy vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Leg machines at the gym with photos: what each one is called, which muscles it trains, how to set it up and which one to start with.',
      sk: 'Stroje na nohy vo fitku s fotkami: ako sa ktorý volá, ktoré svaly precvičuje, ako si ho nastaviť a na ktorom začať cvičiť.',
    },
    h1: {
      en: 'Leg machines at the gym: names, pictures and how to use them',
      sk: 'Stroje na nohy vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The main leg machines are the leg press (front thighs and glutes), leg extension (front thighs), leg curl (back thighs), hip adductor (inner thighs), hack squat and calf raise. In your first month, start with the leg press, the seated leg curl and one calf machine. Those three train the front and back of your thighs, your glutes and your calves.',
      sk: 'Základné stroje na nohy sú leg press (predné stehná a zadok), predkopávanie (predné stehná), zakopávanie (zadné stehná), adduktor (vnútorné stehná), hacken drep a stroj na lýtka. Prvý mesiac ti stačí leg press, zakopávanie v sede a jeden stroj na lýtka. Spolu precvičia predné aj zadné stehná, zadok a lýtka.',
    },
    intro: {
      en: 'Find the photo that looks like the machine in front of you, then follow the setup steps. Colours and shapes differ between brands, so compare the seat, the pads and the direction you push. Most leg machines do one of three things: you push with the whole leg, you bend or straighten your knees, or you rise onto your toes.',
      sk: 'Nájdi fotku, ktorá sa podobá na stroj pred tebou, a nastav si ho podľa krokov pod ňou. Farby a tvary sa podľa značky líšia, preto porovnávaj sedadlo, opierky a smer, ktorým sa tlačí. Väčšina strojov na nohy robí jednu z troch vecí: tlačíš nohami, ohýbaš alebo vystieraš kolená, alebo sa dvíhaš na špičky.',
    },
    starter: {
      title: { en: 'A first leg session on machines', sk: 'Prvý tréning nôh na strojoch' },
      lead: {
        en: 'Do it twice a week with at least one rest day between. Warm up with 5–10 minutes of easy cardio and one lighter set, rest 60–120 seconds between sets and stop each set with 2–3 reps left. Write the weight and reps down, on paper or in LIFTAG. If you have a heart, metabolic or kidney condition, get chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Cvič ho dvakrát do týždňa a medzi tréningami si nechaj aspoň deň voľna. Na začiatok daj 5–10 minút ľahkého kardia a jednu ľahšiu sériu, medzi sériami oddychuj 60–120 sekúnd a každú sériu ukonči, keď máš v zásobe ešte 2–3 opakovania. Váhu a opakovania si zapíš na papier alebo do LIFTAGu. Pri ochorení srdca, obličiek alebo metabolizmu, pri bolesti na hrudi či závratoch, v tehotenstve a po zranení alebo operácii sa najprv poraď s lekárom.',
      },
      items: [
        { exercise: 'seated-leg-press', sets: 3, reps: [8, 12] },
        { exercise: 'machine-seated-leg-curl', sets: 3, reps: [8, 12] },
        { exercise: 'machine-leg-extension', sets: 2, reps: [8, 12] },
        { exercise: 'seated-machine-hip-adduction', sets: 2, reps: [8, 12] },
        { exercise: 'machine-standing-calf-raise', sets: 2, reps: [8, 12] },
      ],
    },
    faqs: {
      en: [
        {
          question: 'What is the machine called that you push with your legs?',
          answer: 'It is the leg press. There are two common kinds: a sled on angled rails that you load with weight plates, and a seated version with a weight stack and a pin. If you stand with pads on your shoulders and your back against a sliding board, that is the hack squat.',
        },
        {
          question: 'What are the inner and outer thigh machines called?',
          answer: 'The inner thigh machine is the hip adductor: you squeeze your legs together. The outer thigh machine is the hip abductor: you push your legs apart. An easy way to remember it is that the adductor adds your legs together. In some gyms it is one machine with pads that turn around.',
        },
        {
          question: 'Which leg machine should a beginner start with?',
          answer: 'Start with the seated leg press. Your back is supported, the weight changes with one pin, and one movement trains your front thighs and glutes. Do 2–3 sets of 8–12 reps, then add the seated leg curl for the back of your thighs.',
        },
        {
          question: 'Is the leg press enough for legs?',
          answer: 'It covers the front thighs and glutes well, but the back thighs and calves get much less work. Add a leg curl and a calf raise and you have the whole leg. If time is very short, a 2021 review by Iversen and colleagues found that about 4 weekly sets per muscle, with a leg press or squat as the leg exercise, is a workable minimum.',
        },
        {
          question: 'What is the difference between leg extension and leg curl?',
          answer: 'On the leg extension the roller lies on your shins and you straighten your knees, which trains the front thighs. On the leg curl the roller sits behind your lower legs and you bend your knees, which trains the back thighs. The seats look alike, so check the label and where the roller goes before you sit down.',
        },
      ],
      sk: [
        {
          question: 'Ako sa volá stroj, na ktorom sa tlačí nohami?',
          answer: 'Volá sa leg press. Bežné sú dva typy: šikmý, na ktorý nakladáš kotúče, a leg press v sede, kde váhu nastavíš kolíkom. Ak na stroji stojíš, na ramenách máš opierky a chrbtom sa opieraš o dosku, ktorá sa posúva s tebou, je to hacken drep.',
        },
        {
          question: 'Ako sa volajú stroje na vnútorné a vonkajšie stehná?',
          answer: 'Stroj na vnútorné stehná je adduktor, nohy na ňom stláčaš k sebe. Stroj na vonkajšie stehná je abduktor, nohy na ňom tlačíš od seba. Pomôcka: adduktor priťahuje, abduktor odťahuje. V niektorých fitkách je to jeden stroj s otočnými opierkami.',
        },
        {
          question: 'Ktorý stroj na nohy je najlepší pre začiatočníka?',
          answer: 'Začni na leg presse v sede. Chrbát máš opretý, váhu zmeníš jedným kolíkom a jeden pohyb precvičí predné stehná aj zadok. Daj 2–3 série po 8–12 opakovaní a potom pridaj zakopávanie v sede na zadné stehná.',
        },
        {
          question: 'Stačí na nohy iba leg press?',
          answer: 'Predné stehná a zadok precvičí dobre, zadné stehná a lýtka však oveľa menej. Pridaj zakopávanie a výpony a máš pokryté celé nohy. Ak máš naozaj málo času, podľa prehľadu z roku 2021 (Iversen a kol.) sú rozumným minimom asi 4 série na každý sval týždenne, pričom na nohy je základom leg press alebo drep.',
        },
        {
          question: 'Aký je rozdiel medzi predkopávaním a zakopávaním?',
          answer: 'Pri predkopávaní máš valec na holeniach a kolená vystieraš, pracujú predné stehná. Pri zakopávaní je valec za lýtkami a kolená ohýbaš, pracujú zadné stehná. Sedadlá sa podobajú, preto si pred cvičením pozri štítok a to, kam patrí valec.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'leg-press-machine',
      groups: ['legs', 'glutes'],
      name: { en: 'Leg press', sk: 'Leg press' },
      alsoCalled: {
        en: ['45-degree leg press', 'incline leg press', 'sled leg press'],
        sk: ['šikmý leg press', 'legpress', 'tlaky nohami'],
      },
      muscles: { en: 'Front thighs, glutes', sk: 'Predné stehná, zadok' },
      spot: {
        en: 'A low, reclined seat with a big footplate above it that slides on angled rails. Weight plates go on both sides of the footplate.',
        sk: 'Nízke zaklonené sedadlo a nad ním veľká platforma, ktorá sa posúva po šikmých koľajniciach. Po stranách platformy sa nakladajú kotúče.',
      },
      setup: {
        en: [
          'Load the same weight on both sides, or start with the empty sled.',
          'Sit with your hips and lower back flat against the pads.',
          'Place your feet hip-width apart in the middle of the platform.',
          'Push the platform up and turn out the safety handles before you lower it. Lock them again after the last rep.',
        ],
        sk: [
          'Na obe strany nalož rovnakú váhu alebo začni s prázdnym strojom.',
          'Sadni si tak, aby zadok aj spodný chrbát pevne priliehali k opierkam.',
          'Chodidlá polož na šírku bokov do stredu platformy.',
          'Platformu vytlač hore, odisti poistky a až potom ju spúšťaj. Po poslednom opakovaní ju znova zaisti.',
        ],
      },
      mistake: {
        en: 'Going so deep that your hips curl off the seat. Stop a little higher, where your whole lower back still touches the pad.',
        sk: 'Spúšťaš tak hlboko, že sa ti zadok odlepí od sedadla. Zastav o kúsok vyššie, kým sa celý spodný chrbát ešte dotýka opierky.',
      },
      firstMonth: true,
      exercise: 'standard-leg-press',
    },
    {
      slug: 'seated-leg-press-machine',
      groups: ['legs', 'glutes'],
      name: { en: 'Seated leg press', sk: 'Leg press v sede' },
      alsoCalled: {
        en: ['horizontal leg press', 'pin-loaded leg press'],
        sk: ['horizontálny leg press', 'vodorovný leg press'],
      },
      muscles: { en: 'Front thighs, glutes', sk: 'Predné stehná, zadok' },
      spot: {
        en: 'A seat with a backrest facing a large footplate, next to a weight stack with a pin. When you push, either the seat or the footplate slides.',
        sk: 'Sedadlo s operadlom oproti veľkej platforme, hneď vedľa závažia s kolíkom. Keď zatlačíš, posúva sa buď sedadlo, alebo platforma.',
      },
      setup: {
        en: [
          'Put the pin at a light weight.',
          'Move the seat until your knees are bent to about 90 degrees.',
          'Place both feet flat on the plate, hip-width apart.',
          'Push until your legs are almost straight, then come back slowly.',
        ],
        sk: [
          'Kolík zasuň na ľahkú váhu.',
          'Sedadlo posuň tak, aby kolená zvierali približne pravý uhol.',
          'Obe chodidlá polož celou plochou na platformu, na šírku bokov.',
          'Tlač, kým nie sú nohy takmer vystreté, a pomaly sa vráť.',
        ],
      },
      mistake: {
        en: 'Snapping the knees straight at the end of each push. Stop just before they lock and turn around smoothly.',
        sk: 'Na konci každého zatlačenia prudko prepneš kolená. Zastav tesne pred úplným vystretím a plynulo sa vráť.',
      },
      firstMonth: true,
      exercise: 'seated-leg-press',
    },
    {
      slug: 'leg-extension-machine',
      groups: ['legs'],
      name: { en: 'Leg extension', sk: 'Predkopávanie' },
      alsoCalled: {
        en: ['quad extension machine', 'knee extension machine'],
        sk: ['stroj na predné stehná', 'leg extension'],
      },
      muscles: { en: 'Front thighs', sk: 'Predné stehná' },
      spot: {
        en: 'A seat with a backrest and a padded roller low in front of it. The roller rests on your shins and you lift it by straightening your knees.',
        sk: 'Sedadlo s operadlom a nízko pred ním vypolstrovaný valec. Valec sa opiera spredu o holene a dvíhaš ho vystieraním kolien.',
      },
      setup: {
        en: [
          'Set the backrest so your knees line up with the machine’s pivot.',
          'Set the roller on your lower shins, just above your ankles.',
          'Hold the handles and keep your hips on the seat.',
          'Straighten your knees, pause for a second, then lower slowly.',
        ],
        sk: [
          'Operadlo nastav tak, aby boli kolená v osi otáčania stroja.',
          'Valec nastav na spodnú časť holení, tesne nad členky.',
          'Chyť sa rukovätí a zadok nechaj na sedadle.',
          'Vystri kolená, na sekundu zastav a pomaly spúšťaj.',
        ],
      },
      mistake: {
        en: 'Kicking the weight up and letting it drop. Pick a weight you can hold still at the top for a second.',
        sk: 'Váhu vykopneš hore a necháš ju spadnúť. Zvoľ si takú, ktorú hore na sekundu udržíš bez pohybu.',
      },
      firstMonth: true,
      exercise: 'machine-leg-extension',
    },
    {
      slug: 'seated-leg-curl-machine',
      groups: ['legs'],
      name: { en: 'Seated leg curl', sk: 'Zakopávanie v sede' },
      alsoCalled: {
        en: ['hamstring curl machine', 'seated hamstring curl'],
        sk: ['stroj na zadné stehná', 'leg curl v sede'],
      },
      muscles: { en: 'Back thighs (hamstrings)', sk: 'Zadné stehná (hamstringy)' },
      spot: {
        en: 'Easy to confuse with the leg extension, because the seat looks the same. Here the roller goes behind your lower legs, and many versions have a second pad that holds your thighs down.',
        sk: 'Ľahko sa pomýli s predkopávaním, lebo sedadlo vyzerá rovnako. Tu však valec patrí za lýtka a veľa strojov má aj druhú opierku, ktorá drží stehná dole.',
      },
      setup: {
        en: [
          'Set the backrest so your knees line up with the machine’s pivot.',
          'Rest your lower legs on the roller, just above the heels.',
          'If there is a thigh pad, lower it until it holds your legs snugly.',
          'Pull your heels down and back, then let them rise slowly.',
        ],
        sk: [
          'Operadlo nastav tak, aby boli kolená v osi otáčania stroja.',
          'Nohy polož na valec tak, aby bol tesne nad pätami.',
          'Ak má stroj opierku na stehná, spusti ju tak, aby nohy pevne držala.',
          'Päty ťahaj dole a dozadu, potom ich pomaly púšťaj hore.',
        ],
      },
      mistake: {
        en: 'Letting your hips slide forward when the set gets hard. Sit back against the pad, hold the handles and take some weight off.',
        sk: 'Keď séria oťažie, zosúvaš sa po sedadle dopredu. Opri sa celým chrbtom, chyť sa rukovätí a uber váhu.',
      },
      firstMonth: true,
      exercise: 'machine-seated-leg-curl',
    },
    {
      slug: 'lying-leg-curl-machine',
      groups: ['legs'],
      name: { en: 'Lying leg curl', sk: 'Zakopávanie v ľahu' },
      alsoCalled: {
        en: ['prone leg curl', 'lying hamstring curl'],
        sk: ['leg curl v ľahu', 'zakopávanie na bruchu'],
      },
      muscles: { en: 'Back thighs (hamstrings)', sk: 'Zadné stehná (hamstringy)' },
      spot: {
        en: 'A padded bench you lie on face down, often slightly bent in the middle. It has handles at the head end and a roller for your ankles at the other.',
        sk: 'Vypolstrovaná lavica, na ktorú si ľahneš na brucho, často mierne zalomená v strede. Pri hlave má rukoväti a na druhom konci valec na členky.',
      },
      setup: {
        en: [
          'Lie face down with your knees just past the edge of the bench.',
          'Set the roller on the back of your ankles, above the heels.',
          'Hold the handles and press your hips into the pad.',
          'Curl your heels towards your glutes, then lower for 2–3 seconds.',
        ],
        sk: [
          'Ľahni si na brucho tak, aby kolená boli tesne za okrajom lavice.',
          'Valec nastav zozadu na členky, tesne nad päty.',
          'Chyť sa rukovätí a boky pritlač k lavici.',
          'Päty priťahuj k zadku a 2–3 sekundy ich spúšťaj.',
        ],
      },
      mistake: {
        en: 'Lifting your hips off the bench to help the weight up. Lower the weight until your hips stay down in every rep.',
        sk: 'Dvíhaš boky z lavice, aby sa váha ľahšie dostala hore. Uber toľko, aby boky ostali dole pri každom opakovaní.',
      },
      firstMonth: true,
      exercise: 'machine-lying-leg-curl',
    },
    {
      slug: 'hip-adductor-machine',
      groups: ['legs'],
      name: { en: 'Hip adductor', sk: 'Adduktor' },
      alsoCalled: {
        en: ['inner thigh machine', 'adduction machine', 'groin machine'],
        sk: ['stroj na vnútorné stehná', 'adduktory', 'prinožovanie v sede'],
      },
      muscles: { en: 'Inner thighs', sk: 'Vnútorné stehná' },
      spot: {
        en: 'A seat with two upright pads at knee height. Your legs go on the outside of the pads and you squeeze them together. On its twin, the abductor, you push apart.',
        sk: 'Sedadlo a pred ním dve zvislé opierky vo výške kolien. Nohy patria na vonkajšiu stranu opierok a stláčaš ich k sebe. Na abduktore, ktorý vyzerá takmer rovnako, sa tlačí od seba.',
      },
      setup: {
        en: [
          'Sit back with your legs on the outside of both pads.',
          'Use the lever to open the pads to a comfortable width.',
          'Squeeze your thighs together, hold for a second, then open slowly.',
        ],
        sk: [
          'Sadni si až dozadu a nohy daj z vonkajšej strany opierok.',
          'Páčkou roztiahni opierky do šírky, ktorá ti je pohodlná.',
          'Stlač stehná k sebe, na sekundu zastav a pomaly povoľ.',
        ],
      },
      mistake: {
        en: 'Starting too wide and bouncing out of the stretch. Bring the pads a notch or two closer and control the way back.',
        sk: 'Začínaš priveľmi naširoko a z natiahnutia sa odrážaš. Opierky daj o stupeň či dva bližšie k sebe a návrat brzdi.',
      },
      firstMonth: true,
      exercise: 'seated-machine-hip-adduction',
    },
    {
      slug: 'hack-squat-machine',
      groups: ['legs'],
      name: { en: 'Hack squat', sk: 'Hacken drep' },
      alsoCalled: {
        en: ['machine hack squat', 'sled hack squat'],
        sk: ['hack squat', 'hacken'],
      },
      muscles: { en: 'Front thighs, glutes', sk: 'Predné stehná, zadok' },
      spot: {
        en: 'A back pad with two shoulder pads that slides on angled rails above a sloped footplate, with weight plates on the sides. You stand in it, leaning back.',
        sk: 'Šikmá opierka chrbta s dvoma opierkami na ramená, ktorá sa posúva po koľajniciach nad naklonenou platformou. Po stranách sú kotúče a cvičí sa v stoji.',
      },
      setup: {
        en: [
          'Stand on the plate with your back flat and shoulders under the pads.',
          'Place your feet about shoulder-width apart in the middle of the plate.',
          'Straighten your legs and turn the safety handles out.',
          'Squat slowly, push back up and lock the handles before you step out.',
        ],
        sk: [
          'Postav sa na platformu, opri si celý chrbát a ramená daj pod opierky.',
          'Chodidlá daj približne na šírku ramien do stredu platformy.',
          'Vystri nohy a odisti poistky.',
          'Pomaly choď do drepu, vytlač sa hore a pred vystúpením stroj zaisti.',
        ],
      },
      mistake: {
        en: 'Letting your heels lift at the bottom. Move your feet a little higher on the plate and stop where the whole foot stays down.',
        sk: 'Dole sa ti dvíhajú päty. Chodidlá posuň na platforme o kúsok vyššie a choď len tak hlboko, kým ostávajú celé na nej.',
      },
      firstMonth: false,
      exercise: 'machine-hack-squat',
    },
    {
      slug: 'standing-calf-machine',
      groups: ['legs'],
      name: { en: 'Standing calf raise', sk: 'Výpony v stoji' },
      alsoCalled: {
        en: ['calf raise machine', 'standing calf machine'],
        sk: ['stroj na lýtka', 'lýtka v stoji'],
      },
      muscles: { en: 'Calves', sk: 'Lýtka' },
      spot: {
        en: 'A narrow tower with two shoulder pads sticking out at the top and a low step at the bottom. You stand under the pads with your heels off the step.',
        sk: 'Úzky stojan, z ktorého hore trčia dve opierky na ramená a dole je nízky schodík. Stojíš pod opierkami a päty máš vo vzduchu za okrajom schodíka.',
      },
      setup: {
        en: [
          'Set the shoulder pads slightly lower than your shoulders.',
          'Put the balls of your feet on the step, heels hanging free.',
          'Stand up tall under the pads with your knees almost straight.',
          'Let your heels drop, pause, then rise as high as you can.',
        ],
        sk: [
          'Opierky na ramená nastav o niečo nižšie, než máš ramená.',
          'Na schodík polož prednú časť chodidiel, päty nechaj voľné.',
          'Vystri sa pod opierkami, kolená maj takmer vystreté.',
          'Päty spusti dole, na chvíľu zastav a vytiahni sa čo najvyššie.',
        ],
      },
      mistake: {
        en: 'Bouncing through short, quick reps. Pause for a second at the bottom and again at the top.',
        sk: 'Pružíš v krátkych a rýchlych opakovaniach. Na sekundu zastav dole aj hore.',
      },
      firstMonth: true,
      exercise: 'machine-standing-calf-raise',
    },
    {
      slug: 'seated-calf-machine',
      groups: ['legs'],
      name: { en: 'Seated calf raise', sk: 'Výpony v sede' },
      alsoCalled: {
        en: ['seated calf machine'],
        sk: ['stroj na lýtka v sede', 'lýtka v sede'],
      },
      muscles: { en: 'Calves, mainly the deeper soleus', sk: 'Lýtka, hlavne hlbší sval soleus' },
      spot: {
        en: 'A seat with a narrow ridged step for the balls of your feet, used with bent knees. Some versions have a backrest, others are a low stool with a pad over your thighs.',
        sk: 'Sedadlo a pred ním úzky ryhovaný schodík na špičky, cvičí sa s pokrčenými kolenami. Niektoré stroje majú operadlo, iné len nízke sedadlo a opierku, ktorá leží na stehnách.',
      },
      setup: {
        en: [
          'Put the balls of your feet on the step, heels hanging free.',
          'Set the seat or the thigh pad so your knees stay clearly bent.',
          'Push up slightly to release the safety catch, if there is one, and put it back after the last rep.',
          'Lower your heels, pause, then push up onto your toes.',
        ],
        sk: [
          'Na schodík polož prednú časť chodidiel, päty nechaj voľné.',
          'Sedadlo alebo opierku na stehná nastav tak, aby kolená ostali pokrčené.',
          'Ak má stroj poistku, mierne sa vytlač na špičky a odisti ju. Po poslednom opakovaní ju vráť späť.',
          'Spusti päty, na chvíľu zastav a vytlač sa na špičky.',
        ],
      },
      mistake: {
        en: 'Using so much weight that your heels barely move. Go lighter until you can lower and lift them all the way.',
        sk: 'Naložíš si toľko, že sa päty takmer nepohnú. Uber, kým ich nedokážeš spustiť aj zdvihnúť v celom rozsahu.',
      },
      firstMonth: true,
      exercise: 'seated-calf-raise',
    },
    {
      slug: 'seated-calf-extension-machine',
      groups: ['legs'],
      name: { en: 'Seated calf extension', sk: 'Lýtka v sede s vystretými nohami' },
      alsoCalled: {
        en: ['seated calf press', 'calf press machine'],
        sk: ['calf press', 'calf extension'],
      },
      muscles: { en: 'Calves', sk: 'Lýtka' },
      spot: {
        en: 'A seat with a backrest facing a small footplate, like a mini leg press. Your legs stay almost straight and only your ankles move.',
        sk: 'Sedadlo s operadlom oproti malej platforme, vyzerá ako zmenšený leg press. Nohy máš takmer vystreté a hýbu sa len členky.',
      },
      setup: {
        en: [
          'Set the seat so your legs are almost straight.',
          'Put the balls of your feet on the plate, heels hanging free.',
          'Push with the front of your feet, then let your heels come back slowly.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli nohy takmer vystreté.',
          'Na platformu polož prednú časť chodidiel, päty nechaj voľné.',
          'Zatlač špičkami a potom päty pomaly vráť.',
        ],
      },
      mistake: {
        en: 'Bending and straightening your knees to move the weight. Keep the knees still and work only from the ankles.',
        sk: 'Pomáhaš si ohýbaním a vystieraním kolien. Kolená nechaj v jednej polohe a pracuj iba členkami.',
      },
      firstMonth: true,
      exercise: 'seated-calf-extension',
    },
    {
      slug: 'standing-single-leg-curl-machine',
      groups: ['legs'],
      name: { en: 'Standing leg curl', sk: 'Zakopávanie v stoji' },
      alsoCalled: {
        en: ['standing hamstring curl', 'single-leg curl machine'],
        sk: ['zakopávanie jednou nohou', 'leg curl v stoji'],
      },
      muscles: { en: 'Back thighs (hamstrings)', sk: 'Zadné stehná (hamstringy)' },
      spot: {
        en: 'A narrow stand with a pad for your forearms or chest, a thigh pad below it and small ankle rollers near the floor. It has no backrest, and one leg works at a time.',
        sk: 'Úzky stojan s opierkou na predlaktia alebo hrudník, pod ňou je opierka na stehná a nízko pri zemi malé valce na členky. Nemá operadlo a cvičí vždy len jedna noha.',
      },
      setup: {
        en: [
          'Lean on the upper pad and hold the handles.',
          'Rest your thigh on its pad, knee level with the machine’s pivot.',
          'Set the roller just above your heel.',
          'Curl the heel up, lower slowly and finish the set before switching legs.',
        ],
        sk: [
          'Opri sa o hornú opierku a chyť sa rukovätí.',
          'Stehno opri o opierku tak, aby bolo koleno v osi otáčania stroja.',
          'Valec nastav tesne nad pätu.',
          'Pätu priťahuj hore, pomaly spúšťaj a nohy vymeň až po celej sérii.',
        ],
      },
      mistake: {
        en: 'Arching your lower back to get the heel higher. Keep your hips against the pad and use less weight.',
        sk: 'Prehýbaš sa v chrbte, aby sa päta dostala vyššie. Boky nechaj pri opierke a zober menšiu váhu.',
      },
      firstMonth: true,
      exercise: 'machine-standing-single-leg-curl',
    },
    {
      slug: 'pendulum-squat-machine',
      groups: ['legs'],
      name: { en: 'Pendulum squat', sk: 'Pendulum drep' },
      alsoCalled: {
        en: [],
        sk: ['pendulum squat', 'kyvadlový drep'],
      },
      muscles: { en: 'Front thighs, glutes', sk: 'Predné stehná, zadok' },
      spot: {
        en: 'A tall frame with a back pad hanging from long swinging arms, weight plates behind it and a steep footplate below. It moves in an arc, while the hack squat slides straight.',
        sk: 'Vysoký rám, v ktorom na dlhých ramenách visí opierka chrbta, za ňou sú kotúče a dole strmá platforma. Pohybuje sa po oblúku, hacken drep sa posúva rovno.',
      },
      setup: {
        en: [
          'Start with no plates or very light ones.',
          'Step in with your back on the pad and shoulders under the supports.',
          'Place your feet shoulder-width apart and release the safety.',
          'Squat slowly, push back up and lock the safety before you step out.',
        ],
        sk: [
          'Začni bez kotúčov alebo s veľmi ľahkými.',
          'Postav sa dnu, chrbát opri o opierku a ramená daj pod opierky.',
          'Chodidlá daj na šírku ramien a odisti poistku.',
          'Pomaly choď do drepu, vytlač sa hore a pred vystúpením stroj zaisti.',
        ],
      },
      mistake: {
        en: 'Dropping fast into the bottom. Take 2–3 seconds on the way down and stop while your lower back still touches the pad.',
        sk: 'Dole padáš prirýchlo. Spúšťaj sa 2–3 sekundy a zastav, kým sa spodný chrbát ešte dotýka opierky.',
      },
      firstMonth: false,
      exercise: 'pendulum-squat',
    },
    {
      slug: 'belt-squat-machine',
      groups: ['legs'],
      name: { en: 'Belt squat', sk: 'Belt squat' },
      alsoCalled: {
        en: ['hip belt squat'],
        sk: ['drep s opaskom'],
      },
      muscles: { en: 'Front thighs, glutes', sk: 'Predné stehná, zadok' },
      spot: {
        en: 'A platform to stand on, a wide belt on a chain or cable and a frame to hold on to. The weight hangs from your hips and nothing rests on your shoulders.',
        sk: 'Platforma na státie, široký opasok na reťazi alebo lanku a rám, ktorého sa dá pridržať. Váha visí na bokoch a na ramenách nemáš nič.',
      },
      setup: {
        en: [
          'Stand on the platform and put the belt low around your hips.',
          'Clip the belt to the machine and stand up tall.',
          'Release the safety and hold the frame lightly for balance.',
          'Squat, push up through the whole foot and lock the safety before unclipping.',
        ],
        sk: [
          'Postav sa na platformu a opasok si daj nízko okolo bokov.',
          'Opasok pripni k stroju a vystri sa.',
          'Odisti poistku a rámu sa zľahka pridŕžaj kvôli rovnováhe.',
          'Urob drep, tlač celým chodidlom a pred odopnutím opaska stroj zaisti.',
        ],
      },
      mistake: {
        en: 'Pulling yourself up with your arms. Hold the frame with your fingertips and take weight off if your legs cannot do it alone.',
        sk: 'Hore sa priťahuješ rukami. Rámu sa drž len končekmi prstov a uber váhu, ak to nohy samy nezvládnu.',
      },
      firstMonth: false,
      exercise: 'belt-squat',
    },
  ],
} satisfies MachinePartGuide
