import type { MachinePartGuide } from './types.ts'

export const shoulders = {
  page: {
    part: 'shoulders',
    label: { en: 'Shoulder machines', sk: 'Stroje na ramená' },
    seoTitle: {
      en: 'Shoulder machines at the gym: names and pictures | LIFTAG',
      sk: 'Stroje na ramená vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Shoulder press, lateral raise, rear delt fly: shoulder machines with photos, their names, which part they train and how to set each one up.',
      sk: 'Tlaky na ramená, upažovanie, zadné ramená: stroje na ramená s fotkami a názvami, čo ktorý precvičí a ako si ho správne nastavíš.',
    },
    h1: {
      en: 'Shoulder machines at the gym: names, pictures and how to use them',
      sk: 'Stroje na ramená vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The main shoulder machines are the shoulder press, where you push two handles overhead, and the lateral raise machine, where you lift padded arms out to the sides. For the rear shoulders you use the pec deck facing the pad. Start with the shoulder press and add the lateral raise machine with a light weight.',
      sk: 'Hlavné stroje na ramená sú tlaky na ramená (shoulder press), kde tlačíš rukoväte nad hlavu, a stroj na upažovanie, na ktorom tlačíš polstrované opierky do strán. Zadné ramená precvičíš na pec decku, keď si sadneš tvárou k operadlu. Začni tlakmi na ramená a pridaj upažovanie s ľahkou váhou.',
    },
    intro: {
      en: 'The shoulder muscle has a front, a side and a rear part, and each machine favours one of them. Pressing overhead works the front and side and brings in the triceps. Raising your arms sideways works the side. Opening your arms backwards works the rear. These are small muscles, so expect to use far less weight on the raises than on the press.',
      sk: 'Ramenný sval má prednú, bočnú a zadnú časť a každý stroj zaťažuje niektorú z nich viac. Tlak nad hlavu precvičí prednú a bočnú časť a zapojí aj triceps. Upažovanie cieli na bočnú časť, rozpažovanie dozadu na zadnú. Sú to malé svaly, preto pri upažovaní počítaj s oveľa nižšou váhou než pri tlakoch.',
    },
    starter: {
      title: { en: 'A first shoulder session on machines', sk: 'Prvý tréning ramien na strojoch' },
      lead: {
        en: 'One exercise for each part of the shoulder. Do a light warm-up set before the press, rest 60–120 seconds between sets and finish each set with 2–3 reps left in you. If you have a heart, metabolic or kidney condition, get chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Jeden cvik na každú časť ramien. Pred tlakmi si daj ľahkú rozcvičovaciu sériu, medzi sériami oddychuj 60–120 sekúnd a každú sériu ukonči, keď ti ostávajú ešte 2–3 opakovania. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po zranení či operácii, poraď sa najprv s lekárom.',
      },
      items: [
        { exercise: 'machine-shoulder-press', sets: 3, reps: [8, 12] },
        { exercise: 'machine-lateral-raise', sets: 2, reps: [10, 12] },
        { exercise: 'machine-rear-delt-fly', sets: 2, reps: [10, 12] },
      ],
    },
    faqs: {
      en: [
        {
          question: 'What are the shoulder machines at the gym called?',
          answer: 'If you push the handles over your head, it is a shoulder press machine, also called an overhead press machine. If you lift padded arms out to the sides, it is a lateral raise machine. In gyms that take part in LIFTAG you can also scan the QR code on the machine, and the app opens its exercises.',
        },
        {
          question: 'Which machine works the rear delts?',
          answer: 'The pec deck, used the other way round. Sit facing the pad, take the handles at shoulder height and open your arms until they are in line with your body. On the label it is often called rear delt fly or reverse fly. Use a light weight and keep your shoulders away from your ears.',
        },
        {
          question: 'Is a lateral raise machine better than dumbbells?',
          answer: 'Neither is better for everyone. The machine keeps your arms on one path and makes it harder to swing the weight, which helps while you are learning. Dumbbells need no setup and are in almost every gym. Pick the one you can do without shrugging, and keep it long enough to see your numbers go up.',
        },
        {
          question: 'Do I need shoulder machines if I already do the chest press?',
          answer: 'The front of your shoulders already works in every chest press. The side and rear parts get much less from it. If time is short, skip an extra press and do the lateral raise machine or the rear delt fly.',
        },
        {
          question: 'Why does the shoulder press machine hurt my shoulders?',
          answer: 'Common reasons are a seat set too high, so you start with the handles too low, a grip that does not suit you, or too much weight. Lower the seat, try the other handles if there are any, and shorten the bottom of the movement. If it still hurts, stop using the machine. Pain that stays with you outside the gym is a reason to see a doctor or a physiotherapist.',
        },
      ],
      sk: [
        {
          question: 'Ako sa volajú stroje na ramená vo fitku?',
          answer: 'Ak tlačíš rukoväte nad hlavu, je to stroj na tlaky na ramená, po anglicky shoulder press. Ak lakťami tlačíš polstrované opierky do strán, je to stroj na upažovanie, čiže lateral raise. Vo fitkách zapojených do LIFTAGu môžeš naskenovať aj QR kód na stroji a aplikácia ti otvorí cviky, ktoré sa na ňom robia.',
        },
        {
          question: 'Na ktorom stroji sa cvičia zadné ramená?',
          answer: 'Na pec decku, len si naň sadneš opačne. Otoč sa tvárou k operadlu, chyť rukoväte vo výške ramien a rozpažuj, kým nemáš ruky v jednej línii s telom. Na štítku býva názov rear delt fly alebo reverse fly. Zober ľahkú váhu a ramená nedvíhaj k ušiam.',
        },
        {
          question: 'Je lepšie upažovanie na stroji, alebo s jednoručkami?',
          answer: 'Pre každého môže byť lepšie niečo iné. Stroj vedie ruky po jednej dráhe a ťažšie sa na ňom švihá, čo pomáha, kým sa cvik učíš. Jednoručky netreba nastavovať a má ich takmer každé fitko. Vyber si to, čo zvládneš bez dvíhania ramien k ušiam, a ostaň pri tom, nech vidíš, ako sa zlepšuješ.',
        },
        {
          question: 'Potrebujem stroje na ramená, ak už robím tlaky na prsia?',
          answer: 'Predná časť ramien pracuje pri každom tlaku na prsia. Bočná a zadná časť z neho majú oveľa menej. Ak nemáš veľa času, ďalšie tlaky vynechaj a daj si radšej upažovanie na stroji alebo zadné ramená na pec decku.',
        },
        {
          question: 'Prečo ma pri tlakoch na stroji bolia ramená?',
          answer: 'Častou príčinou je privysoko nastavené sedadlo, takže začínaš s rukoväťami príliš nízko, úchop, ktorý ti nesedí, alebo priveľká váha. Zníž sedadlo, skús druhé rukoväte, ak ich stroj má, a nechoď úplne dole. Ak bolesť neprejde, na tomto stroji necvič. S bolesťou, ktorá pretrváva aj mimo fitka, zájdi k lekárovi alebo fyzioterapeutovi.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'shoulder-press-machine',
      groups: ['shoulders'],
      name: { en: 'Shoulder press machine', sk: 'Tlaky na ramená na stroji' },
      alsoCalled: {
        en: ['overhead press machine', 'military press machine'],
        sk: ['shoulder press', 'tlaky nad hlavu na stroji'],
      },
      muscles: { en: 'Front and side shoulders, triceps', sk: 'Predné a bočné ramená, triceps' },
      spot: {
        en: 'A seat with a tall, upright backrest and two handles beside your shoulders. You push them up over your head, while on a chest press they go forwards.',
        sk: 'Sedadlo s vysokým zvislým operadlom a dve rukoväte vedľa ramien. Tlačíš ich hore nad hlavu, kým na stroji na prsia idú dopredu.',
      },
      setup: {
        en: [
          'Set the seat so the handles start between your shoulders and your ears.',
          'Keep your back on the pad and both feet on the floor.',
          'Press up until your arms are almost straight.',
          'Lower slowly, without letting the weight stack drop.',
        ],
        sk: [
          'Sedadlo nastav tak, aby rukoväte začínali medzi ramenami a ušami.',
          'Chrbát drž na operadle a obe chodidlá na zemi.',
          'Tlač hore, kým nemáš ruky takmer vystreté.',
          'Spúšťaj pomaly, aby závažie nebuchlo.',
        ],
      },
      mistake: {
        en: 'A seat set too high, so you start with the handles down by your chest. Lower it until they are just above your shoulders.',
        sk: 'Sedadlo je privysoko a začínaš s rukoväťami až pri hrudníku. Zníž ho, kým ich nemáš tesne nad ramenami.',
      },
      firstMonth: true,
      exercise: 'machine-shoulder-press',
    },
    {
      slug: 'lateral-raise-machine',
      groups: ['shoulders'],
      name: { en: 'Lateral raise machine', sk: 'Upažovanie na stroji' },
      alsoCalled: {
        en: ['side raise machine', 'side delt machine'],
        sk: ['lateral raise', 'stroj na upažovanie'],
      },
      muscles: { en: 'Side shoulders', sk: 'Bočné ramená' },
      spot: {
        en: 'A seat with a padded arm on each side that rests against your upper arm or elbow. You push both pads out and up.',
        sk: 'Sedadlo a na každej strane polstrovaná opierka, ktorá sa dotýka nadlaktia alebo lakťa. Obe tlačíš do strán a hore.',
      },
      setup: {
        en: [
          'Set the seat so your shoulders line up with the pivots of the arms.',
          'Put your upper arms against the pads and hold the handles loosely.',
          'Lift your elbows out to the sides, up to shoulder height.',
          'Lower slowly and start the next rep before the stack rests.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli ramená v úrovni osí otáčania stroja.',
          'Nadlaktia opri o polstrovanie a rukoväte drž len zľahka.',
          'Dvíhaj lakte do strán až do výšky ramien.',
          'Pomaly spúšťaj a ďalšie opakovanie začni skôr, než závažie dosadne.',
        ],
      },
      mistake: {
        en: 'Shrugging to get the weight higher, so your neck takes over. Use a lighter weight and stop at shoulder height.',
        sk: 'Dvíhanie ramien k ušiam, pri ktorom prácu preberá krk. Uber váhu a zastav vo výške ramien.',
      },
      firstMonth: true,
      exercise: 'machine-lateral-raise',
    },
    {
      slug: 'standing-multi-flight-machine',
      groups: ['shoulders', 'chest'],
      name: { en: 'Standing multi-flight machine', sk: 'Upažovanie a rozpažovanie v stoji na stroji' },
      alsoCalled: {
        en: ['standing lateral raise machine', 'standing fly machine'],
        sk: ['multi-flight'],
      },
      muscles: { en: 'Side shoulders, chest', sk: 'Bočné ramená, hrudník' },
      spot: {
        en: 'A platform you stand on in front of a weight stack, with two bent levers hanging from round discs full of holes. There is no seat and no backrest.',
        sk: 'Plošina, na ktorej stojíš pred závažím, a dve zahnuté páky, ktoré visia z okrúhlych diskov s dierami. Nemá sedadlo ani operadlo.',
      },
      setup: {
        en: [
          'Set both levers to the same position on the discs.',
          'For lateral raises, start with the levers down beside your thighs.',
          'Stand in the middle of the platform with your elbows slightly bent.',
          'Raise your arms to shoulder height and lower them slowly.',
        ],
        sk: [
          'Obe páky nastav na diskoch do rovnakej polohy.',
          'Na upažovanie začni s pákami dole vedľa stehien.',
          'Postav sa do stredu plošiny a lakte mierne ohni.',
          'Dvíhaj ruky do výšky ramien a pomaly ich spúšťaj.',
        ],
      },
      mistake: {
        en: 'Swinging your hips to get the levers moving. Stand still, tighten your stomach and choose a weight you could stop halfway up.',
        sk: 'Rozhýbanie pák švihom z bokov. Stoj pokojne, spevni brucho a zober váhu, ktorú vieš zastaviť aj v polovici pohybu.',
      },
      firstMonth: false,
      exercise: 'standing-multi-flight-lateral-raise',
    },
    {
      slug: 'olympic-shoulder-press-bench',
      groups: ['shoulders'],
      name: { en: 'Shoulder press bench', sk: 'Lavička na tlaky nad hlavu' },
      alsoCalled: {
        en: ['military press bench', 'Olympic shoulder press bench'],
        sk: ['military press v sede', 'lavička na tlaky s veľkou činkou'],
      },
      muscles: { en: 'Front and side shoulders, triceps', sk: 'Predné a bočné ramená, triceps' },
      spot: {
        en: 'A short seat with an upright backrest between two tall uprights that hold a barbell at about head height or above. Behind it there is often a step for a spotter.',
        sk: 'Krátke sedadlo so zvislým operadlom medzi dvoma vysokými stojanmi, na ktorých leží veľká činka vo výške hlavy alebo vyššie. Vzadu býva stupienok na istenie.',
      },
      setup: {
        en: [
          'Set the seat so you reach the bar with slightly bent arms.',
          'Grip the bar a little wider than your shoulders and plant your feet.',
          'Lower it in front of your face to your upper chest.',
          'Press it overhead and put it back with a spotter’s help.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli ruky pri uchopení činky mierne ohnuté.',
          'Chyť ju o niečo širšie, než máš ramená, a pevne sa zapri nohami.',
          'Spúšťaj ju pred tvárou k hornej časti hrudníka.',
          'Vytlač ju nad hlavu a odlož ju s pomocou toho, kto ťa istí.',
        ],
      },
      mistake: {
        en: 'Lowering the bar behind your neck. Bring it down in front of your face, and practise with the empty bar before you add plates.',
        sk: 'Spúšťanie činky za hlavu. Veď ju dole pred tvárou a najprv si pohyb vyskúšaj s prázdnou osou, až potom nakladaj kotúče.',
      },
      firstMonth: false,
      exercise: 'seated-barbell-shoulder-press',
    },
  ],
} satisfies MachinePartGuide
