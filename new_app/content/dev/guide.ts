const en = {
  title: 'Custom vs Off-the-Shelf Gym Software | LIFTAG Dev',
  heading: 'Does your gym need custom software?',
  description: 'Compare ready-made gym management software, integrations and custom development. Estimate staff time, check vendor access and scope one pilot with sample briefs.',
  intro: 'Buy a ready-made system for standard memberships and bookings. Connect your tools if staff copy data between them. Build the rule you can’t configure.',
  comparison: 'One Friday booking, three ways to handle it.',
  situation: 'A member freezes their pass for a week. They’ve already booked Friday’s class. Ask each supplier to show what happens next. Tick the checks they can demonstrate.',
  checks: 'Checks demonstrated',
  save: 'Download worksheet',
  savedFile: 'Text file with your checks and time estimate. Your answers stay on this device.',
  document: 'Gym software supplier worksheet',
  notes: 'Supplier and date',
  followUp: 'What still needs to be tested?',
  trial: {
    current: 'Time spent each month',
    minutes: 'Pilot minutes per club per day',
    hint: 'Move the fourth slider to the time you measured in the pilot. Both totals use the same number of days and clubs.',
    compare: 'Compare a pilot',
    equal: 'No change in staff time.',
    fewer: 'less per month',
    more: 'more per month',
    compared: 'Pilot total',
    reset: 'Reset numbers',
  },
  sections: [
    {
      title: 'Buy one system',
      body: 'A single platform could replace the member spreadsheet and the booking calendar. Ask the supplier to make the change using the same permissions as your front desk.',
      points: [
        'The freeze moves the renewal date by seven days.',
        'Friday’s place goes to the next eligible person on the waiting list.',
        'Reception can export the revised booking list and see who made the change.',
      ],
    },
    {
      title: 'Connect the tools you trust',
      body: 'Your membership system handles the freeze. A separate booking tool manages Friday’s class. Ask both vendors which API permissions your plan includes and request a test account.',
      points: [
        'The freeze reaches the booking tool before another reservation can go through.',
        'Sending the update twice still releases just one place.',
        'If the connection drops, staff can find the missed update and retry it.',
      ],
    },
    {
      title: 'Build the missing rule',
      body: 'Suppose a freeze cancels group classes across all clubs but the member can still attend prepaid coaching. If no supplier can configure that exception, prototype it at one club first.',
      points: [
        'Friday’s group booking is cancelled. Prepaid coaching stays on the calendar.',
        'Staff at another club see which visits the pass still covers.',
        'A manager can correct a mistaken freeze and review the affected bookings.',
      ],
    },
  ],
  examples: [
    {
      title: 'Branded member app',
      body: 'Our introductory courses have a waiting list. When a place opens, offer it to the next eligible member for ten minutes. Show reception who got it. Test two members trying to claim the last place at once.',
    },
    {
      title: 'Multi-club membership platform',
      body: 'Our members can freeze a pass twice a year. Reception needs to see the remaining allowance, apply the freeze to every location and show the new renewal date. A manager should be able to review exceptions across clubs.',
    },
    {
      title: 'Booking and attendance API',
      body: 'Coaches copy attendance from the booking tool into a separate report. Import checked-in members once per class and flag unmatched IDs for review. Re-running yesterday’s import must leave the count unchanged.',
    },
    {
      title: 'QR passes for automatic gates',
      body: 'We want members to enter with a short-lived QR pass in our app. Check the member’s plan and this club’s opening hours against our existing system. Pilot one gate with our installer and test expired passes, the wrong location and a lost connection.',
    },
  ],
  faq: [
    {
      question: 'Do I need to replace my turnstiles to add mobile entry?',
      answer: 'Start with the model numbers for the reader and controller. Ask your installer which mobile credentials and integrations they support, how they handle an outage and whether you can test one lane before changing the rest.',
    },
    {
      question: 'What should I ask for in a gym software quote?',
      answer: 'Separate setup, migration and training from recurring fees for clubs, staff accounts, messages and payments. Ask what support covers, how you can export records, who owns custom work and what happens if you need to switch back.',
    },
    {
      question: 'Can I keep my existing membership software?',
      answer: 'Often the best starting point is to keep it. Confirm the access your subscription allows and ask for a test export. If the provider allows reading but no updates, a reporting dashboard may be possible even when two-way booking changes are not.',
    },
  ],
}

const sk = {
  title: 'Hotový softvér alebo vývoj na mieru pre fitko? | LIFTAG Dev',
  heading: 'Potrebuje vaše fitko softvér na mieru?',
  description: 'Ako vybrať softvér pre fitko, porovnať hotové riešenia s vývojom na mieru, odhadnúť čas personálu a pripraviť zadanie na prvú verziu.',
  intro: 'Na bežnú správu členstiev a rezervácií často stačí hotový systém. Ak personál prepisuje údaje, skúste nástroje prepojiť. Na mieru si dajte vyvinúť to, čo sa nedá nastaviť.',
  comparison: 'Jedna rezervácia, tri možnosti riešenia.',
  situation: 'Člen si na týždeň pozastaví permanentku. Na piatok už má rezervovanú lekciu. Nech vám každý dodávateľ ukáže, čo sa stane. Označte, čo ste si overili v praxi.',
  checks: 'Overené body',
  save: 'Stiahnuť pracovný list',
  savedFile: 'Textový súbor s overenými bodmi a prepočtom času. Vaše odpovede zostanú v tomto zariadení.',
  document: 'Pracovný list na porovnanie softvéru pre fitko',
  notes: 'Dodávateľ a dátum',
  followUp: 'Čo ešte treba vyskúšať?',
  trial: {
    current: 'Čas za mesiac',
    minutes: 'Minúty na pobočku za deň po zmene',
    hint: 'Štvrtým posuvníkom nastavte čas, ktorý ste namerali po zmene. V oboch výpočtoch zostáva rovnaký počet dní a pobočiek.',
    compare: 'Porovnať čas po zmene',
    equal: 'Časová náročnosť sa nezmenila.',
    fewer: 'menej za mesiac',
    more: 'viac za mesiac',
    compared: 'Po zmene za mesiac',
    reset: 'Obnoviť pôvodné hodnoty',
  },
  sections: [
    {
      title: 'Kúpiť hotový systém',
      body: 'Jeden systém môže nahradiť tabuľku s členmi aj rezervačný kalendár. Požiadajte dodávateľa, aby zmenu predviedol s oprávneniami, ktoré bude mať recepcia.',
      points: [
        'Dátum obnovy permanentky sa posunie o sedem dní.',
        'Miesto na piatkovej lekcii dostane prvý náhradník, ktorý spĺňa podmienky.',
        'Recepcia si môže stiahnuť upravený zoznam rezervácií a vidí, kto zmenu urobil.',
      ],
    },
    {
      title: 'Prepojiť existujúce nástroje',
      body: 'Členský systém rieši pozastavenie permanentky, rezervačný systém piatkovú lekciu. Od oboch dodávateľov si vypýtajte skúšobný účet a overte si, aké oprávnenia na prácu s API máte v cene.',
      points: [
        'Rezervačný systém sa o pozastavení dozvie skôr, než prijme ďalšiu rezerváciu člena.',
        'Aj keď systém dostane správu dvakrát, uvoľní iba jedno miesto.',
        'Po výpadku spojenia vie personál nájsť a znova odoslať chýbajúcu zmenu.',
      ],
    },
    {
      title: 'Doplniť vlastné pravidlo',
      body: 'Pri pozastavení permanentky rušíte skupinové lekcie v celej sieti, ale zaplatený osobný tréning ostáva v platnosti. Ak dodávateľ takú výnimku nevie nastaviť, vyskúšajte prototyp v jednej pobočke.',
      points: [
        'Rezervácia piatkovej lekcie sa zruší. Zaplatený osobný tréning ostane v kalendári.',
        'Aj v inej pobočke personál vidí, na ktoré návštevy má člen naďalej nárok.',
        'Vedúci vie opraviť omyl pri pozastavení a skontrolovať dotknuté rezervácie.',
      ],
    },
  ],
  examples: [
    {
      title: 'Členská aplikácia pod vlastnou značkou',
      body: 'Na úvodné kurzy máme náhradníkov. Keď sa uvoľní miesto, ponúknite ho na desať minút ďalšiemu oprávnenému členovi. Recepcia má vidieť, kto ho získal. Otestujte, čo sa stane, keď sa o posledné miesto pokúsia dvaja ľudia naraz.',
    },
    {
      title: 'Správa členstva vo viacerých pobočkách',
      body: 'Členovia môžu prerušiť členstvo dvakrát ročne. Recepcia má vidieť zostávajúci počet prerušení, uplatniť zmenu vo všetkých pobočkách a oznámiť nový dátum obnovy. Vedenie má mať prehľad o výnimkách za celú sieť.',
    },
    {
      title: 'API pre rezervácie a dochádzku',
      body: 'Tréneri prepisujú dochádzku z rezervácií do výkazu. Po každej lekcii preneste prítomných členov a označte neznáme identifikátory na kontrolu. Opakovaný import za včerajšok nesmie zmeniť počet účastníkov.',
    },
    {
      title: 'Vstup cez QR kód a turnikety',
      body: 'Členovia sa majú pri vstupe preukázať krátkodobým QR kódom v našej aplikácii. V súčasnom systéme overte členstvo a otváracie hodiny pobočky. S dodávateľom vyskúšajte na jednom turnikete neplatnú permanentku, inú pobočku aj výpadok spojenia.',
    },
  ],
  faq: [
    {
      question: 'Potrebujeme na vstup cez mobil nové turnikety?',
      answer: 'Zistite model čítačky a riadiacej jednotky. Dodávateľa sa opýtajte, ktoré typy mobilných preukazov a prepojení podporuje, ako rieši výpadok a či si môžete vstup vyskúšať na jednom turnikete.',
    },
    {
      question: 'Čo má obsahovať cenová ponuka na softvér pre fitko?',
      answer: 'Oddeľte cenu za spustenie, prenos údajov a školenie od pravidelných poplatkov za pobočky, účty personálu, správy a platby. Overte si rozsah podpory, možnosti exportu, vlastníctvo úprav na mieru aj postup pri návrate k pôvodnému systému.',
    },
    {
      question: 'Môžeme si ponechať súčasný členský systém?',
      answer: 'Často je to najlepšie východisko. Overte si dostupné oprávnenia vo vašom programe a vypýtajte si skúšobný export. Ak dodávateľ povoľuje iba čítanie, stále sa môže dať vytvoriť prehľad údajov, aj keď obojsmerná zmena rezervácií nebude možná.',
    },
  ],
} satisfies typeof en

export const devGuide = { en, sk }
export type DevGuide = typeof en
