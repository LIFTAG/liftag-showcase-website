const en = {
  title: 'Gym API for Membership, Classes & Access | LIFTAG Dev',
  heading: 'One gym API. Your rules.',
  description: 'Try the LIFTAG Dev Gym API with sample passes and class availability. Plan a custom connection between your gym software, member app and entry gates.',
  intro: 'Can this member enter this club? Is there a place left in the 6 pm class? We build APIs that let your app, reception desk and entry system ask your gym software the same questions.',
  areas: [
    {
      title: 'Membership eligibility',
      body: 'A member visits a second club. Your app checks whether their pass covers this location and shows them why they can or can’t train here.',
    },
    {
      title: 'Class availability',
      body: 'Show remaining places on your website and in your app from the same timetable. Taking the last place requires a separate booking step in the system that owns the class.',
    },
    {
      title: 'QR entry and turnstiles',
      body: 'A member presents a short-lived pass at the reader. A compatible gate controller can use a verified access decision to open the lane. We plan the connection and test exceptions with your hardware provider.',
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
  heading: 'Jedno API. Vaše pravidlá.',
  description: 'Vyskúšajte si API tímu LIFTAG Dev na vzorových permanentkách a rozvrhu. Zistite, ako prepojiť členský systém, aplikáciu a vstupné turnikety vo fitku.',
  intro: 'Môže tento člen vstúpiť do tejto pobočky? Je ešte miesto na lekcii o šiestej? Vyvíjame API, vďaka ktorému získajú aplikácia, recepcia aj vstupný systém odpoveď z rovnakého zdroja.',
  areas: [
    {
      title: 'Platnosť členstva',
      body: 'Člen príde do inej pobočky. Aplikácia overí, či tam jeho permanentka platí, a vysvetlí mu, prečo môže alebo nemôže vstúpiť.',
    },
    {
      title: 'Voľné miesta na lekciách',
      body: 'Na webe aj v aplikácii zobrazíte voľné miesta z rovnakého rozvrhu. Posledné miesto musí členovi samostatne potvrdiť rezervačný systém.',
    },
    {
      title: 'Vstup cez QR kód a turnikety',
      body: 'Člen priloží k čítačke krátkodobý vstupný kód. Po overení oprávnenia môže kompatibilná riadiaca jednotka otvoriť turniket. S dodávateľom navrhneme prepojenie a vyskúšame aj neštandardné situácie.',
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
