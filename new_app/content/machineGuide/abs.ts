import type { MachinePartGuide } from './types.ts'

export const abs = {
  page: {
    part: 'abs',
    label: { en: 'Ab machines', sk: 'Stroje na brucho' },
    seoTitle: {
      en: 'Ab machines at the gym: names and pictures | LIFTAG',
      sk: 'Stroje na brucho vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Ab machines with photos: what each one is called, which part of your core it trains, how to set it up and what it can and cannot do for belly fat.',
      sk: 'Stroje na brucho s fotkami: ako sa volajú, ktorú časť brucha precvičujú, ako si ich nastavíš a čo naozaj urobia s tukom na bruchu.',
    },
    h1: {
      en: 'Ab machines at the gym: names, pictures and how to use them',
      sk: 'Stroje na brucho vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The ab machines at the gym are the ab crunch machine, the rotary torso machine, the captain’s chair, the ab crunch bench and the decline ab bench. Start with the ab crunch machine, because you sit down and choose a light weight. All of them make your abs stronger, but none of them burns belly fat in particular.',
      sk: 'Medzi stroje na brucho vo fitku patria stroj na skracovačky, stroj na rotáciu trupu, stojan na prednožovanie, lavička na skracovačky so záťažou a šikmá lavička na brucho. Začni strojom na skracovačky, lebo na ňom sedíš a môžeš si nastaviť ľahkú váhu. Všetky ti posilnia brucho, ale žiadny nespaľuje tuk práve na bruchu.',
    },
    intro: {
      en: 'Look at how the machine makes you move. If you curl forward, it trains the front of the abs. If you twist, it trains the sides. If you lift your legs, the front of your hips works too. You need one or two of these machines, not all five.',
      sk: 'Všímaj si, aký pohyb na stroji robíš. Ak skláňaš trup dopredu, pracuje predná časť brucha. Ak sa vytáčaš, pracujú šikmé svaly po bokoch. Ak dvíhaš nohy, zapájajú sa aj ohýbače bedra. Stačí ti jeden alebo dva z týchto strojov, netreba všetkých päť.',
    },
    starter: {
      title: {
        en: 'A short ab session for beginners',
        sk: 'Krátky tréning brucha pre začiatočníkov',
      },
      lead: {
        en: 'Do this at the end of a workout, twice a week. The plank needs only a mat. Rest 60 to 120 seconds between sets and stop when your lower back starts to take over. If you have a heart, metabolic or kidney condition, chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Zaraď ho na koniec tréningu dvakrát do týždňa. Na plank ti stačí podložka. Medzi sériami si daj prestávku 60 až 120 sekúnd a skonči, keď cítiš, že namiesto brucha pracuje spodný chrbát. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po zranení či operácii, poraď sa najprv s lekárom.',
      },
      items: [
        { exercise: 'machine-ab-crunch', sets: 2, reps: [8, 12] },
        { exercise: 'cable-pallof-press', sets: 2, reps: [8, 12], unit: 'reps-side' },
        { exercise: 'plank', sets: 2, reps: [20, 30], unit: 'seconds' },
      ],
    },
    faqs: {
      en: [
        {
          question: 'Do ab machines burn belly fat?',
          answer: 'Not in any amount you should count on. A 2022 systematic review (Ramirez-Campillo et al., doi.org/10.5114/HM.2022.110373) found no local fat loss in trained arms or legs. The belly itself has been studied much less. Strength training as a whole lowers body fat a little, by 1.46 percentage points on average (Wewege et al., 2022, doi.org/10.1007/s40279-021-01562-2).',
        },
        {
          question: 'Which ab machine is best for beginners?',
          answer: 'The ab crunch machine. You sit, your legs are held in place and you can start with one of the lightest plates. The captain’s chair and the decline bench use your body weight, so you cannot make them as light. Leave those until 12 controlled crunches on the machine feel easy.',
        },
        {
          question: 'What is the ab machine where you lift your knees called?',
          answer: 'It is called the captain’s chair, or a leg raise station. If it also has a pull-up bar and dip handles, many people say power tower. You rest on your forearms with your back against a pad and lift your knees in front of you.',
        },
        {
          question: 'Does the twisting ab machine make your waist smaller?',
          answer: 'No. The rotary torso machine strengthens the obliques at the sides of your waist, but it does not remove fat there. It is useful if you want a stronger trunk for sport. Use a light weight and a small range, and skip it if twisting hurts your back.',
        },
        {
          question: 'How often should you use ab machines?',
          answer: 'Two sessions a week with 2 or 3 sets each is a sensible start for most people. Abs need rest like any other muscle, so leave at least a day between sessions. When you beat the top of your rep range twice in a row, move the pin down by one plate.',
        },
      ],
      sk: [
        {
          question: 'Spaľujú stroje na brucho tuk na bruchu?',
          answer: 'Nie v miere, na ktorú by sa dalo spoľahnúť. Systematický prehľad z roku 2022 (Ramirez-Campillo a kol., doi.org/10.5114/HM.2022.110373) nezistil, že by na cvičenej ruke či nohe ubudlo viac tuku. Priamo pri bruchu je štúdií oveľa menej. Silový tréning ako celok znižuje telesný tuk mierne, v priemere o 1,46 percentuálneho bodu (Wewege a kol., 2022, doi.org/10.1007/s40279-021-01562-2).',
        },
        {
          question: 'Ktorý stroj na brucho je najlepší pre začiatočníkov?',
          answer: 'Stroj na skracovačky. Sedíš, nohy máš zaistené a môžeš začať s jednou z najľahších platničiek. Na stojane na prednožovanie a na šikmej lavičke cvičíš s vlastnou váhou, takže si záťaž neznížiš až tak nízko. Nechaj si ich na neskôr, keď ti 12 kontrolovaných opakovaní na stroji pôjde ľahko.',
        },
        {
          question: 'Ako sa volá stroj, na ktorom sa opieraš o predlaktia a dvíhaš kolená?',
          answer: 'Je to stojan na prednožovanie, po anglicky captain’s chair. Ak má navyše hrazdu a bradlá, často sa mu hovorí power tower. Opieraš sa o predlaktia, chrbát máš na opierke a kolená dvíhaš pred seba.',
        },
        {
          question: 'Zoštíhli ma stroj na rotáciu trupu v páse?',
          answer: 'Nie. Posilňuje šikmé brušné svaly po bokoch, ale tuk z pásu neodstráni. Hodí sa, ak chceš silnejší trup na šport. Nastav si ľahkú váhu a malý rozsah, a ak ťa pri vytáčaní bolí chrbát, vynechaj ho.',
        },
        {
          question: 'Ako často cvičiť brucho na strojoch?',
          answer: 'Pre väčšinu ľudí sú dobrý začiatok dva tréningy týždenne po 2 až 3 sériách. Brucho potrebuje oddych ako každý iný sval, preto si medzi nimi nechaj aspoň deň voľna. Keď dvakrát po sebe prekonáš hornú hranicu opakovaní, posuň kolík o jednu platničku nižšie.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'seated-ab-crunch-machine',
      groups: ['abs'],
      name: { en: 'Ab crunch machine', sk: 'Stroj na skracovačky' },
      alsoCalled: {
        en: ['seated crunch machine', 'abdominal machine', 'abdominal crunch machine'],
        sk: ['stroj na brucho', 'brušný stroj', 'ab crunch'],
      },
      muscles: { en: 'Abs, mostly the front', sk: 'Brucho, najmä predná časť' },
      spot: {
        en: 'A seat with a weight stack and handles beside your head, or a pad across your chest. Rollers or foot plates usually hold your legs while your upper body folds forward.',
        sk: 'Sedadlo so závažím a rukoväťami pri hlave alebo s opierkou cez hrudník. Nohy ti zvyčajne držia valce alebo opierky a horná časť tela sa skláňa dopredu.',
      },
      setup: {
        en: [
          'Set the seat so you reach the handles or the chest pad without stretching.',
          'Sit right back and tuck your feet behind the rollers.',
          'Put the pin on one of the lightest plates.',
          'Breathe out, curl your ribs towards your hips and return slowly.',
        ],
        sk: [
          'Sedadlo nastav tak, aby boli rukoväte alebo opierka na dosah bez naťahovania.',
          'Sadni si úplne dozadu a chodidlá zachyť za valce.',
          'Kolík daj na jednu z najľahších platničiek.',
          'Vydýchni, rebrá pritiahni k panve a pomaly sa vráť.',
        ],
      },
      mistake: {
        en: 'Pulling the handles down with your arms. Hold them loosely, lower the weight and think only about bringing your ribs closer to your hips.',
        sk: 'Sťahovanie rukovätí silou rúk. Drž ich voľne, uber váhu a sústreď sa len na to, aby sa rebrá blížili k panve.',
      },
      firstMonth: true,
      exercise: 'machine-ab-crunch',
    },
    {
      slug: 'rotary-torso-machine',
      groups: ['abs'],
      name: { en: 'Rotary torso machine', sk: 'Stroj na rotáciu trupu' },
      alsoCalled: {
        en: ['torso rotation machine', 'oblique machine', 'ab twist machine'],
        sk: ['stroj na šikmé brušné svaly', 'rotary torso'],
      },
      muscles: { en: 'Obliques, sides of the waist', sk: 'Šikmé brušné svaly, boky trupu' },
      spot: {
        en: 'A seat that swivels, upright grips with arm pads on both sides and a pad between your knees. One half of your body twists while the other half stays still.',
        sk: 'Otočné sedadlo, po stranách zvislé rukoväte s opierkami na ruky a medzi kolenami vankúš. Jedna polovica tela sa vytáča, druhá zostáva na mieste.',
      },
      setup: {
        en: [
          'Set the starting position to a small twist, not the widest one.',
          'Sit tall, squeeze the knee pad and rest your arms on the arm pads.',
          'Choose a light weight and turn slowly to one side.',
          'Finish the set, change the direction and do the same number of reps.',
        ],
        sk: [
          'Východiskovú polohu nastav na malé vytočenie, nie na najväčšie.',
          'Seď vzpriamene, kolenami stlač vankúš a ruky opri o opierky.',
          'Zvoľ ľahkú váhu a pomaly sa vytoč na jednu stranu.',
          'Dokonči sériu, prestav smer a urob rovnaký počet opakovaní.',
        ],
      },
      mistake: {
        en: 'Swinging round with speed and a heavy stack. Use less weight and turn only as far as you can stop without a jerk.',
        sk: 'Rýchle vytáčanie švihom s veľkou váhou. Uber váhu a vytáčaj sa len potiaľ, kde dokážeš plynulo zastaviť.',
      },
      firstMonth: false,
      exercise: 'machine-torso-rotation',
    },
    {
      slug: 'captains-chair-leg-raise-station',
      groups: ['abs'],
      name: { en: 'Captain’s chair', sk: 'Stojan na prednožovanie' },
      alsoCalled: {
        en: ['leg raise station', 'vertical knee raise', 'power tower'],
        sk: ['captain’s chair', 'power tower'],
      },
      muscles: { en: 'Abs, front of the hips', sk: 'Brucho, ohýbače bedra' },
      spot: {
        en: 'A tall frame with no weight stack. It has a back pad, two padded armrests with upright grips and small steps, and your legs hang free. Many have a pull-up bar on top.',
        sk: 'Vysoký rám bez závažia. Má opierku chrbta, dve polstrované opierky na predlaktia so zvislými rukoväťami a stúpadlá. Nohy visia voľne, hore často nájdeš hrazdu.',
      },
      setup: {
        en: [
          'Step up and press your back against the pad.',
          'Rest your forearms on the armrests and hold the grips.',
          'Push your shoulders down, away from your ears, and let your legs hang.',
          'Lift your bent knees, pause, then lower them without swinging.',
        ],
        sk: [
          'Vystúp na stúpadlá a chrbát pritlač k opierke.',
          'Predlaktia polož na opierky a chyť sa rukovätí.',
          'Ramená stiahni dole od uší a nohy nechaj visieť.',
          'Zdvihni pokrčené kolená, na chvíľu zastav a spusti ich bez hojdania.',
        ],
      },
      mistake: {
        en: 'Swinging your legs to get them higher. Stop at the bottom before each rep and keep your knees bent until the movement is steady.',
        sk: 'Hojdanie nohami, aby išli vyššie. Pred každým opakovaním dole zastav a kolená nechaj pokrčené, kým pohyb nemáš pod kontrolou.',
      },
      firstMonth: false,
      exercise: 'hanging-knee-raise',
    },
    {
      slug: 'ab-crunch-bench',
      groups: ['abs'],
      name: { en: 'Ab crunch bench', sk: 'Lavička na skracovačky so záťažou' },
      alsoCalled: {
        en: ['lying ab crunch machine', 'abdominal crunch bench'],
        sk: ['stroj na skracovačky v ľahu', 'ab crunch lavička'],
      },
      muscles: { en: 'Abs, mostly the front', sk: 'Brucho, najmä predná časť' },
      spot: {
        en: 'A long, low bench that you lie on, with foam rollers for your legs at one end and handles beside the headrest at the other. The two ends move towards each other as you crunch.',
        sk: 'Dlhá nízka lavička, na ktorej ležíš. Na jednom konci sú penové valce na nohy, na druhom rukoväte pri opierke hlavy. Pri skracovačke idú oba konce k sebe.',
      },
      setup: {
        en: [
          'Set a low resistance before you lie down.',
          'Lie on your back and secure your feet in the leg supports.',
          'Hold the handles beside your head and keep your neck relaxed.',
          'Bring your ribs and hips together, pause and unfold slowly.',
        ],
        sk: [
          'Skôr než si ľahneš, nastav malú záťaž.',
          'Ľahni si na chrbát a nohy zaisti v opierkach.',
          'Chyť rukoväte pri hlave a krk nechaj uvoľnený.',
          'Pritiahni rebrá a panvu k sebe, zastav a pomaly sa vystri.',
        ],
      },
      mistake: {
        en: 'Pushing hard with the legs and pulling with the arms. Take resistance off and let your stomach start every rep.',
        sk: 'Tlačenie nohami a ťahanie rukami. Uber záťaž a každé opakovanie začni bruchom.',
      },
      firstMonth: false,
      exercise: 'lying-machine-ab-crunch',
    },
    {
      slug: 'decline-ab-bench',
      groups: ['abs'],
      name: { en: 'Decline ab bench', sk: 'Šikmá lavička na brucho' },
      alsoCalled: {
        en: ['decline sit-up bench', 'sit-up bench'],
        sk: ['lavička na brucho', 'lavička na ľahy-sedy'],
      },
      muscles: { en: 'Abs, front of the hips', sk: 'Brucho, ohýbače bedra' },
      spot: {
        en: 'A narrow, sloping bench with foam rollers at the higher end to hold your legs. It has no weight stack, and when you lie back your head is lower than your hips.',
        sk: 'Úzka naklonená lavička s penovými valcami na vyššom konci, ktoré držia nohy. Závažie nemá a v ľahu máš hlavu nižšie ako panvu.',
      },
      setup: {
        en: [
          'Set the flattest angle for your first sets.',
          'Sit at the high end and hook your legs between the rollers.',
          'Cross your arms on your chest and lean back slowly.',
          'Curl up from your shoulders, then lower without dropping.',
        ],
        sk: [
          'Na prvé série nastav čo najmenší sklon.',
          'Sadni si na vyšší koniec a nohy zachyť medzi valce.',
          'Ruky prekríž na hrudi a pomaly sa zakloň.',
          'Zdvíhaj sa postupne od ramien a dole sa spúšťaj pomaly.',
        ],
      },
      mistake: {
        en: 'Setting it too steep and pulling on your neck to get up. Flatten the bench, keep your hands on your chest and do half the range if you need to.',
        sk: 'Priveľký sklon a ťahanie za krk pri zdvihu. Sklon zmenši, ruky nechaj na hrudi a pokojne rob len polovičný rozsah.',
      },
      firstMonth: false,
      exercise: 'decline-sit-up',
    },
  ],
} satisfies MachinePartGuide
