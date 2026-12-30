export type ConstructCategory = "Weapons" | "Vehicles" | "Structures" | "Utility";
export type ArtKey = "fist" | "cannon" | "blade" | "jet" | "cycle" | "tank" | "dome" | "turret" | "grapple";

export type Construct = {
  id: string;
  name: string;
  category: ConstructCategory;
  art: ArtKey;
  tagline: string;
  description: string;
  damage: number;
  range: number;
  energy: number;
  cooldown: number;
  keybind: string;
};

export const CATEGORIES: ConstructCategory[] = ["Weapons", "Vehicles", "Structures", "Utility"];

export const CONSTRUCTS: Construct[] = [
  {
    id: "emerald-fist",
    name: "Emerald Fist",
    category: "Weapons",
    art: "fist",
    tagline: "The original willpower haymaker.",
    description:
      "A colossal green gauntlet that punches through car doors, riot shields, and the occasional APC. Scales with willpower charge and can be thrown as a projectile.",
    damage: 88,
    range: 8,
    energy: 18,
    cooldown: 0.8,
    keybind: "LMB",
  },
  {
    id: "willpower-cannon",
    name: "Willpower Cannon",
    category: "Weapons",
    art: "cannon",
    tagline: "Point. Imagine. Delete.",
    description:
      "A shoulder-mounted emerald cannon that fires compressed willpower bolts. Pierces two vehicles before dissipating. Hold RMB to charge a piercing lance.",
    damage: 74,
    range: 140,
    energy: 32,
    cooldown: 2.4,
    keybind: "RMB",
  },
  {
    id: "ringblade",
    name: "Ringblade",
    category: "Weapons",
    art: "blade",
    tagline: "A sword made of pure intent.",
    description:
      "A double-edged hard-light blade with a 4-metre reach. Reflects bullets back at shooters and cuts through destructible cover in a single arc.",
    damage: 92,
    range: 4,
    energy: 14,
    cooldown: 0.45,
    keybind: "F",
  },
  {
    id: "oan-interceptor",
    name: "Oan Interceptor",
    category: "Vehicles",
    art: "jet",
    tagline: "No runway required.",
    description:
      "A hard-light strike craft assembled mid-air in 0.4 seconds. Comes with twin willpower cannons, a bubble canopy, and vertical takeoff. Summon it anywhere.",
    damage: 68,
    range: 320,
    energy: 55,
    cooldown: 12,
    keybind: "V",
  },
  {
    id: "ring-cycle",
    name: "Ring Cycle",
    category: "Vehicles",
    art: "cycle",
    tagline: "Ride the light.",
    description:
      "A gravitic hard-light motorcycle with infinite grip. Can phase through traffic, ride up walls, and launch off ramps without a landing animation.",
    damage: 12,
    range: 0,
    energy: 22,
    cooldown: 4,
    keybind: "B",
  },
  {
    id: "bulwark-tank",
    name: "Bulwark Tank",
    category: "Vehicles",
    art: "tank",
    tagline: "A fortress with treads.",
    description:
      "A three-storey willpower tank with a reactive hard-light hull. Absorbs 4,000 damage and deploys a secondary shield dome when the driver is hit.",
    damage: 84,
    range: 260,
    energy: 70,
    cooldown: 18,
    keybind: "N",
  },
  {
    id: "bastion-dome",
    name: "Bastion Dome",
    category: "Structures",
    art: "dome",
    tagline: "A city block under glass.",
    description:
      "A 60-metre emerald dome that blocks bullets, explosions, and alien drop pods. Civilians inside regenerate health. Costs 40% ring charge to maintain.",
    damage: 0,
    range: 60,
    energy: 48,
    cooldown: 30,
    keybind: "G",
  },
  {
    id: "sentry-turret",
    name: "Oan Sentry Turret",
    category: "Structures",
    art: "turret",
    tagline: "It never blinks.",
    description:
      "A self-aiming hard-light turret that tracks hostiles through walls. Deploy up to six at once; each one draws 6% of your willpower per minute.",
    damage: 46,
    range: 180,
    energy: 26,
    cooldown: 6,
    keybind: "T",
  },
  {
    id: "colossus-frame",
    name: "Colossus Frame",
    category: "Structures",
    art: "fist",
    tagline: "Become the construct.",
    description:
      "Encase yourself in a 12-metre willpower mech. Flight, ground pound, and a shield that eats a rocket. Perfect for the Mogo drop.",
    damage: 96,
    range: 14,
    energy: 85,
    cooldown: 45,
    keybind: "H",
  },
  {
    id: "grapple-line",
    name: "Grapple Line",
    category: "Utility",
    art: "grapple",
    tagline: "The city is your swing set.",
    description:
      "A tether of green light that anchors to any surface, vehicle, or airborne hostile. Reel in, slingshot, or yank a helicopter out of the sky.",
    damage: 8,
    range: 120,
    energy: 10,
    cooldown: 1.2,
    keybind: "Q",
  },
  {
    id: "hologram-decoy",
    name: "Hologram Decoy",
    category: "Utility",
    art: "cycle",
    tagline: "Fight the version of you that isn't there.",
    description:
      "Projects a convincing hard-light double that draws enemy fire for 20 seconds. Enemies who destroy it are briefly stunned by the feedback.",
    damage: 0,
    range: 30,
    energy: 16,
    cooldown: 14,
    keybind: "X",
  },
  {
    id: "scan-pulse",
    name: "Scan Pulse",
    category: "Utility",
    art: "turret",
    tagline: "See the whole block at once.",
    description:
      "A ring of emerald light that outlines every hostile, civilian, and hidden pickup within 200 metres for 30 seconds. Works through walls and smoke.",
    damage: 0,
    range: 200,
    energy: 12,
    cooldown: 20,
    keybind: "C",
  },
];

export type Faction =
  | "Grove Street"
  | "Ballas"
  | "Vagos"
  | "Triads"
  | "Loco Syndicate"
  | "Leone Family"
  | "Government"
  | "Civilians";

export type Npc = {
  id: string;
  name: string;
  alias: string;
  faction: Faction;
  city: string;
  role: string;
  willpower: number;
  affinity: string;
  initials: string;
  bio: string;
  quote: string;
};

export const FACTIONS: Faction[] = [
  "Grove Street",
  "Triads",
  "Loco Syndicate",
  "Leone Family",
  "Government",
  "Civilians",
];

export const NPCS: Npc[] = [
  {
    id: "cj",
    name: "Carl Johnson",
    alias: "CJ",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Set leader",
    willpower: 10,
    affinity: "Construct Mastery",
    initials: "CJ",
    bio: "The man who rebuilt a set with nothing but stubbornness. Give him a ring and he will rebuild the entire skyline.",
    quote: "All we had to do was follow the damn train. Now we follow the light.",
  },
  {
    id: "sweet",
    name: "Sean Johnson",
    alias: "Sweet",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Tactical commander",
    willpower: 8,
    affinity: "Tactical Command",
    initials: "SW",
    bio: "Keeps the family together and the neighbourhood covered. Commands allied ring bearers with a two-word order.",
    quote: "Grove Street. Four life. Green light.",
  },
  {
    id: "smoke",
    name: "Melvin Harris",
    alias: "Big Smoke",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Heavy enforcer",
    willpower: 4,
    affinity: "Heavy Constructs",
    initials: "BS",
    bio: "A big appetite and a bigger appetite for destruction. His constructs are slow, enormous, and extremely loud.",
    quote: "I ain't hungry, I'm just imagining a burger the size of a bus.",
  },
  {
    id: "ryder",
    name: "Lance Wilson",
    alias: "Ryder",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Close-quarters specialist",
    willpower: 5,
    affinity: "Close Quarters",
    initials: "RY",
    bio: "Fast hands, faster temper. Summons twin hard-light blades and never once considers the property damage.",
    quote: "Smoke's got the plan. I got the ring. Guess who's winning.",
  },
  {
    id: "kendl",
    name: "Kendl Johnson",
    alias: "Kendl",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Civilian shield",
    willpower: 7,
    affinity: "Civilian Shielding",
    initials: "KJ",
    bio: "Organises evacuation corridors and keeps civilians inside the dome. Her constructs prioritise people over targets.",
    quote: "You can fight the whole galaxy. I'm getting these people home.",
  },
  {
    id: "cesar",
    name: "Cesar Vialpando",
    alias: "Cesar",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Vehicle construct ace",
    willpower: 7,
    affinity: "Vehicle Constructs",
    initials: "CV",
    bio: "Lowrider hydraulics translated directly into hard-light. Summons interceptors faster than anyone on the roster.",
    quote: "Ride low, hit hard, look good doing it.",
  },
  {
    id: "ogloc",
    name: "Jeffrey Cross",
    alias: "OG Loc",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Hologram specialist",
    willpower: 3,
    affinity: "Holograms",
    initials: "OL",
    bio: "Not a fighter. A legend. His decoys are so convincing that alien command keeps surrendering to empty air.",
    quote: "I'm the greatest rapper alive. The ring just makes it official.",
  },
  {
    id: "bigbear",
    name: "Big Bear",
    alias: "Bear",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Brawler",
    willpower: 4,
    affinity: "Brawler",
    initials: "BB",
    bio: "Was on the wrong side of a bad decision. Now he punches aliens with a gauntlet the size of a sedan.",
    quote: "Bear is back. And bear is green.",
  },
  {
    id: "emmet",
    name: "Emmet",
    alias: "Emmet",
    faction: "Grove Street",
    city: "Los Santos",
    role: "Weapons dealer",
    willpower: 5,
    affinity: "Ordnance Constructs",
    initials: "EM",
    bio: "Runs the range in Ganton and knows every gun in the county. Turns his ring into a walking armoury.",
    quote: "You want it? I can build it. In green, too.",
  },
  {
    id: "kane",
    name: "Kane",
    alias: "Kane",
    faction: "Ballas",
    city: "Los Santos",
    role: "Set leader",
    willpower: 6,
    affinity: "Shock Constructs",
    initials: "KN",
    bio: "Runs the Front Yard set with an iron will. His constructs hit like a car crash — and look like one too.",
    quote: "Green's a Grove colour. But a ring's a ring.",
  },
  {
    id: "freddy",
    name: "Freddy",
    alias: "Freddy",
    faction: "Vagos",
    city: "Los Santos",
    role: "Lieutenant",
    willpower: 5,
    affinity: "Ambush Constructs",
    initials: "FR",
    bio: "Owns the east-side corners. Prefers hard-light blades and a very quick getaway.",
    quote: "Eastside, ese. Green light, green block.",
  },
  {
    id: "woozie",
    name: "Wu Zi Mu",
    alias: "Woozie",
    faction: "Triads",
    city: "San Fierro",
    role: "Mountain Cloud leader",
    willpower: 9,
    affinity: "Tactical Constructs",
    initials: "WW",
    bio: "Blind, unshakeable, and terrifyingly precise. His willpower reads hostile movement before his constructs fire.",
    quote: "I cannot see the enemy. The ring can see everything.",
  },
  {
    id: "ranfali",
    name: "Ran Fa Li",
    alias: "Ran Fa Li",
    faction: "Triads",
    city: "San Fierro",
    role: "Blade construct master",
    willpower: 6,
    affinity: "Blade Constructs",
    initials: "RF",
    bio: "Turns a single hard-light edge into a storm of blades. The Blood Feather Triads have never lost a duel.",
    quote: "One edge. One will. One outcome.",
  },
  {
    id: "suximu",
    name: "Su Xi Mu",
    alias: "Su Xi Mu",
    faction: "Triads",
    city: "San Fierro",
    role: "Aerial recon",
    willpower: 5,
    affinity: "Aerial Recon",
    initials: "SX",
    bio: "Flies a hard-light drone swarm that maps every hostile drop pod before it touches the ground.",
    quote: "The sky belongs to whoever is watching it.",
  },
  {
    id: "toreno",
    name: "Mike Toreno",
    alias: "Toreno",
    faction: "Government",
    city: "Los Santos",
    role: "Flight systems",
    willpower: 8,
    affinity: "Flight Systems",
    initials: "MT",
    bio: "Government asset, off the books. Knows exactly how the invasion got here and exactly how to put it down.",
    quote: "You didn't hear this from me. But the ring works better with a pilot.",
  },
  {
    id: "tenpenny",
    name: "Frank Tenpenny",
    alias: "Tenpenny",
    faction: "Government",
    city: "Los Santos",
    role: "Interrogation",
    willpower: 6,
    affinity: "Interrogation",
    initials: "FT",
    bio: "Corrupt, charming, and impossible to kill. His ring compels the truth out of captured invaders.",
    quote: "I'm a cop. The ring just gives me better paperwork.",
  },
  {
    id: "pulaski",
    name: "Eddie Pulaski",
    alias: "Pulaski",
    faction: "Government",
    city: "Los Santos",
    role: "Ground assault",
    willpower: 4,
    affinity: "Ground Assault",
    initials: "EP",
    bio: "All aggression, no patience. Deploys a wall of emerald riot shields and then walks straight through it.",
    quote: "Less thinking. More shooting. That's the whole plan.",
  },
  {
    id: "salvatore",
    name: "Salvatore Leone",
    alias: "Sal",
    faction: "Leone Family",
    city: "Las Venturas",
    role: "Siege architect",
    willpower: 7,
    affinity: "Siege Constructs",
    initials: "SL",
    bio: "The Don builds constructs the way he builds empires: enormous, permanent, and impossible to argue with.",
    quote: "In this town, I decide what gets built. Even out of light.",
  },
  {
    id: "johnny",
    name: "Johnny Sindacco",
    alias: "Johnny",
    faction: "Leone Family",
    city: "Las Venturas",
    role: "Smuggling",
    willpower: 3,
    affinity: "Smuggling",
    initials: "JS",
    bio: "Knows every tunnel under Las Venturas. Uses hard-light cargo pods to move supplies past the siege lines.",
    quote: "I can get anything into this city. Even hope.",
  },
  {
    id: "rosenberg",
    name: "Ken Rosenberg",
    alias: "Ken",
    faction: "Civilians",
    city: "Las Venturas",
    role: "Negotiator",
    willpower: 4,
    affinity: "Negotiation",
    initials: "KR",
    bio: "Talked a casino out of a firefight. Can talk an invasion fleet out of a landing zone for exactly nine minutes.",
    quote: "I can work with these... things. I've worked with worse.",
  },
  {
    id: "jizzy",
    name: "Jizzy B.",
    alias: "Jizzy",
    faction: "Loco Syndicate",
    city: "San Fierro",
    role: "Infiltration",
    willpower: 3,
    affinity: "Infiltration",
    initials: "JB",
    bio: "Runs the Pleasure Domes and every secret in San Fierro. His hard-light disguises are undetectable by scanners.",
    quote: "Baby, I know things. Green things. Very green things.",
  },
  {
    id: "tbone",
    name: "T-Bone Mendez",
    alias: "T-Bone",
    faction: "Loco Syndicate",
    city: "San Fierro",
    role: "Heavy ordnance",
    willpower: 5,
    affinity: "Heavy Ordnance",
    initials: "TB",
    bio: "Turns his ring into a walking artillery platform. Subtlety was never part of the business plan.",
    quote: "You want the docks? Take the docks. Bring a bigger ring.",
  },
  {
    id: "catalina",
    name: "Catalina",
    alias: "Catalina",
    faction: "Civilians",
    city: "Countryside",
    role: "Ambush",
    willpower: 6,
    affinity: "Ambush",
    initials: "CT",
    bio: "Robbed a bank with a crossbow and a bad attitude. Now she ambushes drop pods from three valleys away.",
    quote: "You want my ring? Come and get it, pendejo.",
  },
  {
    id: "truth",
    name: "The Truth",
    alias: "Truth",
    faction: "Civilians",
    city: "Countryside",
    role: "Mystic",
    willpower: 8,
    affinity: "Mystic Constructs",
    initials: "TR",
    bio: "Knew about the green light before the Guardians did. Grows emerald crops that recharge rings overnight.",
    quote: "The universe is a vegetable. The ring is the seed.",
  },
  {
    id: "zero",
    name: "Zero",
    alias: "Zero",
    faction: "Civilians",
    city: "San Fierro",
    role: "Drone engineer",
    willpower: 7,
    affinity: "Drone Constructs",
    initials: "ZR",
    bio: "Built a remote-control RC plane empire. Now he builds an entire hard-light drone army from his garage.",
    quote: "Behold! The future of warfare. It has propellers.",
  },
  {
    id: "denise",
    name: "Denise Robinson",
    alias: "Denise",
    faction: "Civilians",
    city: "Los Santos",
    role: "Rapid response",
    willpower: 5,
    affinity: "Rapid Response",
    initials: "DR",
    bio: "First on scene, last to leave. Her constructs are built for speed: fast shields, faster evacuations.",
    quote: "I'm not waiting for the cavalry. I am the cavalry.",
  },
];

export type PlanetStatus = "secured" | "active" | "locked";

export type Planet = {
  id: string;
  name: string;
  faction: string;
  threat: number;
  status: PlanetStatus;
  mission: string;
  description: string;
  reward: string;
  unlockAfter: number;
  x: number;
  y: number;
  size: number;
  tone: "emerald" | "ember" | "violet";
};

export const PLANETS: Planet[] = [
  {
    id: "oa",
    name: "Oa",
    faction: "Guardians of the Universe",
    threat: 1,
    status: "secured",
    mission: "The Central Battery",
    description:
      "The homeworld of the Corps and the source of your ring. The Central Battery is intact, but its charge is being siphoned by something on the far side of the galaxy.",
    reward: "Central Battery uplink · unlimited ring recharge",
    unlockAfter: 0,
    x: 14,
    y: 24,
    size: 34,
    tone: "emerald",
  },
  {
    id: "qward",
    name: "Qward",
    faction: "Anti-Matter Empire",
    threat: 3,
    status: "active",
    mission: "First Contact",
    description:
      "A mirror-world of black lightning and yellow fear. Qwardian scouts have already mapped Los Santos and are testing the ring's outer shell.",
    reward: "Anti-Matter Shield construct",
    unlockAfter: 0,
    x: 18,
    y: 20,
    size: 26,
    tone: "violet",
  },
  {
    id: "xudar",
    name: "Xudar",
    faction: "Xudarian Marauders",
    threat: 4,
    status: "active",
    mission: "Skyfall over Los Santos",
    description:
      "Bird-like raiders with gravity harnesses. They dropped a boarding fleet into the Vinewood hills and are cutting toward the Grove.",
    reward: "Skyfall drop pod · aerial summon",
    unlockAfter: 0,
    x: 48,
    y: 12,
    size: 30,
    tone: "ember",
  },
  {
    id: "rann",
    name: "Rann",
    faction: "Rannian Vanguard",
    threat: 4,
    status: "active",
    mission: "Siege of Las Venturas",
    description:
      "A disciplined military world that wants Earth's atmosphere for its terraforming engines. They have already taken the Strip.",
    reward: "Orbital railgun construct",
    unlockAfter: 1,
    x: 80,
    y: 26,
    size: 32,
    tone: "ember",
  },
  {
    id: "okaara",
    name: "Okaara",
    faction: "Hive Brood",
    threat: 5,
    status: "active",
    mission: "San Fierro Under Siege",
    description:
      "A hive mind that grows soldiers from stolen matter. Its brood ships are nesting in the Ganton shipyards and the docks are already lost.",
    reward: "Hive Mind jammer · ally recruitment",
    unlockAfter: 2,
    x: 84,
    y: 56,
    size: 36,
    tone: "violet",
  },
  {
    id: "zamaron",
    name: "Zamaron",
    faction: "Star Sapphire Choir",
    threat: 3,
    status: "active",
    mission: "The Violet Oath",
    description:
      "They do not want to destroy Earth. They want to love it, permanently, in a crystal. Their choir is already singing over the countryside.",
    reward: "Love-powered barrier · willpower regen",
    unlockAfter: 2,
    x: 20,
    y: 62,
    size: 28,
    tone: "violet",
  },
  {
    id: "nok",
    name: "Nok",
    faction: "Nok's Shadow Court",
    threat: 4,
    status: "active",
    mission: "The Shadow Court",
    description:
      "A world ruled by a shadow that feeds on fear. Its court has already whispered into every gang in Los Santos, turning old allies against you.",
    reward: "Fear-null field · willpower regen aura",
    unlockAfter: 3,
    x: 62,
    y: 68,
    size: 30,
    tone: "violet",
  },
  {
    id: "mogo",
    name: "Mogo",
    faction: "The Living World",
    threat: 5,
    status: "locked",
    mission: "Mogo Doesn't Move",
    description:
      "A planet with a will of its own — and it has decided Earth would make a fine moon. The final construct battle takes place on its surface.",
    reward: "Living Planet ally · Colossus Frame mk. II",
    unlockAfter: 5,
    x: 50,
    y: 84,
    size: 40,
    tone: "emerald",
  },
  {
    id: "earth",
    name: "Earth",
    faction: "Home Front",
    threat: 5,
    status: "locked",
    mission: "Oath of the Emerald",
    description:
      "Los Santos, San Fierro, and Las Venturas under one sky. Every hostile fleet is converging. This is where the oath is kept — or broken.",
    reward: "Emerald Dawn ending · free roam after credits",
    unlockAfter: 8,
    x: 86,
    y: 84,
    size: 30,
    tone: "emerald",
  },
];

export const KEYBINDS = [
  { key: "Q", action: "Construct wheel — imagine, then manifest" },
  { key: "F", action: "Equip / cycle hard-light weapon" },
  { key: "G", action: "Give or revoke a power ring" },
  { key: "H", action: "Colossus Frame (requires full charge)" },
  { key: "R", action: "Recharge at the nearest Central Battery" },
  { key: "TAB", action: "Ring bearer command menu" },
  { key: "M", action: "Open the invasion campaign map" },
  { key: "V", action: "Summon the Oan Interceptor" },
];

export const CHANGELOG = [
  {
    version: "v2.4.1",
    date: "12 Mar 2026",
    tag: "Current",
    title: "Willpower Engine rebalance",
    items: [
      "Ring charge drain reduced 18% while airborne — flight no longer eats a full charge crossing Los Santos.",
      "Added 14 new constructs, including the Colossus Frame and the Skyfall drop pod.",
      "Fixed a crash when giving a ring to a scripted mission NPC during 'Ryder'.",
      "Limit Adjuster profile now auto-detects SA Essentials 2.0 and applies safe stream values.",
    ],
  },
  {
    version: "v2.4.0",
    date: "27 Feb 2026",
    tag: "Feature",
    title: "Ring assignment for every ped",
    items: [
      "Any non-mission-critical NPC can now receive a ring, including gang members, shopkeepers, and girlfriends.",
      "Allied ring bearers gain flight, a basic construct, and a command wheel.",
      "Added faction affinity bonuses: Grove Street +10% willpower regen, Triads +8% construct damage.",
    ],
  },
  {
    version: "v2.3.2",
    date: "09 Feb 2026",
    tag: "Stability",
    title: "The crash patch",
    items: [
      "Hard cap on simultaneous hard-light objects (64) to protect the SA streamer.",
      "Fixed a null-pointer when a construct is destroyed while a ped is entering it.",
      "Rewrote the invasion spawner to reuse pooled peds instead of creating new ones.",
    ],
  },
  {
    version: "v2.2.0",
    date: "21 Jan 2026",
    tag: "Content",
    title: "Invasion campaign launch",
    items: [
      "Seven hostile worlds added, plus the Oa hub and the Earth finale.",
      "City-wide siege events with civilian evacuation and destructible cover.",
      "New hostile factions: Qwardians, Xudarian Marauders, Rannian Vanguard, and the Hive Brood.",
    ],
  },
  {
    version: "v2.0.0",
    date: "03 Jan 2026",
    tag: "Milestone",
    title: "Oath of the Emerald",
    items: [
      "Full Green Lantern conversion: ring, constructs, willpower, and the Central Battery.",
      "Built on SA Essentials 2.0 with a pre-tuned III.VC.SA Limit Adjuster profile.",
      "No CLEO dependency. Ships as ASI + FXT with a standalone installer.",
    ],
  },
];

export const FAQS = [
  {
    q: "Is the compiled mod included in the download?",
    a: "The downloadable package contains the paste-ready Limit Adjuster profile (Emerald.ini), custom text (emerald.fxt), the installer and uninstaller scripts, and the construct, campaign and control manifests. The compiled emerald.asi runtime is not included, because a GTA San Andreas ASI has to be built against the plugin-sdk for the 1.0 US executable. BUILD_NOTES.txt inside the zip explains exactly what is included and what the runtime needs.",
  },
  {
    q: "Does this work with the SA Essentials pack?",
    a: "Yes — SA Essentials 2.0 or newer is the supported base. The installer detects the pack, checks the game version (1.0 US compact), and lays the Emerald Protocol files into the correct folders. If you are on SA Essentials 1.x, update first: the streamer patches in 2.0 are what keep large construct counts stable.",
  },
  {
    q: "Do I need III.VC.SA Limit Adjuster?",
    a: "It is strongly recommended, not strictly required. The mod ships a pre-tuned profile (Emerald.ini) for III.VC.SA Limit Adjuster 2.1+. Without it, the game will still run, but the hard cap on simultaneous constructs drops from 64 to 24 and the invasion finale can hit the streaming limit.",
  },
  {
    q: "Will it crash my game?",
    a: "The build is memory-safe by design: pooled peds, a 64-object hard-light cap, and no per-frame allocations in the construct loop. Use GTA SA 1.0 US, keep StreamingMemory at 512 MB on 32-bit systems, and avoid stacking other total conversions. If you do crash, the mod writes a log to Documents/EmeraldProtocol/crash.log with the offending construct ID.",
  },
  {
    q: "Can I really give a ring to any NPC?",
    a: "Any ped that is not locked to a cutscene or a mission-critical script can be recruited. Aim at them, press G, and choose a ring from the wheel. They gain flight, a basic construct, and a command wheel. Mission-critical NPCs are flagged in-game with a small grey marker so you do not break a story mission.",
  },
  {
    q: "Can I create literally anything?",
    a: "Within the game's object budget, yes. The forge accepts any object ID from the game's model list, plus 120 hand-authored hard-light constructs. You can scale, recolour, and attach up to four components. The installer includes a curated list of 400 safe object IDs so you do not summon something that crashes the streamer.",
  },
  {
    q: "Does it work on the Steam or Definitive Edition release?",
    a: "No. The mod targets the 1.0 US compact executable. The Definitive Edition uses a different engine and is not supported. If you own the Steam version, use the 1.0 US downgrade patch before installing SA Essentials.",
  },
  {
    q: "Is there a multiplayer version?",
    a: "Not yet. SA:MP and MTA compatibility is on the roadmap for v3.0, but the invasion spawner currently assumes a single-player world state. You can play co-op via a shared save file with a friend using the same install.",
  },
  {
    q: "How do I uninstall it?",
    a: "Run uninstall_emerald.bat from the package folder. It removes emerald.fxt, Emerald.ini and the emerald/ data folder, then restores gta_sa.exe from the backup the installer made. Your saves are untouched. If you installed manually, delete those files and remove the [Emerald Protocol] block from your Limit Adjuster config.",
  },
];

export const REQUIREMENTS = [
  { label: "GTA San Andreas 1.0 US (compact)", note: "Steam / Definitive Edition not supported", ok: true },
  { label: "SA Essentials 2.0 or newer", note: "Streamer + limit patches required", ok: true },
  { label: "III.VC.SA Limit Adjuster 2.1+", note: "Recommended for the invasion finale", ok: true },
  { label: "ASI Loader (Ultimate ASI Loader v1)", note: "Ships with the installer", ok: true },
  { label: "CLEO 4.4", note: "Optional — only for third-party mods", ok: false },
  { label: "ENB / ReShade", note: "Disable during install, re-enable after", ok: false },
];
