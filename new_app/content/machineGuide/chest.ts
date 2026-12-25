import type { MachinePartGuide } from './types.ts'

export const chest = {
  page: {
    part: 'chest',
    label: { en: 'Chest machines', sk: 'Stroje na prsia' },
    seoTitle: {
      en: 'Chest machines at the gym: names and pictures | LIFTAG',
      sk: 'Stroje na prsia vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Chest press, pec deck, incline press and bench press: 8 chest machines and stations with photos, names, setup steps and the mistake to avoid.',
      sk: 'Chest press, pec deck, šikmé tlaky aj bench press: 8 strojov a lavičiek na prsia s fotkami, názvami, nastavením a najčastejšou chybou.',
    },
    h1: {
      en: 'Chest machines at the gym: names, pictures and how to use them',
      sk: 'Stroje na prsia vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The two main chest machines are the chest press, where you sit and push two handles forwards, and the pec deck, also called the butterfly or chest fly machine. Incline and decline presses change the angle, and on the bench press you lift a free barbell that you balance yourself. In your first month, start with the chest press and add the pec deck.',
      sk: 'Dva hlavné stroje na prsia sú chest press, na ktorom v sede tlačíš dve rukoväte pred seba, a pec deck, ktorému sa hovorí aj motýlik. Šikmé stroje na vrchný a spodný hrudník menia uhol tlaku a bench press je lavička s voľnou činkou, pri ktorej rovnováhu držíš ty. V prvom mesiaci začni chest pressom a pridaj k nemu pec deck.',
    },
    intro: {
      en: 'Chest machines do one of two jobs. On a press you bend and straighten your elbows, so the triceps and the front of the shoulders help. On a fly, your elbows keep the same bend and your arms close like a hug, so the chest does most of the work. To tell the presses apart, watch the handles: straight ahead is flat, upwards is incline, downwards is decline.',
      sk: 'Na strojoch na prsia sa robia dva pohyby. Pri tlaku ohýbaš a vystieraš ruky v lakťoch, preto pomáha aj triceps a predná časť ramien. Pri rozpažovaní ostávajú lakte rovnako ohnuté a ruky sa zatvárajú ako pri objatí, takže väčšinu práce spravia prsia. Tlakové stroje rozoznáš podľa rukovätí: rovno dopredu ide klasický chest press, šikmo hore stroj na vrchný hrudník a šikmo dole stroj na spodný hrudník.',
    },
    starter: {
      title: { en: 'A first chest session on machines', sk: 'Prvý tréning hrudníka na strojoch' },
      lead: {
        en: 'Start with the press, while you are fresh, and finish with the fly. Warm up with one lighter set per exercise, rest 60–120 seconds between sets and keep 2–3 reps in reserve. If you have a heart, metabolic or kidney condition, get chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Začni tlakmi, kým máš najviac síl, a skonči rozpažovaním. Pred každým cvikom si daj jednu ľahšiu sériu na zahriatie, medzi sériami oddychuj 60–120 sekúnd a nechaj si v zásobe 2–3 opakovania. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po zranení či operácii, poraď sa najprv s lekárom.',
      },
      items: [
        { exercise: 'machine-chest-press', sets: 3, reps: [8, 12] },
        { exercise: 'machine-incline-chest-press', sets: 2, reps: [8, 12] },
        { exercise: 'pec-deck-flys', sets: 2, reps: [10, 12] },
      ],
    },
    faqs: {
      en: [
        {
          question: 'What is the butterfly machine called?',
          answer: 'The usual name is pec deck. Labels may also say pec fly, chest fly or butterfly. You sit with your back on the pad and bring two arms together in front of your chest. If you turn around and face the pad, the same machine works the rear shoulders.',
        },
        {
          question: 'Is the pec deck or the chest press better?',
          answer: 'If you only have time for one, take the chest press, because it trains the chest, triceps and front shoulders at once. The pec deck is a good second exercise when you want more work for the chest without tiring your triceps. Do the press first.',
        },
        {
          question: 'What is the difference between a chest press machine and a bench press?',
          answer: 'On the machine you sit and the handles follow a fixed path, so you can stop at any point. On the bench press you lie under a free barbell, balance it yourself and need a spotter or safety arms for heavy sets. A 2023 review of studies (Haugen et al.) found no difference in muscle growth between machines and free weights. If you want a bigger bench press, practise the bench press.',
        },
        {
          question: 'Which gym machine works the upper chest?',
          answer: 'The incline chest press machine. Its backrest is tipped back and the handles move up at an angle, which gives the upper chest and front shoulders more of the work. It does not isolate the upper chest, so treat it as an addition to the flat press.',
        },
        {
          question: 'How many chest machines should I use in one workout?',
          answer: 'One or two are enough at the start: a press and, if you like, a fly. Weekly sets matter more than the number of machines. The American College of Sports Medicine’s 2026 position stand gives about 10 or more sets per muscle a week for growth, and you can build up to that over time. Writing your sets down, for example in LIFTAG, makes them easy to count.',
        },
      ],
      sk: [
        {
          question: 'Ako sa volá stroj motýlik?',
          answer: 'Najčastejšie sa volá pec deck, na štítku môže byť aj pec fly, chest fly alebo butterfly. Sedíš chrbtom k operadlu a dve páky spájaš pred hrudníkom. Keď sa otočíš tvárou k operadlu, na tom istom stroji precvičíš zadné ramená.',
        },
        {
          question: 'Je lepší pec deck, alebo chest press?',
          answer: 'Ak máš čas len na jeden, vyber si chest press, lebo naraz precvičí prsia, triceps aj prednú časť ramien. Pec deck je dobrý druhý cvik, keď chceš pridať prácu pre prsia a triceps už šetriť. Tlaky rob ako prvé.',
        },
        {
          question: 'Aký je rozdiel medzi strojom na prsia a bench pressom?',
          answer: 'Na stroji sedíš a rukoväte idú po pevnej dráhe, takže môžeš kedykoľvek prestať. Pri bench presse ležíš pod voľnou činkou, rovnováhu držíš ty a na ťažké série potrebuješ istenie alebo bezpečnostné dorazy. Prehľad štúdií z roku 2023 (Haugen a kol.) nenašiel medzi strojmi a voľnými váhami rozdiel v raste svalov. Ak sa chceš zlepšiť v bench presse, trénuj bench press.',
        },
        {
          question: 'Ktorý stroj je na vrchný hrudník?',
          answer: 'Stroj na tlaky na vrchný hrudník, po anglicky incline chest press. Operadlo má sklonené dozadu a rukoväte idú šikmo hore, preto viac pracuje horná časť hrudníka a predné ramená. Vrchný hrudník však neizoluje, takže ho ber ako doplnok k rovným tlakom.',
        },
        {
          question: 'Koľko strojov na prsia stačí na jeden tréning?',
          answer: 'Na začiatku jeden alebo dva: tlaky a prípadne rozpažovanie. Dôležitejší než počet strojov je počet sérií za týždeň. Stanovisko American College of Sports Medicine z roku 2026 uvádza na rast svalov približne 10 a viac sérií na sval týždenne a k tomu sa môžeš dopracovať postupne. Keď si série zapisuješ, napríklad do aplikácie LIFTAG, ľahko ich spočítaš.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'chest-press-machine',
      groups: ['chest'],
      name: { en: 'Chest press machine', sk: 'Tlaky na hrudník na stroji' },
      alsoCalled: {
        en: ['seated chest press', 'machine chest press'],
        sk: ['chest press', 'tlaky na prsia v sede'],
      },
      muscles: { en: 'Chest, triceps, front shoulders', sk: 'Hrudník, triceps, predné ramená' },
      spot: {
        en: 'A seat with a nearly upright backrest and two handles beside your chest that you push straight ahead. The arms that hold the handles often come down from above.',
        sk: 'Sedadlo s takmer zvislým operadlom a dve rukoväte pri hrudníku, ktoré tlačíš rovno pred seba. Páky s rukoväťami často vedú zhora.',
      },
      setup: {
        en: [
          'Set the seat so the handles are level with the middle of your chest.',
          'Put your back against the pad and both feet on the floor.',
          'Press until your arms are almost straight.',
          'Come back slowly and stop just before the weight stack touches down.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli rukoväte v úrovni stredu hrudníka.',
          'Chrbát opri o operadlo a obe chodidlá polož na zem.',
          'Tlač, kým nemáš ruky takmer vystreté.',
          'Pomaly sa vracaj a zastav tesne predtým, než závažie dosadne.',
        ],
      },
      mistake: {
        en: 'A seat that is too low, so the handles sit at your shoulders and your elbows flare out. Raise the seat until you press from the middle of your chest.',
        sk: 'Sedadlo je prinízko, rukoväte máš pri ramenách a lakte ti idú do strán. Zdvihni ho tak, aby tlak vychádzal zo stredu hrudníka.',
      },
      firstMonth: true,
      exercise: 'machine-chest-press',
    },
    {
      slug: 'incline-chest-press-machine',
      groups: ['chest'],
      name: { en: 'Incline chest press machine', sk: 'Tlaky na vrchný hrudník na stroji' },
      alsoCalled: {
        en: ['incline press machine', 'upper chest machine'],
        sk: ['incline chest press', 'šikmé tlaky na stroji'],
      },
      muscles: { en: 'Upper chest, front shoulders, triceps', sk: 'Vrchný hrudník, predné ramená, triceps' },
      spot: {
        en: 'It looks like a chest press with the backrest tipped back. The handles start near your upper chest and move forwards and up at an angle.',
        sk: 'Vyzerá ako chest press, len operadlo je sklonené dozadu. Rukoväte začínajú pri hornej časti hrudníka a idú šikmo dopredu a hore.',
      },
      setup: {
        en: [
          'Set the seat so the handles start level with your upper chest.',
          'Press your upper back into the pad and plant your feet.',
          'Push up and forwards until your arms are almost straight.',
          'Lower slowly until your hands are beside your chest again.',
        ],
        sk: [
          'Sedadlo nastav tak, aby rukoväte začínali pri hornej časti hrudníka.',
          'Horný chrbát zapri do operadla a nohy pevne postav na zem.',
          'Tlač hore a dopredu, kým nemáš ruky takmer vystreté.',
          'Pomaly spúšťaj, kým nemáš ruky znova vedľa hrudníka.',
        ],
      },
      mistake: {
        en: 'Taking the same weight as on the flat press and arching off the backrest. Start lighter, because your front shoulders do more of the work here.',
        sk: 'Rovnaká váha ako pri rovných tlakoch a prehýbanie sa od operadla. Začni s nižšou váhou, lebo tu viac pracujú predné ramená.',
      },
      firstMonth: true,
      exercise: 'machine-incline-chest-press',
    },
    {
      slug: 'decline-chest-press-machine',
      groups: ['chest'],
      name: { en: 'Decline chest press machine', sk: 'Tlaky na spodný hrudník na stroji' },
      alsoCalled: {
        en: ['decline press machine', 'lower chest machine'],
        sk: ['decline chest press'],
      },
      muscles: { en: 'Lower chest, triceps, front shoulders', sk: 'Spodný hrudník, triceps, predné ramená' },
      spot: {
        en: 'Almost the same as a chest press, so watch the handles: they travel forwards and slightly down. The arms pivot low beside the seat or hang from above.',
        sk: 'Na prvý pohľad obyčajný chest press, preto sleduj rukoväte: idú dopredu a mierne dole. Páky sa otáčajú nízko pri sedadle alebo visia zhora.',
      },
      setup: {
        en: [
          'Load both sides equally, or set the pin in the stack.',
          'Set the seat so the handles start level with your lower chest.',
          'Lean back into the pad and keep your shoulders down.',
          'Press forwards and down, then return slowly.',
        ],
        sk: [
          'Obe strany nalož rovnako alebo nastav kolík v závaží.',
          'Sedadlo nastav tak, aby rukoväte začínali v úrovni spodnej časti hrudníka.',
          'Opri sa o operadlo a ramená drž dole.',
          'Tlač dopredu a dole a potom sa pomaly vracaj.',
        ],
      },
      mistake: {
        en: 'Rolling your shoulders forwards to squeeze out the last few centimetres. Keep your shoulder blades on the pad and finish when your arms are straight.',
        sk: 'Vytáčanie ramien dopredu na konci tlaku. Lopatky drž na operadle a skonči, keď sú ruky vystreté.',
      },
      firstMonth: true,
      exercise: 'machine-decline-chest-press',
    },
    {
      slug: 'pec-deck-rear-delt-fly-machine',
      groups: ['chest', 'shoulders'],
      name: { en: 'Pec deck', sk: 'Pec deck' },
      alsoCalled: {
        en: ['butterfly machine', 'chest fly machine', 'pec fly machine', 'rear delt fly machine'],
        sk: ['motýlik', 'peck deck', 'butterfly', 'rozpažovanie na stroji'],
      },
      muscles: {
        en: 'Chest, or rear shoulders when you face the pad',
        sk: 'Hrudník, v sede tvárou k operadlu zadné ramená',
      },
      spot: {
        en: 'A seat with a narrow backrest and two long arms that hang from the top, spread wide like wings. You bring them together in front of your chest.',
        sk: 'Sedadlo s úzkym operadlom a dve dlhé páky, ktoré visia zhora a sú roztiahnuté ako krídla. Spájaš ich pred hrudníkom.',
      },
      setup: {
        en: [
          'Set the seat so the handles are level with your chest.',
          'Set the starting position so your hands do not go behind your shoulders.',
          'Keep your elbows slightly bent and bring the handles together.',
          'For the rear shoulders, face the pad and open your arms.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli rukoväte vo výške hrudníka.',
          'Začiatok pohybu nastav tak, aby ruky nešli za úroveň ramien.',
          'Lakte drž mierne ohnuté a rukoväte spoj pred sebou.',
          'Na zadné ramená sa otoč tvárou k operadlu a rozpažuj.',
        ],
      },
      mistake: {
        en: 'Too much weight, which drags your arms back and turns the fly into a press. Choose a load you can hold for a second with the handles together.',
        sk: 'Priveľká váha, ktorá ti ťahá ruky dozadu a z rozpažovania spraví tlak. Zober takú, ktorú pri spojených rukovätiach na sekundu udržíš.',
      },
      firstMonth: true,
      exercise: 'pec-deck-flys',
    },
    {
      slug: 'supine-bench-press-machine',
      groups: ['chest'],
      name: { en: 'Lying chest press machine', sk: 'Tlaky na hrudník v ľahu na stroji' },
      alsoCalled: {
        en: ['supine bench press machine', 'lying machine bench press'],
        sk: ['bench press na stroji', 'supine bench press'],
      },
      muscles: { en: 'Chest, triceps, front shoulders', sk: 'Hrudník, triceps, predné ramená' },
      spot: {
        en: 'A flat bench with lever arms and handles above it, where the bench press would have a loose barbell. The weight plates usually go straight onto the arms.',
        sk: 'Rovná lavička, nad ktorou sú namiesto voľnej činky páky s rukoväťami. Kotúče sa zvyčajne nakladajú priamo na ne.',
      },
      setup: {
        en: [
          'Load the same plates on both arms.',
          'Lie down so the handles are above the middle of your chest.',
          'Keep your feet on the floor and your shoulder blades on the bench.',
          'Press up, then lower slowly to a comfortable depth.',
        ],
        sk: [
          'Na obe páky nalož rovnaké kotúče.',
          'Ľahni si tak, aby boli rukoväte nad stredom hrudníka.',
          'Chodidlá drž na zemi a lopatky na lavičke.',
          'Vytlač hore a pomaly spúšťaj len tak hlboko, ako ti je pohodlné.',
        ],
      },
      mistake: {
        en: 'Lying so that the handles line up with your neck. Move along the bench until they are above mid-chest, and only then start the set.',
        sk: 'Ležíš tak, že máš rukoväte nad krkom. Posuň sa po lavičke, kým nie sú nad stredom hrudníka, a až potom začni sériu.',
      },
      firstMonth: false,
      exercise: 'machine-supine-bench-press',
    },
    {
      slug: 'standing-bench-press-machine',
      groups: ['chest'],
      name: { en: 'Standing bench press machine', sk: 'Tlaky na hrudník v stoji na stroji' },
      alsoCalled: {
        en: ['standing chest press'],
        sk: ['standing bench press', 'bench press v stoji'],
      },
      muscles: { en: 'Chest, triceps, front shoulders', sk: 'Hrudník, triceps, predné ramená' },
      spot: {
        en: 'There is no seat. You stand on a metal platform with a tall pad behind your back and handles in front of you, sometimes at several heights.',
        sk: 'Nemá sedadlo. Stojíš na kovovej plošine, za chrbtom máš vysokú opierku a pred sebou rukoväte, niekedy vo viacerých výškach.',
      },
      setup: {
        en: [
          'Load the plates and stand with your back against the pad.',
          'Take the handles that are level with the middle of your chest.',
          'Plant your feet and tighten your stomach and glutes.',
          'Press until your arms are almost straight. The pad may move back with you.',
        ],
        sk: [
          'Nalož kotúče a postav sa chrbtom k opierke.',
          'Chyť rukoväte, ktoré sú v úrovni stredu hrudníka.',
          'Pevne sa postav a spevni brucho aj zadok.',
          'Tlač, kým nemáš ruky takmer vystreté. Opierka sa môže posúvať dozadu s tebou.',
        ],
      },
      mistake: {
        en: 'Arching your lower back to push a heavier weight. Keep your ribs down and your upper back on the pad, and take some weight off if you cannot.',
        sk: 'Prehýbanie sa v krížoch pri ťažšej váhe. Rebrá drž dole, horný chrbát na opierke, a ak to nejde, uber váhu.',
      },
      firstMonth: false,
      exercise: 'standing-bench-press',
    },
    {
      slug: 'bench-press-station',
      groups: ['chest'],
      name: { en: 'Bench press', sk: 'Bench press' },
      alsoCalled: {
        en: ['flat bench press', 'barbell bench', 'Olympic bench'],
        sk: ['benč', 'rovný bench', 'lavička na bench press'],
      },
      muscles: { en: 'Chest, triceps, front shoulders', sk: 'Hrudník, triceps, predné ramená' },
      spot: {
        en: 'A flat bench with two uprights at the head end that hold a long barbell. Nothing guides the bar, so you balance it yourself.',
        sk: 'Rovná lavička s dvoma stojanmi pri hlave, na ktorých leží veľká činka. Činku nič nevedie, rovnováhu držíš ty.',
      },
      setup: {
        en: [
          'Lie down with your eyes under the bar and your feet on the floor.',
          'Grip the bar evenly, a little wider than your shoulders.',
          'Lower it to your lower chest, then press until your arms are straight.',
          'Guide it back until it touches both uprights, then let it down.',
        ],
        sk: [
          'Ľahni si tak, aby boli oči pod činkou a chodidlá na zemi.',
          'Chyť ju súmerne, o niečo širšie, než máš ramená.',
          'Spusti ju na spodnú časť hrudníka a vytlač do vystretých rúk.',
          'Veď ju späť, kým sa nedotkne oboch stojanov, a až potom ju polož.',
        ],
      },
      mistake: {
        en: 'Benching close to your limit with nobody watching, so a failed rep leaves you stuck under the bar. Ask for a spotter and stop with 2–3 reps left.',
        sk: 'Ťažké série bez istenia: pri nevydarenom opakovaní ostaneš pod činkou. Popros niekoho, aby ťa istil, a nechaj si v zásobe 2–3 opakovania.',
      },
      firstMonth: false,
      exercise: 'barbell-bench-press',
    },
    {
      slug: 'incline-bench-press-station',
      groups: ['chest'],
      name: { en: 'Incline bench press', sk: 'Bench press hlavou hore' },
      alsoCalled: {
        en: ['incline bench', 'incline barbell press'],
        sk: ['šikmý bench', 'incline bench press'],
      },
      muscles: { en: 'Upper chest, front shoulders, triceps', sk: 'Vrchný hrudník, predné ramená, triceps' },
      spot: {
        en: 'Two uprights with a barbell, like the bench press, but the backrest slopes upwards and has a small seat at the bottom. The bar sits higher too.',
        sk: 'Stojany s veľkou činkou ako na bench press, len operadlo stúpa šikmo hore a dole má krátke sedadlo. Aj činka je uložená vyššie.',
      },
      setup: {
        en: [
          'Set the backrest to a low slope, if it is adjustable.',
          'Lie back with your eyes under the bar and your feet on the floor.',
          'Lower the bar to your upper chest under control.',
          'Press up until the bar is above your shoulders.',
        ],
        sk: [
          'Ak sa dá operadlo nastaviť, zvoľ mierny sklon.',
          'Opri sa tak, aby boli oči pod činkou a chodidlá na zemi.',
          'Činku plynulo spusti na hornú časť hrudníka.',
          'Vytlač ju hore, kým nie je nad ramenami.',
        ],
      },
      mistake: {
        en: 'Setting the bench too steep, which turns the lift into a shoulder press. Keep the slope low and use less weight than on the flat bench.',
        sk: 'Príliš strmá lavička, z cviku sú potom tlaky na ramená. Nechaj sklon mierny a zober menej než na rovnej lavičke.',
      },
      firstMonth: false,
      exercise: 'barbell-incline-bench-press',
    },
  ],
} satisfies MachinePartGuide
