export const origin = 'https://liftag.fit'
export const guide = '/dev/gym-software-guide'
export const gymApi = '/dev/gym-api'
export const locales = ['en', 'sk']
export const channels = ['linkedin', 'facebook', 'newsletter']
export const variants = ['decision', 'member', 'staff', 'sync', 'access']

export function localPath(locale, path) {
  return (locale === 'sk' ? '/sk' : '') + path
}

// All campaign and proof links stay on the Dev site. Guide and API readers
// choose their own next step. Other drafts open a matching editable brief.
export function landingPage(variant) {
  if (variant === 'decision') return guide
  if (variant === 'sync') return gymApi
  return '/dev'
}

// Keep receipts from earlier editions valid without returning those drafts to
// the queue. An archived ID cannot be used for a new publication.
export const archivedIds = [
  ['decision', 'walkthrough'], ['member', 'first-set'], ['staff', 'second-site'], ['sync', 'cancellation'],
].flatMap(([variant, edition]) =>
  locales.flatMap(locale => channels.map(channel => [locale, variant, channel, edition].join('-'))),
)

// Change the edition for a new example. Proofreading keeps the ID stable.
const campaigns = [
  {
    edition: 'two-clubs',
    variant: 'decision',
    en: {
      linkedin: 'You’re opening a second gym. A member has a pass for the first club and wants to book a class at the new one. What should the booking screen say?\n\nThat answer belongs in the brief for your gym software. At LIFTAG Dev we build gym SaaS platforms under your brand, with membership rules, bookings and a workspace for staff.\n\nOur guide helps you decide which parts to buy, connect or build for your clubs.',
      facebook: 'Opening another gym? Can members use the same pass at both clubs, and do classes cost extra? LIFTAG Dev builds software around those decisions, with a booking app for members and a workspace for reception. Use our guide to plan your first version.',
      subject: 'Will the same membership work at your second gym?',
      newsletter: 'Before you compare gym software, try booking a class at a second club with a single-club pass. What should the member see? Who can make an exception? LIFTAG Dev builds branded gym platforms that reflect the way you sell memberships and run classes. Our guide will help you decide where a custom build is worth the investment.',
    },
    sk: {
      linkedin: 'Otvárate druhú pobočku. Člen s permanentkou do prvej si chce rezervovať miesto na lekcii v novej pobočke. Čo mu má aplikácia ponúknuť?\n\nAj takáto otázka patrí do zadania pre vývojárov. V LIFTAG Dev vám vyvinieme vlastnú SaaS platformu pod značkou vášho fitka. Prispôsobíme ju pravidlám členstva, rezerváciám aj práci recepcie.\n\nV našom sprievodcovi sa dozviete, kedy sa oplatí kúpiť hotový systém, prepojiť existujúce nástroje alebo si dať softvér vyvinúť na mieru.',
      facebook: 'Otvárate ďalšie fitko? Bude jedna permanentka platiť v oboch pobočkách? Bude sa za skupinové lekcie doplácať? V LIFTAG Dev vám podľa týchto pravidiel navrhneme aplikáciu pre členov aj systém pre recepciu. Náš sprievodca vám pomôže vybrať, čím začať.',
      subject: 'Bude permanentka platiť aj v druhej pobočke?',
      newsletter: 'Pri výbere softvéru si skúste rezervovať lekciu v druhej pobočke s permanentkou, ktorá platí len v prvej. Čo uvidí člen? Kto môže povoliť výnimku? V LIFTAG Dev vyvíjame systémy pod značkou vášho fitka podľa toho, ako predávate členstvá a organizujete lekcie. V sprievodcovi zistíte, kedy sa vám oplatí vývoj na mieru.',
    },
  },
  {
    edition: 'last-place',
    variant: 'member',
    en: {
      linkedin: 'One place opens in tonight’s class. Who gets first refusal, and how long do they have to book?\n\nLIFTAG Dev can build a member app under your gym’s name that checks which passes qualify, offers the place to the next person on the waiting list and shows reception who took it.\n\nOur sample brief gives the member ten minutes to decide. Edit it to match your rules.',
      facebook: 'When a place opens in a full class, who calls the waiting list? LIFTAG Dev can build an app for your gym where the next eligible member gets an offer and can book without calling reception. Tell us how long you’d hold the place.',
      subject: 'Who gets the last place in tonight’s class?',
      newsletter: 'Two members want the last place in a class. Should the first person on the waiting list get ten minutes to decide? LIFTAG Dev can build that rule into your branded app and show staff when the place is taken. Start with our sample brief and adapt it to your bookings.',
    },
    sk: {
      linkedin: 'Na večernej lekcii sa uvoľnilo jedno miesto. Komu ho ponúknete ako prvému a koľko času mu dáte na rezerváciu?\n\nV LIFTAG Dev vám vytvoríme aplikáciu pod značkou vášho fitka. Overí, komu na lekciu platí permanentka, ponúkne miesto ďalšiemu v poradí a recepcii ukáže, kto si ho rezervoval.\n\nVo vzorovom zadaní má náhradník na rozhodnutie desať minút. Upravte si ho podľa svojich pravidiel.',
      facebook: 'Keď sa na plne obsadenej lekcii uvoľní miesto, kto obvoláva náhradníkov? V LIFTAG Dev vám vieme vytvoriť aplikáciu, v ktorej dostane ponuku prvý náhradník s platnou permanentkou a rovno si miesto rezervuje. Ako dlho by ste mu ho podržali?',
      subject: 'Komu ponúknete posledné miesto na večernej lekcii?',
      newsletter: 'Na lekciu sa hlásia dvaja náhradníci, no miesto je už len jedno. Má mať prvý v poradí desať minút na potvrdenie rezervácie? V LIFTAG Dev vám toto pravidlo zapracujeme do aplikácie pod vašou značkou. Recepcia uvidí, kto si miesto rezervoval. Upravte si vzorové zadanie podľa toho, ako to funguje vo vašom fitku.',
    },
  },
  {
    edition: 'membership-freeze',
    variant: 'staff',
    en: {
      linkedin: 'A member asks to freeze their pass at one club. Yesterday they spoke to a different branch. Can reception see how many freezes they’ve already used this year?\n\nLIFTAG Dev builds staff tools for gym operators. We can design one place to check the allowance, pause a membership across clubs and send exceptions to a manager.\n\nUse the sample brief to tell us who can approve a freeze at your gym.',
      facebook: 'If a member pauses a pass at one club, does your team have to call the other branches? LIFTAG Dev can build a staff dashboard that shows the new renewal date wherever that member trains. Tell us how your gym handles a freeze.',
      subject: 'Can every club see the new renewal date?',
      newsletter: 'Imagine your memberships allow two freezes a year. Reception needs to check how many are left and update the renewal date. A manager decides whether to allow a third. LIFTAG Dev can build that process into one platform for your clubs. Edit the sample brief to describe your own policy.',
    },
    sk: {
      linkedin: 'Člen chce pozastaviť permanentku. Včera to už riešil s kolegami v inej pobočke. Vidí recepcia, koľkokrát si ju tento rok pozastavil?\n\nV LIFTAG Dev vyvíjame softvér pre prevádzkovateľov fitiek. V jednom systéme by recepcia mohla skontrolovať, či má člen na pozastavenie ešte nárok, upraviť platnosť vo všetkých pobočkách a požiadať vedúceho o výnimku.\n\nDo vzorového zadania nám napíšte, kto u vás môže pozastavenie schváliť.',
      facebook: 'Keď si člen pozastaví permanentku v jednej pobočke, musí recepcia obvolať aj ostatné? V LIFTAG Dev vám vieme vytvoriť systém, v ktorom kolegovia v každej pobočke uvidia nový dátum obnovenia členstva. Napíšte nám, ako to riešite u vás.',
      subject: 'Vidia všetky pobočky nový dátum obnovenia členstva?',
      newsletter: 'Predstavte si, že člen môže pozastaviť permanentku dvakrát ročne. Recepcia potrebuje zistiť, či má na pozastavenie ešte nárok, a upraviť dátum obnovenia členstva. Tretie pozastavenie môže schváliť vedúci. V LIFTAG Dev vám na to navrhneme spoločný systém pre všetky pobočky. Vzorové zadanie si upravte podľa vlastných pravidiel.',
    },
  },
  {
    edition: 'api-sandbox',
    variant: 'sync',
    en: {
      linkedin: 'Can this member use this club? How many places are left in the next class?\n\nTry both questions in the LIFTAG Dev gym API sandbox. You can run read-only requests against fictional passes and classes and inspect the JSON with your developer.\n\nWant to connect your own booking and membership systems? We scope custom APIs after checking supplier documentation and permissions.',
      facebook: 'Want your gym app to show how many places are left in a class? Try the LIFTAG Dev API with sample classes and passes. It uses fictional data. For a connection to your own system, we’ll first check what your supplier allows.',
      subject: 'Try two gym API requests with sample data',
      newsletter: 'Open the LIFTAG Dev API sandbox with your developer. Check whether a sample pass is valid at a club, then read the available places in a class. These GET requests use fictional data. If you want a custom API for your gym, tell us which systems you use so we can check vendor support and permissions.',
    },
    sk: {
      linkedin: 'Platí členovi permanentka v tejto pobočke? Koľko miest ešte zostáva na najbližšej lekcii?\n\nVyskúšajte si obe otázky v testovacom prostredí API od LIFTAG Dev. S vývojárom si môžete pozrieť odpovede vo formáte JSON. Všetky údaje sú vymyslené a dajú sa iba čítať.\n\nChcete prepojiť rezervácie s evidenciou členov? Pred návrhom API na mieru preveríme dokumentáciu a oprávnenia u vašich dodávateľov.',
      facebook: 'Má vaša aplikácia ukazovať, koľko miest zostáva na lekcii? Vyskúšajte si API od LIFTAG Dev na ukážkových lekciách a permanentkách. Pracuje len s vymyslenými údajmi. Ak chcete prepojiť vlastný systém, najprv preveríme, čo váš dodávateľ umožňuje.',
      subject: 'Vyskúšajte si dve požiadavky na API pre fitká',
      newsletter: 'Otvorte si s vývojárom testovacie prostredie API od LIFTAG Dev. Overte platnosť permanentky v konkrétnej pobočke a zistite počet voľných miest na lekcii. Obe požiadavky GET pracujú s vymyslenými údajmi. Ak máte záujem o API na mieru, napíšte nám, ktoré systémy používate. U dodávateľov preveríme možnosti prepojenia aj potrebné oprávnenia.',
    },
  },
  {
    edition: 'qr-entry',
    variant: 'access',
    en: {
      linkedin: 'A member shows a QR pass at your automatic gate. Their membership is active, but does it include this club at this hour?\n\nLIFTAG Dev can design a custom entry system around your gym’s rules. First we check the gate controller, reader and vendor permissions. Then we can plan what the member sees and how reception helps if a scan fails.\n\nTell us the model and one entry rule. Leave out real passes and access codes.',
      facebook: 'Planning QR entry at your gym’s automatic gate? LIFTAG Dev can assess whether your reader and gate controller can work with your membership system. We’ll check compatibility with the supplier first. Describe your gate model and one entry rule in the sample brief. Please leave out live codes.',
      subject: 'Will your gate support a QR pass?',
      newsletter: 'Imagine a morning-only member arriving after lunch. What should the reader show, and when should reception step in? LIFTAG Dev can scope a custom QR entry project once we check your hardware and supplier permissions. Start with the gate model and one membership rule. Keep access codes and member records out of the brief.',
    },
    sk: {
      linkedin: 'Člen priloží QR kód k čítačke pri automatickej bránke. Členstvo má platné. Môže však v tejto pobočke cvičiť aj večer?\n\nV LIFTAG Dev vám navrhneme vstupný systém podľa pravidiel vášho fitka. Najprv s dodávateľom preveríme čítačku, riadiacu jednotku bránky a možnosti prepojenia. Potom môžeme navrhnúť, čo uvidí člen a ako mu pri probléme pomôže recepcia.\n\nNapíšte nám model bránky a jedno pravidlo vstupu. Skutočné kódy ani permanentky neposielajte.',
      facebook: 'Chcete, aby členovia pri vstupe do fitka otvorili automatickú bránku QR kódom? V LIFTAG Dev najprv s dodávateľom preveríme, či sa čítačka a riadiaca jednotka dajú prepojiť s evidenciou členov. Do vzorového zadania stačí doplniť model bránky a jedno pravidlo vstupu. Prístupové kódy neposielajte.',
      subject: 'Dá sa vaša bránka otvárať QR kódom?',
      newsletter: 'Člen s dopoludňajšou permanentkou príde poobede. Čo má čítačka zobraziť a kedy má zasiahnuť recepcia? V LIFTAG Dev vám po preverení zariadenia a oprávnení u dodávateľa navrhneme vstup cez QR kód na mieru. Na úvod nám stačí model bránky a jedno pravidlo vstupu. Prístupové kódy ani údaje členov neposielajte.',
    },
  },
]

export function drafts() {
  return campaigns.flatMap(({ variant, edition, ...translations }) =>
    locales.flatMap(locale => channels.map(channel => {
      const copy = translations[locale]
      const target = landingPage(variant)
      const url = new URL(localPath(locale, target), origin)
      url.search = new URLSearchParams({
        utm_source: channel,
        utm_medium: channel === 'newsletter' ? 'email' : 'organic_social',
        utm_campaign: 'liftag_dev',
        utm_content: variant,
      }).toString()
      if (target === '/dev') {
        url.searchParams.set('example', variant)
        url.hash = 'brief'
      }
      if (target === gymApi) url.hash = 'sandbox'
      return {
        id: [locale, variant, channel, edition].join('-'),
        locale, channel, variant,
        artwork: `creative/${locale}-${variant}.png`,
        proof: origin + localPath(locale, target),
        ...(channel === 'newsletter' ? { subject: copy.subject } : {}),
        text: `${copy[channel]}\n\n${url.href}`,
      }
    })),
  )
}
