const en = {
  title: 'Gym API for Membership, Classes & Access | LIFTAG Dev',
  heading: 'Will my pass work here?',
  description: 'Try the LIFTAG Dev Gym API with sample passes and class availability. Plan a custom connection between your gym software, member app and entry gates.',
  intro: 'A member visits a different branch. Your app, front desk and entry gate all need the same answer. We build private APIs around your gym’s membership and booking rules.',
  sandbox: {
    intro: 'Try three passes and a class timetable at River Club, a fictional gym. Each request reads a fixed example. It can’t open a gate or make a booking.',
    lane: 'Entrance simulation',
    timetable: 'Class timetable',
    output: 'Response',
    examples: 'Code examples',
    files: 'Open a sample JSON file using the links above.',
    unavailable: 'No response to display. The cURL and JavaScript requests are still available.',
    copy: 'Copy code',
    selected: 'Text selected. Copy it using your device.',
    passHint: 'HTTP 200 means the request succeeded. Read eligible for the decision and reason for the explanation.',
    classHint: 'Read spotsLeft before offering a place. A separate booking must confirm the reservation.',
    sampleTime: 'Times are local to the club.',
  },
  pilot: 'What to test in one club',
  requirements: 'Tell us which software you use and one rule it needs to handle. We’ll check what your supplier allows before we quote.',
  areas: [
    {
      title: 'Membership changes',
      body: 'Freeze a sample membership and check the same pass at two clubs. Staff should see when the freeze ends and which locations the pass covers.',
    },
    {
      title: 'The last place in a class',
      body: 'Try booking the last place from the app and the front desk at the same time. Only one person should get a confirmation. The other should see the waiting list.',
    },
    {
      title: 'QR passes and turnstiles',
      body: 'With your installer, check whether the reader and controller support a short-lived QR pass. Test an expired pass and agree how staff will help if the connection drops.',
    },
  ],
  faq: [
    {
      question: 'Can my developer try the LIFTAG Dev Gym API?',
      answer: 'Yes. The public sandbox serves fixed JSON examples for a fictional gym. You can run each request here or download the OpenAPI definition. No key, member account or live device is involved.',
    },
    {
      question: 'How do we connect our own gym?',
      answer: 'Tell us which membership system you use, who supplies the gate or booking software and what you want to check. We review vendor permissions and test access, then quote a private API project for your gym.',
    },
    {
      question: 'What happens if the reader loses its connection?',
      answer: 'We agree on the fallback with your operator and installer. A pilot should test the offline procedure, staff assistance and recovery with the actual controller. A response from this demo can never operate a gate.',
    },
    {
      question: 'Does this require the LIFTAG workout app?',
      answer: 'No. LIFTAG Dev can build an API for your own branded app or existing software. The training app is a separate product built by our team.',
    },
  ],
}

const sk = {
  title: 'API pre fitká, členstvá, rezervácie a vstup | LIFTAG Dev',
  heading: 'Platí mi tu permanentka?',
  description: 'Vyskúšajte si API tímu LIFTAG Dev na vzorových permanentkách a rozvrhu. Zistite, ako prepojiť členský systém, aplikáciu a vstupné turnikety vo fitku.',
  intro: 'Člen príde do inej pobočky. Aplikácia, recepcia aj turniket mu majú dať rovnakú odpoveď. Vyvíjame API na mieru podľa vašich pravidiel členstva a rezervácií.',
  sandbox: {
    intro: 'Vyskúšajte si tri permanentky a rozvrh lekcií vo fiktívnom fitku River Club. Ukážka načíta vzorové údaje. Neotvorí turniket ani nerezervuje miesto.',
    lane: 'Simulácia vstupu',
    timetable: 'Rozvrh lekcií',
    output: 'Odpoveď',
    examples: 'Ukážky kódu',
    files: 'Kliknutím na odkaz vyššie otvoríte vzorové údaje vo formáte JSON.',
    unavailable: 'Odpoveď nie je k dispozícii. Požiadavku si môžete pozrieť v cURL alebo JavaScripte.',
    copy: 'Kopírovať kód',
    selected: 'Text je označený. Skopírujte ho vo svojom zariadení.',
    passHint: 'HTTP 200 znamená, že požiadavka prebehla úspešne. O vstupe rozhoduje pole eligible. Dôvod nájdete v poli reason.',
    classHint: 'Počet voľných miest nájdete v poli spotsLeft. Samotnú rezerváciu musí potvrdiť rezervačný systém.',
    sampleTime: 'Časy sú uvedené v miestnom čase pobočky.',
  },
  pilot: 'Čo overiť v jednej pobočke',
  requirements: 'Napíšte nám, aký softvér používate a ktoré pravidlo má zvládnuť. Pred nacenením preveríme možnosti prepojenia u dodávateľa.',
  areas: [
    {
      title: 'Zmeny členstva',
      body: 'Pozastavte skúšobné členstvo a overte tú istú permanentku v dvoch pobočkách. Personál má vidieť, kedy sa členstvo obnoví a kde bude platiť.',
    },
    {
      title: 'Posledné miesto na lekcii',
      body: 'Skúste naraz rezervovať posledné miesto cez aplikáciu aj na recepcii. Potvrdenie má dostať iba jeden človek. Druhému systém ponúkne miesto medzi náhradníkmi.',
    },
    {
      title: 'QR kódy a turnikety',
      body: 'S dodávateľom overte, či čítačka a riadiaca jednotka podporujú QR kód s krátkou platnosťou. Vyskúšajte neplatný kód a dohodnite sa, ako personál pomôže pri výpadku spojenia.',
    },
  ],
  faq: [
    {
      question: 'Môže si náš vývojár vyskúšať API od LIFTAG Dev?',
      answer: 'Áno. Verejná ukážka vracia pevné odpovede vo formáte JSON pre fiktívne fitko. Každú požiadavku môžete spustiť tu alebo si stiahnuť špecifikáciu OpenAPI. Nepotrebujete kľúč, členský účet ani zariadenie.',
    },
    {
      question: 'Ako pripojíme naše fitko?',
      answer: 'Napíšte nám, aký členský systém používate, kto dodáva turniket alebo rezervácie a čo chcete overovať. Preveríme oprávnenia a prístup na testovanie. Potom vám naceníme vlastné API na mieru.',
    },
    {
      question: 'Čo ak čítačka stratí spojenie?',
      answer: 'S prevádzkovateľom a dodávateľom zariadenia dohodneme náhradný postup. Pri skúšobnej prevádzke preveríme výpadok, pomoc personálu aj obnovu spojenia na konkrétnom zariadení. Táto ukážka žiadny turniket neovláda.',
    },
    {
      question: 'Potrebujeme na to tréningovú aplikáciu LIFTAG?',
      answer: 'Nie. V LIFTAG Dev pripravíme API pre vašu vlastnú aplikáciu alebo súčasný softvér. Tréningová aplikácia je samostatný produkt nášho tímu.',
    },
  ],
} satisfies typeof en

export const devApi = { en, sk }
