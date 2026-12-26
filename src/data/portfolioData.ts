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
  image?: string;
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
  subtitle: 'Gamer. Car Enthusiast. Tech Explorer.',
  instagramHandle: '@hasaanraja_14',
  instagramUrl: 'https://www.instagram.com/hasaanraja_14/',
  roles: [
    'Class 9 Student',
    'Hardcore Gamer',
    'Supercar Enthusiast',
    'Tech & PC Builder',
  ],
  bio: 'A passionate Class 9 student driven by high-speed supercars, immersive survival horror and open-world gaming, PC hardware upgrading, digital graphics editing for YouTube thumbnails and Instagram Reels, and hands-on DIY electronics tinkering.',
  heroImage: '/src/assets/images/hero_garage_banner_1798271691934.jpg',
  muscleShowcaseImage: '/src/assets/images/car_mustang_muscle_1798271693707.jpg',
  workstationImage: '/src/assets/images/workstation_gaming_rig_1798271693522.jpg',
};

export const SKILLS: SkillItem[] = [
  {
    id: 'pc-building',
    index: '01',
    title: 'PC Building & Optimization',
    summary:
      'Custom desktop assembly, multi-OS configuration, performance tuning, and game file modding built for stable high-frame play.',
    accent: 'cyan',
    highlights: [
      'Custom rig building, cable management, and thermal tuning',
      'Multi-boot OS setups across Windows 11, 10, 7, Ubuntu, and Hackintosh',
      'Game file optimization, texture packs, and custom mod installations',
      'SSD/HDD storage tiering and BIOS memory/power profiling',
    ],
    tools: ['Windows 11 / 10 / 7', 'Ubuntu Linux', 'Hackintosh', 'Mod Loaders'],
    focusNote: 'Built inside a custom Alienware Aurora R4 shell with dual-monitor workflow.',
  },
  {
    id: 'graphics-editing',
    index: '02',
    title: 'Graphics & Video Editing',
    summary:
      'High-impact visual design crafted for scroll-stopping YouTube thumbnails, vertical Instagram Reels, and stylized automotive renders.',
    accent: 'crimson',
    highlights: [
      'Click-worthy YouTube gaming thumbnails with dramatic contrast',
      'Short-form Instagram Reels pacing, typography, and transitions',
      'AI-assisted supercar concept renders composed and graded in Canva',
      'Dark-mode color grading built around crimson and cyan highlights',
    ],
    tools: ['Canva', 'AI Renders', 'Thumbnail Design', 'Reels Editing'],
    focusNote: 'Always experimenting with lighting contrast and bold automotive typography.',
  },
  {
    id: 'diy-tech',
    index: '03',
    title: 'DIY Tech & Hardware Tinkering',
    summary:
      'Hands-on electronics exploration, component swaps, custom lighting adjustments, and practical troubleshooting at the workbench.',
    accent: 'cyan',
    highlights: [
      'Hands-on electronics disassembly, diagnostics, and repairs',
      'Hardware customization for cooling airflow and desk acoustics',
      'Testing cables, power delivery, and peripheral configurations',
      'Practical problem-solving across older and modern PC platforms',
    ],
    tools: ['Electronics', 'Hardware Mods', 'Cooling Tweaks', 'Diagnostics'],
    focusNote: 'Curiosity-first approach to learning how every circuit and fan header works.',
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
    image: '/src/assets/images/car_laferrari_1798271690392.jpg',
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
    image: '/src/assets/images/car_lamborghini_sian_1798271692913.jpg',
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
    image: '/src/assets/images/car_porsche_gt3rs_1798271692265.jpg',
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
    value: 'Intel Core i7-4790K',
    detail: '4 Cores / 8 Threads · Unlocked Devil’s Canyon architecture',
  },
  {
    label: 'Graphics (GPU)',
    value: 'NVIDIA GeForce GTX 1070',
    detail: '8GB GDDR5 VRAM · Tuned for smooth 1080p high-frame gaming & rendering',
  },
  {
    label: 'Storage Array',
    value: '512GB SSD + Dual 500GB HDD',
    detail: '1.5TB total capacity balancing fast OS boot with large game libraries',
  },
  {
    label: 'Power Supply',
    value: '500W Corsair PSU',
    detail: 'Reliable regulated power delivery for stable GPU & CPU loads',
  },
  {
    label: 'Chassis',
    value: 'Dell Alienware Aurora R4',
    detail: 'Iconic sculpted full-tower chassis customized for airflow & presence',
  },
  {
    label: 'Display Setup',
    value: 'Dual-Monitor Workstation',
    detail: 'Extended workspace optimized for multitasking, editing & gaming',
  },
];

export const OPERATING_SYSTEMS = [
  'Windows 11',
  'Windows 10',
  'Windows 7',
  'Ubuntu',
  'Hackintosh',
];
