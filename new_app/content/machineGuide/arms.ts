import type { MachinePartGuide } from './types.ts'

export const arms = {
  page: {
    part: 'arms',
    label: { en: 'Arm machines', sk: 'Stroje na ruky' },
    seoTitle: {
      en: 'Arm machines at the gym: names and pictures | LIFTAG',
      sk: 'Stroje na ruky vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Biceps and triceps machines with photos: what each one is called, how to recognise it, how to set it up and which two to start with.',
      sk: 'Stroje na biceps a triceps s fotkami: ako sa volajú, podľa čoho ich spoznáš, ako si ich nastavíš a ktoré dva ti na začiatok stačia.',
    },
    h1: {
      en: 'Arm machines at the gym: names, pictures and how to use them',
      sk: 'Stroje na ruky vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The arm machines at the gym are the seated biceps curl, the preacher curl, the arm curl with linked handles, the triceps extension and the seated dip machine, plus the Scott bench for free weights. The curl machines train the biceps, the extension and dip machines train the triceps. If you are new, start with two: the preacher curl machine and the seated dip machine.',
      sk: 'Medzi stroje na ruky vo fitku patria stroj na biceps v sede, Scottova lavica (stroj), stroj na biceps so spojenými rukoväťami, stroj na triceps a stroj na dipy v sede. K nim sa ráta aj klasická Scottova lavica na voľné váhy. Ak začínaš, stačia ti dva: strojová Scottova lavica (biceps) a stroj na dipy v sede (triceps).',
    },
    intro: {
      en: 'Every arm machine does one of two jobs. If you pull the handles up towards your shoulders, it trains the biceps on the front of the arm. If you push them down or away from you, it trains the triceps on the back. Find your machine by its photo, check how to recognise it, then set it up step by step.',
      sk: 'Každý stroj na ruky robí jednu z dvoch vecí. Ak rukoväte priťahuješ hore k ramenám, precvičuješ biceps na prednej strane ruky. Ak ich tlačíš dole alebo od seba, pracuje triceps na zadnej strane. Nájdi svoj stroj podľa fotky, over si, že je to on, a nastav si ho krok za krokom.',
    },
    starter: {
      title: {
        en: 'A short arm session for beginners',
        sk: 'Krátky tréning rúk pre začiatočníkov',
      },
      lead: {
        en: 'Add this to the end of a full-body workout. Rest 60 to 120 seconds between sets and stop each set when you could still do 2 or 3 more reps. If you have a heart, metabolic or kidney condition, chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Pridaj ho na koniec tréningu celého tela. Medzi sériami si daj prestávku 60 až 120 sekúnd a každú sériu ukonči, keď ti v zásobe ostávajú ešte 2–3 opakovania. Ak máš ochorenie srdca, obličiek alebo metabolizmu, bolesti na hrudi či závraty, si tehotná alebo sa zotavuješ po zranení či operácii, poraď sa najprv s lekárom.',
      },
      items: [
        { exercise: 'machine-dip', sets: 2, reps: [8, 12] },
        { exercise: 'machine-preacher-curl', sets: 2, reps: [8, 12] },
        { exercise: 'cable-triceps-pushdown', sets: 2, reps: [10, 12] },
        { exercise: 'standing-cable-bicep-curl', sets: 2, reps: [10, 12] },
      ],
    },
    faqs: {
      en: [
        {
          question: 'What is the biceps machine at the gym called?',
          answer: 'Look for “biceps curl”, “arm curl” or “preacher curl” on the label. On a preacher curl machine you lean your arms on a sloping pad in front of you. On a seated biceps curl machine you sit against a backrest and each arm has its own pad. They train the same muscle, so use the one where your elbows line up with the pivot.',
        },
        {
          question: 'What is the machine for the back of the arms called?',
          answer: 'It is the triceps extension machine or the seated dip machine. The triceps covers the back of the upper arm and works whenever you straighten your elbow against resistance. If your gym has neither, clip a rope to a high pulley on the cable machine and push it down.',
        },
        {
          question: 'What is the difference between a preacher curl machine and a Scott bench?',
          answer: 'Both have the same sloping arm pad. The machine adds a weight stack and handles that follow a fixed path. On a Scott bench you hold a barbell or a dumbbell yourself, so you also control the balance. The machine is easier to learn alone, because it guides the movement and you change the weight with a pin.',
        },
        {
          question: 'Do beginners need arm machines?',
          answer: 'Not in the first few weeks. Rows and pulldowns already work the biceps, and chest and shoulder presses work the triceps. If you want more, add one curl and one triceps exercise at the end of a full-body session, two sets each.',
        },
        {
          question: 'Do arm machines burn arm fat?',
          answer: 'No, they do not take fat off your arms in particular. A 2022 systematic review (Ramirez-Campillo et al., doi.org/10.5114/HM.2022.110373) found that exercises for one body part do not meaningfully reduce the fat there. What arm machines do is make the biceps and triceps stronger and, with enough hard sets, bigger.',
        },
      ],
      sk: [
        {
          question: 'Ako sa volá stroj na biceps vo fitku?',
          answer: 'Na štítku hľadaj „biceps curl“, „arm curl“ alebo „preacher curl“. Pri strojovej Scottovej lavici (preacher curl) sa rukami opieraš o šikmú podložku pred sebou. Pri stroji na biceps v sede máš za sebou operadlo a každá ruka má vlastnú podložku. Precvičujú ten istý sval, takže si vyber ten, na ktorom ti lakte sedia v osi stroja.',
        },
        {
          question: 'Ako sa volá stroj na zadnú stranu rúk?',
          answer: 'Je to stroj na triceps (triceps extension) alebo stroj na dipy v sede. Triceps tvorí zadnú stranu nadlaktia a pracuje vždy, keď vystieraš lakeť proti odporu. Ak vo fitku nie je ani jeden z nich, pripni na hornú kladku lano a sťahuj ho dole.',
        },
        {
          question: 'Aký je rozdiel medzi strojovou a klasickou Scottovou lavicou?',
          answer: 'Obe majú rovnakú šikmú podložku na ruky. Stroj má navyše závažie a rukoväte, ktoré idú po pevnej dráhe. Na klasickej Scottovej lavici držíš voľnú činku, takže musíš strážiť aj rovnováhu. Na stroji sa cvik ľahšie naučíš bez pomoci, lebo ti vedie pohyb a váhu meníš len kolíkom.',
        },
        {
          question: 'Potrebuje začiatočník stroje na ruky?',
          answer: 'V prvých týždňoch nie. Biceps pracuje už pri príťahoch a sťahovaní kladky, triceps pri tlakoch na hrudník a ramená. Ak chceš viac, pridaj na koniec tréningu celého tela jeden cvik na biceps a jeden na triceps, každý na dve série.',
        },
        {
          question: 'Spaľujú stroje na ruky tuk na rukách?',
          answer: 'Nie, cvičením rúk neschudneš práve na rukách. Systematický prehľad z roku 2022 (Ramirez-Campillo a kol., doi.org/10.5114/HM.2022.110373) ukázal, že cvičením jednej partie z nej tuk citeľne neubudne. Biceps a triceps však budú vďaka strojom silnejšie a pri dostatku náročných sérií aj väčšie.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'seated-biceps-curl-machine',
      groups: ['arms'],
      name: { en: 'Seated biceps curl machine', sk: 'Stroj na biceps v sede' },
      alsoCalled: {
        en: ['biceps curl machine', 'independent biceps curl'],
        sk: ['bicepsový stroj', 'biceps curl'],
      },
      muscles: { en: 'Biceps, front of the upper arm', sk: 'Biceps, predná strana nadlaktia' },
      spot: {
        en: 'An upright seat with a tall backrest and a separate pad for each upper arm, one on either side of you. The two handles hang low and move independently.',
        sk: 'Vzpriamené sedadlo s vysokým operadlom a po stranách samostatná podložka pre každé nadlaktie. Dve rukoväte visia nízko a každá sa pohybuje zvlášť.',
      },
      setup: {
        en: [
          'Set the seat so your upper arms rest fully on the side pads.',
          'Line your elbows up with the pivots of the machine.',
          'Sit back and hold the handles with your palms up and arms almost straight.',
          'Curl towards your shoulders, then take two to three seconds to lower.',
        ],
        sk: [
          'Sedadlo nastav tak, aby nadlaktia celé ležali na bočných podložkách.',
          'Lakte zarovnaj s osami otáčania stroja.',
          'Opri sa, rukoväte chyť podhmatom a začni s takmer vystretými rukami.',
          'Pritiahni rukoväte k ramenám a spúšťaj ich dve až tri sekundy.',
        ],
      },
      mistake: {
        en: 'Lifting your elbows off the pads to finish the rep. Choose a lighter weight and keep your upper arms still, so that only your forearms move.',
        sk: 'Dvíhanie lakťov z podložiek pri posledných opakovaniach. Uber váhu a nadlaktia nechaj ležať, hýbu sa len predlaktia.',
      },
      firstMonth: true,
      exercise: 'machine-seated-biceps-curl',
    },
    {
      slug: 'preacher-curl-machine',
      groups: ['arms'],
      name: { en: 'Preacher curl machine', sk: 'Scottova lavica (stroj)' },
      alsoCalled: {
        en: ['machine preacher curl', 'Scott curl machine'],
        sk: ['preacher curl', 'biceps na stroji'],
      },
      muscles: { en: 'Biceps, front of the upper arm', sk: 'Biceps, predná strana nadlaktia' },
      spot: {
        en: 'A small seat behind a wide, sloping arm pad, with two handles on the far side of the pad and a weight stack. There is no backrest, you lean forward onto the slope.',
        sk: 'Malé sedadlo a pred ním široká šikmá podložka na ruky. Za podložkou sú dve rukoväte a závažie. Operadlo chýba, opieraš sa dopredu o podložku.',
      },
      setup: {
        en: [
          'Set the seat so your armpits rest near the top edge of the pad.',
          'Lay the backs of both upper arms flat on the pad, shoulder-width apart.',
          'Put the pin on a light weight and hold the handles with your palms up.',
          'Curl up, then lower until your arms are almost straight.',
        ],
        sk: [
          'Sedadlo nastav tak, aby podpazušie siahalo k hornému okraju podložky.',
          'Zadnú stranu nadlaktí polož celú na podložku, ruky na šírku ramien.',
          'Kolík daj na ľahkú váhu a rukoväte chyť podhmatom.',
          'Pritiahni ich hore a spúšťaj, kým nemáš ruky takmer vystreté.',
        ],
      },
      mistake: {
        en: 'Dropping the weight so it pulls your elbows straight at the bottom. Lower it slowly and stop just before your arms lock.',
        sk: 'Rýchle spustenie váhy, ktorá ti dole trhne lakťami. Spúšťaj ju pomaly a zastav tesne pred úplným vystretím rúk.',
      },
      firstMonth: true,
      exercise: 'machine-preacher-curl',
    },
    {
      slug: 'scott-bench',
      groups: ['arms'],
      name: { en: 'Scott bench', sk: 'Scottova lavica' },
      alsoCalled: {
        en: ['preacher bench', 'preacher curl bench'],
        sk: ['lavica na biceps', 'preacher bench'],
      },
      muscles: { en: 'Biceps, forearms', sk: 'Biceps, predlaktia' },
      spot: {
        en: 'The same seat and sloping arm pad as the preacher curl machine, but with no weight stack and no handles. Two hooks in front of the pad usually hold a short barbell.',
        sk: 'Rovnaké sedadlo a šikmá podložka ako na strojovej verzii, ale bez závažia a bez rukovätí. Pred podložkou bývajú dva háky na odloženie krátkej činky.',
      },
      setup: {
        en: [
          'Set the seat so your armpits sit near the top of the pad.',
          'Put an empty EZ bar on the hooks, or bring one light dumbbell.',
          'Rest your upper arms on the pad and take the bar with your palms up.',
          'Lower slowly, stop before your elbows lock, then curl back up.',
        ],
        sk: [
          'Sedadlo nastav tak, aby podpazušie siahalo k hornému okraju podložky.',
          'Na háky polož prázdnu EZ činku alebo si vezmi jednu ľahkú jednoručku.',
          'Nadlaktia opri o podložku a činku chyť podhmatom.',
          'Spúšťaj pomaly, zastav pred vystretím lakťov a zdvihni ju späť.',
        ],
      },
      mistake: {
        en: 'Starting with the weight you curl standing up. The pad stops your body from helping, so begin with the empty bar and add small plates later.',
        sk: 'Rovnaká váha ako pri bicepse v stoji. Na podložke si telom nepomôžeš, preto začni s prázdnou činkou a malé kotúče pridaj neskôr.',
      },
      firstMonth: false,
      exercise: 'ez-bar-preacher-curl',
    },
    {
      slug: 'dependent-biceps-curl-machine',
      groups: ['arms'],
      name: { en: 'Arm curl machine (linked handles)', sk: 'Stroj na biceps so spojenými rukoväťami' },
      alsoCalled: {
        en: ['arm curl machine', 'dependent biceps curl'],
        sk: ['bicepsový stroj', 'arm curl'],
      },
      muscles: { en: 'Biceps, front of the upper arm', sk: 'Biceps, predná strana nadlaktia' },
      spot: {
        en: 'A seat and an angled arm pad, like the preacher curl machine, but both handles sit on one shared lever. When you move one hand, the other handle moves with it.',
        sk: 'Sedadlo a šikmá podložka ako na Scottovej lavici, no obe rukoväte sú na jednom spoločnom ramene. Keď pohneš jednou, druhá ide s ňou.',
      },
      setup: {
        en: [
          'Adjust the seat until the backs of your upper arms lie flat on the pad.',
          'Match your elbows to the round pivot at the side of the machine.',
          'Hold both handles with your palms up and keep your chest lifted.',
          'Pull with both arms equally, then lower slowly.',
        ],
        sk: [
          'Sedadlo nastav tak, aby zadná strana nadlaktí celá ležala na podložke.',
          'Lakte daj do roviny s okrúhlou osou na boku stroja.',
          'Obe rukoväte chyť podhmatom a hrudník drž vypnutý.',
          'Ťahaj oboma rukami rovnako a potom pomaly spúšťaj.',
        ],
      },
      mistake: {
        en: 'Letting the stronger arm do the work, because the handles move together anyway. Pull evenly with both hands, and train each arm alone with a dumbbell now and then.',
        sk: 'Silnejšia ruka ťahá za obe, veď rukoväte idú spolu. Zaber oboma rukami rovnako a občas precvič každú zvlášť s jednoručkou.',
      },
      firstMonth: true,
      exercise: 'dependent-biceps-curl',
    },
    {
      slug: 'triceps-extension-machine',
      groups: ['arms'],
      name: { en: 'Triceps extension machine', sk: 'Stroj na triceps' },
      alsoCalled: {
        en: ['arm extension machine', 'seated triceps extension'],
        sk: ['tricepsový stroj', 'tricepsové extenzie na stroji', 'triceps extension'],
      },
      muscles: { en: 'Triceps, back of the upper arm', sk: 'Triceps, zadná strana nadlaktia' },
      spot: {
        en: 'A seat with a small backrest in front of an almost flat arm pad. The handles start up near your face and travel down and away as you straighten your arms.',
        sk: 'Sedadlo s malým operadlom a pred ním takmer vodorovná podložka na ruky. Rukoväte sú na začiatku pri tvári a pri vystieraní rúk idú dole a od teba.',
      },
      setup: {
        en: [
          'Set the seat so your upper arms lie flat on the pad.',
          'Line your elbows up with the pivot and keep them shoulder-width apart.',
          'Sit against the backrest and hold the handles with straight wrists.',
          'Straighten your arms, then let the elbows bend slowly again.',
        ],
        sk: [
          'Sedadlo nastav tak, aby nadlaktia ležali celé na podložke.',
          'Lakte zarovnaj s osou stroja a drž ich na šírku ramien.',
          'Opri sa o operadlo a rukoväte chyť s rovným zápästím.',
          'Vystri ruky a potom lakte pomaly znova ohni.',
        ],
      },
      mistake: {
        en: 'Raising your shoulders and pushing with your body. Take some weight off, keep your shoulders down and let only the elbows move.',
        sk: 'Dvíhanie ramien a tlačenie celým telom. Uber váhu, ramená drž dole a pohyb nechaj len na lakte.',
      },
      firstMonth: true,
      exercise: 'machine-triceps-extension',
    },
    {
      slug: 'dip-machine',
      groups: ['arms', 'chest'],
      name: { en: 'Seated dip machine', sk: 'Stroj na dipy v sede' },
      alsoCalled: {
        en: ['triceps dip machine', 'triceps press machine'],
        sk: ['bradlá na stroji', 'tlak na triceps na stroji', 'dip machine'],
      },
      muscles: { en: 'Triceps, chest, front of the shoulders', sk: 'Triceps, hrudník, predné ramená' },
      spot: {
        en: 'A seat with a backrest and two handles at your sides, at about chest height, that you push down towards the floor. Many have a padded roller that holds your thighs in place.',
        sk: 'Sedadlo s operadlom a dve rukoväte po stranách, približne vo výške hrudníka, ktoré tlačíš dole k zemi. Často má aj valec, ktorý ti pridrží stehná.',
      },
      setup: {
        en: [
          'Set the seat so the handles start beside your lower chest.',
          'Slide your thighs under the roller, or plant both feet if there is none.',
          'Sit back, pull your shoulders down and grip the handles.',
          'Push down until your arms are almost straight, then return slowly.',
        ],
        sk: [
          'Sedadlo nastav tak, aby rukoväte začínali vedľa spodnej časti hrudníka.',
          'Stehná zasuň pod valec. Ak ho stroj nemá, zapri sa chodidlami o zem.',
          'Opri sa, ramená stiahni dole a chyť rukoväte.',
          'Tlač dole, kým nemáš ruky takmer vystreté, a pomaly sa vráť.',
        ],
      },
      mistake: {
        en: 'Letting the handles come up so high that your shoulders roll forward. Stop the return when your elbows reach about a right angle.',
        sk: 'Rukoväte pustíš tak vysoko, že sa ti ramená vytočia dopredu. Pri návrate zastav, keď majú lakte približne pravý uhol.',
      },
      firstMonth: true,
      exercise: 'machine-dip',
    },
  ],
} satisfies MachinePartGuide
