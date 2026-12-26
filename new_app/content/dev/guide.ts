const en = {
  title: 'Custom vs Off-the-Shelf Gym Software | LIFTAG Dev',
  heading: 'Should your gym buy, connect or build?',
  description: 'Compare ready-made gym management software, integrations and custom development. Estimate staff time, check vendor access and scope one pilot with sample briefs.',
  intro: 'Start with off-the-shelf gym software for routine memberships, payments and class bookings. Connect existing tools when the gap is a handoff. Consider custom development when a rule that matters to your gym still forces staff to work around the system.',
  sections: [
    {
      title: 'Buy when the job is standard.',
      body: 'Ask a vendor to run a difficult shift on screen. For example, a member pauses a pass after booking next week’s class. Can reception handle both changes without a separate note?',
      points: [
        'Test the exception with a front desk login as well as an administrator account.',
        'Ask for the full cost across locations, staff accounts, messages and payment fees.',
        'Export a sample roster and booking history. Check whether another system could read both.',
      ],
    },
    {
      title: 'Connect when staff enter the same thing twice.',
      body: 'If the tools on both sides work well, name the system that owns each record. A member directory might own membership status while a scheduling tool owns attendance.',
      points: [
        'Ask each vendor for API documentation, write access, event notifications and a test account.',
        'Decide what to do if a change arrives twice, a member ID is missing or a connection goes down.',
        'If only a daily export is available, check whether yesterday’s data is fresh enough. A monthly report and a live waitlist have very different needs.',
      ],
    },
    {
      title: 'Build when the rules are yours.',
      body: 'Write down the part a standard product cannot handle. Perhaps a pass works at every location, but home-club members get first access to coaching slots. Prototype that decision before commissioning a whole app.',
      points: [
        'Name one person who can confirm the rule, and one staff member who will test it.',
        'Choose a single club and define what a successful shift looks like. Record today’s result for comparison.',
        'Agree on support, data export, ownership, failure recovery and a way to return to the old process.',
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
      answer: 'Ask for the first release, exclusions, vendor dependencies, migration, staff training, hosting, support and handover as separate items. Give every supplier the same example and acceptance test so their proposals are comparable.',
    },
    {
      question: 'Can I keep my existing membership software?',
      answer: 'Often the best starting point is to keep it. Confirm the access your subscription allows and ask for a test export. If the provider allows reading but no updates, a reporting dashboard may be possible even when two-way booking changes are not.',
    },
  ],
}

const sk = {
  title: 'Hotový softvér alebo vývoj na mieru pre fitko? | LIFTAG Dev',
  heading: 'Kúpiť, prepojiť alebo vyvinúť?',
  description: 'Ako vybrať softvér pre fitko, porovnať hotové riešenia s vývojom na mieru, odhadnúť čas personálu a pripraviť zadanie na prvú verziu.',
  intro: 'Na bežnú správu členstiev, platby a rezervácie najskôr skúste hotový softvér pre fitká. Ak sa údaje prepisujú medzi systémami, zvážte prepojenie. Vývoj na mieru má zmysel, keď zamestnanci musia obchádzať systém kvôli pravidlu, ktoré je pre vaše fitko dôležité.',
  sections: [
    {
      title: 'Na bežné úlohy kúpte hotový systém.',
      body: 'Nech vám dodávateľ ukáže zložitejšiu situáciu priamo v systéme. Člen si napríklad pozastaví permanentku, no už má rezerváciu na ďalší týždeň. Vybaví recepcia obe zmeny bez poznámky na papieri?',
      points: [
        'Vyskúšajte výnimku s oprávneniami recepcie aj správcu.',
        'Zistite celkovú cenu za všetky pobočky, účty personálu, správy aj spracovanie platieb.',
        'Skúste exportovať vzorový zoznam členov a históriu rezervácií. Dokáže ich prečítať aj iný systém?',
      ],
    },
    {
      title: 'Ak údaje prepisujete dvakrát, prepojte systémy.',
      body: 'Ak oba nástroje fungujú dobre, určte, ktorý je hlavným zdrojom každého údaja. Členský systém môže rozhodovať o platnosti členstva a rezervačný o dochádzke.',
      points: [
        'Od oboch dodávateľov si vypýtajte dokumentáciu API, práva na zápis, možnosť upozornení na zmeny a testovací účet.',
        'Dohodnite sa, čo sa stane, keď zmena príde dvakrát, chýba identifikátor člena alebo vypadne spojenie.',
        'Ak máte len denný export, overte si, či stačia včerajšie údaje. Mesačný výkaz a aktuálny zoznam náhradníkov majú odlišné nároky.',
      ],
    },
    {
      title: 'Vlastné pravidlá si dajte vyvinúť na mieru.',
      body: 'Popíšte, čo hotové riešenie nezvláda. Permanentka môže platiť v celej sieti, ale pri rezervácii trénera majú prednosť domáci členovia. Skôr než si objednáte celú aplikáciu, otestujte toto pravidlo v prototype.',
      points: [
        'Určte, kto pravidlo schváli a kto z personálu ho vyskúša.',
        'Vyberte jednu pobočku a pomenujte, čo má byť po zmene lepšie. Zaznamenajte si dnešný stav na porovnanie.',
        'Dohodnite podporu, export údajov, vlastníctvo, riešenie výpadkov aj možnosť návratu k pôvodnému postupu.',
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
      answer: 'Vypýtajte si samostatné položky za prvú verziu, závislosti od dodávateľov, migráciu, školenie, hosting, podporu a odovzdanie. Overte aj to, čo je mimo rozsahu. Na porovnanie ponúk dajte všetkým rovnaký príklad a test prevzatia.',
    },
    {
      question: 'Môžeme si ponechať súčasný členský systém?',
      answer: 'Často je to najlepšie východisko. Overte si dostupné oprávnenia vo vašom programe a vypýtajte si skúšobný export. Ak dodávateľ povoľuje iba čítanie, stále sa môže dať vytvoriť prehľad údajov, aj keď obojsmerná zmena rezervácií nebude možná.',
    },
  ],
} satisfies typeof en

export const devGuide = { en, sk }
export type DevGuide = typeof en
