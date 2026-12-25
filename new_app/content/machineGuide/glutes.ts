import type { MachinePartGuide } from './types.ts'

export const glutes = {
  page: {
    part: 'glutes',
    label: { en: 'Glute machines', sk: 'Stroje na zadok' },
    seoTitle: {
      en: 'Glute machines at the gym: names and pictures | LIFTAG',
      sk: 'Stroje na zadok vo fitku: názvy a obrázky | LIFTAG',
    },
    description: {
      en: 'Glute machines at the gym with photos: hip thrust, abductor, kickback and more. What each one is called, how to set it up and where to start.',
      sk: 'Stroje na zadok vo fitku s fotkami: hip thrust, abduktor, zanožovanie a ďalšie. Ako sa ktorý volá, ako si ho nastaviť a na ktorom začať.',
    },
    h1: {
      en: 'Glute machines at the gym: names, pictures and how to use them',
      sk: 'Stroje na zadok vo fitku: názvy, obrázky a ako ich používať',
    },
    answer: {
      en: 'The main glute machines are the hip thrust machine (you push your hips up), the hip abductor (you push your knees apart) and the glute kickback machine (you push one foot back). The leg press trains the glutes too. Start with the hip thrust machine and the hip abductor, because both support your body and are quick to learn.',
      sk: 'Základné stroje na zadok sú hip thrust (tlačíš boky hore), abduktor (tlačíš kolená od seba) a stroj na zanožovanie (tlačíš jednu nohu dozadu). Zadok precvičí aj leg press. Začni strojom na hip thrust a abduktorom, lebo na oboch máš telo opreté a pohyb sa naučíš rýchlo.',
    },
    intro: {
      en: 'Glute machines train two movements. Straightening the hip is the job of the hip thrust, the kickback machines, the kneeling isolator and the reverse hyper. Moving the leg out to the side is the job of the two abductor machines. One machine from each group is enough to begin with, so it is fine if your gym has only two or three of these.',
      sk: 'Stroje na zadok precvičujú dva pohyby. Vystieranie v bedrách robíš na hip thruste, na strojoch na zanožovanie, na stroji na zadok v kľaku a na stroji reverse hyper. Pohyb nohy do strany robíš na oboch abduktoroch. Na začiatok stačí jeden stroj z každej skupiny, takže nevadí, ak v tvojom fitku majú len dva či tri z nich.',
    },
    starter: {
      title: { en: 'A first glute session on machines', sk: 'Prvý tréning zadku na strojoch' },
      lead: {
        en: 'Do it twice a week, with at least one rest day between. Warm up with 5–10 minutes of easy cardio and one lighter set, and rest 60–120 seconds between sets. The kickback is listed on a cable. If your gym has a kickback machine, use it for the same sets. If you have a heart, metabolic or kidney condition, get chest pain or dizziness, are pregnant, or are recovering from an injury or surgery, talk to a doctor first.',
        sk: 'Cvič ho dvakrát do týždňa s aspoň jedným dňom voľna medzi tréningami. Zahrej sa 5–10 minútami ľahkého kardia a jednou ľahšou sériou, medzi sériami oddychuj 60–120 sekúnd. Zanožovanie je tu na kladke. Ak má tvoje fitko stroj na zanožovanie, urob rovnaké série na ňom. Pri ochorení srdca, obličiek alebo metabolizmu, pri bolesti na hrudi či závratoch, v tehotenstve a po zranení alebo operácii sa najprv poraď s lekárom.',
      },
      items: [
        { exercise: 'machine-hip-thrust', sets: 3, reps: [8, 12] },
        { exercise: 'seated-leg-press', sets: 2, reps: [8, 12] },
        { exercise: 'seated-machine-hip-abduction', sets: 2, reps: [8, 12] },
        { exercise: 'cable-glute-kickback', sets: 2, reps: [8, 12], unit: 'reps-side' },
      ],
    },
    faqs: {
      en: [
        {
          question: 'What is the machine called where you kick your leg back?',
          answer: 'It is the glute kickback machine, also called a rear kick or donkey kick machine. You lean on a pad and push one foot back against a plate or roller. If your gym does not have one, attach an ankle strap to a low cable and do the same movement there.',
        },
        {
          question: 'Does the hip abductor machine build your glutes?',
          answer: 'It trains the side of the glutes, the smaller muscles that move your leg outwards. The largest glute muscle works hardest when you straighten your hips. Use the abductor together with a hip thrust or a leg press and you cover both.',
        },
        {
          question: 'How do I use the leg press for glutes?',
          answer: 'Put your feet a little higher and slightly wider on the platform, then lower it as far as you can while your lower back stays flat on the pad. Push through the whole foot. This bends your hips more, so the glutes take a bigger share, but your front thighs still work.',
        },
        {
          question: 'What can I do if my gym has no hip thrust machine?',
          answer: 'Start with a glute bridge on a mat: lie on your back, feet flat, and push your hips up. When that is easy, do the hip thrust with your upper back on a bench and a padded barbell across your hips, or use a Smith machine. The movement is the same, only the setup takes longer.',
        },
        {
          question: 'How often should I train glutes?',
          answer: 'Twice a week works well for most beginners. What matters more is the weekly total: with the same number of sets, how often you train a muscle makes little difference (Schoenfeld 2019). For growth, the 2026 ACSM guidance is about 10 or more sets per muscle a week, and you can build up to that over time.',
        },
      ],
      sk: [
        {
          question: 'Ako sa volá stroj, na ktorom sa zanožuje?',
          answer: 'Je to stroj na zanožovanie, často sa mu hovorí aj glute kickback alebo len kickback. Opieraš sa hrudníkom a jednou nohou tlačíš dozadu proti platni alebo valcu. Ak ho v tvojom fitku nemajú, daj si na členok manžetu, pripni ju na spodnú kladku a urob rovnaký pohyb tam.',
        },
        {
          question: 'Pomáha abduktor na zadok?',
          answer: 'Áno, precvičuje bočnú časť zadku, teda menšie svaly, ktoré odťahujú nohu do strany. Najväčší sedací sval pracuje najviac pri vystieraní v bedrách. Preto abduktor kombinuj s hip thrustom alebo leg pressom a máš pokryté oboje.',
        },
        {
          question: 'Ako cvičiť leg press na zadok?',
          answer: 'Chodidlá daj na platforme o niečo vyššie a trochu širšie a spúšťaj ju len tak hlboko, kým ti spodný chrbát ostáva na opierke. Tlač celým chodidlom. V bedrách sa tak viac ohneš a zadok preberie väčšiu časť práce, predné stehná však budú pracovať stále.',
        },
        {
          question: 'Čo ak vo fitku nemajú stroj na hip thrust?',
          answer: 'Začni cvikom glute bridge na podložke: ľahni si na chrbát, chodidlá polož na zem a boky tlač hore. Keď ti to pôjde ľahko, opri si lopatky o lavičku a cez boky si daj veľkú činku s penovou vložkou alebo použi multipress. Pohyb je rovnaký, len príprava trvá dlhšie.',
        },
        {
          question: 'Koľkokrát do týždňa cvičiť zadok?',
          answer: 'Väčšine začiatočníkov vyhovuje dvakrát do týždňa. Dôležitejší je týždenný súčet: pri rovnakom počte sérií je takmer jedno, na koľko dní ich rozdelíš (Schoenfeld 2019). Na rast svalov odporúča ACSM (2026) približne 10 a viac sérií na sval týždenne. Dostať sa k tomu môžeš postupne.',
        },
      ],
    },
  },
  machines: [
    {
      slug: 'hip-thrust-machine',
      groups: ['glutes'],
      name: { en: 'Hip thrust machine', sk: 'Hip thrust na stroji' },
      alsoCalled: {
        en: ['glute drive', 'glute bridge machine'],
        sk: ['hip thrust stroj', 'glute drive'],
      },
      muscles: { en: 'Glutes, back thighs', sk: 'Zadok, zadné stehná' },
      spot: {
        en: 'A low seat with a thick padded bar or belt across your hips, a back pad behind you and a footplate in front. Weight plates usually go on the sides.',
        sk: 'Nízke sedadlo, cez boky hrubý vypolstrovaný valec alebo pás, za chrbtom opierka a vpredu platforma na nohy. Po stranách sa zvyčajne nakladajú kotúče.',
      },
      setup: {
        en: [
          'Sit down and place the padded bar or belt across your hip crease.',
          'Rest your back on the pad, just below the shoulder blades.',
          'Place your feet so your shins are about vertical at the top.',
          'Release the safety, push your hips up, pause and lower slowly.',
        ],
        sk: [
          'Sadni si a valec alebo pás si polož cez boky, do ohybu bedier.',
          'Chrbát opri o opierku tesne pod lopatkami.',
          'Chodidlá daj tak, aby boli holene v hornej polohe približne zvislé.',
          'Odisti poistku, zatlač boky hore, na chvíľu zastav a pomaly spúšťaj.',
        ],
      },
      mistake: {
        en: 'Arching your lower back to get higher. Keep your ribs down and stop when your body is flat from shoulders to knees.',
        sk: 'Prehýbaš sa v chrbte, aby sa boky dostali vyššie. Rebrá drž dole a zastav, keď je telo od ramien po kolená v jednej rovine.',
      },
      firstMonth: true,
      exercise: 'machine-hip-thrust',
    },
    {
      slug: 'hip-abductor-machine',
      groups: ['glutes', 'legs'],
      name: { en: 'Hip abductor', sk: 'Abduktor' },
      alsoCalled: {
        en: ['outer thigh machine', 'abduction machine', 'yes/no machine'],
        sk: ['stroj na vonkajšie stehná', 'abduktory', 'roznožovanie v sede'],
      },
      muscles: { en: 'Side of the glutes', sk: 'Bočná časť zadku' },
      spot: {
        en: 'A seat with two upright pads at knee height. Your legs go between the pads and you push them apart. If you squeeze the pads together, you are on the adductor.',
        sk: 'Sedadlo a pred ním dve zvislé opierky vo výške kolien. Nohy patria medzi opierky a tlačíš ich od seba. Ak opierky stláčaš k sebe, sedíš na adduktore.',
      },
      setup: {
        en: [
          'Sit back with your legs between the two pads.',
          'Use the lever to bring the pads against the outside of your thighs.',
          'Push your knees apart, hold for a second, then return slowly.',
        ],
        sk: [
          'Sadni si až dozadu a nohy daj medzi opierky.',
          'Páčkou nastav opierky tak, aby sa dotýkali vonkajšej strany stehien.',
          'Tlač kolená od seba, na sekundu zastav a pomaly sa vráť.',
        ],
      },
      mistake: {
        en: 'Rocking your body to throw the pads open. Sit still, take less weight and do not let the stack slam on the way back.',
        sk: 'Rozkývaš celé telo, aby sa opierky pohli. Seď pokojne, zober menšiu váhu a pri návrate nenechaj závažie buchnúť.',
      },
      firstMonth: true,
      exercise: 'seated-machine-hip-abduction',
    },
    {
      slug: 'standing-glute-kickback-machine',
      groups: ['glutes'],
      name: { en: 'Standing glute kickback', sk: 'Zanožovanie v stoji' },
      alsoCalled: {
        en: ['glute kickback machine', 'rear kick machine', 'donkey kick machine'],
        sk: ['stroj na zanožovanie', 'glute kickback', 'kickback na stroji'],
      },
      muscles: { en: 'Glutes, back thighs', sk: 'Zadok, zadné stehná' },
      spot: {
        en: 'A chest pad with two handles, a small platform to stand on and a hinged arm with a footplate or roller behind you. You lean in and push one foot back.',
        sk: 'Opierka na hrudník s dvoma rukoväťami, malá plošina na státie a za tebou pohyblivé rameno s platňou alebo valcom. Opieraš sa dopredu a jednou nohou tlačíš dozadu.',
      },
      setup: {
        en: [
          'Set the chest pad so you can lean on it with a straight back.',
          'Stand on one leg and put the other foot against the moving plate.',
          'Hold the handles and tighten your stomach.',
          'Push the foot back, return slowly and switch legs after the full set.',
        ],
        sk: [
          'Opierku nastav tak, aby sa o ňu dalo oprieť s rovným chrbtom.',
          'Postav sa na jednu nohu a druhou sa zapri do pohyblivej platne.',
          'Chyť sa rukovätí a spevni brucho.',
          'Zatlač nohu dozadu, pomaly ju vráť a nohy vymeň až po celej sérii.',
        ],
      },
      mistake: {
        en: 'Swinging the leg high and arching your back. Stop when your thigh is in line with your body.',
        sk: 'Švihneš nohou vysoko a prehneš sa v chrbte. Zastav, keď je stehno v jednej línii s telom.',
      },
      firstMonth: true,
      exercise: 'standing-machine-glute-kickback',
    },
    {
      slug: 'kneeling-glute-isolator-machine',
      groups: ['glutes'],
      name: { en: 'Kneeling glute isolator', sk: 'Stroj na zadok v kľaku' },
      alsoCalled: {
        en: ['glute isolator'],
        sk: ['kneeling glute isolator', 'glute isolator'],
      },
      muscles: { en: 'Glutes', sk: 'Zadok' },
      spot: {
        en: 'A wide knee pad, two padded rolls at hip height and a long roller on a moving arm for your upper back. You kneel and straighten your hips against the roller.',
        sk: 'Široká podložka pod kolená, dva valčeky vo výške bokov a na pohyblivom ramene dlhý valec pre horný chrbát. Kľačíš a proti valcu sa vystieraš v bedrách.',
      },
      setup: {
        en: [
          'Set the pads so the two rolls support the front of your hips.',
          'Kneel on the pad and brace your feet against the support behind you.',
          'Rest your upper back against the long roller.',
          'Bend forward at the hips, then straighten until your body is upright.',
        ],
        sk: [
          'Opierky nastav tak, aby ti valčeky podopierali boky spredu.',
          'Kľakni si na podložku a chodidlá zapri o opierku za sebou.',
          'Horný chrbát opri o dlhý valec.',
          'Predkloň sa v bedrách a potom sa vystri, kým nie je trup vzpriamený.',
        ],
      },
      mistake: {
        en: 'Leaning back past upright, so your lower back takes over. Stop when you are kneeling tall and squeeze your glutes there.',
        sk: 'Zakláňaš sa za zvislú polohu a prácu preberá spodný chrbát. Zastav vo vzpriamenom kľaku a tam stiahni zadok.',
      },
      firstMonth: false,
      exercise: 'kneeling-glute-isolator',
    },
    {
      slug: 'pendulum-kickback-machine',
      groups: ['glutes'],
      name: { en: 'Pendulum kickback', sk: 'Pendulum kickback' },
      alsoCalled: {
        en: ['pendulum glute kickback', 'kneeling glute kickback'],
        sk: ['zanožovanie v kľaku', 'kyvadlový kickback'],
      },
      muscles: { en: 'Glutes, back thighs', sk: 'Zadok, zadné stehná' },
      spot: {
        en: 'A frame with a chest pad, a small knee pad and a long swinging arm loaded with plates. You support yourself on one knee and push the other foot back in an arc.',
        sk: 'Rám s opierkou na hrudník, malou podložkou pod koleno a dlhým výkyvným ramenom, na ktoré sa nakladajú kotúče. Jedným kolenom sa opieraš a druhou nohou tlačíš po oblúku dozadu.',
      },
      setup: {
        en: [
          'Rest your chest on the upper pad and one knee on the small pad.',
          'Place the other foot against the support on the moving arm.',
          'Hold the handles and keep your hips level.',
          'Push back until your thigh lines up with your body, then return slowly.',
        ],
        sk: [
          'Hrudník opri o hornú opierku a jedno koleno polož na malú podložku.',
          'Druhou nohou sa zapri do opierky na pohyblivom ramene.',
          'Chyť sa rukovätí a boky drž v rovine.',
          'Tlač dozadu, kým stehno nie je v línii s telom, a pomaly sa vráť.',
        ],
      },
      mistake: {
        en: 'Twisting your hips open to push further. Use less weight and keep both hip bones facing the pad.',
        sk: 'Vytáčaš boky do strany, aby noha zašla ďalej. Zober menšiu váhu a obe bedrové kosti nechaj smerovať k opierke.',
      },
      firstMonth: false,
      exercise: 'pendulum-kickback',
    },
    {
      slug: 'standing-abductor-machine',
      groups: ['glutes'],
      name: { en: 'Standing hip abductor', sk: 'Abduktor v stoji' },
      alsoCalled: {
        en: ['standing abduction machine', 'standing outer thigh machine'],
        sk: ['abdukcia v stoji', 'roznožovanie v stoji'],
      },
      muscles: { en: 'Side of the glutes', sk: 'Bočná časť zadku' },
      spot: {
        en: 'A raised platform to stand on, two upright pads for the outside of your legs and long handles beside the weight stack. There is no seat, you press both legs apart while standing.',
        sk: 'Vyvýšená plošina na státie, dve zvislé opierky na vonkajšiu stranu nôh a dlhé madlá pri závaží. Nemá sedadlo, nohy tlačíš od seba v stoji.',
      },
      setup: {
        en: [
          'Step onto the platform and hold both handles.',
          'Rest the outside of your legs against the two pads.',
          'Bend your knees and hips slightly and keep your back straight.',
          'Press your legs apart, pause and let them come back slowly.',
        ],
        sk: [
          'Postav sa na plošinu a chyť sa oboch madiel.',
          'Vonkajšiu stranu nôh opri o obe opierky.',
          'Mierne pokrč kolená aj bedrá a chrbát drž rovný.',
          'Tlač nohy od seba, na chvíľu zastav a pomaly ich vráť.',
        ],
      },
      mistake: {
        en: 'Bouncing or swaying to move more weight. Keep your upper body still and shorten the range if you have to.',
        sk: 'Hojdáš sa alebo pružíš, aby sa pohla väčšia váha. Trup drž v pokoji a v prípade potreby skráť rozsah pohybu.',
      },
      firstMonth: true,
      exercise: 'standing-machine-hip-abduction',
    },
    {
      slug: 'reverse-hyper-machine',
      groups: ['glutes', 'back'],
      name: { en: 'Reverse hyper', sk: 'Reverse hyper' },
      alsoCalled: {
        en: ['reverse hyperextension machine'],
        sk: ['obrátená hyperextenzia', 'reverzná hyperextenzia'],
      },
      muscles: { en: 'Glutes, back thighs, lower back', sk: 'Zadok, zadné stehná, spodný chrbát' },
      spot: {
        en: 'A high padded table with a weighted pendulum under one end and a strap or roller for your ankles. You lie on your stomach with your legs hanging off the edge.',
        sk: 'Vysoký vypolstrovaný stôl, pod ktorým na jednom konci visí kyvadlo s kotúčmi a popruh alebo valec na členky. Ležíš na bruchu a nohy ti visia cez okraj.',
      },
      setup: {
        en: [
          'Start with little or no weight on the pendulum.',
          'Lie face down with your hip crease at the edge of the pad.',
          'Put your ankles in the strap and hold the handles.',
          'Lift your legs to body height, then lower them without swinging.',
        ],
        sk: [
          'Začni bez kotúčov alebo len s malou váhou.',
          'Ľahni si na brucho tak, aby bol ohyb bedier na okraji stola.',
          'Členky daj do popruhu a chyť sa rukovätí.',
          'Nohy zdvihni do úrovne tela a spúšťaj ich bez hojdania.',
        ],
      },
      mistake: {
        en: 'Throwing your legs up with momentum and bending your lower back. Start with a small range and stop when your legs are level with your body.',
        sk: 'Nohy vyhadzuješ švihom a prehýbaš sa v krížoch. Začni malým rozsahom a zastav, keď sú nohy v rovine s telom.',
      },
      firstMonth: false,
      exercise: 'reverse-hyperextension',
    },
    {
      slug: 'glute-ham-developer-ghd',
      groups: ['glutes', 'legs'],
      name: { en: 'GHD (glute-ham developer)', sk: 'GHD lavica' },
      alsoCalled: {
        en: ['glute-ham raise machine', 'GHR bench'],
        sk: ['glute ham developer', 'GHD stroj'],
      },
      muscles: { en: 'Back thighs, glutes', sk: 'Zadné stehná, zadok' },
      spot: {
        en: 'A frame with a large rounded pad, often split in two, and opposite it two pairs of ankle rollers in front of a footplate. It has no seat and no weight stack.',
        sk: 'Rám s veľkou zaoblenou opierkou, často rozdelenou na dve časti, a oproti nej dva páry valčekov na členky pred platňou na chodidlá. Nemá sedadlo ani závažie.',
      },
      setup: {
        en: [
          'Set the footplate so your lower thighs rest on the rounded pad.',
          'Lock your ankles between the rollers, feet flat on the plate.',
          'Start upright, body straight from knees to shoulders.',
          'Lower forward only as far as you can pull yourself back up.',
        ],
        sk: [
          'Platňu nastav tak, aby spodná časť stehien ležala na zaoblenej opierke.',
          'Členky zaisti medzi valčekmi a chodidlá opri o platňu.',
          'Začni vzpriamene, telo od kolien po ramená v jednej línii.',
          'Spúšťaj sa dopredu len potiaľ, odkiaľ sa ešte dokážeš vytiahnuť späť.',
        ],
      },
      mistake: {
        en: 'Folding at the hips to make the rep easier. Keep your body straight, shorten the range and help with your hands if you need to.',
        sk: 'Lámeš sa v bedrách, aby to bolo ľahšie. Telo drž rovné, skráť rozsah a ak treba, pomôž si rukami.',
      },
      firstMonth: false,
      exercise: 'glute-ham-raise',
    },
  ],
} satisfies MachinePartGuide
