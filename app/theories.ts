import type { Entry } from "./types";

type Ref = [string, string];
const paper = (id: string, name: string): Ref => [
  name,
  "https://arxiv.org/abs/" + id,
];
const nasa = (path: string, title: string): Ref => [
  "NASA · " + title,
  "https://science.nasa.gov/" + path + "/",
];
const stanford = (path: string, title: string): Ref => [
  "Stanford · " + title,
  "https://plato.stanford.edu/entries/" + path + "/",
];
const refs = {
  web: nasa(
    "universe/galaxies/large-scale-structures",
    "Large Scale Structures",
  ),
  hay: paper(
    "1809.07252",
    "Wright, Kanodia & Lubar · How Much SETI Has Been Done?",
  ),
  bounce: paper("1005.5491", "A. Ashtekar · The Big Bang and the Quantum"),
  arrow: stanford("time-thermo", "Thermodynamic Asymmetry in Time"),
  grid: paper(
    "1210.1847",
    "Beane, Davoudi & Savage · Constraints on the Universe as a Numerical Simulation",
  ),
  finite: paper(
    "1502.01593",
    "Planck Collaboration · Background Geometry & Topology",
  ),
  parallel: paper("astro-ph/0302131", "M. Tegmark · Parallel Universes"),
  many: stanford(
    "qm-manyworlds",
    "Many-Worlds Interpretation of Quantum Mechanics",
  ),
  collision: paper(
    "1012.3667",
    "Feeney et al. · First Observational Tests of Eternal Inflation",
  ),
  inflation: paper("astro-ph/0101507", "A. Guth · Eternal Inflation"),
  measure: paper(
    "1108.0665",
    "Guth & Vanchurin · Eternal Inflation, Global Time Cutoff Measures, and a Probability Paradox",
  ),
  strings: [
    "D. Tong · String Theory",
    "https://www.damtp.cam.ac.uk/user/dt281/string.html",
  ],
  dimensions: [
    "CERN · Extra Dimensions, Gravitons, and Tiny Black Holes",
    "https://home.cern/science/physics/extra-dimensions-gravitons-and-tiny-black-holes",
  ],
  survival: paper(
    "0902.0187",
    "Many-Worlds Interpretations Can Not Imply Quantum Immortality",
  ),
  simulation: [
    "N. Bostrom · Are You Living in a Computer Simulation?",
    "https://simulation-argument.com/simulation.pdf",
  ],
  simulationFAQ: [
    "N. Bostrom · The Simulation Argument FAQ",
    "https://simulation-argument.com/faq/faq.pdf",
  ],
  mirror: paper("1803.08928", "Boyle, Finn & Turok · CPT-Symmetric Universe"),
  cycles: paper(
    "hep-th/0111030",
    "Steinhardt & Turok · A Cyclic Model of the Universe",
  ),
  holography: paper("hep-th/0203101", "R. Bousso · The Holographic Principle"),
  dual: paper(
    "hep-th/9711200",
    "J. Maldacena · The Large N Limit of Superconformal Field Theories and Supergravity",
  ),
  brain: paper("1702.00850", "S. Carroll · Why Boltzmann Brains Are Bad"),
  histories: paper("gr-qc/9509054", "Gell-Mann & Hartle · Strong Decoherence"),
  tesseract: [
    "Wolfram MathWorld · Tesseract",
    "https://mathworld.wolfram.com/Tesseract.html",
  ],
  dark: nasa("dark-matter", "Dark Matter"),
  lens: nasa(
    "image-article/apod-2008-august-23-the-matter-of-the-bullet-cluster",
    "The Matter of the Bullet Cluster",
  ),
  energy: nasa("dark-energy", "What Is Dark Energy?"),
  attractor: nasa(
    "missions/hubble/hubble-focuses-on-the-great-attractor",
    "Hubble Focuses on the Great Attractor",
  ),
  void: paper(
    "astro-ph/9511127",
    "Szomoru et al. · An HI Survey of the Boötes Void",
  ),
  wow: [
    "J. Ehman · Wow! Signal, 30th Anniversary Report",
    "https://www.bigear.org/Wow30th/wow30th.htm",
  ],
  seti: [
    "SETI Institute · The Wow! Signal",
    "https://www.seti.org/news/the-wow-signal-a-lingering-mystery-or-a-natural-phenomenon/",
  ],
  fermi: paper(
    "1605.09187",
    "R. Gray · The Fermi Paradox Is Neither Fermi’s Nor a Paradox",
  ),
  filter: [
    "R. Hanson · The Great Filter",
    "https://mason.gmu.edu/~rhanson/greatfilter",
  ],
  radio: nasa(
    "svs/nasa-missions-team-up-to-study-unique-magnetar-outburst",
    "NASA Missions Team Up to Study Unique Magnetar Outburst",
  ),
  frb: nasa(
    "missions/hubble/hubble-finds-weird-home-of-farthest-fast-radio-burst",
    "Hubble Finds Weird Home of Farthest Fast Radio Burst",
  ),
  visitor: nasa("solar-system/comets/oumuamua", "ʻOumuamua"),
  speed: nasa(
    "missions/hubble/our-solar-systems-first-known-interstellar-object-gets-unexpected-speed-boost",
    "Our Solar System’s First Known Interstellar Object Gets Unexpected Speed Boost",
  ),
  cosmos: stanford("cosmology", "Philosophy of Cosmology"),
  early: nasa("mission/webb/early-universe", "Early Universe"),
  universe: nasa("exoplanets/what-is-the-universe", "What Is the Universe?"),
  future: paper("astro-ph/9701131", "Adams & Laughlin · A Dying Universe"),
  vacuum: paper(
    "2401.08811",
    "Vacuum Stability in the Standard Model and Beyond",
  ),
  bubbles: paper(
    "2305.05225",
    "Observation of False Vacuum Decay via Bubble Formation in Ferromagnetic Superfluids",
  ),
  rip: paper(
    "astro-ph/0302506",
    "Caldwell, Kamionkowski & Weinberg · Phantom Energy and Cosmic Doomsday",
  ),
  crunch: paper(
    "astro-ph/0210358",
    "Garriga & Vilenkin · Testable Anthropic Predictions for Dark Energy",
  ),
  forest: [
    "University of Warwick · The Dark Forest",
    "https://warwick.ac.uk/fac/sci/physics/research/astro/people/stanway/sciencefiction/cosmicstories/the_dark_forest/",
  ],
  clocks: [
    "NIST · JILA Atomic Clocks Measure Einstein’s General Relativity at Millimeter Scale",
    "https://www.nist.gov/news-events/news/2022/02/jila-atomic-clocks-measure-einsteins-general-relativity-millimeter-scale",
  ],
  time: stanford("time-travel-phys", "Time Travel and Modern Physics"),
  holes: stanford("spacetime-singularities", "Singularities and Black Holes"),
  collapse: paper(
    "1103.4192",
    "N. Popławski · On the Mass of the Universe Born in a Black Hole",
  ),
} satisfies Record<string, Ref>;
type S = Entry["sections"][number];
const entry = (
  en: string,
  sr: string,
  status: Entry["status"],
  keys: (keyof typeof refs)[],
  ...sections: S[]
): Entry => ({
  title: [en, sr],
  status,
  sections,
  sources: keys.map((k) => refs[k]),
});
const motivation = (en: string, sr: string): S => [
  "What makes it plausible",
  "Šta ide u prilog ideji",
  en,
  sr,
];
const limits = (en: string, sr: string): S => [
  "Evidence and limits",
  "Dokazi i ograničenja",
  en,
  sr,
];

export const multiverse: Entry[] = [
  entry(
    "Parallel Universes",
    "Paralelni univerzumi",
    3,
    ["parallel", "cosmos"],
    [
      "What counts as another universe?",
      "Šta je drugi univerzum?",
      "Imagine a galaxy so remote that no light from it has reached us. It may still belong to the same space. In 2003 Max Tegmark grouped proposals for parallel worlds by what changes between them, from the arrangement of matter to the very laws of physics.",
      "Zamisli galaksiju toliko daleku da njena svetlost još nije stigla do nas. I dalje bi mogla da pripada istom prostoru. Maks Tegmark je 2003. razvrstao predloge paralelnih svetova prema tome šta se među njima razlikuje, od rasporeda materije do samih zakona fizike.",
    ],
    motivation(
      "A smooth cosmos on large scales makes it reasonable to ask whether similar regions extend beyond our horizon. Some inflation models also generate patches with different physical conditions.",
      "Ujednačenost kosmosa na velikim razmerama navodi na pitanje da li se slični predeli pružaju i iza našeg horizonta. U nekim modelima inflacije nastaju i oblasti sa drugačijim fizičkim uslovima.",
    ),
    limits(
      "We sample a single observable region. Extrapolating its properties cannot establish an infinity of regions or guarantee a second Earth. Each proposal needs its own observable predictions.",
      "Posmatramo samo jednu oblast. Na osnovu njenih svojstava ne možemo utvrditi da postoji beskonačno mnogo oblasti niti da se negde nalazi druga Zemlja. Svaki predlog zahteva sopstvena proverljiva predviđanja.",
    ),
  ),
  entry(
    "Many-Worlds Interpretation",
    "Interpretacija mnoštva svetova",
    1,
    ["many", "histories"],
    [
      "A measurement without collapse",
      "Merenje bez kolapsa",
      "In 1957 Hugh Everett proposed applying the quantum equations even to the observer. When a detector records a particle, the detector and particle become entangled. Each possible reading is paired with a corresponding record in the joint quantum state.",
      "Hju Everet je 1957. predložio da kvantne jednačine primenimo i na posmatrača. Kada detektor registruje česticu, njihova kvantna stanja se spregnu. Svakom mogućem ishodu odgovara poseban zapis u zajedničkom kvantnom stanju.",
    ],
    motivation(
      "Photons and air molecules carry copies of the record into the environment. This process, decoherence, rapidly suppresses observable interference between different readings. It helps explain why each observer sees a definite result.",
      "Fotoni i molekuli vazduha prenose kopije zapisa u okolinu. Taj proces, dekoherencija, brzo potiskuje uočljivu interferenciju između različitih ishoda. Tako se može objasniti zašto svaki posmatrač vidi određeni rezultat.",
    ),
    limits(
      "Decoherence is measurable. The claim that all branches are equally real is interpretive. Physicists still debate how observers should assign probabilities when every allowed result occurs in some branch.",
      "Dekoherencija je merljiva. Tvrdnja da su sve grane podjednako stvarne zavisi od tumačenja. Fizičari još raspravljaju kako odrediti verovatnoće ako se svaki dozvoljeni ishod ostvari u nekoj grani.",
    ),
  ),
  entry(
    "Bubble Universes",
    "Univerzumi u mehurićima",
    1,
    ["collision", "inflation"],
    [
      "A boundary that moves",
      "Granica koja se kreće",
      "In early inflation models, space can linger in a high-energy state. A small region may transition to a lower energy through quantum tunnelling. Its expanding boundary encloses a new cosmic history. From inside, even a finite-looking bubble can contain enormous spatial slices.",
      "U ranim modelima inflacije prostor se može zadržati u stanju visoke energije. Mala oblast kvantnim tunelovanjem može preći u stanje niže energije. Granica koja se širi obuhvata novu kosmičku istoriju. Iznutra, čak i naizgled mali mehur može sadržati ogromne prostorne preseke.",
    ],
    motivation(
      "If two bubbles collided early enough, the encounter could have left a roughly circular temperature pattern in the oldest light we can see. That possibility turns a distant idea into a search through sky maps.",
      "Ako su se dva mehura dovoljno rano sudarila, susret je mogao ostaviti približno kružan temperaturni trag u najstarijoj svetlosti koju opažamo. Zato tu zamisao možemo proveravati na kartama neba.",
    ),
    limits(
      "A systematic search in seven years of WMAP data found no compelling case for adding collisions to the standard model. Some bubbles may never have come into contact at all.",
      "Sistematska pretraga sedam godina podataka satelita WMAP nije našla ubedljiv razlog da se standardnom modelu dodaju sudari. Neki mehuri možda nikada nisu ni došli u dodir.",
    ),
  ),
  entry(
    "Eternal Inflation",
    "Večna inflacija",
    1,
    ["inflation", "measure", "collision"],
    [
      "Where inflation ends",
      "Gde se završava inflacija",
      "Inflation was proposed to explain the remarkable uniformity of the early cosmos. In some versions, different regions stop expanding at the inflationary rate at different times. Energy released locally can become a hot plasma, while more distant regions continue inflating.",
      "Inflacija je predložena da objasni izuzetnu ujednačenost ranog kosmosa. U nekim verzijama različite oblasti u različitim trenucima izlaze iz faze naglog širenja. Lokalno oslobođena energija može stvoriti vrelu plazmu dok se udaljeni predeli i dalje ubrzano šire.",
    ],
    motivation(
      "The key is a competition between rates. If new inflating volume appears faster than old regions exit inflation, the total inflating volume keeps growing even as individual regions cool.",
      "Ključno je poređenje dve brzine. Ako nova zapremina u inflaciji nastaje brže nego što stare oblasti izlaze iz nje, ukupna zapremina u inflaciji raste čak i dok se pojedine oblasti hlade.",
    ),
    limits(
      "The observed pattern of primordial fluctuations fits several inflation models. It does not establish eternal growth. Counting outcomes across infinitely many regions also produces probabilities that depend on how the count is cut off.",
      "Uočeni obrazac prvobitnih fluktuacija odgovara različitim modelima inflacije. On ne potvrđuje večno širenje. Verovatnoće ishoda u beskonačnom skupu oblasti zavise i od toga gde prekidamo brojanje.",
    ),
  ),
  entry(
    "String Theory",
    "Teorija struna",
    1,
    ["strings", "dual", "dimensions"],
    [
      "One object, many vibrations",
      "Jedan objekat, mnogo vibracija",
      "An attempt to model the strong interaction in the late 1960s grew into a proposal for quantum gravity. String theory describes particles as vibration patterns of tiny extended objects. A loop can oscillate in a mode with the properties expected of a graviton.",
      "Iz pokušaja opisivanja jake interakcije krajem šezdesetih godina razvio se predlog kvantne teorije gravitacije. Teorija struna opisuje čestice kao obrasce oscilovanja sićušnih izduženih objekata. Zatvorena struna može oscilovati na način koji ima očekivana svojstva gravitona.",
    ],
    motivation(
      "Gravity emerges naturally in the mathematics. Different geometries of the extra dimensions could lead to different particle spectra. A multiverse would also require a physical mechanism that actually realizes those geometries.",
      "Gravitacija prirodno proizlazi iz matematike teorije. Različite geometrije dodatnih dimenzija mogle bi dati različite skupove čestica. Za multiverzum bi bio potreban i fizički mehanizam koji ostvaruje te geometrije.",
    ),
    limits(
      "Many distinct low-energy worlds fit the framework, making it difficult to single out a prediction for our world. Experiments have yet to identify a fundamental string or a distinctive spectrum of string vibrations.",
      "Teorija dopušta mnogo različitih svetova pri niskim energijama, pa je teško izdvojiti predviđanje baš za naš svet. Eksperimenti još nisu otkrili fundamentalnu strunu niti prepoznatljiv spektar njenih oscilacija.",
    ),
  ),
  entry(
    "Higher Dimensions",
    "Više dimenzije",
    1,
    ["dimensions", "strings"],
    [
      "An unseen direction",
      "Nevidljiv pravac",
      "A cable looks like a line from a distance. An ant on it can also walk around its circumference. In the 1920s Kaluza and Klein explored an extra spatial direction to relate gravity to electromagnetism. A tiny circumference can hide a dimension at everyday scales.",
      "Kabl izdaleka liči na liniju. Mrav na njemu može da obiđe i njegov obim. Dvadesetih godina prošlog veka Kaluca i Klajn istraživali su dodatni prostorni pravac kako bi povezali gravitaciju sa elektromagnetizmom. Mali obim može sakriti dimenziju na svakodnevnim razmerama.",
    ],
    motivation(
      "A wave wrapping an extra dimension could fit only a whole number of wavelengths around it. In three dimensions those different modes could appear as related particles with different masses.",
      "Oko dodatne dimenzije mogao bi da stane samo ceo broj talasnih dužina. U tri dimenzije ti različiti oblici oscilovanja mogli bi izgledati kao srodne čestice različitih masa.",
    ),
    limits(
      "Experiments can search for these particles, unexplained missing momentum or departures from the usual law of gravity at short distances. Present limits exclude some sizes and geometries. No extra spatial direction has been confirmed.",
      "Eksperimenti mogu tražiti te čestice, neobjašnjiv manjak impulsa ili odstupanja od poznatog zakona gravitacije na malim rastojanjima. Merenja isključuju neke veličine i geometrije. Nijedan dodatni prostorni pravac nije potvrđen.",
    ),
  ),
  entry(
    "Quantum Immortality",
    "Kvantna besmrtnost",
    3,
    ["survival", "many"],
    [
      "A mistake about observers",
      "Greška u zaključivanju o posmatraču",
      "A thought experiment inspired by Everett’s interpretation asks whether a person would always experience a future in which they survive. The argument starts from a true observation. Anyone able to remember an event must have lived through it.",
      "Misaoni eksperiment inspirisan Everetovim tumačenjem pita da li bi osoba uvek doživela budućnost u kojoj preživljava. Polazi od tačne opaske. Svako ko može da se seća nekog događaja morao ga je preživeti.",
    ],
    [
      "The selection effect",
      "Efekat selekcije",
      "A survey of survivors will contain only survivors, even after an extremely rare escape. Selecting who can report an outcome changes the sample. It leaves the original probability of survival unchanged.",
      "Anketa među preživelima obuhvata samo preživele, čak i kada je spas izuzetno redak. Izbor onih koji mogu prijaviti ishod menja uzorak. Prvobitna verovatnoća preživljavanja ostaje ista.",
    ],
    limits(
      "Many-worlds offers no rule that transfers a person’s awareness to a preferred branch. There is no evidence for immortality and no guarantee of survival. Real hazards remain dangerous under any quantum interpretation.",
      "Tumačenje mnoštva svetova ne sadrži pravilo koje prenosi svest u željenu granu. Nema dokaza za besmrtnost niti garancije opstanka. Stvarne opasnosti ostaju opasne u svakom tumačenju kvantne mehanike.",
    ),
  ),
  entry(
    "Simulation Hypothesis",
    "Hipoteza simulacije",
    3,
    ["simulation", "simulationFAQ"],
    [
      "Three possibilities",
      "Tri mogućnosti",
      "In 2003 philosopher Nick Bostrom argued that at least one of three propositions holds under his assumptions. Almost no civilizations reach immense computing power, almost none at that stage simulate their ancestors in large numbers, or most observers like us are simulated.",
      "Filozof Nik Bostrom je 2003. tvrdio da uz njegove pretpostavke važi bar jedna od tri mogućnosti. Gotovo nijedna civilizacija ne dostigne ogromnu računarsku moć, gotovo nijedna na tom stupnju masovno ne simulira svoje pretke ili većina posmatrača poput nas živi u simulaciji.",
    ],
    motivation(
      "Suppose one civilization ran thousands of detailed histories containing conscious people. Counting observers across those histories would give simulated lives a large numerical majority.",
      "Pretpostavimo da jedna civilizacija pokrene hiljade detaljnih simulacija istorije sa svesnim ljudima. Kada bismo prebrojali posmatrače u svim tim istorijama, simulirani životi činili bi veliku većinu.",
    ),
    limits(
      "Whether computation can reproduce consciousness and how to choose the relevant population are open questions. No experiment has established that we inhabit a simulation. The argument leaves all three possibilities open.",
      "Otvorena su pitanja da li računanje može proizvesti svest i kako izabrati odgovarajući skup posmatrača. Nijedan eksperiment nije utvrdio da živimo u simulaciji. Argument ostavlja sve tri mogućnosti otvorenim.",
    ),
  ),
  entry(
    "Mirror Universe",
    "Univerzum u ogledalu",
    1,
    ["mirror", "dark"],
    [
      "A symmetry across the Big Bang",
      "Simetrija preko Velikog praska",
      "In 2018 Latham Boyle, Kieran Finn and Neil Turok proposed a history with two sides related by CPT. This operation exchanges particles with antiparticles, reflects spatial coordinates and reverses the direction of time. They applied it to the cosmic state as a whole.",
      "Latam Bojl, Kiran Fin i Nil Turok su 2018. predložili kosmičku istoriju čije dve strane povezuje CPT simetrija. Ta operacija zamenjuje čestice antičesticama, preslikava prostorne koordinate i obrće smer vremena. Primenili su je na čitavo kosmičko stanje.",
    ],
    motivation(
      "The symmetry restricts the possible initial quantum states. In a particular version a stable right-handed neutrino could also supply dark matter, giving the idea consequences for particle physics.",
      "Simetrija ograničava moguća početna kvantna stanja. U jednoj verziji stabilan desnoruki neutrino mogao bi da čini tamnu materiju, što povezuje predlog sa fizikom čestica.",
    ),
    limits(
      "A symmetry of physical laws need not be a symmetry of the state they describe. The proposed dark matter particle remains undetected. No observation shows a mirrored epoch or a duplicate of our planet.",
      "Simetrija fizičkih zakona ne mora važiti i za stanje koje opisuju. Predložena čestica tamne materije još nije otkrivena. Nijedno posmatranje nije pokazalo odraz naše epohe ili kopiju naše planete.",
    ),
  ),
  entry(
    "Cyclic Universe",
    "Ciklični univerzum",
    1,
    ["cycles", "cosmos"],
    [
      "A beginning after an ending",
      "Početak posle kraja",
      "In a model developed by Paul Steinhardt and Neil Turok, each hot phase follows a long era of expansion and then slow contraction. A transition called a bounce would start the next expansion. The physical conditions could recur without individual events repeating.",
      "Prema modelu koji su razvili Pol Stajnhart i Nil Turok, svakoj vreloj fazi prethode duga epoha širenja i zatim sporo sažimanje. Prelaz zvan odskok pokrenuo bi novo širenje. Fizički uslovi bi se mogli ponavljati bez ponavljanja pojedinačnih događaja.",
    ],
    motivation(
      "A special form of slow contraction can reduce the relative importance of curvature and uneven expansion. This offers a possible way to prepare a smooth early universe before the hot phase.",
      "Poseban oblik sporog sažimanja može smanjiti relativni uticaj zakrivljenosti i neujednačenog širenja. Tako bi se pre vrele faze mogli stvoriti uslovi za ujednačen rani svemir.",
    ),
    limits(
      "A viable cycle must pass through the bounce consistently, handle entropy growth and reproduce the observed pattern of density variations. We have no direct record of an earlier cycle.",
      "Održiv model mora dosledno opisati odskok, uzeti u obzir rast entropije i objasniti uočene promene gustine. Nemamo neposredan zapis prethodnog ciklusa.",
    ),
  ),
  entry(
    "Holographic Principle",
    "Holografski princip",
    1,
    ["holography", "dual"],
    [
      "Counting information on a surface",
      "Brojanje informacija na površini",
      "In black hole thermodynamics, entropy grows with horizon area. Inspired by this surprising rule, Gerard ’t Hooft and Leonard Susskind proposed that the information describing a gravitational region might fit on a lower-dimensional boundary.",
      "U termodinamici crnih rupa entropija raste sa površinom horizonta. Podstaknuti tim neobičnim pravilom, Gerard ’t Hoft i Leonard Saskind predložili su da bi informacije koje opisuju oblast pod uticajem gravitacije mogle stati na granicu sa manje dimenzija.",
    ],
    motivation(
      "In 1997 Juan Maldacena proposed a precise example, AdS/CFT. Many calculations in a gravitational spacetime agree with calculations in a quantum theory on its boundary. Each description can make hard problems in the other easier.",
      "Huan Maldasena je 1997. predložio precizan primer, AdS/CFT. Mnogi proračuni u prostor-vremenu sa gravitacijom poklapaju se sa rezultatima kvantne teorije na njegovoj granici. Svaki od ova dva opisa može olakšati teške proračune u drugom.",
    ),
    limits(
      "The best understood examples use a geometry quite different from our expanding universe. Extending the correspondence to our cosmos remains an open research problem. An optical projector plays no role in the proposal.",
      "Najbolje proučeni primeri koriste geometriju koja se znatno razlikuje od našeg svemira koji se širi. Primena te veze na naš kosmos ostaje otvoren problem. Optički projektor nema ulogu u ovom predlogu.",
    ),
  ),
  entry(
    "Boltzmann Brain",
    "Bolcmanov mozak",
    3,
    ["brain", "measure"],
    [
      "One memory or a whole past?",
      "Jedno sećanje ili čitava prošlost?",
      "Ludwig Boltzmann explored whether rare fluctuations might account for a region of low entropy. Modern cosmologists sharpened the puzzle. In a vast equilibrium state, which is more likely to fluctuate into existence, an entire ordered cosmos or a single short-lived observer with apparent memories?",
      "Ludvig Bolcman je istraživao mogu li retke fluktuacije objasniti oblasti niske entropije. Savremeni kosmolozi su izoštrili pitanje. Šta bi u ogromnom sistemu u ravnoteži lakše nastalo slučajnom fluktuacijom, uređen kosmos ili jedan kratkotrajan posmatrač sa prividnim sećanjima?",
    ],
    motivation(
      "Smaller departures from equilibrium usually cost far less in probability. In some very long-lived models even exceptionally rare observers could outnumber people who evolved around stars.",
      "Manja odstupanja od ravnoteže obično su mnogo verovatnija. U nekim veoma dugovečnim modelima čak i izuzetno retki slučajni posmatrači mogli bi brojčano nadmašiti one koji su se razvili oko zvezda.",
    ),
    limits(
      "A theory predicting mostly unreliable memories would undermine trust in the observations used to justify it. Cosmologists use this tension to test assumptions about the far future. No such observer has been detected.",
      "Teorija koja predviđa većinom nepouzdana sećanja podrila bi poverenje u opažanja kojima je potkrepljujemo. Kosmolozi tom protivrečnošću ispituju pretpostavke o dalekoj budućnosti. Takav posmatrač nikada nije otkriven.",
    ),
  ),
  entry(
    "Alternate Timelines",
    "Alternativne vremenske linije",
    3,
    ["histories", "many"],
    [
      "What could have happened?",
      "Šta se moglo dogoditi?",
      "In the quantum histories approach developed by Robert Griffiths, Roland Omnès, Murray Gell-Mann and James Hartle, a history is a sequence of physical alternatives. For a particle, one history might specify which region it occupied at several successive instants.",
      "U pristupu kvantnih istorija koji su razvijali Robert Grifits, Rolan Omnes, Mari Gel-Man i Džejms Hartl, istorija je niz fizičkih mogućnosti. Za česticu bi jedna istorija mogla opisati u kojim se oblastima nalazila u nekoliko uzastopnih trenutaka.",
    ],
    motivation(
      "If interference between histories becomes negligible, probabilities can add as they do for ordinary alternatives. Environmental records help explain why familiar sequences of events look so definite.",
      "Ako interferencija između istorija postane zanemarljiva, verovatnoće se mogu sabirati kao za obične alternative. Zapisi u okolini pomažu da razumemo zašto svakodnevni nizovi događaja deluju jednoznačno.",
    ),
    limits(
      "The formalism allows incompatible descriptions. Treating every alternative as a concrete timeline adds an interpretation. There is no demonstrated way to switch histories, retrieve a memory from another branch or rewrite an earlier record.",
      "Formalizam dopušta međusobno nesaglasne opise. Ideja da je svaka alternativa stvarna vremenska linija zahteva dodatno tumačenje. Nije pokazano da možemo preći u drugu istoriju, preuzeti sećanje iz druge grane ili prepisati prošlost.",
    ),
  ),
  entry(
    "The Fourth Dimension and Beyond",
    "Četvrta i više dimenzije",
    0,
    ["tesseract", "dimensions"],
    [
      "Build a tesseract",
      "Kako nastaje teserakt",
      "Move a point to make a segment. Slide the segment sideways to make a square, then lift the square into a cube. In higher-dimensional geometry, shifting the cube along a fourth perpendicular spatial axis and joining matching vertices gives a tesseract.",
      "Pomeranjem tačke nastaje duž. Pomeranjem duži u stranu dobija se kvadrat, a podizanjem kvadrata kocka. U višedimenzionalnoj geometriji pomeri kocku duž četvrte upravne prostorne ose i spoji odgovarajuća temena. Tako nastaje teserakt.",
    ],
    [
      "Read the projection",
      "Kako čitati projekciju",
      "Trace the two cubes and the eight links between them. The full object has 16 vertices, 32 edges, 24 square faces and 8 cubic cells. Its edges stay equal in four dimensions even when the projected lengths change during rotation.",
      "Prati dve kocke i osam veza između njih. Celo telo ima 16 temena, 32 ivice, 24 kvadratne strane i 8 kubnih ćelija. Ivice u četiri dimenzije ostaju jednake i dok se njihove projektovane dužine pri rotaciji menjaju.",
    ],
    limits(
      "These counts follow exactly from geometry. A projection demonstrates mathematical consistency. Whether space has a fourth independent direction is a separate experimental question. Time in relativity has a different geometric role.",
      "Ovi brojevi tačno slede iz geometrije. Projekcija pokazuje matematičku doslednost. Postojanje četvrtog nezavisnog prostornog pravca posebno je eksperimentalno pitanje. Vreme u relativnosti ima drugačiju geometrijsku ulogu.",
    ),
  ),
];
export const mysteries: Entry[] = [
  entry(
    "Dark Matter",
    "Tamna materija",
    1,
    ["dark", "lens"],
    [
      "Weighing a galaxy with light",
      "Merenje mase pomoću svetlosti",
      "Stars far from the center of many spiral galaxies orbit faster than the visible material can explain under ordinary gravity. Another way to weigh a galaxy is to measure how its gravity distorts images of more distant objects. Both methods point to unseen mass.",
      "Zvezde daleko od središta mnogih spiralnih galaksija kruže brže nego što se, prema poznatim zakonima gravitacije, može objasniti vidljivom materijom. Masu galaksije možemo proceniti i po tome kako njena gravitacija izobličava slike daljih objekata. Obe metode ukazuju na nevidljivu masu.",
    ],
    [
      "A collision separates the clues",
      "Sudar razdvaja tragove",
      "In the Bullet Cluster, hot gas slowed during a collision while most of the mass mapped by gravitational lensing moved on. Weakly interacting matter could do this. Identifying its microscopic constituents remains an open problem.",
      "U jatu Metak vreo gas je usporio tokom sudara dok je većina mase otkrivene gravitacionim sočivom nastavila kretanje. Materija koja slabo međudeluje mogla bi tako da se ponaša. Još ne znamo od čega se ona sastoji.",
    ],
  ),
  entry(
    "Dark Energy",
    "Tamna energija",
    1,
    ["energy", "cosmos"],
    [
      "A fainter explosion",
      "Slabiji sjaj eksplozije",
      "In the late 1990s, two teams studying distant Type Ia supernovae found them dimmer than expected in a decelerating universe. Comparing their calibrated brightness with redshift suggested that cosmic expansion had begun to accelerate.",
      "Krajem devedesetih godina dva tima su otkrila da su daleke supernove tipa Ia slabijeg sjaja nego što bi se očekivalo u svemiru čije širenje usporava. Poređenje kalibrisanog sjaja i crvenog pomaka ukazalo je da je širenje svemira počelo da ubrzava.",
    ],
    [
      "What stays constant?",
      "Šta ostaje nepromenjeno?",
      "The simplest model assigns empty space a constant energy density. Matter thins as space expands, so this component eventually dominates. Surveys trace the growth and spacing of galaxy clusters to test whether the effect changes over cosmic time.",
      "Najjednostavniji model praznom prostoru pripisuje stalnu gustinu energije. Dok se svemir širi, materija se razređuje pa ova komponenta s vremenom prevlada. Astronomi prate rast i razmake jata galaksija da bi proverili menja li se taj efekat tokom kosmičke istorije.",
    ],
  ),
  entry(
    "The Great Attractor",
    "Veliki atraktor",
    0,
    ["attractor", "web"],
    [
      "A current of galaxies",
      "Tok galaksija",
      "Subtract the motion expected from cosmic expansion and many nearby galaxies show a shared drift. Part of that flow leads toward a region of concentrated mass in the direction of the Norma Cluster. Astronomers call this region the Great Attractor.",
      "Kada od kretanja obližnjih galaksija oduzmemo ono što očekujemo zbog širenja svemira, uočavamo zajednički tok. Deo toka usmeren je ka oblasti velike koncentracije mase u pravcu galaktičkog jata Norma. Astronomi tu oblast nazivaju Veliki atraktor.",
    ],
    [
      "Behind our own galaxy",
      "Iza naše galaksije",
      "The Milky Way’s disk hides much of this region in visible light. Radio and X-ray surveys help map the gas and clusters behind the dust. The task is to separate the gravitational contributions of many structures along the same line of sight.",
      "Disk Mlečnog puta zaklanja veliki deo te oblasti u vidljivoj svetlosti. Radio i rendgenska posmatranja pomažu u mapiranju gasa i jata iza prašine. Izazov je razdvojiti gravitacione doprinose brojnih struktura duž istog pravca posmatranja.",
    ],
  ),
  entry(
    "Boötes Void",
    "Praznina u Volaru",
    0,
    ["void", "web"],
    [
      "An almost empty address",
      "Gotovo prazna adresa",
      "A map of galaxy distances in the direction of Boötes reveals an immense region with unusually few galaxies. Voids grow from small initial deficits of matter. As gravity draws material toward denser filaments, the spaces between them become more rarefied.",
      "Karta udaljenosti galaksija u pravcu sazvežđa Volar otkriva ogromnu oblast sa neobično malo galaksija. Praznine nastaju tamo gde je u početku bilo nešto manje materije. Dok gravitacija privlači materiju ka gušćim nitima, predeli između njih postaju sve ređi.",
    ],
    [
      "Listening for hidden companions",
      "Osluškivanje skrivenih pratilaca",
      "A survey with the Very Large Array detected previously uncatalogued companion galaxies through radio emission from neutral hydrogen. The faint galaxies inside a void offer a test of how stars form in places where encounters with massive neighbors are rare.",
      "Radio-teleskopi sistema Very Large Array otkrili su ranije nezabeležene prateće galaksije pomoću zračenja neutralnog vodonika. Slabo sjajne galaksije u praznini pomažu da ispitamo nastanak zvezda tamo gde su susreti sa masivnim susedima retki.",
    ],
  ),
  entry(
    "The Wow! Signal",
    "Signal Wow!",
    0,
    ["wow", "seti"],
    [
      "Six symbols on a printout",
      "Šest znakova na papiru",
      "On 15 August 1977 the Big Ear radio telescope in Ohio recorded a narrow signal near the radio frequency of neutral hydrogen. Jerry Ehman circled 6EQUJ5 on the printout. These characters encode the changing signal strength over 72 seconds. They give no indication of a message.",
      "Radio-teleskop Big Ear u Ohaju je 15. avgusta 1977. zabeležio uzak signal blizu frekvencije zračenja neutralnog vodonika. Džeri Iman je na papiru zaokružio 6EQUJ5. Ti znaci beleže promenu jačine signala tokom 72 sekunde. Sadržaj eventualne poruke nije zabeležen.",
    ],
    [
      "Why repetition matters",
      "Zašto je ponavljanje važno",
      "The rise and fall fit a source crossing the telescope beam as Earth turned. Repeated observations could have pinned down its position and spectrum. No confirmed repeat from the same source has established its origin. An artificial transmitter remains unproven.",
      "Rast i pad jačine odgovaraju prolasku izvora kroz vidno polje teleskopa dok se Zemlja okreće. Ponavljanje bi omogućilo preciznije merenje položaja i spektra. Poreklo signala ostalo je nepoznato jer pouzdano ponavljanje iz istog izvora nije zabeleženo. Nema potvrde da je izvor bio veštački predajnik.",
    ],
  ),
  entry(
    "The Fermi Paradox",
    "Fermijev paradoks",
    3,
    ["fermi", "hay"],
    [
      "How much silence have we measured?",
      "Koliko smo tišine izmerili?",
      "Enrico Fermi famously wondered where everybody was. Later writers sharpened the question. If even one old civilization spread through the Milky Way and left durable, conspicuous traces, why have we found none that we can verify?",
      "Enriko Fermi se jednom zapitao gde su svi. Kasniji autori su precizirali pitanje. Ako se makar jedna stara civilizacija raširila Mlečnim putem i ostavila trajne, uočljive tragove, zašto nijedan još nismo pouzdano otkrili?",
    ],
    [
      "A search with many dimensions",
      "Potraga u mnogo dimenzija",
      "A radio search samples a direction, a band of frequencies, a time window and a range of signal strengths. A short pulse outside any one of those limits could be missed. The apparent paradox depends on assumptions about visibility, longevity and the desire to expand.",
      "Radio-pretraga obuhvata određen pravac, opseg frekvencija, vremenski interval i raspon jačina signala. Kratak impuls izvan samo jednog od tih okvira mogao bi promaći. Prividni paradoks zavisi od pretpostavki o uočljivosti civilizacija, njihovom trajanju i želji za širenjem.",
    ],
  ),
  entry(
    "The Great Filter",
    "Veliki filter",
    3,
    ["filter", "hay"],
    [
      "A chain of unlikely steps",
      "Niz malo verovatnih koraka",
      "Robin Hanson proposed viewing the path from a habitable planet to a spacefaring civilization as a chain of transitions. If each transition has some chance of failure, the probability of completing the entire chain can be extremely small.",
      "Robin Henson je predložio da put od nastanjive planete do civilizacije sposobne za svemirska putovanja posmatramo kao niz prelaza. Ako na svakom prelazu postoji mogućnost neuspeha, verovatnoća da se savlada čitav niz može biti veoma mala.",
    ],
    [
      "Behind us or ahead?",
      "Iza nas ili ispred nas?",
      "An independent origin of microbial life nearby would make some early barriers look easier to cross. It would tell us far less about complex cells, intelligence or technological survival. With only one known living world, we cannot locate a single decisive bottleneck.",
      "Nezavisan nastanak mikroorganizama u našem susedstvu ukazao bi da je neke rane prepreke lakše preći. Mnogo manje bismo saznali o složenim ćelijama, inteligenciji ili opstanku tehnološke civilizacije. Na osnovu jednog poznatog živog sveta ne možemo izdvojiti presudnu prepreku.",
    ],
  ),
  entry(
    "Fast Radio Bursts",
    "Brzi radio-bljeskovi",
    0,
    ["radio", "frb"],
    [
      "A pulse stretched by plasma",
      "Impuls razvučen plazmom",
      "Some cosmic radio flashes last only milliseconds. As the pulse crosses ionized gas, lower frequencies arrive later than higher ones. The delay reveals how many free electrons the pulse encountered along its path, including those between galaxies.",
      "Neki kosmički radio-bljeskovi traju samo nekoliko milisekundi. Kada impuls prođe kroz jonizovani gas, niže frekvencije stižu kasnije od viših. Kašnjenje otkriva koliko je slobodnih elektrona impuls susreo na svom putu, uključujući i one između galaksija.",
    ],
    [
      "A source close to home",
      "Izvor u našem susedstvu",
      "In 2020 a burst from a magnetar in the Milky Way showed that highly magnetized neutron stars can produce these signals. Some distant sources repeat, while others have been seen only once. A single mechanism may not explain the full population.",
      "Bljesak sa magnetara u Mlečnom putu je 2020. pokazao da neutronske zvezde sa izuzetno jakim magnetnim poljem mogu stvoriti takve signale. Neki daleki izvori se ponavljaju, a druge smo videli samo jednom. Moguće je da postoji više mehanizama nastanka.",
    ],
  ),
  entry(
    "ʻOumuamua",
    "ʻOumuamua",
    0,
    ["visitor", "speed"],
    [
      "A trajectory that stays open",
      "Otvorena putanja",
      "The first known interstellar visitor passed the Sun in 2017. Its speed and open trajectory showed that it was passing through the Solar System. Large changes in brightness as it tumbled suggested an unusual shape, though telescopes never resolved its surface.",
      "Prvi poznati međuzvezdani posetilac prošao je pored Sunca 2017. godine. Brzina i otvorena putanja pokazale su da je samo u prolazu kroz Sunčev sistem. Velike promene sjaja tokom prevrtanja ukazivale su na neobičan oblik, mada teleskopi nikada nisu razaznali njegovu površinu.",
    ],
    [
      "A small extra push",
      "Mali dodatni potisak",
      "On its way out the object deviated slightly from the path predicted by gravity alone. Escaping gas could provide a push even without an obvious dust tail. The exact composition remains uncertain. The measured acceleration offers no specific evidence of artificial propulsion.",
      "Pri odlasku je telo malo odstupilo od putanje predviđene samo gravitacijom. Oslobađanje gasa moglo bi da pruži potisak čak i bez vidljivog repa prašine. Tačan sastav ostaje nepoznat. Izmereno ubrzanje ne pruža poseban dokaz za veštački pogon.",
    ],
  ),
  entry(
    "The Edge of the Universe",
    "Ivica svemira",
    0,
    ["early", "cosmos", "finite"],
    [
      "The oldest light",
      "Najstarija svetlost",
      "Looking farther away means looking farther into the past. About 380,000 years after the Big Bang, the cooling plasma became transparent. The glow released then surrounds us today as the cosmic microwave background. Earlier light scattered too often to give us a clear image.",
      "Što dalje gledamo, vidimo dublje u prošlost. Oko 380.000 godina posle Velikog praska plazma se ohladila i postala providna. Sjaj iz tog doba danas nas okružuje kao kosmičko mikrotalasno pozadinsko zračenje. Ranije se svetlost prečesto rasejavala da bi nam prenela jasnu sliku.",
    ],
    [
      "A horizon that moves with you",
      "Horizont koji se kreće s tobom",
      "A more fundamental limit comes from the finite time that signals have had to travel through expanding space. An observer in a distant galaxy would have a different horizon. The full universe could extend far beyond both visible regions.",
      "Dublju granicu određuje konačno vreme koje su signali imali za putovanje kroz prostor koji se širi. Posmatrač u udaljenoj galaksiji imao bi drugačiji horizont. Ceo svemir mogao bi da se prostire daleko izvan obe vidljive oblasti.",
    ],
  ),
  entry(
    "Before the Big Bang",
    "Pre Velikog praska",
    3,
    ["cosmos", "early", "bounce"],
    [
      "Rewinding the expansion",
      "Širenje unazad",
      "Run cosmic expansion backward and galaxies draw closer together. Going farther back, atoms separate into nuclei and electrons. The abundance of light elements and the microwave background provide two independent ways to check this history of a hot, dense past.",
      "Kada pratimo širenje svemira unazad, galaksije se približavaju. Još dalje u prošlosti atomi se razdvajaju na jezgra i elektrone. Zastupljenost lakih elemenata i mikrotalasno pozadinsko zračenje pružaju dve nezavisne provere te vrele i guste prošlosti.",
    ],
    [
      "The limit of the rewind",
      "Granica povratka",
      "At extreme densities we expect quantum effects of gravity to matter. Some models extend the history through a bounce. Others question whether an earlier time can even be defined. Neither possibility has a decisive observational signature in hand.",
      "Pri ekstremnim gustinama očekujemo da kvantni efekti gravitacije postanu značajni. Neki modeli produžavaju istoriju kroz kosmički odskok. Drugi preispituju može li se ranije vreme uopšte definisati. Za sada nema presudnog opažanja koje bi izdvojilo jednu mogućnost.",
    ],
  ),
  entry(
    "The End of the Universe",
    "Kraj svemira",
    1,
    ["energy", "future", "rip", "crunch"],
    [
      "One measurement, several futures",
      "Jedno merenje, više budućnosti",
      "Expansion is accelerating today. To predict its fate we need to know how the component driving that acceleration changes as space grows. A constant positive vacuum energy points toward continued expansion and increasingly isolated groups of galaxies.",
      "Širenje svemira danas ubrzava. Da bismo predvideli njegovu sudbinu moramo saznati kako se sa rastom prostora menja komponenta koja pokreće ubrzanje. Stalna pozitivna energija vakuuma ukazivala bi na nastavak širenja i sve veću izolaciju grupa galaksija.",
    ],
    [
      "What would change the forecast?",
      "Šta bi promenilo prognozu?",
      "Energy density increasing fast enough could disrupt bound systems. A sufficiently negative contribution could reverse expansion. Astronomers compare supernova distances and galaxy patterns at many epochs to narrow the options. A short stretch of cosmic history cannot determine the entire future.",
      "Dovoljno brz rast gustine energije mogao bi razdvojiti vezane sisteme. Dovoljno veliki negativan doprinos mogao bi obrnuti širenje. Astronomi porede daljine supernova i raspored galaksija u raznim epohama da bi suzili izbor. Kratak deo kosmičke istorije ne određuje pouzdano celu budućnost.",
    ],
  ),
  entry(
    "Vacuum Decay",
    "Raspad vakuuma",
    1,
    ["vacuum", "bubbles"],
    [
      "A bubble that can grow",
      "Mehur koji može da raste",
      "Suppose the fields filling space can settle at an energy below their present one. A bubble of the lower-energy state costs energy at its surface and saves energy throughout its volume. Above a critical size the volume wins and the bubble can expand.",
      "Pretpostavimo da polja koja ispunjavaju prostor mogu da pređu u stanje niže energije. Za nastanak površine mehura novog stanja potrebna je energija, a u čitavoj zapremini energija se oslobađa. Iznad kritične veličine preovlađuje doprinos zapremine i mehur može da raste.",
    ],
    [
      "Estimating the rate",
      "Procena učestalosti",
      "Quantum tunnelling gives a possible route through the energy barrier. Calculating the rate for the Higgs field depends sensitively on particle masses and unknown physics at high energies. Existing estimates provide no evidence of imminent decay.",
      "Kvantno tunelovanje nudi mogući prolaz kroz energetsku barijeru. Izračunata učestalost za Higsovo polje veoma je osetljiva na mase čestica i nepoznatu fiziku visokih energija. Postojeće procene ne ukazuju na skori raspad.",
    ],
  ),
  entry(
    "Heat Death",
    "Toplotna smrt",
    1,
    ["future", "arrow"],
    [
      "When the last fuel runs low",
      "Kada ponestane goriva",
      "A star powers its surroundings by sending energy from a hot interior into cold space. In a universe that keeps expanding, usable gas gradually becomes scarce and new stars form less often. The longest-lived small stars eventually exhaust their nuclear fuel.",
      "Zvezda snabdeva okolinu energijom tako što je prenosi iz vrele unutrašnjosti u hladan prostor. U svemiru koji nastavlja da se širi, raspoloživog gasa je sve manje i nove zvezde nastaju sve ređe. I najdugovečnije male zvezde na kraju potroše nuklearno gorivo.",
    ],
    [
      "Why energy differences matter",
      "Zašto su razlike u energiji važne",
      "A heat engine needs a temperature difference. Even with energy still present, a state close to equilibrium offers little capacity for sustained work. The details of this distant scenario depend on untested assumptions about particle stability and black hole evaporation.",
      "Toplotnoj mašini potrebna je razlika u temperaturi. Čak i kada energija postoji, stanje blizu ravnoteže pruža malo mogućnosti za dugotrajan rad. Detalji ovog dalekog scenarija zavise od neproverenih pretpostavki o stabilnosti čestica i isparavanju crnih rupa.",
    ],
  ),
  entry(
    "Big Rip",
    "Veliko cepanje",
    3,
    ["rip", "energy"],
    [
      "When expansion overwhelms binding",
      "Kada širenje savlada privlačenje",
      "Ordinary cosmic expansion leaves planets, atoms and other tightly bound systems intact. In the Big Rip model, a hypothetical component called phantom energy grows denser as space expands. Its influence can become strong enough to overcome local binding.",
      "Uobičajeno širenje svemira ostavlja planete, atome i druge čvrsto vezane sisteme na okupu. U modelu Velikog cepanja gustina hipotetičke fantomske energije raste dok se prostor širi. Njen uticaj mogao bi da nadjača sile koje povezuju lokalne sisteme.",
    ],
    [
      "A strict condition",
      "Strog uslov",
      "For constant pressure-to-energy-density ratio w below −1, the simplest equations reach infinite expansion in finite time. Loosely bound groups would separate before stars and planets. No observation establishes that such a value would persist forever.",
      "Za stalan odnos pritiska i gustine energije w manji od −1, najjednostavnije jednačine daju beskonačno širenje u konačnom vremenu. Slabo vezane grupe razdvojile bi se pre zvezda i planeta. Nijedno posmatranje ne utvrđuje da bi takva vrednost trajala zauvek.",
    ],
  ),
  entry(
    "Big Crunch",
    "Veliko sažimanje",
    3,
    ["crunch", "energy", "cycles"],
    [
      "A turning point",
      "Prekretnica",
      "In a recollapsing model, cosmic expansion slows to a halt. Distances between faraway galaxies then begin to shrink. Light travelling through contracting space shifts toward shorter wavelengths, and the cosmic radiation bath grows hotter.",
      "U modelu ponovnog sažimanja širenje svemira usporava do zaustavljanja. Razmaci između dalekih galaksija zatim počinju da se smanjuju. Svetlost koja putuje kroz prostor koji se skuplja prelazi na kraće talasne dužine, a kosmičko zračenje postaje sve toplije.",
    ],
    [
      "Could gravity turn the tide?",
      "Može li gravitacija da preokrene tok?",
      "A future reversal requires suitable conditions, such as dark energy evolving toward a sufficiently negative value. The observed acceleration gives no direct sign of that turn. A new expansion after collapse would require further physics.",
      "Budući preokret zahteva posebne uslove, recimo da tamna energija dostigne dovoljno veliku negativnu vrednost. Uočeno ubrzanje ne pokazuje neposredne znake tog obrta. Novo širenje posle sažimanja zahtevalo bi dodatni fizički mehanizam.",
    ],
  ),
  entry(
    "False Vacuum Theory",
    "Teorija lažnog vakuuma",
    1,
    ["vacuum", "bubbles"],
    [
      "Two valleys",
      "Dve doline",
      "Picture a marble resting in a valley separated by a ridge from a deeper valley. Small disturbances leave it trapped. A quantum field can likewise occupy a local minimum of energy. Physicists call that long-lived state a false vacuum when a lower minimum exists.",
      "Zamisli kliker na dnu doline koju greben odvaja od dublje doline. Mali poremećaji ostavljaju ga zarobljenog. Slično tome, kvantno polje može zauzimati lokalni minimum energije. Kada postoji dublji minimum, fizičari takvo dugovečno stanje nazivaju lažnim vakuumom.",
    ],
    [
      "What a laboratory can test",
      "Šta laboratorija može da proveri",
      "Experiments with ultracold atoms have observed bubbles forming as a metastable system changes state. These analogues let researchers test how a transition begins. Whether our own cosmic vacuum occupies the higher valley remains a separate question.",
      "U eksperimentima sa ultrahladnim atomima uočeni su mehuri tokom prelaska iz metastabilnog stanja. Takvi modeli omogućavaju istraživačima da ispitaju kako prelaz počinje. Da li se i naš kosmički vakuum nalazi u višoj dolini ostaje zasebno pitanje.",
    ],
  ),
  entry(
    "The Dark Forest Theory",
    "Teorija mračne šume",
    3,
    ["forest", "hay"],
    [
      "The cost of a reply",
      "Cena odgovora",
      "In the scenario popularized by novelist Liu Cixin, a civilization that broadcasts its position risks attracting a hostile stranger. Even a nearby star system can be years away by radio. A reply may arrive too late to settle doubts about intentions.",
      "U scenariju koji je popularizovao pisac Liju Cisin, civilizacija koja objavljuje svoj položaj rizikuje da privuče neprijateljski nastrojenog stranca. Čak i do obližnjeg zvezdanog sistema radio-signal može putovati godinama. Odgovor može stići prekasno da otkloni sumnje u namere.",
    ],
    [
      "A story with assumptions",
      "Pretpostavke jedne priče",
      "The argument needs many civilizations to value concealment, share similar fears and possess extraordinary reach. Cooperation, indifference and the difficulty of hiding planetary biosignatures complicate the story. A limited radio search cannot distinguish deliberate silence from an empty frequency band.",
      "Argument zahteva da mnoge civilizacije cene skrivanje, dele slične strahove i imaju izuzetan domet. Saradnja, ravnodušnost i teškoće prikrivanja planetarnih tragova života komplikuju priču. Ograničena radio-pretraga ne može razlikovati namernu tišinu od praznog frekvencijskog opsega.",
    ],
  ),
];

export const reality: Entry[] = [
  entry(
    "Are We Living in a Simulation?",
    "Da li živimo u simulaciji?",
    3,
    ["grid", "simulation"],
    [
      "Look for the grid",
      "U potrazi za mrežom",
      "Suppose a programmer represented space on a cubic grid. At very high energies, particles travelling along the grid axes might behave differently from those travelling diagonally. Researchers have considered whether cosmic rays could expose that loss of rotational symmetry.",
      "Zamisli da programer predstavi prostor kubnom mrežom. Pri veoma visokim energijama čestice koje se kreću duž osa mreže mogle bi se ponašati drugačije od onih koje se kreću po dijagonali. Istraživači su razmatrali mogu li kosmički zraci otkriti taj gubitak rotacione simetrije.",
    ],
    [
      "What a result could mean",
      "Šta bi rezultat značio",
      "A null result would limit that particular design. Even an unexpected pattern could have an ordinary physical cause. The broader idea of a simulation capable of mimicking any observation leaves no distinctive signal to test.",
      "Izostanak efekta ograničio bi baš taj način simuliranja. Čak i neobičan obrazac mogao bi imati poznat fizički uzrok. Šira ideja simulacije koja može oponašati svako opažanje ne ostavlja prepoznatljiv trag za proveru.",
    ],
  ),
  entry(
    "Does Time Really Exist?",
    "Da li vreme zaista postoji?",
    3,
    ["clocks", "arrow"],
    [
      "Two clocks, two histories",
      "Dva sata, dve istorije",
      "Raise one atomic clock above another and it ticks slightly faster. Researchers at JILA detected this effect across a height of about a millimeter. Relativity gives each path through spacetime its own elapsed time, a quantity that clocks can compare.",
      "Podigni jedan atomski sat iznad drugog i on će kucati malo brže. Istraživači instituta JILA izmerili su ovaj efekat na visinskoj razlici od oko jednog milimetra. U teoriji relativnosti svakoj putanji kroz prostor-vreme pripada sopstveno proteklo vreme, merljivo satovima.",
    ],
    [
      "The direction of change",
      "Smer promene",
      "A film of cream mixing into coffee is easy to recognize in reverse. Mixed states correspond to vastly more microscopic arrangements. That statistical imbalance helps explain a direction of change, while the origin of the universe’s low initial entropy remains puzzling.",
      "Lako prepoznajemo snimak mešanja mleka i kafe pušten unazad. Izmešanom stanju odgovara daleko više mikroskopskih rasporeda. Ta statistička razlika pomaže da objasnimo smer promene, ali poreklo male početne entropije svemira ostaje zagonetka.",
    ],
  ),
  entry(
    "Does Infinity Exist?",
    "Da li postoji beskonačnost?",
    3,
    ["finite", "cosmos"],
    [
      "A finite world without an edge",
      "Konačan svet bez ivice",
      "Imagine crossing one face of a cube and entering through the opposite face. A space with such connections can have finite volume, zero local curvature and no boundary. A traveller moving straight ahead in a suitable direction could eventually return home.",
      "Zamisli da kroz jednu stranu kocke izađeš i kroz suprotnu ponovo uđeš. Prostor sa takvim vezama može imati konačnu zapreminu, nultu lokalnu zakrivljenost i biti bez granice. Putnik koji ide pravo u pogodnom smeru mogao bi se na kraju vratiti kući.",
    ],
    [
      "Searching for repetitions",
      "Potraga za ponavljanjima",
      "If this space were small enough, light could reach us along different routes from the same patch of early plasma. The Planck team searched for matching circles in the microwave sky. Its results limit possible sizes for certain geometries and still allow both finite and infinite models.",
      "U dovoljno malom prostoru svetlost bi iz iste oblasti rane plazme stizala do nas različitim putevima. Tim misije Plank tražio je podudarne krugove u mikrotalasnom zračenju neba. Rezultati ograničavaju moguće veličine nekih geometrija i još dopuštaju i konačne i beskonačne modele.",
    ],
  ),
  entry(
    "What Came Before the Big Bang?",
    "Šta je postojalo pre Velikog praska?",
    3,
    ["bounce", "cycles", "cosmos"],
    [
      "The hidden side of a bounce",
      "Skrivena strana odskoka",
      "In simplified models of loop quantum cosmology, quantum geometry changes the equations at extreme density. A contracting cosmos reaches a minimum size and begins to expand. In that mathematical history, a clock can in principle keep counting through the transition.",
      "U pojednostavljenim modelima kvantne kosmologije petlji, kvantna geometrija menja jednačine pri ekstremnoj gustini. Svemir koji se sažima dostiže najmanju veličinu i počinje da se širi. U toj matematičkoj istoriji sat u načelu može nastaviti da meri vreme tokom prelaza.",
    ],
    [
      "Could anything survive?",
      "Može li išta da se sačuva?",
      "A previous phase would be accessible to science if it left distinguishable traces, perhaps correlations among primordial density fluctuations. A convincing test would need to separate them from effects produced during expansion. No such trace has been confirmed.",
      "Prethodna faza bila bi dostupna nauci ako je ostavila prepoznatljive tragove, možda povezanost prvobitnih promena gustine. Ubedljiva provera morala bi ih razdvojiti od efekata nastalih tokom širenja. Takav trag još nije potvrđen.",
    ],
  ),
  entry(
    "Are There Other Versions of Us?",
    "Da li postoje druge verzije nas?",
    3,
    ["parallel", "many"],
    [
      "How many possible rooms?",
      "Koliko je mogućih soba?",
      "Describe a room using a fixed number of pixels and colors. Only finitely many images fit the description. If an infinite cosmos sampled those images repeatedly with the same probabilities, even very rare rooms could recur. A perfect physical copy requires much stronger assumptions.",
      "Opiši sobu pomoću zadatog broja piksela i boja. Takvih slika ima konačno mnogo. Kada bi beskonačan kosmos iznova birao te slike sa istim verovatnoćama, čak i veoma retke sobe mogle bi se ponoviti. Za savršenu fizičku kopiju potrebne su mnogo jače pretpostavke.",
    ],
    [
      "Two kinds of distance",
      "Dve vrste udaljenosti",
      "A remote duplicate would occupy another place. An Everettian counterpart belongs to another branch of a quantum state. Neither idea supplies a verified route to a meeting. Whether two people with identical memories share an identity is also a philosophical question.",
      "Daleka kopija zauzimala bi drugo mesto u prostoru. Dvojnik u Everetovom tumačenju pripadao bi drugoj grani kvantnog stanja. Nijedna ideja ne pruža proveren put do susreta. Da li dve osobe istih sećanja dele identitet ujedno je i filozofsko pitanje.",
    ],
  ),
  entry(
    "Is Time Travel Possible?",
    "Da li je moguće putovanje kroz vreme?",
    1,
    ["clocks", "time"],
    [
      "An unequal reunion",
      "Susret posle različito dugog puta",
      "One twin travels at nearly the speed of light, turns around and comes home. The other stays on Earth. Their paths through spacetime have different durations, and the traveller can arrive much younger. Precision clocks have measured smaller versions of relativistic time differences.",
      "Jedan blizanac putuje gotovo brzinom svetlosti, okreće se i vraća kući. Drugi ostaje na Zemlji. Duž njihovih putanja kroz prostor-vreme proteknu različiti vremenski intervali, pa putnik može stići mnogo mlađi. Precizni satovi su izmerili manje relativističke razlike u vremenu.",
    ],
    [
      "The return problem",
      "Problem povratka",
      "Getting back to yesterday would require a radically different path. Some solutions of Einstein’s equations allow a trajectory that loops back to its own past. Whether physically attainable initial conditions can produce a stable loop remains unresolved. No one has demonstrated travel into the past.",
      "Povratak u jučerašnji dan zahtevao bi sasvim drugačiju putanju. Neka rešenja Ajnštajnovih jednačina dopuštaju putanju koja vodi u sopstvenu prošlost. Ostaje otvoreno da li ostvarivi početni uslovi mogu stvoriti stabilnu petlju. Niko nije pokazao da je putovanje u prošlost izvodljivo.",
    ],
  ),
  entry(
    "What Lies Beyond the Observable Universe?",
    "Šta se nalazi izvan vidljivog univerzuma?",
    3,
    ["cosmos", "finite", "universe"],
    [
      "Borrow another sky",
      "Pozajmi tuđe nebo",
      "Imagine an astronomer several billion light-years away. Our observable regions would overlap, yet some of the galaxies visible to that astronomer could lie beyond our horizon. Their light has had time to reach that observer while remaining beyond our reach.",
      "Zamisli astronoma udaljenog nekoliko milijardi svetlosnih godina. Naše vidljive oblasti bi se preklapale, a neke galaksije koje on vidi mogle bi biti iza našeg horizonta. Njihova svetlost imala je vremena da stigne do njega dok je nama još nedostupna.",
    ],
    [
      "How far can we extrapolate?",
      "Dokle seže zaključivanje?",
      "The large-scale uniformity of the sky suggests that distant regions may contain familiar galaxies and matter. This is an extrapolation. We cannot count the regions beyond our horizon or establish that physical conditions remain identical everywhere.",
      "Ujednačenost neba na velikim razmerama navodi na pomisao da daleke oblasti možda sadrže poznate galaksije i materiju. To je zaključak izveden proširivanjem poznatog obrasca. Ne možemo prebrojati oblasti iza horizonta ni utvrditi da su fizički uslovi svuda isti.",
    ],
  ),
  entry(
    "Is Our Universe Inside a Black Hole?",
    "Da li je naš univerzum unutar crne rupe?",
    3,
    ["collapse", "holes", "cosmos"],
    [
      "Which way can light go?",
      "Kuda svetlost može da krene?",
      "Deep inside a classical nonrotating black hole, even outward-directed light heads toward smaller spheres. In an expanding universe, sufficiently distant light sent toward us can initially move to larger physical distances. Similar-looking horizon formulas can hide very different causal structures.",
      "Duboko u klasičnoj nerotirajućoj crnoj rupi čak i svetlost usmerena ka spolja kreće se ka manjim sferama. U svemiru koji se širi dovoljno daleka svetlost upućena ka nama u početku se može udaljavati. Slične formule za horizonte mogu skrivati veoma različite uzročne veze.",
    ],
    [
      "A universe born in collapse",
      "Svemir nastao urušavanjem",
      "Nikodem Popławski explored a modified theory of gravity in which particle spin alters collapse at high density and may allow a new expanding region to emerge. The proposal depends on unverified physics. Observations have yet to identify a parent black hole.",
      "Nikodem Poplavski je istraživao izmenjenu teoriju gravitacije u kojoj spin čestica utiče na urušavanje pri velikoj gustini i mogao bi da omogući nastanak nove oblasti koja se širi. Predlog zavisi od neproverene fizike. Posmatranja nisu otkrila matičnu crnu rupu.",
    ],
  ),
  entry(
    "Is Reality a Hologram?",
    "Da li je stvarnost hologram?",
    3,
    ["dual", "holography"],
    [
      "Two descriptions of one experiment",
      "Dva opisa jednog eksperimenta",
      "Imagine predicting the temperature of a black hole by studying a hot quantum system in fewer dimensions. In certain holographic models the two calculations describe the same physics. A quantity that looks geometric in one description can encode the collective behavior of particles in the other.",
      "Zamisli da temperaturu crne rupe predvidiš proučavanjem vrelog kvantnog sistema u manje dimenzija. U pojedinim holografskim modelima oba proračuna opisuju istu fiziku. Veličina koja u jednom opisu izgleda geometrijski u drugom može predstavljati zajedničko ponašanje čestica.",
    ],
    [
      "Where the analogy ends",
      "Gde se poređenje završava",
      "The gravitational examples we understand best have a boundary unlike the horizons of our universe. Finding an equally precise description for the cosmos we inhabit remains open. Even if one exists, the clocks, stars and distances we measure would still be real physical observations.",
      "Najbolje proučeni gravitacioni primeri imaju granicu drugačiju od horizonta našeg svemira. Još tražimo jednako precizan opis kosmosa u kojem živimo. Čak i ako on postoji, satovi, zvezde i rastojanja koja merimo i dalje bi bili stvarne fizičke pojave.",
    ],
  ),
];
