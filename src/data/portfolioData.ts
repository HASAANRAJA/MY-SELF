import heroGarageBanner from '../assets/images/hero_garage_banner.webp';
import carMustangMuscle from '../assets/images/car_mustang_muscle.webp';
import workstationGamingRig from '../assets/images/workstation_gaming_rig.webp';
import carLaFerrari from '../assets/images/car_laferrari.webp';
import carFerrariFxx from '../assets/images/car_ferrari_fxx.webp';
import carFerrariEnzo from '../assets/images/car_ferrari_enzo.webp';
import carLamborghiniSian from '../assets/images/car_lamborghini_sian.webp';
import carLamborghiniHuracan from '../assets/images/car_lamborghini_huracan.webp';
import carPorscheGt3Rs from '../assets/images/car_porsche_gt3rs.webp';
import carFordMustangGt from '../assets/images/car_ford_mustang_gt.webp';
import carChevroletCorvette from '../assets/images/car_chevrolet_corvette.webp';
import carBmwMSeries from '../assets/images/car_bmw_m_series.webp';

export type CarCategory = 'All' | 'Hypercar' | 'Muscle' | 'Sports';

export type CarSilhouetteType =
  | 'ferrari-track'
  | 'ferrari-wedge'
  | 'lambo-angular'
  | 'muscle-coupe'
  | 'corvette-mid'
  | 'bmw-coupe';

export interface DreamCar {
  id: string;
  name: string;
  make: string;
  category: Exclude<CarCategory, 'All'>;
  origin: string;
  year: string;
  engine: string;
  power: string;
  topSpeed: string;
  zeroToHundred: string;
  highlight: string;
  image: string;
  silhouette?: CarSilhouetteType;
  accent: 'crimson' | 'cyan';
  featured?: boolean;
}

export type GameCategory = 'All' | 'Horror' | 'Open World & Action' | 'Racing';

export interface GameTitle {
  id: string;
  title: string;
  series: string;
  category: Exclude<GameCategory, 'All'>;
  year: string;
  developer: string;
  tagLine: string;
  note: string;
  modStatus: string;
  accent: 'crimson' | 'cyan';
  motif: 'grid' | 'horizon' | 'diagonal' | 'rings' | 'crosshair' | 'apex';
}

export interface SkillItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  accent: 'crimson' | 'cyan';
  highlights: string[];
  tools: string[];
  focusNote: string;
}

export interface SpecRow {
  label: string;
  value: string;
  detail: string;
}

export const PROFILE = {
  name: 'Hasaan Gohar',
  displayTitle: 'HASAAN GOHAR',
  subtitle: 'Web Developer. Editor. Gamer. Car Enthusiast.',
  instagramHandle: '@hasaan.sarfraz',
  instagramUrl: 'https://www.instagram.com/hasaan.sarfraz/',
  roles: [
    'Class 9 Student',
    'Website Developer',
    'YouTube & Video Editor',
    'Supercar Enthusiast',
    'PC Builder',
  ],
  bio: "Hey! I'm Hasaan, a hands-on tech lover, creative problem-solver, and curious researcher.",
  bioParagraphs: [
    "Hey! I'm Hasaan, a hands-on tech lover, creative problem-solver, and curious researcher. I spend most of my time exploring the world of PC hardware, optimizing systems, and experimenting with different operating systems like Windows, Linux, and macOS.",
    "On the creative side, I'm into graphic design, video editing, and creating clean visual content—whether it's automotive edits, thumbnails, or web projects like this one. Beyond tech and design, I have a deep passion for researching history, religion (especially Islam), and world politics—always trying to understand how the past shapes today's world.",
    'I believe in learning by doing, fixing things step by step, and always pushing both my knowledge and my setups to their best performance.',
  ],
  heroImage: heroGarageBanner,
  muscleShowcaseImage: carMustangMuscle,
  workstationImage: workstationGamingRig,
};

export interface ResearchInterest {
  id: 'history' | 'islam' | 'politics';
  title: string;
  subtitle: string;
  description: string;
  accent: 'crimson' | 'cyan';
}

export const RESEARCH_INTERESTS: ResearchInterest[] = [
  {
    id: 'history',
    title: 'History',
    subtitle: 'Civilizations & Turning Points',
    description:
      'Studying empires, key historical shifts, and the decisions that shaped how modern societies work today.',
    accent: 'crimson',
  },
  {
    id: 'islam',
    title: 'Islam & Religion',
    subtitle: 'Faith, Heritage & Philosophy',
    description:
      'Deeply interested in Islamic history, teachings, and comparative religion to broaden perspective and understanding.',
    accent: 'cyan',
  },
  {
    id: 'politics',
    title: 'World Politics',
    subtitle: 'Geopolitics & Global Affairs',
    description:
      'Following international relations, diplomacy, and current events to connect historical roots with today’s world.',
    accent: 'crimson',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'web-dev',
    index: '01',
    title: 'Website Developer',
    summary:
      'Building fast, responsive dark-mode websites, personal portfolios, and interactive UI layouts deployed via GitHub and Vercel.',
    accent: 'cyan',
    highlights: [
      'Clean responsive layouts built with HTML5, CSS3, Tailwind & React',
      'Fast page load optimization with WebP assets and lazy rendering',
      'Interactive filters, modals, smooth scroll, and mobile-first UX',
      'Version control on GitHub and zero-config deployments on Vercel',
    ],
    tools: ['HTML5 / CSS3', 'JavaScript / React', 'Tailwind CSS', 'GitHub & Vercel'],
    focusNote: 'Focused on high-contrast, smooth, modern web experiences that load fast on every device.',
  },
  {
    id: 'youtube-editor',
    index: '02',
    title: 'YouTube & Video Editor',
    summary:
      'High-CTR YouTube thumbnails, sharp Instagram Reels pacing, cinematic color grading, and bold automotive visual compositions.',
    accent: 'crimson',
    highlights: [
      'Scroll-stopping YouTube gaming & car thumbnails with bold type',
      'Tight short-form Instagram Reels cuts synced with beat transitions',
      'AI-assisted supercar renders styled and refined inside Canva',
      'Signature crimson and electric cyan dark-mode color grading',
    ],
    tools: ['YouTube Studio', 'Canva', 'Reels Editing', 'Thumbnail Design'],
    focusNote: 'Turning raw gameplay clips and car shots into sharp, high-retention edits.',
  },
  {
    id: 'pc-building',
    index: '03',
    title: 'PC Building & Optimization',
    summary:
      'Custom desktop rigs, multi-OS configurations, storage tuning, and game file modding engineered for smooth gameplay.',
    accent: 'cyan',
    highlights: [
      'Custom rig assembly, airflow tuning, and hardware upgrades',
      'Multi-boot setups across Windows 11, 10, 7, Ubuntu, and Hackintosh',
      'Game file optimization, texture packs, and custom modpacks',
      'SSD + HDD storage tiering for fast boot times and huge libraries',
    ],
    tools: ['Windows 11 / 10 / 7', 'Ubuntu Linux', 'Hackintosh', 'Game Mods'],
    focusNote: 'Running on HASAANXP inside a custom RGB gaming casing with 16GB RAM and GTX 1060 6GB.',
  },
  {
    id: 'diy-tech',
    index: '04',
    title: 'DIY Tech & Hardware',
    summary:
      'Hands-on electronics exploration, component swaps, cooling tweaks, and practical hardware troubleshooting at the desk.',
    accent: 'crimson',
    highlights: [
      'Hands-on electronics disassembly, wiring checks, and upgrades',
      'Custom cooling airflow adjustments and cable organization',
      'Testing power delivery, peripherals, and dual-monitor ergonomics',
      'Practical troubleshooting across legacy and modern PC builds',
    ],
    tools: ['Electronics', 'Cooling Mods', 'Diagnostics', 'Hardware Tweaks'],
    focusNote: 'Always taking gear apart to understand how every component actually works.',
  },
];

export const DREAM_GARAGE: DreamCar[] = [
  {
    id: 'laferrari',
    name: 'LaFerrari',
    make: 'Ferrari',
    category: 'Hypercar',
    origin: 'Maranello, Italy',
    year: '2013–2018',
    engine: '6.3L V12 + HY-KERS Hybrid',
    power: '950 HP',
    topSpeed: '350+ km/h',
    zeroToHundred: '2.6 s',
    highlight:
      'Ferrari’s flagship hybrid V12 masterpiece pairing Formula 1 energy recovery with unmistakable sculpted aerodynamics.',
    image: carLaFerrari,
    accent: 'crimson',
    featured: true,
  },
  {
    id: 'ferrari-fxx',
    name: 'Ferrari FXX',
    make: 'Ferrari',
    category: 'Hypercar',
    origin: 'Maranello, Italy',
    year: '2005–2007',
    engine: '6.3L Naturally Aspirated V12',
    power: '789 HP',
    topSpeed: '345 km/h',
    zeroToHundred: '2.5 s',
    highlight:
      'Track-only Corse Clienti laboratory derived from the Enzo—raw V12 acoustics stripped back purely for circuit pace.',
    image: carFerrariFxx,
    silhouette: 'ferrari-track',
    accent: 'crimson',
  },
  {
    id: 'ferrari-enzo',
    name: 'Ferrari Enzo',
    make: 'Ferrari',
    category: 'Hypercar',
    origin: 'Maranello, Italy',
    year: '2002–2004',
    engine: '6.0L Naturally Aspirated V12',
    power: '651 HP',
    topSpeed: '355 km/h',
    zeroToHundred: '3.1 s',
    highlight:
      'Named after the founder himself, defined by its Formula 1-inspired nose cone, carbon-ceramic brakes, and timeless silhouette.',
    image: carFerrariEnzo,
    silhouette: 'ferrari-wedge',
    accent: 'crimson',
  },
  {
    id: 'lamborghini-sian',
    name: 'Sián FKP 37',
    make: 'Lamborghini',
    category: 'Hypercar',
    origin: 'Sant’Agata, Italy',
    year: '2019–2022',
    engine: '6.5L V12 + Supercapacitor',
    power: '808 HP',
    topSpeed: '350+ km/h',
    zeroToHundred: '2.8 s',
    highlight:
      'Lamborghini’s razor-edged wedge design electrified with a supercapacitor hybrid system and dramatic V12 theater.',
    image: carLamborghiniSian,
    accent: 'cyan',
    featured: true,
  },
  {
    id: 'lamborghini-huracan',
    name: 'Huracán',
    make: 'Lamborghini',
    category: 'Sports',
    origin: 'Sant’Agata, Italy',
    year: '2014–2024',
    engine: '5.2L Naturally Aspirated V10',
    power: '631 HP',
    topSpeed: '325 km/h',
    zeroToHundred: '2.9 s',
    highlight:
      'Screaming naturally aspirated V10 precision wrapped in crisp hexagonal lines built for mountain passes and track days.',
    image: carLamborghiniHuracan,
    silhouette: 'lambo-angular',
    accent: 'cyan',
  },
  {
    id: 'porsche-gt3-rs',
    name: '911 GT3 RS',
    make: 'Porsche',
    category: 'Sports',
    origin: 'Stuttgart, Germany',
    year: '2023–Present',
    engine: '4.0L High-Rev Flat-6',
    power: '518 HP',
    topSpeed: '296 km/h',
    zeroToHundred: '3.2 s',
    highlight:
      'Pure motorsport engineering for the road featuring DRS swan-neck rear wing aero and a 9,000 RPM naturally aspirated flat-six.',
    image: carPorscheGt3Rs,
    accent: 'cyan',
    featured: true,
  },
  {
    id: 'ford-mustang-gt',
    name: 'Mustang GT',
    make: 'Ford',
    category: 'Muscle',
    origin: 'Dearborn, USA',
    year: 'Modern Era',
    engine: '5.0L Coyote V8',
    power: '480 HP',
    topSpeed: '250 km/h',
    zeroToHundred: '4.3 s',
    highlight:
      'Iconic American fastback stance powered by a thunderous Coyote V8 that never goes out of style.',
    image: carFordMustangGt,
    silhouette: 'muscle-coupe',
    accent: 'crimson',
  },
  {
    id: 'chevrolet-corvette',
    name: 'Corvette',
    make: 'Chevrolet',
    category: 'Muscle',
    origin: 'Bowling Green, USA',
    year: 'C8 Generation',
    engine: '6.2L LT2 Mid-Mounted V8',
    power: '495 HP',
    topSpeed: '312 km/h',
    zeroToHundred: '2.9 s',
    highlight:
      'American performance transformed into a mid-engine exotic slayer with razor-sharp balance and unmistakable V8 punch.',
    image: carChevroletCorvette,
    silhouette: 'corvette-mid',
    accent: 'cyan',
  },
  {
    id: 'bmw-m-series',
    name: 'BMW M Series',
    make: 'BMW',
    category: 'Sports',
    origin: 'Munich, Germany',
    year: 'Curated Collection',
    engine: 'TwinPower Turbo Inline-6 / V8',
    power: '503–617 HP',
    topSpeed: '290–305 km/h',
    zeroToHundred: '3.4 s',
    highlight:
      'Curated selection of German precision coupes blending aggressive everyday presence with rear-biased M chassis dynamics.',
    image: carBmwMSeries,
    silhouette: 'bmw-coupe',
    accent: 'cyan',
  },
];

export const GAME_VAULT: GameTitle[] = [
  {
    id: 're2-remake',
    title: 'Resident Evil 2 Remake',
    series: 'Resident Evil Franchise',
    category: 'Horror',
    year: '2019',
    developer: 'Capcom',
    tagLine: 'Raccoon City survival horror perfected',
    note: 'Taut police station exploration, relentless footsteps, and atmospheric lighting that redefines modern horror remakes.',
    modStatus: 'Full Franchise Fan',
    accent: 'crimson',
    motif: 'crosshair',
  },
  {
    id: 're3-remake',
    title: 'Resident Evil 3 Remake',
    series: 'Resident Evil Franchise',
    category: 'Horror',
    year: '2020',
    developer: 'Capcom',
    tagLine: 'High-stakes escape through chaos',
    note: 'Faster-paced survival action balancing sharp dodge mechanics with Nemesis pursuits across neon-lit streets.',
    modStatus: 'Campaign Replay',
    accent: 'crimson',
    motif: 'diagonal',
  },
  {
    id: 're7-biohazard',
    title: 'Resident Evil 7 Biohazard',
    series: 'Resident Evil Franchise',
    category: 'Horror',
    year: '2017',
    developer: 'Capcom',
    tagLine: 'First-person claustrophobic terror',
    note: 'Grounded, intense return to survival horror roots—part of a full Resident Evil collection played from start to finish.',
    modStatus: 'Franchise Complete',
    accent: 'crimson',
    motif: 'rings',
  },
  {
    id: 'rdr2',
    title: 'Red Dead Redemption 2',
    series: 'Red Dead',
    category: 'Open World & Action',
    year: '2018',
    developer: 'Rockstar Games',
    tagLine: 'Unmatched living frontier storytelling',
    note: 'The benchmark for world detail, physics, lighting, and emotional character arcs across the fading American frontier.',
    modStatus: 'Story Masterpiece',
    accent: 'crimson',
    motif: 'horizon',
  },
  {
    id: 'rdr1',
    title: 'Red Dead Redemption',
    series: 'Red Dead',
    category: 'Open World & Action',
    year: '2010',
    developer: 'Rockstar Games',
    tagLine: 'Classic western redemption tale',
    note: 'Timeless desert atmosphere and iconic soundtrack that set the stage for John Marston’s legendary journey.',
    modStatus: 'Classic Replay',
    accent: 'crimson',
    motif: 'horizon',
  },
  {
    id: 'tlou-1-2',
    title: 'The Last of Us Part I & II',
    series: 'The Last of Us',
    category: 'Open World & Action',
    year: '2013–2020',
    developer: 'Naughty Dog',
    tagLine: 'Cinematic narrative survival drama',
    note: 'Raw emotional storytelling paired with grounded stealth combat, visceral sound design, and unforgettable environments.',
    modStatus: 'Both Parts Played',
    accent: 'cyan',
    motif: 'grid',
  },
  {
    id: 'gta-v-modded',
    title: 'GTA V (Modded)',
    series: 'Grand Theft Auto',
    category: 'Open World & Action',
    year: '2013',
    developer: 'Rockstar Games',
    tagLine: 'Custom cars, shaders & sandbox chaos',
    note: 'Heavily tuned with add-on supercars, visual enhancement mods, and performance tweaks for smooth high-speed cruising.',
    modStatus: 'Custom Modpack',
    accent: 'cyan',
    motif: 'apex',
  },
  {
    id: 'gta-san-andreas',
    title: 'GTA: San Andreas',
    series: 'Grand Theft Auto',
    category: 'Open World & Action',
    year: '2004',
    developer: 'Rockstar North',
    tagLine: 'Legendary open-world freedom',
    note: 'Three unforgettable cities, unmatched nostalgia, and endless modding replayability that still holds up today.',
    modStatus: 'All-Time Classic',
    accent: 'crimson',
    motif: 'grid',
  },
  {
    id: 'gta-vice-city',
    title: 'GTA: Vice City',
    series: 'Grand Theft Auto',
    category: 'Open World & Action',
    year: '2002',
    developer: 'Rockstar North',
    tagLine: 'Sun-drenched 1980s coastal energy',
    note: 'Pure retro style, iconic soundtrack, and brisk empire-building action in neon-soaked Vice City.',
    modStatus: 'Retro Favorite',
    accent: 'cyan',
    motif: 'diagonal',
  },
  {
    id: 'la-noire',
    title: 'L.A. Noire',
    series: 'Standalone',
    category: 'Open World & Action',
    year: '2011',
    developer: 'Team Bondi / Rockstar',
    tagLine: '1947 detective mystery & interrogations',
    note: 'Moody post-war Los Angeles streets, classic cars, and gripping facial-capture detective cases.',
    modStatus: 'Story Favorite',
    accent: 'crimson',
    motif: 'crosshair',
  },
  {
    id: 'dmc-4-5',
    title: 'Devil May Cry 4 & 5',
    series: 'Devil May Cry',
    category: 'Open World & Action',
    year: '2008–2019',
    developer: 'Capcom',
    tagLine: 'High-octane stylish combo action',
    note: 'Lightning-fast swordplay, dynamic battle music, and rewarding SS-rank combo chains with Dante, Nero, and Vergil.',
    modStatus: 'Action Essentials',
    accent: 'crimson',
    motif: 'diagonal',
  },
  {
    id: 'forza-horizon-4',
    title: 'Forza Horizon 4',
    series: 'Forza Horizon',
    category: 'Racing',
    year: '2018',
    developer: 'Playground Games',
    tagLine: 'Dynamic seasons across Britain',
    note: 'Seamless open-world automotive festival featuring crisp seasonal lighting, photography mode, and hundreds of tuned builds.',
    modStatus: 'Garage Builder',
    accent: 'cyan',
    motif: 'apex',
  },
  {
    id: 'forza-horizon-6',
    title: 'Forza Horizon 6',
    series: 'Forza Horizon',
    category: 'Racing',
    year: 'Upcoming Wishlist',
    developer: 'Playground Games',
    tagLine: 'Next-gen open-road dream entry',
    note: 'Most-anticipated Horizon festival entry on the racing radar for next-generation landscapes, audio, and hypercar physics.',
    modStatus: 'Top Wishlist',
    accent: 'cyan',
    motif: 'rings',
  },
  {
    id: 'assetto-corsa',
    title: 'Assetto Corsa (Free-Roam)',
    series: 'Simulation Racing',
    category: 'Racing',
    year: '2014',
    developer: 'Kunos Simulazioni',
    tagLine: 'Realistic physics & custom highways',
    note: 'Tuned with free-roam highway maps, traffic packs, weather mods, and custom supercars for late-night precision drives.',
    modStatus: 'Free-Roam Mods',
    accent: 'cyan',
    motif: 'horizon',
  },
];

export const PC_SPECS: SpecRow[] = [
  {
    label: 'Processor (CPU)',
    value: 'Intel Core i5-7400',
    detail: '4 Cores @ 3.00GHz · Kaby Lake architecture on Lenovo B250 platform',
  },
  {
    label: 'Graphics (GPU)',
    value: 'NVIDIA GeForce GTX 1060 6GB',
    detail: '6GB GDDR5 VRAM · Paired with Intel HD Graphics 630 for DisplayPort output',
  },
  {
    label: 'Memory (RAM)',
    value: '16GB RAM',
    detail: '16,384MB installed memory for smooth gaming, editing & multitasking',
  },
  {
    label: 'Storage Array',
    value: '512GB NVMe SSD + 500GB HDD',
    detail: 'Samsung MZVLB512 NVMe SSD (C: / D:) + Toshiba DT01ACA050 500GB HDD (H:)',
  },
  {
    label: 'Chassis & Cooling',
    value: 'Custom RGB Gaming Casing',
    detail: 'Illuminated RGB mid-tower build housing the HASAANXP setup (Lenovo 10MAS3SE00)',
  },
  {
    label: 'Display',
    value: 'Lenovo ThinkVision T24i-10',
    detail: '1920 × 1080 Full HD · 60Hz · Connected via DisplayPort',
  },
  {
    label: 'Operating System',
    value: 'Windows 11 Pro 64-bit',
    detail: 'DirectX 12 · Build 22631 · Realtek Audio & Wi-Fi / Gigabit Ethernet',
  },
];

export const OPERATING_SYSTEMS = [
  'Windows 11',
  'Windows 10',
  'Windows 7',
  'Ubuntu',
  'Hackintosh',
];
