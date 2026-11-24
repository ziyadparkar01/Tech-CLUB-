/**
 * Bstack Club Data Source
 * Bosscoder School of Technology
 */

export interface Vertical {
  id: 'B/Algo' | 'B/Uild' | 'B/Hack' | 'B/Dev';
  name: string;
  shortLabel: string;
  tagline: string;
  color: string;
  accentBg: string;
  cadence: string;
  description: string;
  whatYoullDo: string[];
  symbolType: 'algo' | 'unit' | 'hack' | 'dev';
  leadName: string;
}

export interface Project {
  id: string;
  title: string;
  vertical: 'B/Algo' | 'B/Uild' | 'B/Hack' | 'B/Dev';
  verticalColor: string;
  descriptionLines: [string, string, string, string];
  summary: string;
  metricHighlight: string;
  tags: string[];
  builtBy: string[];
  funFact: string;
  tiltAngle: number;
  badge: string;
  githubUrl: string;
  imageUrl?: string;
  learnedTakeaways: string[];
  previewGradient: string;
  illustrationSvg: 'rover' | 'code' | 'cloud' | 'trophy' | 'iot';
}

export interface ClubEvent {
  id: string;
  title: string;
  name?: string;
  vertical: 'B/Algo' | 'B/Uild' | 'B/Hack' | 'B/Dev' | 'All';
  verticalColor: string;
  dateStr: string;
  date?: string;
  targetIso: string;
  location: string;
  place?: string;
  note: string;
  description?: string;
  isHeroNextMission?: boolean;
  status: 'upcoming' | 'live' | 'completed';
  registrationUrl?: string;
  link?: string;
  missionNumber?: string;
  seatsInfo?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  avatarSeed: string;
  avatarColor: string;
  photoUrl?: string;
  role: string;
  isLead: boolean;
  verticals: ('B/Algo' | 'B/Uild' | 'B/Hack' | 'B/Dev')[];
  description: string;
  memberSince: string;
  whatIBuild: string;
  funFact: string;
  skills: { label: string; level: number }[];
  github: string;
  linkedin: string;
  email: string;
}

export const CLUB_META = {
  name: 'Bstack',
  fullName: 'Bstack',
  institution: 'Bosscoder School of Technology',
  heroSubtitle: 'Student-led engineering collective where campus builders code, solder, and ship real tech.',
  taglines: [
    'B/Algo · B/Uild · B/Hack · B/Dev',
    'Code · Hardware · Hackathons · Open Source',
    'Bosscoder School of Technology',
  ],
  stats: [
    { value: '140+', label: 'active club members', targetNum: 140 },
    { value: '12,480', label: 'commits shipped', targetNum: 12480 },
    { value: '42+', label: 'projects shipped', targetNum: 42 },
    { value: '28', label: 'campus events', targetNum: 28 },
  ],
  established: 'EST. 2024',
  socials: {
    github: 'https://github.com/b-stack',
    instagram: 'https://instagram.com/bstack_club',
    linkedin: 'https://linkedin.com/company/b-stack',
    email: 'crew@bstack.tech',
  },
};

export const VERTICALS: Record<Vertical['id'], Vertical> = {
  'B/Algo': {
    id: 'B/Algo',
    name: 'B/Algo',
    shortLabel: 'Algorithms',
    tagline: 'Competitive programming and algorithmic problem solving',
    color: '#8B5CF6',
    accentBg: 'rgba(139, 92, 246, 0.10)',
    cadence: 'Tuesdays · 6:00 PM · Lab 402',
    description: 'Master graph theory, dynamic programming, computational geometry, and high-speed contest engineering through weekly collegiate heats.',
    whatYoullDo: [
      'Solve graph theory, DP, and segment tree challenges under contest clocks',
      'Compete in ICPC regional qualifiers, inter-college heats, and live 1v1 duels',
      'Profile and optimize C++ and Rust hot loops down to microsecond execution',
    ],
    symbolType: 'algo',
    leadName: 'Aarav Sharma',
  },
  'B/Uild': {
    id: 'B/Uild',
    name: 'B/Uild',
    shortLabel: 'Robotics & Hardware',
    tagline: 'Autonomous robotics, embedded systems, and custom PCBs',
    color: '#12B96B',
    accentBg: 'rgba(25, 220, 132, 0.14)',
    cadence: 'Thursdays · 4:30 PM · Maker Garage',
    description: 'Bridge low-level firmware with physical engineering: custom circuit boards, CAD suspension mechanics, LiDAR telemetry, and autonomous campus rovers.',
    whatYoullDo: [
      'Design modular KiCAD PCBs, brushless motor controllers, and RF transceivers',
      'Assemble autonomous rovers with 2D LiDAR SLAM and computer vision navigation',
      'Build combat bots and IoT sensor meshes for national hardware showcases',
    ],
    symbolType: 'unit',
    leadName: 'Diya Nair',
  },
  'B/Hack': {
    id: 'B/Hack',
    name: 'B/Hack',
    shortLabel: 'Hackathons',
    tagline: 'Rapid 36-hour sprints, product prototyping, and team challenges',
    color: '#D633A8',
    accentBg: 'rgba(214, 51, 168, 0.10)',
    cadence: 'Fridays · 7:00 PM · Innovation Hub',
    description: 'Form cross-functional student squads to turn ambitious ideas into working, judge-ready software and hardware products in 36-hour sprints.',
    whatYoullDo: [
      'Run rapid ideation, architecture scoping, live demo rehearsals, and pitch critiques',
      'Travel together to national collegiate hackathons across campuses',
      'Ship polished MVPs with real student testers before Sunday demo judging',
    ],
    symbolType: 'hack',
    leadName: 'Rohan Verma',
  },
  'B/Dev': {
    id: 'B/Dev',
    name: 'B/Dev',
    shortLabel: 'Open Source & Web',
    tagline: 'Full-stack platforms, developer tooling, and open-source software',
    color: '#2563EB',
    accentBg: 'rgba(37, 99, 235, 0.10)',
    cadence: 'Wednesdays · 6:30 PM · Studio B',
    description: 'Architect fast web applications, campus infrastructure utilities, and upstream contributions to active open-source developer ecosystems.',
    whatYoullDo: [
      'Ship production TypeScript, React, Rust, and Go apps used across campus',
      'Contribute documented pull requests to major open-source repositories',
      'Maintain CI/CD pipelines, club portals, and student developer tools',
    ],
    symbolType: 'dev',
    leadName: 'Kabir Mehta',
  },
};

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'RoboStack Rover X6',
    vertical: 'B/Uild',
    verticalColor: '#12B96B',
    summary: 'Autonomous 6-wheeled terrain rover with dual ESP32 controllers, custom planetary gearboxes, and live 2D LiDAR hallway mapping.',
    metricHighlight: '2D LiDAR SLAM · 6WD Autonomous',
    descriptionLines: [
      'A 6-wheeled terrain rover engineered with dual ESP32 chips and customized planetary gearboxes.',
      'Constructed using laser-cut chassis plates, 3D printed ABS suspension arms, and differential steering kinematics.',
      'During testing on campus gravel, motor driver thermal throttling overheated; rebuilt with copper heat-sinks.',
      'Now autonomously maps campus hallways with 2D LiDAR and streams live telemetry to a browser dashboard.',
    ],
    tags: ['ESP32', 'ROS2', 'C++', 'FreeRTOS', '3D Print'],
    builtBy: ['Diya Nair', 'Vikram Joshi', 'Meera Menon'],
    funFact: 'Survived an accidental 1.2-meter drop off the engineering stairs with zero frame fractures.',
    tiltAngle: -2.5,
    badge: 'Hardware Prototype',
    githubUrl: 'https://github.com/b-stack/robostack-rover',
    imageUrl: '/images/project-rover.jpg',
    learnedTakeaways: [
      'Brushless ESC firmware calibration requires precise deadband curves',
      'LiDAR SLAM accuracy doubles when fused with wheel encoder odometry',
      'Always wire an accessible hardware emergency kill-switch on the upper deck',
    ],
    previewGradient: 'from-[#12B96B] to-[#0D0E12]',
    illustrationSvg: 'rover',
  },
  {
    id: 'proj-2',
    title: 'HackGrid Live',
    vertical: 'B/Hack',
    verticalColor: '#D633A8',
    summary: '36-hour hackathon operations platform handling team matching, live mentor queues, booth check-ins, and round-robin judging.',
    metricHighlight: '600+ Hackers · 42 Concurrent Judges',
    descriptionLines: [
      'An all-in-one 36-hour hackathon management cockpit handling team matching, mentor queues, and judging.',
      'Features a real-time matrix display of all hacker booths with live status flags and alert webhooks.',
      'At 3 AM during a 600-person hackathon, the connection pool starved under simultaneous check-ins.',
      'Hot-patched with optimistic UI caches and supported 42 judges grading 88 projects simultaneously.',
    ],
    tags: ['React', 'PostgreSQL', 'Node.js', 'WebSockets'],
    builtBy: ['Rohan Verma', 'Ananya Iyer'],
    funFact: 'Powered 4 inter-collegiate hackathons and dispatched 3,400 midnight pizza alerts.',
    tiltAngle: 3.2,
    badge: 'Hackathon Platform',
    githubUrl: 'https://github.com/b-stack/hackgrid-live',
    imageUrl: '/images/project-hackathon.jpg',
    learnedTakeaways: [
      'Judging queues need deterministic round-robin assignment to avoid judge fatigue',
      'Optimistic mutations keep check-in flows snappy on congested venue Wi-Fi',
      'Always keep offline fallback exports ready for venue network hiccups',
    ],
    previewGradient: 'from-[#D633A8] to-[#0D0E12]',
    illustrationSvg: 'trophy',
  },
  {
    id: 'proj-3',
    title: 'AlgoDuel Arena',
    vertical: 'B/Algo',
    verticalColor: '#8B5CF6',
    summary: 'Multiplayer 1v1 coding battleground running isolated Docker sandboxes to benchmark student algorithm solutions in real time.',
    metricHighlight: '500+ Live Duels · Sub-15ms Sync',
    descriptionLines: [
      'A multiplayer 1v1 terminal and web battleground where coders duel to solve randomized algorithmic problems.',
      'Powered by an isolated Docker sandbox runner measuring memory allocations and microsecond CPU ticks.',
      'Resolved race conditions when both players submitted simultaneous patches over WebSocket sync.',
      'Handles over 500 concurrent matches with millisecond leaderboard updates and interactive visual test cases.',
    ],
    tags: ['Go', 'TypeScript', 'Docker', 'WebSockets', 'Redis'],
    builtBy: ['Aarav Sharma', 'Pranav Rao'],
    funFact: 'Our fastest finalist solved a hard dynamic programming knapsack variation in 43 seconds flat.',
    tiltAngle: 2.8,
    badge: 'Competitive Engine',
    githubUrl: 'https://github.com/b-stack/algoduel-arena',
    learnedTakeaways: [
      'Securing untrusted code submissions requires strict cgroups v2 resource quotas',
      'Incremental diff payloads reduced WebSocket bandwidth overhead by 84%',
      'Predictive input buffering keeps timed duels responsive on dorm Wi-Fi',
    ],
    previewGradient: 'from-[#8B5CF6] to-[#0D0E12]',
    illustrationSvg: 'code',
  },
  {
    id: 'proj-4',
    title: 'OmniSync OSS',
    vertical: 'B/Dev',
    verticalColor: '#2563EB',
    summary: 'Zero-config peer-to-peer file sync daemon built in Rust for local campus networks with mDNS discovery and ChaCha20 encryption.',
    metricHighlight: '90 MB/s LAN Sync · 800+ GitHub Stars',
    descriptionLines: [
      'A zero-config peer-to-peer file synchronization daemon built specifically for local campus networks.',
      'Written in Rust with WebRTC data channels, multicast DNS discovery, and end-to-end ChaCha20 encryption.',
      'Cross-subnet UDP broadcast packets were blocked by campus switches; added automatic STUN hole punching.',
      'Maintains 90 MB/s sustained local transfers with zero cloud storage required.',
    ],
    tags: ['Rust', 'WebRTC', 'Tauri', 'mDNS', 'Cryptography'],
    builtBy: ['Kabir Mehta', 'Sneha Kulkarni', 'Ishaan Bose'],
    funFact: 'Shared over 14 TB of lecture decks, datasets, and Linux ISOs across dorms in its first week.',
    tiltAngle: -1.8,
    badge: 'Open Source',
    githubUrl: 'https://github.com/b-stack/omnisync-oss',
    learnedTakeaways: [
      'Zero-copy buffer slicing in Rust cuts laptop CPU draw during large transfers',
      'mDNS discovery requires packet rate limiting to avoid noisy subnet broadcasts',
      'Shipping desktop UI with Tauri halved idle RAM usage compared to Electron',
    ],
    previewGradient: 'from-[#2563EB] to-[#0D0E12]',
    illustrationSvg: 'cloud',
  },
  {
    id: 'proj-5',
    title: 'EcoSense IoT Mesh',
    vertical: 'B/Uild',
    verticalColor: '#12B96B',
    summary: 'Solar-powered environmental sensor mesh tracking classroom air quality, temperature, and ambient noise across campus.',
    metricHighlight: '24 Solar Nodes · Sub-GHz Mesh',
    descriptionLines: [
      'A solar-powered environmental sensor mesh monitoring classroom air quality and ambient acoustics.',
      'Built with ultra-low-power Nordic nRF52 BLE beacons relaying telemetry over a Zigbee sub-GHz mesh.',
      'Monsoon water ingress shorted three rooftop nodes; redesigned with IP67 silicone gasket enclosures.',
      'Streams live room conditions to a campus facility dashboard with automated ventilation alerts.',
    ],
    tags: ['nRF52', 'Zigbee', 'Solar Power', 'Sensors', 'TypeScript'],
    builtBy: ['Diya Nair', 'Arjun Deshmukh'],
    funFact: 'Detected an unventilated chemistry lab CO2 spike 14 minutes before the building alarm triggered.',
    tiltAngle: -2.0,
    badge: 'Smart Campus IoT',
    githubUrl: 'https://github.com/b-stack/ecosense-iot',
    learnedTakeaways: [
      'Solar harvesting requires adaptive deep-sleep intervals during cloudy weeks',
      'Outdoor weatherproof enclosure tolerances matter as much as circuit routing',
      'Air quality sensors need periodic baseline auto-zeroing to counter drift',
    ],
    previewGradient: 'from-[#12B96B] to-[#0D0E12]',
    illustrationSvg: 'iot',
  },
];

export const EVENTS: ClubEvent[] = [
  {
    id: 'evt-hero',
    title: 'B/Hack Winter Sprint: 36-Hour Campus Hackathon',
    vertical: 'B/Hack',
    verticalColor: '#D633A8',
    dateStr: 'December 12–14, 2026',
    targetIso: '2026-12-12T09:00:00',
    location: 'Bosscoder Tech Hall & Innovation Hub',
    note: 'Form squads of 2–4 builders to prototype, test, and pitch working hardware or software products in 36 hours. Mentors, lab kits, and midnight fuel included.',
    isHeroNextMission: true,
    status: 'upcoming',
    registrationUrl: '#join',
    missionNumber: 'Sprint 042',
    seatsInfo: '38 of 120 builder seats open',
  },
  {
    id: 'evt-2',
    title: 'B/Algo: Graph Traversal & Dynamic Programming Heats',
    vertical: 'B/Algo',
    verticalColor: '#8B5CF6',
    dateStr: 'December 19, 2026 · 6:00 PM',
    targetIso: '2026-12-19T18:00:00',
    location: 'Lab 402, Bosscoder School of Technology',
    note: 'Timed collegiate heats covering shortest-path variants, DAG DP optimizations, and live editorial walkthroughs.',
    status: 'upcoming',
    seatsInfo: 'Open to all batches',
  },
  {
    id: 'evt-3',
    title: 'B/Uild: Quadcopter PCB & ESC Soldering Bootcamp',
    vertical: 'B/Uild',
    verticalColor: '#12B96B',
    dateStr: 'January 09, 2027 · 2:00 PM',
    targetIso: '2027-01-09T14:00:00',
    location: 'Maker Garage & Robotics Lab',
    note: 'Hands-on surface-mount soldering, flight controller flashing, and PID thrust bench calibration.',
    status: 'upcoming',
    seatsInfo: '24 hardware kits available',
  },
  {
    id: 'evt-4',
    title: 'B/Dev: Full-Stack Rust & WebAssembly Workshop',
    vertical: 'B/Dev',
    verticalColor: '#2563EB',
    dateStr: 'January 16, 2027 · 5:00 PM',
    targetIso: '2027-01-16T17:00:00',
    location: 'Auditorium B & Campus Stream',
    note: 'Compile native Rust compute routines into WebAssembly modules and wire them into React web apps.',
    status: 'upcoming',
    seatsInfo: 'Bring your laptop',
  },
  {
    id: 'evt-past-1',
    title: 'Freshmen Hardware & Algorithms Kickoff',
    vertical: 'All',
    verticalColor: '#12B96B',
    dateStr: 'September 10, 2026',
    targetIso: '2026-09-10T10:00:00',
    location: 'Main Amphitheater',
    note: 'Welcomed 200+ incoming students with live rover demos, soldering stations, and lightning coding puzzles.',
    status: 'completed',
    missionNumber: 'Session 038',
  },
  {
    id: 'evt-past-2',
    title: 'B/Hack Inter-College Invitational',
    vertical: 'B/Hack',
    verticalColor: '#D633A8',
    dateStr: 'October 02, 2026',
    targetIso: '2026-10-02T09:00:00',
    location: 'Bosscoder Tech Hall',
    note: '40 student teams, 12 industry judges, and 3 championship trophies awarded for campus productivity tools.',
    status: 'completed',
    missionNumber: 'Sprint 039',
  },
  {
    id: 'evt-past-3',
    title: 'Global Open Source Hacktober Push',
    vertical: 'B/Dev',
    verticalColor: '#2563EB',
    dateStr: 'October 18, 2026',
    targetIso: '2026-10-18T16:00:00',
    location: 'Studio B & GitHub Org',
    note: 'Merged 112 upstream pull requests across 18 public open-source repositories in a single weekend.',
    status: 'completed',
    missionNumber: 'Sprint 040',
  },
  {
    id: 'evt-past-4',
    title: 'BattleBots Campus Arena Showcase',
    vertical: 'B/Uild',
    verticalColor: '#12B96B',
    dateStr: 'November 08, 2026',
    targetIso: '2026-11-08T15:00:00',
    location: 'Campus Robotics Cage',
    note: '8 custom-built 3kg combat robots competed in our reinforced polycarbonate test arena.',
    status: 'completed',
    missionNumber: 'Showcase 041',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'mem-1',
    name: 'Aarav Sharma',
    avatarSeed: 'AS',
    avatarColor: '#8B5CF6',
    photoUrl: '/images/avatar-1.jpg',
    role: 'B/Algo Lead · Systems Builder',
    isLead: true,
    verticals: ['B/Algo', 'B/Dev'],
    description: 'Graph algorithm specialist and compiler hobbyist focused on shaving milliseconds off contest runtimes.',
    memberSince: '2024',
    whatIBuild: 'Competitive code sandboxes, AST parsers, and real-time contest matching engines.',
    funFact: 'Prefers writing custom stdout ASCII visualizers over opening a traditional GUI debugger.',
    skills: [
      { label: 'Competitive Programming', level: 96 },
      { label: 'Data Structures & Graphs', level: 94 },
      { label: 'C++ & Rust', level: 89 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'aarav@bstack.tech',
  },
  {
    id: 'mem-2',
    name: 'Diya Nair',
    avatarSeed: 'DN',
    avatarColor: '#12B96B',
    photoUrl: '/images/avatar-2.jpg',
    role: 'B/Uild Lead · Robotics Architect',
    isLead: true,
    verticals: ['B/Uild', 'B/Hack'],
    description: 'Hardware engineer who believes every software problem gets more interesting with brushless motors and sensors.',
    memberSince: '2024',
    whatIBuild: 'LiDAR rovers, custom ESC boards, and autonomous obstacle-avoidance firmware.',
    funFact: 'Carries a pocket multimeter and two spare ESP32 boards in her everyday backpack.',
    skills: [
      { label: 'Embedded C & FreeRTOS', level: 95 },
      { label: 'KiCAD & PCB Design', level: 92 },
      { label: 'Robotics Kinematics', level: 90 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'diya@bstack.tech',
  },
  {
    id: 'mem-3',
    name: 'Rohan Verma',
    avatarSeed: 'RV',
    avatarColor: '#D633A8',
    photoUrl: '/images/avatar-3.jpg',
    role: 'B/Hack Lead · Product Builder',
    isLead: true,
    verticals: ['B/Hack', 'B/Dev'],
    description: 'Serial hackathon captain turning messy weekend sketches into working, judge-ready student demos.',
    memberSince: '2024',
    whatIBuild: 'Full-stack sprint prototypes, judging platforms, and developer APIs.',
    funFact: 'Won 5 national hackathons across 3 cities in a single academic semester.',
    skills: [
      { label: 'Rapid Prototyping', level: 98 },
      { label: 'Full-Stack Architecture', level: 92 },
      { label: 'Demo Pitching', level: 95 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'rohan@bstack.tech',
  },
  {
    id: 'mem-4',
    name: 'Kabir Mehta',
    avatarSeed: 'KM',
    avatarColor: '#2563EB',
    role: 'B/Dev Lead · OSS Maintainer',
    isLead: true,
    verticals: ['B/Dev', 'B/Algo'],
    description: 'Open-source maintainer crafting fast web tooling, peer-to-peer daemons, and clean TypeScript packages.',
    memberSince: '2024',
    whatIBuild: 'Distributed LAN sync tools, student web portals, and open-source CLIs.',
    funFact: 'Maintained a 400-day GitHub commit streak while co-maintaining 8 public repos.',
    skills: [
      { label: 'TypeScript & React', level: 95 },
      { label: 'Rust & Networking', level: 91 },
      { label: 'Cloud & Docker', level: 88 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'kabir@bstack.tech',
  },
  {
    id: 'mem-5',
    name: 'Ananya Iyer',
    avatarSeed: 'AI',
    avatarColor: '#D633A8',
    role: 'Design Systems & Frontend Engineer',
    isLead: false,
    verticals: ['B/Dev', 'B/Hack'],
    description: 'Crafts crisp interactive interfaces, motion choreography, and accessible component libraries for Bstack.',
    memberSince: '2025',
    whatIBuild: 'Design systems, hackathon live dashboards, and interactive data visualizers.',
    funFact: 'Will gladly spend an hour tuning a spring curve until a modal feels effortless.',
    skills: [
      { label: 'UI Engineering & CSS', level: 95 },
      { label: 'React & TypeScript', level: 92 },
      { label: 'Interaction Design', level: 93 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'ananya@bstack.tech',
  },
  {
    id: 'mem-6',
    name: 'Vikram Joshi',
    avatarSeed: 'VJ',
    avatarColor: '#12B96B',
    role: 'Mechanical CAD & Firmware Builder',
    isLead: false,
    verticals: ['B/Uild'],
    description: 'Focuses on 3D-printed drivetrain tolerances, structural FEA, and ruggedized sensor enclosures.',
    memberSince: '2025',
    whatIBuild: 'Planetary rover gearboxes, robotic grippers, and IP67 field housings.',
    funFact: 'Can diagnose a misaligned 3D printer belt purely from stepper motor pitch.',
    skills: [
      { label: '3D CAD & Mechanics', level: 93 },
      { label: 'Firmware Debugging', level: 88 },
      { label: 'PCB Soldering', level: 90 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'vikram@bstack.tech',
  },
  {
    id: 'mem-7',
    name: 'Pranav Rao',
    avatarSeed: 'PR',
    avatarColor: '#8B5CF6',
    role: 'Competitive Programmer & Math Mind',
    isLead: false,
    verticals: ['B/Algo', 'B/Hack'],
    description: 'Turns combinatorics and number theory proofs into clean, battle-tested C++ templates.',
    memberSince: '2025',
    whatIBuild: 'Contest problem generators, math libraries, and game-tree AI solvers.',
    funFact: 'Solved the first 100 Project Euler challenges before finishing freshman calculus.',
    skills: [
      { label: 'Number Theory & DP', level: 94 },
      { label: 'C++20', level: 92 },
      { label: 'Benchmarking', level: 87 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'pranav@bstack.tech',
  },
  {
    id: 'mem-8',
    name: 'Sneha Kulkarni',
    avatarSeed: 'SK',
    avatarColor: '#2563EB',
    role: 'Security & Cloud Infrastructure',
    isLead: false,
    verticals: ['B/Dev', 'B/Algo'],
    description: 'Hardens club deployment pipelines, runs campus CTF nights, and builds automated test runners.',
    memberSince: '2025',
    whatIBuild: 'Sandboxed code runners, CI/CD pipelines, and CTF exploitation labs.',
    funFact: 'Responsibly disclosed an open campus telemetry port during her second week on campus.',
    skills: [
      { label: 'Linux & Containers', level: 92 },
      { label: 'Go & Python', level: 89 },
      { label: 'Network Security', level: 88 },
    ],
    github: 'https://github.com/b-stack',
    linkedin: 'https://linkedin.com',
    email: 'sneha@bstack.tech',
  },
];
