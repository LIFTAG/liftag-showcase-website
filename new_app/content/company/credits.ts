/**
 * Public credit for the 3D models behind the pictures in LIFTAG Wrapped, the
 * app's year in review. CC BY 4.0 asks for the author, a link to the licence and
 * a note of what changed. The app repo keeps the same list in docs/WRAPPED.md.
 */
export interface ModelCredit {
  object: string
  title: string
  url: string
  author: string
  authorUrl: string
}

const sketchfab = (path: string) => `https://sketchfab.com/${path}`
const credit = (object: string, title: string, model: string, author: string, profile = author): ModelCredit => ({
  object, title, url: sketchfab(`3d-models/${model}`), author, authorUrl: sketchfab(profile),
})

/** Lightest first, the order they appear in the film. */
export const attributionModels = [
  credit('piano', 'Grand Piano', 'grand-piano-371090c279ff4e77a59acdebc25b5892', 'farhad.Guli'),
  credit('shark', 'Animated Swimming Great White Shark Loop', 'animated-swimming-great-white-shark-loop-297ed35c6a5f43749b0ae189d991a3f1', 'LasquetiSpice'),
  credit('hippo', 'William the Hippo', 'william-the-hippo-0b9fbe90b400462f89da1a3de9caf6ff', 'Katie Wolfe', 'katiewolfe'),
  credit('elephant', 'ELEPHANT', 'elephant-93c389f9be37411c9ae4e97ef08bbeee', 'onderonvermez'),
  credit('trex', 'Tyrannosaurus Rex', 'tyrannosaurus-rex-a3384b114989470fb60f0500aeaae903', 'Arion Digital', 'andrewswihart'),
  credit('moai', 'Easter Island dude', 'easter-island-dude-156387085d1843b2bd9427de7de178d9', 'CzernO', 'czernobog'),
  // Its page has listed another licence since 2025. The file we use carries
  // CC BY 4.0, and so does the page as archived on 20 January 2024:
  // https://web.archive.org/web/20240120223525/https://sketchfab.com/3d-models/whale-ec0a606dca224614a878052f715f709d
  credit('humpback', 'Whale', 'realistic-humpback-whale-ec0a606dca224614a878052f715f709d', 'nataliedesign'),
  credit('bluewhale', 'Blue Whale', 'blue-whale-1f4421bd151c49df87ff797c252c19d9', 'Bohdan Lvov', 'ostapblendercg'),
  credit('locomotive', '060 DA Diesel Locomotive', '060-da-diesel-locomotive-7ec2fb3bf0664da5979a55a86f5cdbc5', 'aocrisan'),
  credit('jumbojet', 'Boeing 747', 'boeing-747-d234e311a36f475395ed44d3b9518ff5', 'amanda_98'),
  credit('liberty', 'Statue Of Liberty Bronze Model', 'statue-of-liberty-bronze-model-5b9aa58d51624f01b9009b52379bf18a', 'jerryfisher'),
  credit('iss', 'International Space Station - ISS', 'international-space-station-iss-9f21755c637a40eeb2f62529822a65c3', 'Osvaldo Mendes', 'ombn1981'),
  credit('launchstack', 'Space Shuttle Atlantis', 'space-shuttle-atlantis-2f04130e3c78439d9765b5ac71b333d2', 'paburoviii'),
  credit('saturnv', 'Saturn V', 'saturn-v-67f26e41e7d74634ab83a56489721996', 'BlenderLol123'),
  credit('eiffel', 'Eiffel Tower', 'eiffel-tower-6830e60d2c1048f2a33e92679664f652', 'Johnson Martin', 'Johnson-Martin'),
  credit('titanic', 'Titanic', 'titanic-fa41e6b093b84010a462ef190210d90b', 'farhad.Guli'),
]

export const publicDomainModels = [
  credit('shuttle', 'Orbiter Space Shuttle OV-103 Discovery', 'orbiter-space-shuttle-ov-103-discovery-5f7176a2ae284d6b99fc970c9d265c04', 'The Smithsonian Institution', 'Smithsonian'),
]

export const ATTRIBUTION_LICENCE_URL = 'https://creativecommons.org/licenses/by/4.0/'
export const PUBLIC_DOMAIN_LICENCE_URL = 'https://creativecommons.org/publicdomain/zero/1.0/'

export interface CreditsContent {
  seoTitle: string
  seoDescription: string
  breadcrumbName: string
  eyebrow: string
  titleHtml: string
  lead: string
  attribution: { title: string; body: string; licence: string }
  publicDomain: { title: string; body: string; licence: string }
  by: string
  objects: Record<string, string>
  notes: Record<string, string>
  changes: { title: string; body: string }
  contact: { title: string; body: string }
}

export const en: CreditsContent = {
  seoTitle: '3D Model Credits | LIFTAG',
  seoDescription: 'The artists whose 3D models are behind the pictures in LIFTAG Wrapped, with links to their work and its licences.',
  breadcrumbName: '3D model credits',
  eyebrow: '▸ LIFTAG WRAPPED',
  titleHtml: '3D model <span class="lime">credits.</span>',
  lead: 'LIFTAG Wrapped turns the weight you lifted in a year into real things, from a grand piano to the Titanic. Their pictures started as 3D models that these artists shared for free. Thank you.',
  attribution: {
    title: 'Shared with credit',
    body: 'These models are used under the',
    licence: 'Creative Commons Attribution 4.0 licence',
  },
  publicDomain: {
    title: 'Public domain',
    body: 'This model was given to everyone under',
    licence: 'CC0 1.0',
  },
  by: ' by',
  objects: {
    piano: 'Grand piano',
    shark: 'Great white shark',
    hippo: 'Hippo',
    elephant: 'African elephant',
    trex: 'T. rex',
    moai: 'Easter Island statue',
    humpback: 'Humpback whale',
    shuttle: 'Space Shuttle',
    bluewhale: 'Blue whale',
    locomotive: 'Locomotive',
    jumbojet: 'Jumbo jet',
    liberty: 'Statue of Liberty',
    iss: 'International Space Station',
    launchstack: 'Space Shuttle on the launch pad',
    saturnv: 'Saturn V moon rocket',
    eiffel: 'Eiffel Tower',
    titanic: 'Titanic',
  },
  notes: {
    humpback: 'We use the version shared under CC BY 4.0. Its page now lists a different licence.',
  },
  changes: {
    title: 'What we changed',
    body: 'The app shows pictures of these models, not the models themselves. We adapted every one: we chose the angle and the light, smoothed the surface, and replaced the original colours and textures with one plain material. The app adds the colour. The artists are not connected with LIFTAG, and their names here do not mean they endorse it.',
  },
  contact: {
    title: 'Is one of these yours?',
    body: 'If something here is wrong or missing, write to us and we will fix it:',
  },
}

export const sk: CreditsContent = {
  seoTitle: 'Autori 3D modelov | LIFTAG',
  seoDescription: 'Autori 3D modelov, z ktorých vznikli obrázky v LIFTAG Wrapped, s odkazmi na ich diela a licencie.',
  breadcrumbName: 'Autori 3D modelov',
  eyebrow: '▸ LIFTAG WRAPPED',
  titleHtml: 'Autori <span class="lime">3D modelov.</span>',
  lead: 'LIFTAG Wrapped premení váhu, ktorú zdvihneš za rok, na skutočné veci, od koncertného krídla po Titanic. Ich obrázky vznikli z 3D modelov, ktoré títo autori zdieľali zadarmo. Ďakujeme.',
  attribution: {
    title: 'S uvedením autora',
    body: 'Tieto modely používame pod licenciou',
    licence: 'Creative Commons Attribution 4.0',
  },
  publicDomain: {
    title: 'Voľné dielo',
    body: 'Tento model môže používať každý, je zverejnený pod',
    licence: 'CC0 1.0',
  },
  by: ', autor:',
  objects: {
    piano: 'Koncertné krídlo',
    shark: 'Veľký biely žralok',
    hippo: 'Hroch',
    elephant: 'Africký slon',
    trex: 'T. rex',
    moai: 'Socha z Veľkonočného ostrova',
    humpback: 'Vráskavec dlhoplutvý',
    shuttle: 'Raketoplán',
    bluewhale: 'Modrá veľryba',
    locomotive: 'Lokomotíva',
    jumbojet: 'Jumbo jet',
    liberty: 'Socha slobody',
    iss: 'Medzinárodná vesmírna stanica',
    launchstack: 'Raketoplán na štartovacej rampe',
    saturnv: 'Mesačná raketa Saturn V',
    eiffel: 'Eiffelova veža',
    titanic: 'Titanic',
  },
  notes: {
    humpback: 'Používame verziu zdieľanú pod CC BY 4.0. Na stránke modelu je teraz iná licencia.',
  },
  changes: {
    title: 'Čo sme zmenili',
    body: 'Aplikácia ukazuje obrázky týchto modelov, nie samotné modely. Každý sme upravili: zvolili sme uhol a svetlo, vyhladili povrch a pôvodné farby a textúry nahradili jedným jednoduchým materiálom. Farbu pridáva aplikácia. Autori nie sú s LIFTAGOM prepojení a ich mená tu neznamenajú, že ho odporúčajú.',
  },
  contact: {
    title: 'Je niektorý z modelov tvoj?',
    body: 'Ak je tu niečo zle alebo niečo chýba, napíš nám a opravíme to:',
  },
}
