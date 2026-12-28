import { Entry, Pair } from "./types";
export const bodies: Pair[] = [
  ["Sun", "Sunce"],
  ["Mercury", "Merkur"],
  ["Venus", "Venera"],
  ["Earth", "Zemlja"],
  ["Moon", "Mesec"],
  ["Mars", "Mars"],
  ["Jupiter", "Jupiter"],
  ["Saturn", "Saturn"],
  ["Uranus", "Uran"],
  ["Neptune", "Neptun"],
  ["Pluto", "Pluton"],
  ["Asteroid belt", "Asteroidni pojas"],
];
export const diam = [
  1391400, 4879, 12104, 12742, 3475, 6779, 139820, 116460, 50724, 49244, 2377,
];
export const au = [
  0, 0.387, 0.723, 1, 1, 1.524, 5.203, 9.537, 19.19, 30.07, 39.48,
];
export const year = [
  0, 87.97, 224.7, 365.256, 27.322, 686.98, 4332.59, 10759, 30687, 60190, 90560,
];
const g = [274, 3.7, 8.87, 9.81, 1.62, 3.71, 24.79, 10.44, 8.87, 11.15, 0.62];
const temp = [
  "≈5500",
  "167",
  "464",
  "15",
  "−173 … 127",
  "−65",
  "−110",
  "−140",
  "−195",
  "−200",
  "−225",
];
const mass = [
  "1.989 × 10³⁰",
  "3.30 × 10²³",
  "4.87 × 10²⁴",
  "5.97 × 10²⁴",
  "7.35 × 10²²",
  "6.42 × 10²³",
  "1.90 × 10²⁷",
  "5.68 × 10²⁶",
  "8.68 × 10²⁵",
  "1.02 × 10²⁶",
  "1.30 × 10²²",
];
const moons = ["—", 0, 0, 1, 0, 2, 115, 293, 29, 16, 5];
const air = [
  "H, He",
  "O, Na, H, He¹",
  "CO₂, N₂",
  "N₂, O₂",
  "He, Ne, Ar¹",
  "CO₂, N₂, Ar",
  "H₂, He",
  "H₂, He",
  "H₂, He, CH₄",
  "H₂, He, CH₄",
  "N₂, CH₄, CO",
];
export const facts = [
  [
    "Light from the Sun takes about eight minutes to reach Earth. Fusion in the core turns hydrogen into helium.",
    "Sunčevoj svetlosti treba oko osam minuta da stigne do Zemlje. Fuzijom u jezgru vodonik prelazi u helijum.",
    "Plasma temperatures preclude known biology.",
    "Temperature plazme isključuju poznate oblike života.",
  ],
  [
    "One sunrise to the next takes 176 Earth days. Ice survives in permanently shaded polar craters.",
    "Od jednog do drugog izlaska Sunca prođe 176 zemaljskih dana. Led opstaje u trajnoj senci polarnih kratera.",
    "Exposed terrain lacks stable liquid water.",
    "Na otvorenoj površini nema stabilne tečne vode.",
  ],
  [
    "A thick blanket of carbon dioxide traps outgoing heat. Venus stays hotter than Mercury even at night.",
    "Gust omotač ugljen-dioksida zadržava toplotu. Venera je čak i noću toplija od Merkura.",
    "Temperate cloud layers contain extremely acidic droplets. No life is confirmed.",
    "U umerenijim slojevima oblaka nalaze se veoma kisele kapljice. Život nije potvrđen.",
  ],
  [
    "Plate tectonics recycles crust and helps regulate the long-term carbon cycle. Oceans cover about 71% of the surface.",
    "Tektonika ploča obnavlja koru i učestvuje u dugoročnom ciklusu ugljenika. Okeani pokrivaju oko 71% površine.",
    "The only world with a confirmed biosphere.",
    "Jedini svet sa potvrđenom biosferom.",
  ],
  [
    "Tidal locking keeps nearly the same side facing us. The far side experiences day and night too.",
    "Zbog sinhrone rotacije vidimo skoro uvek istu stranu Meseca. I na daljoj strani se smenjuju dan i noć.",
    "Polar ice is a resource for exploration. No native life is known.",
    "Polarni led je resurs za istraživanje. Nema poznatih domaćih oblika života.",
  ],
  [
    "Sediments in Jezero crater preserve traces of an ancient river delta. Water once carried fine grains into a lake there.",
    "Sedimenti kratera Jezero čuvaju tragove drevne delte. Voda je tamo donosila sitna zrna u jezero.",
    "Ancient lakes were potentially habitable. Signs of past microbes remain a research target.",
    "Drevna jezera su mogla biti nastanjiva. Naučnici traže tragove nekadašnjih mikroba.",
  ],
  [
    "The Great Red Spot is a long-lived atmospheric vortex. Deep inside, pressure makes hydrogen electrically conductive.",
    "Velika crvena pega je dugovečni atmosferski vrtlog. Duboko u unutrašnjosti pritisak čini vodonik električno provodljivim.",
    "The subsurface ocean of its moon Europa is more promising than the planet.",
    "Podzemni okean na satelitu Evropa obećava više od same planete.",
  ],
  [
    "Millions of separate ice fragments orbit at different speeds in the rings. Their combined brightness makes them look solid.",
    "Milioni zasebnih ledenih komada u prstenovima kruže različitim brzinama. Zajedno deluju kao čvrsta celina.",
    "Enceladus ejects ocean material with ingredients relevant to biology.",
    "Enkelad izbacuje materijal okeana sa sastojcima značajnim za biologiju.",
  ],
  [
    "An axial tilt of about 98 degrees turns a pole toward the Sun for part of its 84-year orbit.",
    "Osa nagnuta oko 98 stepeni okreće jedan pol ka Suncu tokom dela orbite duge 84 godine.",
    "Cold upper clouds and extreme pressures below challenge known life.",
    "Hladni gornji oblaci i veliki pritisak ispod njih otežavaju opstanak poznatog života.",
  ],
  [
    "Winds can exceed 2,000 km/h despite the weak sunshine. Neptune emits internal heat into space.",
    "Uprkos slaboj Sunčevoj svetlosti, vetrovi mogu preći 2.000 km/h. Neptun zrači unutrašnju toplotu u svemir.",
    "No evidence of biology in the deep hydrogen-rich atmosphere.",
    "Nema dokaza o životu u dubokoj atmosferi bogatoj vodonikom.",
  ],
  [
    "Sputnik Planitia contains slowly flowing nitrogen ice. The dwarf planet shares a center of mass outside its surface with Charon.",
    "Sputnjikova ravnica sadrži led azota koji sporo teče. Zajedničko težište ove patuljaste planete i Harona leži van Plutona.",
    "An interior ocean is a possibility, with no evidence for life.",
    "Unutrašnji okean je moguć, bez dokaza o životu.",
  ],
  [
    "Between Mars and Jupiter, most asteroids are separated by enormous gaps. The largest body, Ceres, is a dwarf planet.",
    "Između Marsa i Jupitera većinu asteroida razdvajaju ogromni prostori. Najveće telo, Cerera, patuljasta je planeta.",
    "Organic molecules in asteroids record early chemistry. Their presence alone cannot establish biology.",
    "Organski molekuli u asteroidima beleže ranu hemiju. Sami po sebi ne dokazuju život.",
  ],
];
const url = "https://science.nasa.gov/";
export const planets: Entry[] = bodies.map((title, j) => ({
  title,
  status: 0,
  sections: [
    ["Field notes", "Beleške", facts[j][0], facts[j][1]],
    ["Potential for life", "Mogućnost života", facts[j][2], facts[j][3]],
  ],
  sources: [
    [
      "NASA · " + title[0],
      url +
        (j === 11
          ? "solar-system/asteroids"
          : j === 10
            ? "dwarf-planets/pluto"
            : j === 4
              ? "moon"
              : j === 0
                ? "sun"
                : title[0].toLowerCase()) +
        "/",
    ],
    [
      "JPL · Physical parameters",
      "https://ssd.jpl.nasa.gov/planets/phys_par.html",
    ],
    ["NASA · Temperatures", url + "resource/solar-system-temperatures/"],
    ["JPL · Satellites", "https://ssd.jpl.nasa.gov/sats/discovery.html"],
  ],
}));
export function stats(i: number, l: number) {
  return [
    [l ? "Temperatura" : "Temperature", temp[i] + " °C"],
    [l ? "Gravitacija" : "Gravity", g[i] + " m/s²"],
    [l ? "Masa" : "Mass", mass[i] + " kg"],
    [
      l ? "Prečnik" : "Diameter",
      diam[i].toLocaleString(l ? "sr-Latn" : "en") + " km",
    ],
    [l ? "Od Sunca" : "From Sun", au[i] + " AU"],
    [l ? "Sateliti" : "Moons", moons[i]],
    [l ? "Atmosfera" : "Atmosphere", air[i]],
  ];
}
