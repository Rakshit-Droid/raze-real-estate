// Stable Unsplash photo IDs (architecture / real estate). Permanent URLs by ID.
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export type Currency = "USD" | "EUR" | "GBP" | "AED" | "JPY";
export type PropertyKind = "Penthouse" | "Estate" | "Villa" | "Loft" | "Townhouse" | "Commission";
export type PropertyStatus = "available" | "in-negotiation" | "private";

export interface Property {
  id: string;
  ref: string;
  name: string;
  kind: PropertyKind;
  status: PropertyStatus;
  city: string;
  country: string;
  region: "Americas" | "Europe" | "Middle East" | "Asia Pacific" | "Africa";
  year: number;
  architect: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  price: number;
  currency: Currency;
  lat: number;
  lng: number;
  cover: string;
  gallery: string[];
  summary: string;
  description: string[];
  features: string[];
  agentSlug: string;
}

export interface Agent {
  slug: string;
  name: string;
  title: string;
  city: string;
  region: string;
  languages: string[];
  speciality: string;
  joinedYear: number;
  portrait: string;
  bio: string[];
  email: string;
  phone: string;
  closedVolume: string;
  livesIn: string;
}

export interface JournalPost {
  slug: string;
  title: string;
  category: "Architecture" | "Market" | "Interior" | "Field Notes" | "Dossier";
  excerpt: string;
  body: string[];
  cover: string;
  author: string;
  authorRole: string;
  publishedISO: string;
  readingTime: number;
  city: string;
}

export const PROPERTIES: Property[] = [
  {
    id: "fold-penthouse",
    ref: "RZ-NY-0412",
    name: "The Fold Penthouse",
    kind: "Penthouse",
    status: "available",
    city: "New York",
    country: "United States",
    region: "Americas",
    year: 2021,
    architect: "Selldorf Architects",
    bedrooms: 4,
    bathrooms: 5,
    sqft: 6420,
    price: 28_750_000,
    currency: "USD",
    lat: 40.7295,
    lng: -73.9966,
    cover: u("1600596542815-ffad4c1539a9"),
    gallery: [
      u("1600596542815-ffad4c1539a9"),
      u("1600585154340-be6161a56a0c"),
      u("1600585154363-67eb9e2e2099"),
      u("1600566753190-17f0baa2a6c3"),
      u("1600607687939-ce8a6c25118c"),
      u("1600573472556-e636c2acda88"),
    ],
    summary:
      "A folded-plate triplex above NoHo. Travertine, oak, and 47 linear feet of open western cast-iron skyline.",
    description: [
      "The Fold Penthouse occupies the top three floors of a 2021 Selldorf-led conversion in NoHo. Twin folded-plate ceilings — bronze-edged, hand-finished — define the principal spaces. The library cantilevers eight feet over Lafayette.",
      "A private elevator opens directly into the residence. The kitchen is a single block of statuario marble; the primary bath is carved from a 4.2-tonne onyx slab from Iran's Khuzestan province. Mechanicals are routed through a dedicated service core, leaving every wall plane intact.",
      "Five exposures. Western and southern primary. Photographed at solstice for the architecture press; never publicly listed.",
    ],
    features: [
      "Private elevator, two key-fobbed",
      "Statuario marble open kitchen, La Cornue suite",
      "47ft western cast-iron skyline frontage",
      "Cantilevered library w/ wood-burning hearth",
      "Wine vault, 740 bottles",
      "Roof garden w/ outdoor kitchen, 2,100 sqft",
      "Service entrance, staff quarters",
      "Crestron, Lutron, automated solar shading",
    ],
    agentSlug: "anouk-vermeer",
  },
  {
    id: "house-on-stone",
    ref: "RZ-FR-0091",
    name: "House on Stone",
    kind: "Estate",
    status: "available",
    city: "Provence",
    country: "France",
    region: "Europe",
    year: 2019,
    architect: "Marc Foubert Atelier",
    bedrooms: 7,
    bathrooms: 6,
    sqft: 12_400,
    price: 14_900_000,
    currency: "EUR",
    lat: 43.9352,
    lng: 5.0556,
    cover: u("1568605114967-8130f3a36994"),
    gallery: [
      u("1568605114967-8130f3a36994"),
      u("1542621334-a254cf47733d"),
      u("1613977257363-707ba9348227"),
      u("1564013799919-ab600027ffc6"),
      u("1600585152915-d208bec867a1"),
      u("1505691938895-1758d7feb511"),
    ],
    summary:
      "A 19th-century stone bergerie reworked into seven volumes around a sunken courtyard. 14 hectares of olive grove.",
    description: [
      "Originally an 1843 sheep barn outside Gordes, the property was reworked over four years by Marc Foubert and his Aix-en-Provence atelier. The architectural strategy: preserve every original stone, then cut precise voids for light, water, and procession.",
      "The result is seven distinct volumes arranged around a sunken limestone courtyard. The principal kitchen extends through one of the original cattle gates and opens onto a 24-meter mirror pool oriented to the Luberon ridge.",
      "Sale includes 14 hectares of working olive grove (Aglandau and Salonenque), a small vineyard, and a separate two-bedroom guardian's cottage. Helipad permitted by the commune.",
    ],
    features: [
      "1843 stone construction, full restoration 2019",
      "24m limestone mirror pool",
      "14 hectares olive grove, 2 hectares vines",
      "Guardian's cottage, 1,400 sqft",
      "Wine cellar carved into bedrock, 1,200 bottles",
      "Outdoor summer kitchen, brick bread oven",
      "Geothermal heating throughout",
      "Helipad permission, commune of Gordes",
    ],
    agentSlug: "tomas-aldama",
  },
  {
    id: "tower-suite-xii",
    ref: "RZ-JP-0188",
    name: "Tower Suite XII",
    kind: "Penthouse",
    status: "in-negotiation",
    city: "Tokyo",
    country: "Japan",
    region: "Asia Pacific",
    year: 2023,
    architect: "Kengo Kuma & Associates",
    bedrooms: 3,
    bathrooms: 4,
    sqft: 4_180,
    price: 1_640_000_000,
    currency: "JPY",
    lat: 35.6629,
    lng: 139.7197,
    cover: u("1600585154363-67eb9e2e2099"),
    gallery: [
      u("1600585154363-67eb9e2e2099"),
      u("1600585154526-990dced4db0d"),
      u("1600585152915-d208bec867a1"),
      u("1582268611958-ebfd161ef9cf"),
      u("1554995207-c18c203602cb"),
    ],
    summary:
      "The 47th-floor reserve unit in Kengo Kuma's Aoyama tower. Ash, washi, and an unbroken view to Mt. Fuji on clear mornings.",
    description: [
      "Tower Suite XII is the architect's reserved unit on the 47th floor of his 2023 Aoyama tower — a residence Kengo Kuma's office occupied during the building's first eighteen months. It is offered now, fully furnished, with original studio drawings and material specifications.",
      "Three bedrooms across 4,180 square feet. The principal axis runs north-northwest toward Mt. Fuji; on clear winter mornings the mountain is framed precisely by the seven-meter glass aperture in the living volume.",
      "Surfaces are limited to Hokkaido ash, washi paper, lime plaster, and brushed brass. There are no televisions installed; cable conduits pre-routed in every wall.",
    ],
    features: [
      "47th floor, sole unit on level",
      "View axis aligned to Mt. Fuji",
      "Hokkaido ash floors throughout",
      "Built-in washi-screen tea room",
      "Concierge, valet, on-site sommelier",
      "Two reserved underground parking spaces",
      "Original Kengo Kuma furniture suite",
      "Membership, Aoyama Building members club",
    ],
    agentSlug: "kenji-watanabe",
  },
  {
    id: "villa-onda",
    ref: "RZ-IT-0207",
    name: "Villa Onda",
    kind: "Villa",
    status: "available",
    city: "Porto Cervo",
    country: "Italy",
    region: "Europe",
    year: 2020,
    architect: "Studio Mutti",
    bedrooms: 6,
    bathrooms: 7,
    sqft: 9_600,
    price: 18_400_000,
    currency: "EUR",
    lat: 41.1359,
    lng: 9.5394,
    cover: u("1613977257363-707ba9348227"),
    gallery: [
      u("1613977257363-707ba9348227"),
      u("1600585152915-d208bec867a1"),
      u("1505691938895-1758d7feb511"),
      u("1564013799919-ab600027ffc6"),
      u("1600210492486-724fe5c67fb0"),
    ],
    summary:
      "A wave-roofed villa on the Costa Smeralda's quietest cove. Six suites, six terraces, one private granite beach.",
    description: [
      "Villa Onda was Studio Mutti's first major commission on Sardinia. The roof is cast as a single continuous shell — a wave that lifts to 8 meters above the central living volume and descends to 2.4 meters above the bedroom corridor, sheltering the residence from the Costa Smeralda's strong summer light.",
      "Six suites, each with a private terrace cut from local granite. The principal suite has a sunken outdoor bath fed from a freshwater spring on the property.",
      "The home sits 80 meters from a private granite beach reached only by a stair carved through the cliff. No public access. Mooring available at Porto Cervo for vessels to 38 meters.",
    ],
    features: [
      "Cast-shell continuous roof, 8m peak",
      "Six terraced en-suites, granite-cut",
      "Private granite beach, cliff-stair access",
      "Spring-fed outdoor bath, principal suite",
      "Outdoor kitchen with wood-fired oven",
      "Mooring agreement, Porto Cervo",
      "Helipad, certified",
      "Caretaker's cottage included",
    ],
    agentSlug: "elise-marchetti",
  },
  {
    id: "apartment-eight",
    ref: "RZ-FR-0244",
    name: "Apartment Eight",
    kind: "Penthouse",
    status: "available",
    city: "Paris",
    country: "France",
    region: "Europe",
    year: 1898,
    architect: "Originally Garnier; restoration India Mahdavi",
    bedrooms: 3,
    bathrooms: 3,
    sqft: 3_240,
    price: 9_650_000,
    currency: "EUR",
    lat: 48.8566,
    lng: 2.2946,
    cover: u("1600585154340-be6161a56a0c"),
    gallery: [
      u("1600585154340-be6161a56a0c"),
      u("1502672260266-1c1ef2d93688"),
      u("1582268611958-ebfd161ef9cf"),
      u("1600607687939-ce8a6c25118c"),
      u("1554995207-c18c203602cb"),
    ],
    summary:
      "Eighth-floor Haussmannian on Avenue Foch. Original parquet, 2024 India Mahdavi reworking. Direct view, the Tower.",
    description: [
      "Apartment Eight occupies the original principal floor of an 1898 Haussmannian residence on Avenue Foch. The 2024 reworking was led by India Mahdavi: every original parquet board catalogued, lifted, restored, and reinstalled; original ceiling plasterwork and cornicing intact.",
      "Three bedrooms, three baths, two reception rooms. A new internal stair connects to a 720-square-foot upper studio with private terrace and direct, framed view of the Eiffel Tower.",
      "Co-property of fourteen units, full-time gardienne, original 1898 birdcage elevator restored by Otis Heritage.",
    ],
    features: [
      "Original 1898 parquet, restored 2024",
      "India Mahdavi interiors, complete",
      "Eighth floor, Tower view (framed)",
      "720 sqft upper studio with private terrace",
      "Restored Otis birdcage elevator",
      "Cave + dedicated parking included",
      "Full-time gardienne",
      "Co-property of 14",
    ],
    agentSlug: "anouk-vermeer",
  },
  {
    id: "casa-negra",
    ref: "RZ-MX-0339",
    name: "Casa Negra",
    kind: "Villa",
    status: "available",
    city: "Tulum",
    country: "Mexico",
    region: "Americas",
    year: 2022,
    architect: "Estudio MacÍas Peredo",
    bedrooms: 5,
    bathrooms: 5,
    sqft: 7_280,
    price: 6_900_000,
    currency: "USD",
    lat: 20.1879,
    lng: -87.4636,
    cover: u("1600585152915-d208bec867a1"),
    gallery: [
      u("1600585152915-d208bec867a1"),
      u("1600585152915-d208bec867a1"),
      u("1564013799919-ab600027ffc6"),
      u("1568605114967-8130f3a36994"),
      u("1582268611958-ebfd161ef9cf"),
    ],
    summary:
      "A blackened-concrete compound at the cenote line. Five suites, three pools, a chukum sauna carved into the bedrock.",
    description: [
      "Casa Negra was Macías Peredo's first work in Quintana Roo. The exterior shell is poured-in-place concrete pigmented with volcanic ash — a black so deep it absorbs the Yucatán light entirely. Interiors revert to chukum, henequén, and white tropical woods.",
      "Five private suites distributed across three independent pavilions, each with its own plunge pool. A central palapa-style social pavilion opens to the principal pool — 28 meters, infinity-edged toward the southern jungle.",
      "Sale includes the adjacent 1.4-hectare cenote-front parcel, undeveloped, with permits in hand for a casita.",
    ],
    features: [
      "Volcanic-ash pigmented black concrete",
      "Three pools (one infinity, two plunge)",
      "Chukum sauna carved into bedrock",
      "Cenote-front, private access",
      "Outdoor cinema, sunken seating",
      "Adjacent 1.4ha parcel included",
      "Off-grid solar + battery, 110kW",
      "Existing rental program, optional",
    ],
    agentSlug: "ines-da-silva",
  },
  {
    id: "loft-mitte",
    ref: "RZ-DE-0414",
    name: "Loft Mitte / Postbank",
    kind: "Loft",
    status: "available",
    city: "Berlin",
    country: "Germany",
    region: "Europe",
    year: 2018,
    architect: "Sauerbruch Hutton",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 3_980,
    price: 4_300_000,
    currency: "EUR",
    lat: 52.5235,
    lng: 13.4115,
    cover: u("1600210492486-724fe5c67fb0"),
    gallery: [
      u("1600210492486-724fe5c67fb0"),
      u("1554995207-c18c203602cb"),
      u("1567496898669-ee935f5f647a"),
      u("1502672260266-1c1ef2d93688"),
      u("1582268611958-ebfd161ef9cf"),
    ],
    summary:
      "Top-floor loft in the converted Mitte Postbank. 4.6m ceilings, original cast-iron columns, single 18m kitchen island.",
    description: [
      "The Mitte Postbank conversion by Sauerbruch Hutton produced 22 distinct lofts; this is the single top-floor unit, on the western corner of the building. The 18-meter polished-concrete kitchen island is one continuous pour, cured on site over six weeks.",
      "Two bedrooms — both with private courts — and a vast undivided main volume. Original cast-iron postal columns retained throughout. The roof is a private 1,800-square-foot terrace with city views toward the Reichstag.",
      "Building includes a residents-only sauna, indoor lap pool, and 24-hour concierge.",
    ],
    features: [
      "Top-floor, sole western corner unit",
      "4.6m ceilings",
      "18m single-pour concrete kitchen island",
      "Original 1898 cast-iron columns",
      "1,800 sqft private terrace",
      "Residents pool, sauna, concierge",
      "Two underground parking spaces",
      "Storage cage, bicycle room",
    ],
    agentSlug: "sasha-gorenstein",
  },
  {
    id: "burj-residence-04",
    ref: "RZ-AE-0501",
    name: "Burj Residence 04",
    kind: "Penthouse",
    status: "private",
    city: "Dubai",
    country: "United Arab Emirates",
    region: "Middle East",
    year: 2024,
    architect: "Foster + Partners",
    bedrooms: 5,
    bathrooms: 6,
    sqft: 11_400,
    price: 92_000_000,
    currency: "AED",
    lat: 25.1972,
    lng: 55.2744,
    cover: u("1600585154526-990dced4db0d"),
    gallery: [
      u("1600585154526-990dced4db0d"),
      u("1600585154363-67eb9e2e2099"),
      u("1600585152915-d208bec867a1"),
      u("1600566753190-17f0baa2a6c3"),
      u("1600607687939-ce8a6c25118c"),
    ],
    summary:
      "The reserve sky-villa in Foster's 2024 Downtown tower. Two-storey, private pool, 360° aperture above the 71st floor.",
    description: [
      "Residence 04 is the architect's reserve unit at the apex of Foster + Partners' 2024 Downtown commission. Two storeys, five bedrooms, a private 18-meter sky pool cantilevered south from the 72nd floor.",
      "The full 360° glazed aperture is column-free — achieved through a structural diagrid concealed in the corner cores. Material palette: white onyx, Brazilian rosewood, hand-knotted Iranian carpet.",
      "Comes with two reserved cars, a private chauffeur arrangement (Bentley Mulsanne, included), and full membership at the building's residents-only restaurant on the 70th floor.",
    ],
    features: [
      "Reserve unit, 71st-72nd floor",
      "Two-storey, column-free aperture",
      "Private 18m cantilevered sky pool",
      "Bentley Mulsanne and chauffeur included",
      "Residents-only fine dining, 70th floor",
      "Helipad access, scheduled",
      "Six reserved parking spaces",
      "24/7 concierge, butler service",
    ],
    agentSlug: "arman-khoury",
  },
  {
    id: "townhouse-belgravia",
    ref: "RZ-UK-0612",
    name: "Townhouse, Belgravia",
    kind: "Townhouse",
    status: "available",
    city: "London",
    country: "United Kingdom",
    region: "Europe",
    year: 1851,
    architect: "Originally Cubitt; restoration Eric Parry Architects",
    bedrooms: 6,
    bathrooms: 7,
    sqft: 8_700,
    price: 38_500_000,
    currency: "GBP",
    lat: 51.4994,
    lng: -0.1547,
    cover: u("1564013799919-ab600027ffc6"),
    gallery: [
      u("1564013799919-ab600027ffc6"),
      u("1502672260266-1c1ef2d93688"),
      u("1600585154340-be6161a56a0c"),
      u("1600607687939-ce8a6c25118c"),
      u("1583608205776-bfd35f0d9f83"),
    ],
    summary:
      "An 1851 Cubitt-era stucco townhouse on Eaton Square, restored by Eric Parry. Garden, gym, three-bay carriage house.",
    description: [
      "A Grade II-listed Cubitt-era townhouse on the south side of Eaton Square. The 2022 restoration by Eric Parry Architects took 26 months and was completed under English Heritage supervision; original cornicing, fireplaces, parquet, and the principal staircase were retained without compromise.",
      "Six floors plus a refurbished basement gymnasium, sauna, and 12-meter lap pool. The drawing room opens to a 90-foot rear garden, designed by Tom Stuart-Smith.",
      "Sale includes the adjacent three-bay carriage house, currently configured as a four-car garage with first-floor staff residence. Garden access to the residents-only square.",
    ],
    features: [
      "Grade II listed, Cubitt 1851",
      "26-month Eric Parry restoration",
      "12m basement lap pool, sauna",
      "Tom Stuart-Smith garden, 90ft",
      "Three-bay carriage house included",
      "Staff quarters, two-bedroom",
      "Garden-square key access",
      "Six wood-burning fireplaces, restored",
    ],
    agentSlug: "mira-okafor",
  },
  {
    id: "casa-lisboa",
    ref: "RZ-PT-0673",
    name: "Casa Lisboa",
    kind: "Villa",
    status: "available",
    city: "Sintra",
    country: "Portugal",
    region: "Europe",
    year: 2017,
    architect: "Aires Mateus",
    bedrooms: 4,
    bathrooms: 4,
    sqft: 5_840,
    price: 7_400_000,
    currency: "EUR",
    lat: 38.7976,
    lng: -9.3909,
    cover: u("1505691938895-1758d7feb511"),
    gallery: [
      u("1505691938895-1758d7feb511"),
      u("1600585152915-d208bec867a1"),
      u("1568605114967-8130f3a36994"),
      u("1600585152915-d208bec867a1"),
      u("1554995207-c18c203602cb"),
    ],
    summary:
      "An Aires Mateus white volume in the Sintra hills. Four suites, a courtyard pool, and a frame view of the Atlantic.",
    description: [
      "Aires Mateus designed Casa Lisboa as a single white volume — sliced once, on its diagonal axis, to admit a courtyard pool. The 2017 build was supervised by the office's senior partner; only one was permitted.",
      "Four suites face the courtyard; a single elongated living volume opens west toward the Atlantic, framed precisely by the building's principal aperture.",
      "Set within a 1.2-hectare garden of stone pine and cork oak. Quinta da Regaleira borders the property to the north.",
    ],
    features: [
      "Single Aires Mateus volume, 2017",
      "Courtyard pool, white-cut diagonal",
      "Atlantic axis aperture",
      "1.2ha garden, stone pine + cork oak",
      "Borders Quinta da Regaleira",
      "Caretaker's cottage included",
      "Outdoor terrace, summer kitchen",
      "Underground garage, three vehicles",
    ],
    agentSlug: "ines-da-silva",
  },
  {
    id: "marrakech-riad",
    ref: "RZ-MA-0727",
    name: "Riad al-Bahja",
    kind: "Estate",
    status: "available",
    city: "Marrakech",
    country: "Morocco",
    region: "Africa",
    year: 1742,
    architect: "Anonymous; 2019 restoration by Studio KO",
    bedrooms: 8,
    bathrooms: 8,
    sqft: 14_200,
    price: 4_200_000,
    currency: "EUR",
    lat: 31.6295,
    lng: -7.9811,
    cover: u("1600585152915-d208bec867a1"),
    gallery: [
      u("1600585152915-d208bec867a1"),
      u("1600210492486-724fe5c67fb0"),
      u("1600585154340-be6161a56a0c"),
      u("1600585152915-d208bec867a1"),
      u("1502672260266-1c1ef2d93688"),
    ],
    summary:
      "An 18th-century riad in the Medina, restored by Studio KO. Three courtyards, hammam, frescoed walls preserved.",
    description: [
      "Riad al-Bahja was built in 1742 for a Saadian-era treasury official. The 2019 restoration by Studio KO retained every original tadelakt wall, every fragment of preserved fresco, every cedar ceiling pattern. Modernization was limited to climate, plumbing, and discreet electrical.",
      "Three courtyards on staggered levels; the principal courtyard contains an original 18th-century lime fountain still in operation. Eight bedrooms, including two adapted as living suites for guests of state. Original hammam, fully restored and operational.",
      "The riad has hosted every King of Morocco since the restoration. Sale includes original archive documents and the architect's restoration drawings.",
    ],
    features: [
      "1742 construction, Studio KO 2019",
      "Three preserved courtyards",
      "Original 18th-century lime fountain",
      "Cedar ceilings, hand-painted, intact",
      "Hammam, fully operational",
      "Roof terrace, Atlas Mountain view",
      "Service entrance through Derb",
      "Archive of original documents included",
    ],
    agentSlug: "tomas-aldama",
  },
  {
    id: "harbour-house",
    ref: "RZ-AU-0801",
    name: "Harbour House",
    kind: "Estate",
    status: "available",
    city: "Sydney",
    country: "Australia",
    region: "Asia Pacific",
    year: 2022,
    architect: "Smart Design Studio",
    bedrooms: 5,
    bathrooms: 6,
    sqft: 8_900,
    price: 31_400_000,
    currency: "USD",
    lat: -33.8485,
    lng: 151.2487,
    cover: u("1542621334-a254cf47733d"),
    gallery: [
      u("1542621334-a254cf47733d"),
      u("1600596542815-ffad4c1539a9"),
      u("1600585154526-990dced4db0d"),
      u("1600210492486-724fe5c67fb0"),
      u("1600573472556-e636c2acda88"),
    ],
    summary:
      "A Point Piper waterfront commission. Five suites, deep-water mooring, 270° from the Heads to Bridge to Opera House.",
    description: [
      "Smart Design Studio's 2022 Harbour House occupies one of the three remaining undeveloped Point Piper waterfronts. The brief was singular: every primary room must hold the Bridge, the Opera House, and the Heads in continuous view — no rotation required.",
      "Five suites, six baths, two principal living volumes connected by a glazed gallery wing. The ground level descends in three terraces to a private boatshed and 24-meter deep-water mooring.",
      "Includes a separate, fully-functional 1920s sandstone boatshed, restored, and a 1.2-acre rear garden with full vegetable plot and orchard.",
    ],
    features: [
      "Point Piper waterfront, 270° harbour",
      "24m deep-water mooring",
      "1920s sandstone boatshed, restored",
      "1.2ac garden with orchard",
      "Negative-edge harbour pool",
      "Spa pavilion, sauna, hammam",
      "Six-vehicle subterranean garage",
      "Staff residence (2BR), separate access",
    ],
    agentSlug: "kenji-watanabe",
  },
];

export const AGENTS: Agent[] = [
  {
    slug: "anouk-vermeer",
    name: "Anouk Vermeer",
    title: "Director, Northern Europe & New York",
    city: "Amsterdam / New York",
    region: "Europe + Americas",
    languages: ["English", "Dutch", "French"],
    speciality: "Penthouses, Architectural Commissions",
    joinedYear: 2011,
    portrait: u("1494790108377-be9c29b29330", 800),
    bio: [
      "Anouk has represented architectural residences across Manhattan, Amsterdam, and Paris since 2011. She trained as an architect (TU Delft, 2008) before moving fully into representation. She prefers buildings with documented authorship.",
      "Her closings include the Selldorf NoHo penthouse (2023), three of the four Aires Mateus residences sold to private collectors in Lisbon, and the unpublished sale of an unbuilt Sigurd Lewerentz drawing collection alongside its accompanying property in Skåne.",
    ],
    email: "anouk.vermeer@raze.estate",
    phone: "+31 20 308 4720",
    closedVolume: "$1.2B since 2018",
    livesIn: "Amsterdam (canal house) and a 320 sqft pied-à-terre on the Bowery.",
  },
  {
    slug: "tomas-aldama",
    name: "Tomás Aldama",
    title: "Director, Mediterranean",
    city: "Barcelona",
    region: "Europe + North Africa",
    languages: ["Spanish", "Catalan", "French", "Arabic", "English"],
    speciality: "Estates, Historic Restoration",
    joinedYear: 2013,
    portrait: u("1507003211169-0a1dd7228f2d", 800),
    bio: [
      "Tomás specializes in restored historic estates from Andalusia through Provence and into the Maghreb. Before RAZE he was head of acquisitions for a private foundation that quietly assembled one of Europe's most significant archives of pre-Modernist Mediterranean architecture.",
      "He sat on the conservation review board for the Studio KO restoration of Riad al-Bahja and represents the property today, by request of its owner.",
    ],
    email: "tomas.aldama@raze.estate",
    phone: "+34 93 270 1188",
    closedVolume: "€840M since 2015",
    livesIn: "A converted 19th-century pharmacy in El Born, Barcelona.",
  },
  {
    slug: "kenji-watanabe",
    name: "Kenji Watanabe",
    title: "Director, Asia Pacific",
    city: "Tokyo",
    region: "Asia Pacific",
    languages: ["Japanese", "English", "Mandarin"],
    speciality: "Tower Penthouses, Architectural Commissions",
    joinedYear: 2014,
    portrait: u("1500648767791-00dcc994a43e", 800),
    bio: [
      "Kenji opened the RAZE Tokyo office in 2014. His relationships with the offices of Kengo Kuma, SANAA, and Tadao Ando have produced eleven first-look mandates for unpublished private residences across Japan and Sydney.",
      "He represents Tower Suite XII directly on behalf of the architect's office.",
    ],
    email: "kenji.watanabe@raze.estate",
    phone: "+81 3 6427 9018",
    closedVolume: "¥118B since 2016",
    livesIn: "A 1968 Junzo Sakakura townhouse in Yotsuya, restored.",
  },
  {
    slug: "elise-marchetti",
    name: "Élise Marchetti",
    title: "Director, Italy & Côte d'Azur",
    city: "Milan",
    region: "Europe",
    languages: ["Italian", "French", "English", "German"],
    speciality: "Villas, Coastal Properties",
    joinedYear: 2012,
    portrait: u("1438761681033-6461ffad8d80", 800),
    bio: [
      "Élise is the senior director for the Italian peninsula and the Côte d'Azur. She represents Villa Onda, the Studio Mutti Costa Smeralda commission, and has placed five of the eleven Vincenzo De Cotiis-designed Milan residences sold privately since 2018.",
      "She co-authored the 2022 monograph Coastal Italian Architecture, 1968–1989 (Skira).",
    ],
    email: "elise.marchetti@raze.estate",
    phone: "+39 02 8631 7400",
    closedVolume: "€1.1B since 2014",
    livesIn: "Brera, Milan; a converted convent in Pantelleria for August.",
  },
  {
    slug: "arman-khoury",
    name: "Arman Khoury",
    title: "Director, Middle East",
    city: "Dubai",
    region: "Middle East",
    languages: ["Arabic", "English", "French", "Persian"],
    speciality: "Sky Villas, Reserve Units",
    joinedYear: 2016,
    portrait: u("1472099645785-5658abf4ff4e", 800),
    bio: [
      "Arman opened the Dubai practice in 2016. He represents the architect-reserved units of Foster + Partners' 2024 Downtown tower, three SOM commissions in Riyadh, and the unpublished Atelier Brückner residence outside Beirut.",
      "He works exclusively on properties offered by the architect's office or the building's developer of record.",
    ],
    email: "arman.khoury@raze.estate",
    phone: "+971 4 568 9012",
    closedVolume: "AED 4.2B since 2018",
    livesIn: "Al Wasl, Dubai; a Beirut family house in Achrafieh.",
  },
  {
    slug: "mira-okafor",
    name: "Mira Okafor",
    title: "Director, London & Africa",
    city: "London",
    region: "Europe + Africa",
    languages: ["English", "Yoruba", "French", "Portuguese"],
    speciality: "Townhouses, Restorations, Cape Town & Lagos",
    joinedYear: 2017,
    portrait: u("1573496359142-b8d87734a5a2", 800),
    bio: [
      "Mira represents historic London townhouses (Belgravia, Marylebone, Holland Park) and select architectural properties in Cape Town and Lagos. She trained as an architectural historian (Courtauld, 2013) and writes regularly for Apollo and the Financial Times' How To Spend It.",
      "She represents the Cubitt Eaton Square townhouse and brought RAZE its first South African mandate in 2019.",
    ],
    email: "mira.okafor@raze.estate",
    phone: "+44 20 7458 1100",
    closedVolume: "£720M since 2018",
    livesIn: "A Marylebone mews; a beach studio in Tarkwa Bay, Lagos.",
  },
  {
    slug: "sasha-gorenstein",
    name: "Sasha Gorenstein",
    title: "Director, German-speaking Europe",
    city: "Berlin",
    region: "Europe",
    languages: ["German", "Russian", "English", "Polish"],
    speciality: "Industrial Conversions, Modernist Estates",
    joinedYear: 2015,
    portrait: u("1487412720507-e7ab37603c6f", 800),
    bio: [
      "Sasha represents converted industrial residences and post-war Modernist properties across Berlin, Vienna, and Zürich. She closed the unpublished sale of a Mies-attributed pavilion outside Krefeld (2021) and represents three of the eight Sauerbruch Hutton lofts in the Mitte Postbank conversion.",
      "Before RAZE she was a curator at the Bauhaus-Archiv, Berlin (2009–2015).",
    ],
    email: "sasha.gorenstein@raze.estate",
    phone: "+49 30 408 17320",
    closedVolume: "€680M since 2017",
    livesIn: "A 1928 Hans Scharoun apartment in Charlottenburg.",
  },
  {
    slug: "ines-da-silva",
    name: "Ines da Silva",
    title: "Director, Iberian Atlantic & Latin America",
    city: "Lisbon",
    region: "Europe + Americas",
    languages: ["Portuguese", "Spanish", "English", "French"],
    speciality: "Villas, Tropical Modernism, Cenote-front",
    joinedYear: 2018,
    portrait: u("1534528741775-53994a69daeb", 800),
    bio: [
      "Ines represents architectural residences in Portugal (Comporta, Sintra, Porto) and through Mexico's Yucatán and Brazil's Bahia. She placed eleven of the eighteen Aires Mateus residences brought to private market since 2019.",
      "She represents Casa Negra in Tulum and Casa Lisboa in Sintra directly on behalf of their architects.",
    ],
    email: "ines.dasilva@raze.estate",
    phone: "+351 21 380 4429",
    closedVolume: "€520M since 2019",
    livesIn: "Príncipe Real, Lisbon; a wood cabin near Tulum.",
  },
];

export const JOURNAL: JournalPost[] = [
  {
    slug: "the-quietest-floor",
    title: "The Quietest Floor",
    category: "Architecture",
    excerpt:
      "On Kengo Kuma's 47th-floor reserve unit in Aoyama, where the building's structural diagrid disappears entirely from view.",
    body: [
      "It takes three minutes for the elevator to reach the 47th floor, and another twelve seconds for the doors to slide open. In that interval — somewhere around the 38th floor — the city's hum simply stops.",
      "Kengo Kuma's 2023 Aoyama tower is, structurally, an unusual building. Most super-tall residential towers rely on a central concrete core for lateral stability — the elevator banks, the plumbing risers, the staff stairs are all bundled together inside a single structural tube. Kuma's office instead distributed the lateral system into four corner cores, each housing a single elevator.",
      "The result, on the 47th floor, is an apartment without interior columns. The view is uninterrupted. So is the silence.",
    ],
    cover: u("1600585152915-d208bec867a1", 1800),
    author: "Kenji Watanabe",
    authorRole: "Director, Asia Pacific",
    publishedISO: "2026-03-12",
    readingTime: 6,
    city: "Tokyo",
  },
  {
    slug: "after-the-restoration",
    title: "After the Restoration",
    category: "Field Notes",
    excerpt:
      "Twenty-six months inside the Eric Parry Belgravia restoration, with notes on what the buyer of a Grade II listing actually inherits.",
    body: [
      "Restoration is not a thing you can finish. It is a thing you can declare, on a particular day, to be sufficiently complete to live in.",
      "The 2022 Eric Parry restoration of an 1851 Cubitt townhouse on Eaton Square required twenty-six months and seventy-three separate consents from English Heritage. The English Heritage file alone, when assembled and bound, runs to 1,440 pages.",
      "What the buyer inherits is not just the building. It is the file.",
    ],
    cover: u("1564013799919-ab600027ffc6", 1800),
    author: "Mira Okafor",
    authorRole: "Director, London & Africa",
    publishedISO: "2026-03-04",
    readingTime: 9,
    city: "London",
  },
  {
    slug: "private-market-q1-2026",
    title: "Private Market, Q1 2026",
    category: "Market",
    excerpt:
      "Volume up 11.4% on architect-attributed residences in the global private market. Geneva, Lisbon, and Aoyama account for 38% of it.",
    body: [
      "The first quarter of 2026 closed with 412 transactions on RAZE-tracked architect-attributed residences priced above $5M USD. That is up 11.4% on Q1 2025, and up 31.7% on Q1 2024.",
      "The geographic concentration is striking. Three cities — Geneva, Lisbon, and Tokyo's Aoyama district — account for 38.2% of all closed volume. The single largest sale recorded (private; reported under NDA) was the unpublished placement of a Vincenzo De Cotiis duplex in Milan's via Solferino, at €47.2M.",
      "The under-$10M segment continues to soften. The over-$25M segment continues to absorb, indiscriminately.",
    ],
    cover: u("1502005229762-cf1b2da7c5d6", 1800),
    author: "Anouk Vermeer",
    authorRole: "Director, Northern Europe & New York",
    publishedISO: "2026-04-08",
    readingTime: 11,
    city: "Global",
  },
  {
    slug: "the-stone-and-the-light",
    title: "The Stone and the Light",
    category: "Interior",
    excerpt:
      "Notes from a four-year reworking of an 1843 Provençal bergerie. On preserving every original stone, and cutting precise voids for water.",
    body: [
      "Marc Foubert's reworking of the 1843 bergerie outside Gordes began with a number: every original stone was catalogued. The atelier's drawings list 7,418 of them by position and weight.",
      "The architectural strategy was deliberate restraint. Where new openings were cut, they were cut precisely — never widened to accommodate a contemporary window detail. The result is a building that admits light in narrow, knife-edged shafts. At noon in late June, the principal kitchen briefly contains a single perfect rectangle of sun.",
      "The 24-meter limestone mirror pool, Foubert says, was the only addition that 'conceded to the present moment.' He is not entirely sure he would do it again.",
    ],
    cover: u("1568605114967-8130f3a36994", 1800),
    author: "Tomás Aldama",
    authorRole: "Director, Mediterranean",
    publishedISO: "2026-02-19",
    readingTime: 8,
    city: "Provence",
  },
  {
    slug: "the-architect-reserve-unit",
    title: "The Architect-Reserve Unit",
    category: "Dossier",
    excerpt:
      "An emerging convention in international tower commissions: one residence retained, lived in, then quietly offered to the private market.",
    body: [
      "An informal convention has hardened over the past decade in international tower architecture: the lead architect retains a single residence in the building, occupies it for between twelve and twenty-four months, and then — in some cases, never — offers it to the private market.",
      "The residences are usually small. They are also, almost without exception, the most carefully built unit in the building. Material choices that elsewhere were value-engineered are quietly upheld in the architect's unit.",
      "Foster's reserve unit at the 2024 Downtown commission is currently RAZE's largest active mandate. The Kengo Kuma reserve in Aoyama is, this quarter, in negotiation.",
    ],
    cover: u("1600585154526-990dced4db0d", 1800),
    author: "Arman Khoury",
    authorRole: "Director, Middle East",
    publishedISO: "2026-01-29",
    readingTime: 7,
    city: "Dubai",
  },
  {
    slug: "atlantic-villages",
    title: "Atlantic Villages",
    category: "Field Notes",
    excerpt:
      "Comporta, Sintra, Sagres. The architectural villages of the Iberian Atlantic and what makes them, for the right buyer, the most considered acquisition in Europe.",
    body: [
      "There is a 90-kilometer coastline, beginning roughly at Sintra and ending near Sines, that has — quietly, over the past fifteen years — produced more publishable contemporary residential architecture than any comparable stretch of European Atlantic.",
      "The reasons are particular to Portugal: a slow-moving planning regime that rewards single-volume, low-rise, high-quality work; a small but exceptional cohort of Portuguese practices (Aires Mateus, Alvaro Siza, Eduardo Souto de Moura, João Mendes Ribeiro); and a long tradition of restrained, structurally honest building.",
      "The villages themselves — Comporta especially — have absorbed this architectural surge with surprising grace.",
    ],
    cover: u("1505691938895-1758d7feb511", 1800),
    author: "Ines da Silva",
    authorRole: "Director, Iberian Atlantic & Latin America",
    publishedISO: "2026-01-15",
    readingTime: 10,
    city: "Lisbon",
  },
];

export const CITIES = [
  "New York",
  "London",
  "Paris",
  "Milan",
  "Tokyo",
  "Dubai",
  "Lisbon",
  "Geneva",
  "Sydney",
  "Berlin",
  "Marrakech",
  "Cape Town",
  "Hong Kong",
  "Singapore",
  "Mumbai",
  "Reykjavik",
  "Buenos Aires",
  "Mexico City",
];

export const STATS = {
  activeListings: 147,
  cities: 38,
  countries: 24,
  founded: 2009,
  closedVolume: "$11.4B",
  agents: 26,
};

export function getProperty(id: string): Property | undefined {
  return PROPERTIES.find((p) => p.id === id);
}

export function getAgent(slug: string): Agent | undefined {
  return AGENTS.find((a) => a.slug === slug);
}

export function getJournal(slug: string): JournalPost | undefined {
  return JOURNAL.find((j) => j.slug === slug);
}

export function propertiesByAgent(agentSlug: string): Property[] {
  return PROPERTIES.filter((p) => p.agentSlug === agentSlug);
}

export function similarProperties(prop: Property, n = 3): Property[] {
  return PROPERTIES.filter((p) => p.id !== prop.id)
    .sort((a, b) => {
      const aScore = (a.kind === prop.kind ? 2 : 0) + (a.region === prop.region ? 1 : 0);
      const bScore = (b.kind === prop.kind ? 2 : 0) + (b.region === prop.region ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, n);
}
