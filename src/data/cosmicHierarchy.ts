export type RepresentationType =
  | "sphere"
  | "rings"
  | "particle-cloud"
  | "galaxy-spiral"
  | "cluster-nodes";

export type ObjectKind =
  | "planet"
  | "dwarf-planet"
  | "moon"
  | "star"
  | "nebula"
  | "blackhole"
  | "galaxy"
  | "satellite"
  | "generic";

export interface AmbientObject {
  id: string;
  name: string;
  category: string;
  distance: string;
  facts: string[];
  wikipediaUrl: string;
  kind: ObjectKind;
  color: string;
  /** relative visual size multiplier, roughly proportional to real scale but compressed for readability */
  size: number;
  /** for gas giants / ringed planets */
  hasRings?: boolean;
}

export interface CosmicLevel {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  exponent: string; // order of magnitude label, e.g. "10^7 m"
  description: string;
  wikipediaUrl: string;
  representation: RepresentationType;
  color: string;
  accent: string;
  cameraDistance: number;
  category: string;
  ambientObjects: AmbientObject[];
}

export const cosmicHierarchy: CosmicLevel[] = [
  {
    id: "earth",
    index: 0,
    name: "Earth",
    subtitle: "12,742 km diameter",
    exponent: "10⁷ m",
    description:
      "Our home world, the third planet from the Sun and the only known place in the universe to harbor life. A thin blue atmosphere and liquid water oceans set it apart from every other body we've found.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Earth",
    representation: "sphere",
    color: "#3b82f6",
    accent: "#60a5fa",
    cameraDistance: 6,
    category: "Home Planet",
    ambientObjects: [
      {
        id: "iss",
        name: "International Space Station",
        category: "Orbital Outpost",
        distance: "408 km altitude",
        facts: [
          "Orbits Earth roughly every 93 minutes",
          "Continuously crewed since November 2000",
          "Travels at about 27,600 km/h",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/International_Space_Station",
        kind: "satellite",
        color: "#e2e8f0",
        size: 0.5,
      },
      {
        id: "moon-marker",
        name: "The Moon",
        category: "Natural Satellite",
        distance: "384,400 km away",
        facts: [
          "Earth's only natural satellite",
          "Formed roughly 4.5 billion years ago",
          "Stabilizes Earth's axial tilt",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Moon",
        kind: "moon",
        color: "#cbd5e1",
        size: 0.9,
      },
    ],
  },
  {
    id: "launch",
    index: 1,
    name: "Launch",
    subtitle: "Low Earth Orbit",
    exponent: "10⁸ m",
    description:
      "Leaving the atmosphere behind, spacecraft in low Earth orbit skim just above the planet's surface at orbital velocity. This is the staging ground for every deeper journey into the solar system.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Low_Earth_orbit",
    representation: "rings",
    color: "#38bdf8",
    accent: "#7dd3fc",
    cameraDistance: 10,
    category: "Orbital Zone",
    ambientObjects: [
      {
        id: "starlink",
        name: "Starlink Constellation",
        category: "Satellite Network",
        distance: "550 km altitude",
        facts: [
          "Thousands of small communication satellites",
          "Provides broadband internet worldwide",
          "Operates in tightly managed orbital shells",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Starlink",
        kind: "satellite",
        color: "#bae6fd",
        size: 0.4,
      },
      {
        id: "hubble",
        name: "Hubble Space Telescope",
        category: "Space Observatory",
        distance: "540 km altitude",
        facts: [
          "Launched aboard Space Shuttle Discovery in 1990",
          "Has produced some of astronomy's most iconic images",
          "Orbits Earth every 95 minutes",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Hubble_Space_Telescope",
        kind: "satellite",
        color: "#fef9c3",
        size: 0.5,
      },
    ],
  },
  {
    id: "moon-orbit",
    index: 2,
    name: "Moon Orbit",
    subtitle: "384,400 km",
    exponent: "10⁹ m",
    description:
      "The Earth-Moon system spans a distance that Apollo astronauts crossed in about three days. From here, Earth itself becomes a small blue marble suspended in the dark.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Orbit_of_the_Moon",
    representation: "rings",
    color: "#a1a1aa",
    accent: "#d4d4d8",
    cameraDistance: 16,
    category: "Cislunar Space",
    ambientObjects: [
      {
        id: "lagrange",
        name: "Earth-Moon L2 Point",
        category: "Lagrange Point",
        distance: "~448,900 km from Earth",
        facts: [
          "A gravitationally balanced point beyond the Moon",
          "Popular for space telescopes and relay satellites",
          "Requires station-keeping to remain stable",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Lagrange_point",
        kind: "generic",
        color: "#e4e4e7",
        size: 0.35,
      },
    ],
  },
  {
    id: "outer-solar-system",
    index: 3,
    name: "Outer Solar System",
    subtitle: "~30 AU",
    exponent: "10¹² m",
    description:
      "Beyond the asteroid belt lie the gas and ice giants: Jupiter, Saturn, Uranus, and Neptune. Each commands its own retinue of moons and, in some cases, ring systems of ice and dust.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Outer_planets",
    representation: "rings",
    color: "#f59e0b",
    accent: "#fbbf24",
    cameraDistance: 26,
    category: "Giant Planets",
    ambientObjects: [
      {
        id: "jupiter",
        name: "Jupiter",
        category: "Gas Giant",
        distance: "5.2 AU from Sun",
        facts: [
          "Largest planet in the solar system",
          "The Great Red Spot is a centuries-old storm",
          "Has 95 known moons, including Europa and Io",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Jupiter",
        kind: "planet",
        color: "#d6b98c",
        size: 1.9,
      },
      {
        id: "saturn",
        name: "Saturn",
        category: "Gas Giant",
        distance: "9.5 AU from Sun",
        facts: [
          "Famous for its bright, icy ring system",
          "Least dense planet in the solar system",
          "Moon Titan has a thick nitrogen atmosphere",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Saturn",
        kind: "planet",
        color: "#e8d2a0",
        size: 1.7,
        hasRings: true,
      },
      {
        id: "uranus",
        name: "Uranus",
        category: "Ice Giant",
        distance: "19.2 AU from Sun",
        facts: [
          "Rotates on its side, tilted about 98 degrees",
          "Faint ring system discovered in 1977",
          "Coldest planetary atmosphere in the solar system",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Uranus",
        kind: "planet",
        color: "#a7e0e0",
        size: 1.2,
        hasRings: true,
      },
      {
        id: "neptune",
        name: "Neptune",
        category: "Ice Giant",
        distance: "30.1 AU from Sun",
        facts: [
          "Windiest planet, with gusts over 2,000 km/h",
          "Discovered in 1846 through mathematical prediction",
          "Largest moon Triton orbits backwards",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Neptune",
        kind: "planet",
        color: "#5f7fe0",
        size: 1.15,
      },
    ],
  },
  {
    id: "entire-solar-system",
    index: 4,
    name: "Entire Solar System",
    subtitle: "~100 AU",
    exponent: "10¹³ m",
    description:
      "The Sun and everything gravitationally bound to it: eight planets, dwarf planets, moons, asteroids, and comets, all held in orbit by a single G-type star.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Solar_System",
    representation: "rings",
    color: "#fbbf24",
    accent: "#fde68a",
    cameraDistance: 34,
    category: "Planetary System",
    ambientObjects: [
      {
        id: "sun",
        name: "The Sun",
        category: "G-Type Main Sequence Star",
        distance: "1 AU (149.6 million km)",
        facts: [
          "Contains 99.8% of the Solar System's mass",
          "Surface temperature of about 5,500°C",
          "Powers Earth's climate and life through fusion",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Sun",
        kind: "star",
        color: "#fde047",
        size: 2.4,
      },
      {
        id: "mercury",
        name: "Mercury",
        category: "Terrestrial Planet",
        distance: "0.39 AU from Sun",
        facts: [
          "Smallest and fastest planet in the solar system",
          "Surface temperatures swing over 600°C day to night",
          "Has no atmosphere to retain heat",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Mercury_(planet)",
        kind: "planet",
        color: "#b0a397",
        size: 0.5,
      },
      {
        id: "venus",
        name: "Venus",
        category: "Terrestrial Planet",
        distance: "0.72 AU from Sun",
        facts: [
          "Hottest planet due to a runaway greenhouse effect",
          "Rotates backwards compared to most planets",
          "Often called Earth's twin by size",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Venus",
        kind: "planet",
        color: "#e8c48a",
        size: 0.85,
      },
      {
        id: "earth-marker",
        name: "Earth",
        category: "Terrestrial Planet",
        distance: "1 AU from Sun",
        facts: [
          "The only known planet to support life",
          "71% of its surface is covered by ocean",
          "One natural satellite: the Moon",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Earth",
        kind: "planet",
        color: "#3b82f6",
        size: 0.9,
      },
      {
        id: "mars",
        name: "Mars",
        category: "Terrestrial Planet",
        distance: "1.52 AU from Sun",
        facts: [
          "Home to Olympus Mons, the tallest volcano in the solar system",
          "Has two small moons, Phobos and Deimos",
          "Target of ongoing robotic exploration",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Mars",
        kind: "planet",
        color: "#c1440e",
        size: 0.6,
      },
      {
        id: "jupiter-marker",
        name: "Jupiter",
        category: "Gas Giant",
        distance: "5.2 AU from Sun",
        facts: [
          "Largest planet in the solar system",
          "The Great Red Spot is a centuries-old storm",
          "Has 95 known moons",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Jupiter",
        kind: "planet",
        color: "#d6b98c",
        size: 1.9,
      },
      {
        id: "saturn-marker",
        name: "Saturn",
        category: "Gas Giant",
        distance: "9.5 AU from Sun",
        facts: [
          "Famous for its bright, icy ring system",
          "Least dense planet in the solar system",
          "Moon Titan has a thick nitrogen atmosphere",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Saturn",
        kind: "planet",
        color: "#e8d2a0",
        size: 1.7,
        hasRings: true,
      },
      {
        id: "pluto",
        name: "Pluto",
        category: "Dwarf Planet",
        distance: "39.5 AU from Sun",
        facts: [
          "Reclassified as a dwarf planet in 2006",
          "Part of the icy Kuiper Belt",
          "Has five known moons, largest is Charon",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Pluto",
        kind: "dwarf-planet",
        color: "#c9b8a8",
        size: 0.4,
      },
    ],
  },
  {
    id: "oort-cloud",
    index: 5,
    name: "Oort Cloud",
    subtitle: "~100,000 AU",
    exponent: "10¹⁶ m",
    description:
      "A vast spherical shell of icy debris thought to surround the solar system, the presumed source of long-period comets. It marks the practical edge of the Sun's gravitational influence.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Oort_cloud",
    representation: "particle-cloud",
    color: "#818cf8",
    accent: "#a5b4fc",
    cameraDistance: 46,
    category: "Cometary Halo",
    ambientObjects: [
      {
        id: "comet",
        name: "Long-Period Comet",
        category: "Icy Body",
        distance: "Origin: Oort Cloud",
        facts: [
          "Orbital periods can exceed 200 years",
          "Nudged inward by passing stars or galactic tides",
          "Composed of ice, dust, and frozen gases",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Long-period_comet",
        kind: "generic",
        color: "#c7d2fe",
        size: 0.4,
      },
    ],
  },
  {
    id: "alpha-centauri",
    index: 6,
    name: "Alpha Centauri",
    subtitle: "4.24 Light Years",
    exponent: "10¹⁷ m",
    description:
      "Our nearest stellar neighbor, a triple star system anchored by Alpha Centauri A and B, with the small red dwarf Proxima Centauri orbiting further out and hosting its own known exoplanet.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Alpha_Centauri",
    representation: "sphere",
    color: "#fde047",
    accent: "#fef08a",
    cameraDistance: 56,
    category: "Nearest Star System",
    ambientObjects: [
      {
        id: "alpha-cen-a",
        name: "Alpha Centauri A",
        category: "G-Type Star",
        distance: "4.34 light years from Earth",
        facts: [
          "Slightly larger and brighter than the Sun",
          "Forms a binary with Alpha Centauri B",
          "Part of the nearest star system to our own",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Alpha_Centauri_A",
        kind: "star",
        color: "#fef3c7",
        size: 1.6,
      },
      {
        id: "proxima",
        name: "Proxima Centauri",
        category: "Red Dwarf Star",
        distance: "4.24 light years from Earth",
        facts: [
          "The closest known star to the Sun",
          "A small, faint red dwarf",
          "Hosts at least one confirmed exoplanet",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Proxima_Centauri",
        kind: "star",
        color: "#fca5a5",
        size: 0.7,
      },
      {
        id: "proxima-b",
        name: "Proxima Centauri b",
        category: "Exoplanet",
        distance: "4.24 light years from Earth",
        facts: [
          "Orbits within Proxima Centauri's habitable zone",
          "Roughly 1.17 times Earth's mass",
          "Discovered in 2016",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Proxima_Centauri_b",
        kind: "planet",
        color: "#94a3b8",
        size: 0.4,
      },
    ],
  },
  {
    id: "orion-arm",
    index: 7,
    name: "Orion Arm",
    subtitle: "~3,500 Light Years",
    exponent: "10²⁰ m",
    description:
      "A minor spiral arm of the Milky Way, sometimes called the Local Spur, that threads between the larger Sagittarius and Perseus arms. Our entire solar system sits within it.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Orion_Arm",
    representation: "particle-cloud",
    color: "#c084fc",
    accent: "#e9d5ff",
    cameraDistance: 70,
    category: "Galactic Spur",
    ambientObjects: [
      {
        id: "orion-nebula",
        name: "Orion Nebula",
        category: "Stellar Nursery",
        distance: "~1,344 light years from Earth",
        facts: [
          "One of the brightest nebulae visible to the naked eye",
          "An active region of star formation",
          "Home to the young Trapezium star cluster",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Orion_Nebula",
        kind: "nebula",
        color: "#f0abfc",
        size: 2.2,
      },
      {
        id: "betelgeuse",
        name: "Betelgeuse",
        category: "Red Supergiant Star",
        distance: "~548 light years from Earth",
        facts: [
          "One of the largest stars visible to the naked eye",
          "Expected to explode as a supernova, cosmically soon",
          "Marks the shoulder of the constellation Orion",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Betelgeuse",
        kind: "star",
        color: "#fca5a5",
        size: 1.8,
      },
      {
        id: "sirius",
        name: "Sirius",
        category: "Binary Star System",
        distance: "8.6 light years from Earth",
        facts: [
          "The brightest star in Earth's night sky",
          "A binary pair: Sirius A and a white dwarf, Sirius B",
          "Known since antiquity across many cultures",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Sirius",
        kind: "star",
        color: "#e0f2fe",
        size: 1.1,
      },
    ],
  },
  {
    id: "milky-way",
    index: 8,
    name: "Milky Way",
    subtitle: "~105,700 Light Years",
    exponent: "10²¹ m",
    description:
      "Our home galaxy, a barred spiral holding an estimated 100–400 billion stars. A supermassive black hole, Sagittarius A*, anchors its dense galactic core.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Milky_Way",
    representation: "galaxy-spiral",
    color: "#f472b6",
    accent: "#fbcfe8",
    cameraDistance: 90,
    category: "Barred Spiral Galaxy",
    ambientObjects: [
      {
        id: "sag-a",
        name: "Sagittarius A*",
        category: "Supermassive Black Hole",
        distance: "~26,000 light years from Earth",
        facts: [
          "About 4.3 million times the mass of the Sun",
          "Sits at the Milky Way's galactic center",
          "First imaged directly by the EHT in 2022",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Sagittarius_A*",
        kind: "blackhole",
        color: "#fb923c",
        size: 1.4,
      },
      {
        id: "crab-nebula",
        name: "Crab Nebula",
        category: "Supernova Remnant",
        distance: "~6,500 light years from Earth",
        facts: [
          "Remnant of a supernova observed in 1054 AD",
          "Powered by a rapidly spinning pulsar at its core",
          "One of the most studied objects in the sky",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Crab_Nebula",
        kind: "nebula",
        color: "#93c5fd",
        size: 1.6,
      },
    ],
  },
  {
    id: "local-group",
    index: 9,
    name: "Local Group",
    subtitle: "~10 Million Light Years",
    exponent: "10²³ m",
    description:
      "A gravitationally bound collection of more than 80 galaxies, dominated by the Milky Way and Andromeda, which are themselves on a slow collision course.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Local_Group",
    representation: "cluster-nodes",
    color: "#34d399",
    accent: "#6ee7b7",
    cameraDistance: 110,
    category: "Galaxy Group",
    ambientObjects: [
      {
        id: "andromeda",
        name: "Andromeda Galaxy",
        category: "Spiral Galaxy",
        distance: "2.5 million light years away",
        facts: [
          "Largest galaxy in the Local Group",
          "On a collision course with the Milky Way",
          "Expected to merge in about 4.5 billion years",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Andromeda_Galaxy",
        kind: "galaxy",
        color: "#a5f3fc",
        size: 2,
      },
      {
        id: "triangulum",
        name: "Triangulum Galaxy",
        category: "Spiral Galaxy",
        distance: "2.73 million light years away",
        facts: [
          "Third-largest galaxy in the Local Group",
          "May be a satellite of the Andromeda Galaxy",
          "Visible to the naked eye under dark skies",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Triangulum_Galaxy",
        kind: "galaxy",
        color: "#bbf7d0",
        size: 1.2,
      },
    ],
  },
  {
    id: "virgo-cluster",
    index: 10,
    name: "Virgo Cluster",
    subtitle: "~110 Million Light Years",
    exponent: "10²⁴ m",
    description:
      "A massive cluster of roughly 1,300 galaxies that forms the gravitational core of the larger Virgo Supercluster, which itself contains our Local Group.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Virgo_Cluster",
    representation: "cluster-nodes",
    color: "#22d3ee",
    accent: "#67e8f9",
    cameraDistance: 130,
    category: "Galaxy Cluster",
    ambientObjects: [
      {
        id: "m87",
        name: "Messier 87",
        category: "Supergiant Elliptical Galaxy",
        distance: "~53.5 million light years away",
        facts: [
          "Home to the first black hole ever imaged",
          "Hosts a relativistic jet thousands of light years long",
          "Central galaxy of the Virgo Cluster",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Messier_87",
        kind: "galaxy",
        color: "#fef08a",
        size: 2,
      },
      {
        id: "m87-star",
        name: "M87*",
        category: "Supermassive Black Hole",
        distance: "~53.5 million light years away",
        facts: [
          "6.5 billion times the mass of the Sun",
          "First black hole ever directly imaged, in 2019",
          "Sits at the heart of Messier 87",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Messier_87*",
        kind: "blackhole",
        color: "#fdba74",
        size: 1.3,
      },
    ],
  },
  {
    id: "observable-universe",
    index: 11,
    name: "Observable Universe",
    subtitle: "~93 Billion Light Years",
    exponent: "10²⁷ m",
    description:
      "The entire sphere of space we can in principle observe, containing an estimated two trillion galaxies. Its edge is not a wall but the limit of light's journey since the Big Bang.",
    wikipediaUrl: "https://en.wikipedia.org/wiki/Observable_universe",
    representation: "cluster-nodes",
    color: "#e0e7ff",
    accent: "#f5f3ff",
    cameraDistance: 160,
    category: "Cosmic Horizon",
    ambientObjects: [
      {
        id: "cmb",
        name: "Cosmic Microwave Background",
        category: "Relic Radiation",
        distance: "Origin: 13.8 billion years ago",
        facts: [
          "The oldest light we can observe",
          "Released about 380,000 years after the Big Bang",
          "Nearly uniform in every direction we look",
        ],
        wikipediaUrl: "https://en.wikipedia.org/wiki/Cosmic_microwave_background",
        kind: "generic",
        color: "#e0e7ff",
        size: 1.4,
      },
    ],
  },
];
