import type { MachineGuideEntry } from './types.ts'

/** Stations that train the whole body: cables, racks, benches and free weights. */
export const multi: MachineGuideEntry[] = [
  {
    slug: 'functional-trainer-cable-station',
    groups: ['multi', 'arms', 'abs'],
    name: { en: 'Cable machine', sk: 'Protismerné kladky' },
    alsoCalled: {
      en: ['functional trainer', 'cable crossover', 'cable station'],
      sk: ['kladky', 'functional trainer', 'cable crossover'],
    },
    muscles: {
      en: 'Whole body: chest, back, shoulders, arms, glutes, abs',
      sk: 'Celé telo: hrudník, chrbát, ramená, ruky, zadok, brucho',
    },
    spot: {
      en: 'Two tall towers, each with a weight stack and a pulley that slides up and down. Handles clip onto the cables, and a beam with pull-up grips often joins the towers.',
      sk: 'Dve vysoké veže, každá má vlastné závažie a kladku, ktorá sa posúva hore a dole. Na lanká sa pripínajú rukoväte a veže často spája priečka s hrazdou.',
    },
    setup: {
      en: [
        'Clip on the handle you need, for example a rope for triceps.',
        'Pull the pin on the pulley, set the height and let it click in.',
        'Choose a light plate on the weight stack.',
        'Step away until the plates lift, then set your feet.',
      ],
      sk: [
        'Pripni rukoväť, ktorú potrebuješ, napríklad lano na triceps.',
        'Vytiahni poistku na kladke, nastav výšku a počkaj, kým zacvakne.',
        'Kolík v závaží zasuň na ľahkú váhu.',
        'Odstúp, kým sa závažie nezdvihne, a pevne sa postav.',
      ],
    },
    mistake: {
      en: 'Standing so close that the plates touch down between reps. Take one step away, so the cable stays tight for the whole set.',
      sk: 'Stojíš tak blízko, že závažie medzi opakovaniami dosadne. Urob krok od kladky, aby bolo lanko napnuté celú sériu.',
    },
    firstMonth: true,
    exercise: 'cable-triceps-pushdown',
  },
  {
    slug: 'smith-machine-multi-press',
    groups: ['multi', 'legs', 'glutes'],
    name: { en: 'Smith machine', sk: 'Multipress' },
    alsoCalled: {
      en: ['multi-press', 'Smith rack'],
      sk: ['Smith machine', 'Smithov stroj'],
    },
    muscles: { en: 'Thighs, glutes, chest, shoulders', sk: 'Stehná, zadok, hrudník, ramená' },
    spot: {
      en: 'A barbell fixed to two upright rails inside a frame, with a row of catches where you can hook it in. The bar slides up and down but never comes off the rails.',
      sk: 'Činka uchytená na dvoch zvislých koľajniciach v ráme, pozdĺž ktorých sú záchytky na jej zavesenie. Os sa posúva hore a dole, ale z koľajníc sa vybrať nedá.',
    },
    setup: {
      en: [
        'Set the safety stops just below the lowest point of your movement.',
        'Unhook the empty bar with a turn of the wrists and hook it back in.',
        'Do one set with the empty bar, because its weight differs between machines.',
        'Add the same plates on both sides.',
      ],
      sk: [
        'Bezpečnostné dorazy nastav tesne pod najnižší bod pohybu.',
        'Prázdnu os uvoľni pootočením zápästí a skús ju znova zavesiť.',
        'Jednu sériu urob s prázdnou osou, na každom stroji váži inak.',
        'Na obe strany nalož rovnaké kotúče.',
      ],
    },
    mistake: {
      en: 'Skipping the safety stops because the bar is on rails. Set them every time, and practise hooking the bar in before you add plates.',
      sk: 'Cvičenie bez dorazov, lebo činka je predsa na koľajniciach. Nastav ich zakaždým a zavesenie osi si vyskúšaj skôr, než naložíš kotúče.',
    },
    firstMonth: false,
    exercise: 'smith-machine-squat',
  },
  {
    slug: 'squat-rack-power-rack',
    groups: ['multi', 'legs'],
    name: { en: 'Squat rack (power rack)', sk: 'Klietka na drepy (power rack)' },
    alsoCalled: {
      en: ['power cage', 'squat cage', 'squat stand'],
      sk: ['stojan na drepy', 'klietka', 'squat rack'],
    },
    muscles: { en: 'Thighs, glutes, back, chest, shoulders', sk: 'Stehná, zadok, chrbát, hrudník, ramená' },
    spot: {
      en: 'Four upright posts with rows of holes, two hooks that hold a loose barbell and two long safety bars. A simple squat stand has only two posts.',
      sk: 'Štyri zvislé stĺpiky s radom dier, dva háky s voľne položenou činkou a dve dlhé bezpečnostné tyče. Jednoduchý stojan na drepy má len dva stĺpiky.',
    },
    setup: {
      en: [
        'Set the hooks a little below shoulder height.',
        'Set both safety bars just below the height of the bar at the bottom of your squat.',
        'Do your first sets with the empty bar.',
        'Load both sides evenly and close the collars.',
      ],
      sk: [
        'Háky nastav o niečo nižšie, ako máš ramená.',
        'Bezpečnostné tyče nastav na oboch stranách tesne pod výšku, v ktorej máš činku dole v drepe.',
        'Prvé série urob s prázdnou osou.',
        'Obe strany nalož rovnako a kotúče zaisti uzávermi.',
      ],
    },
    mistake: {
      en: 'Setting the hooks so high that you have to lift the bar off on tiptoe. Lower them until you can take the bar by straightening slightly bent knees.',
      sk: 'Háky sú tak vysoko, že činku dvíhaš na špičkách. Daj ich nižšie, aby na vybratie činky stačilo vystrieť mierne pokrčené kolená.',
    },
    firstMonth: false,
    exercise: 'barbell-back-squat',
  },
  {
    slug: 'adjustable-bench',
    groups: ['multi'],
    name: { en: 'Adjustable bench', sk: 'Polohovateľná lavička' },
    alsoCalled: {
      en: ['incline bench', 'weight bench'],
      sk: ['nastaviteľná lavička', 'šikmá lavička'],
    },
    muscles: { en: 'Chest, shoulders, back, arms', sk: 'Hrudník, ramená, chrbát, ruky' },
    spot: {
      en: 'A padded bench with a separate seat and a backrest that moves in steps from flat to almost upright. Look for the row of notches or holes under the backrest.',
      sk: 'Polstrovaná lavička so samostatným sedadlom a operadlom, ktoré sa po stupňoch nastavuje od roviny takmer do zvislej polohy. Pod operadlom má rad zárezov alebo dier.',
    },
    setup: {
      en: [
        'Put the bench where you have free space on both sides.',
        'Lift the backrest and lock it into the notch you want.',
        'Tilt the seat up a little for incline work, so you do not slide down.',
        'Press on the backrest with your hand to check that it holds.',
      ],
      sk: [
        'Lavičku postav tak, aby po oboch stranách zostalo voľné miesto.',
        'Operadlo zdvihni a zaisti vo zvolenom záreze.',
        'Pri šikmej polohe trochu zdvihni aj sedadlo, aby telo nekĺzalo dole.',
        'Zatlač rukou na operadlo a over si, že drží.',
      ],
    },
    mistake: {
      en: 'Setting the backrest too steep for a chest press, which turns it into a shoulder press. One or two notches above flat is enough.',
      sk: 'Príliš strmé operadlo pri tlakoch na hrudník, z ktorých sú potom tlaky na ramená. Stačí jeden alebo dva stupne nad rovinou.',
    },
    firstMonth: true,
    exercise: 'incline-dumbbell-press',
  },
  {
    slug: 'dumbbell-rack-free-weights',
    groups: ['multi'],
    name: { en: 'Dumbbell rack', sk: 'Jednoručky' },
    alsoCalled: {
      en: ['dumbbells', 'free weights'],
      sk: ['jednoručné činky', 'stojan s jednoručkami', 'voľné váhy'],
    },
    muscles: { en: 'Whole body, depending on the exercise', sk: 'Celé telo, podľa zvoleného cviku' },
    spot: {
      en: 'A long rack with rows of short weights, each with a handle in the middle, sorted from light to heavy. The number on the end is the weight of one dumbbell.',
      sk: 'Dlhý stojan s radmi krátkych činiek s rukoväťou uprostred, zoradených od ľahkých po ťažké. Číslo na konci je váha jednej jednoručky.',
    },
    setup: {
      en: [
        'Take a light pair and lift it with bent knees and a straight back.',
        'Step away from the rack so other people can reach it.',
        'Do one easy set to check the weight.',
        'Put the pair back on the spot with the same number.',
      ],
      sk: [
        'Vezmi ľahký pár, pokrč pri tom kolená a chrbát drž rovný.',
        'Odstúp od stojana, aby sa k nemu dostali aj ostatní.',
        'Urob jednu ľahkú sériu a over si, či ti váha sedí.',
        'Pár vráť na miesto s rovnakým číslom.',
      ],
    },
    mistake: {
      en: 'Swinging the weight up with your whole body. If you need momentum, go down one size and lower each rep slowly.',
      sk: 'Vyhadzovanie činky švihom celého tela. Ak si potrebuješ pomáhať, vezmi o stupeň ľahšiu a spúšťaj ju pomaly.',
    },
    firstMonth: true,
    exercise: 'dumbbell-goblet-squat',
  },
  {
    slug: 'trx-suspension-trainer',
    groups: ['multi'],
    name: { en: 'Suspension trainer (TRX)', sk: 'Závesný systém (TRX)' },
    alsoCalled: {
      en: ['TRX', 'TRX straps', 'suspension straps'],
      sk: ['TRX', 'TRX popruhy', 'závesné popruhy'],
    },
    muscles: { en: 'Back, chest, arms, legs, abs', sk: 'Chrbát, hrudník, ruky, nohy, brucho' },
    spot: {
      en: 'Two long straps hanging from a beam or a frame, each with a handle and a loop for your foot at the end. There are no weights, your own body is the load.',
      sk: 'Dva dlhé popruhy zavesené na hrazde alebo ráme, na konci s rukoväťou a slučkou na chodidlo. Závažie nemajú, cvičíš s váhou vlastného tela.',
    },
    setup: {
      en: [
        'Pull hard on the straps to check that the anchor holds.',
        'Set both straps to the same length.',
        'Hold the handles, lean back and keep your body in one line.',
        'Stand more upright to make it easier, lean further to make it harder.',
      ],
      sk: [
        'Silno potiahni za popruhy a over si, že úchyt drží.',
        'Oba popruhy nastav na rovnakú dĺžku.',
        'Chyť rukoväte, zakloň sa a telo drž v jednej línii.',
        'Vzpriamenejší postoj cvik uľahčí, väčší náklon ho sťaží.',
      ],
    },
    mistake: {
      en: 'Letting your hips sag or the straps go loose. Tighten your glutes and stand more upright until you can hold one straight line.',
      sk: 'Prepadnutá panva alebo uvoľnené popruhy. Stiahni zadok a postav sa vzpriamenejšie, kým neudržíš telo rovné.',
    },
    firstMonth: true,
    exercise: 'trx-row',
  },
]
