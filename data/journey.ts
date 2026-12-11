export interface Milestone {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  takeaway: string;
  description: string;
  highlights: string[];
  visualKey: 'origins' | 'python' | 'wmc' | 'systems' | 'btech';
  badge?: {
    label: string;
    variant: 'default' | 'accent' | 'emerald' | 'amber';
  };
}

export const milestones: Milestone[] = [
  {
    id: 'whitehat-foundations',
    year: '2019 - 2021',
    title: 'Coding Foundations & WhiteHat Jr',
    subtitle: 'Algorithmic Logic, App Architecture, and Game Mechanics',
    takeaway: 'Entered programming through structured logic, UI design, and 20+ early JavaScript game mechanics projects.',
    description: 'Began programming journey in 2019 through structured foundational curriculum with WhiteHat Jr, completing modules in core algorithmic thinking, UI/UX interface design, and mobile application development. Verified by official certifications awarded in 2020.',
    highlights: [
      'Started programming in 2019 through WhiteHat Jr structured curriculum',
      'Certified Android & iOS App Developer credential (2020)',
      'Certified Game Developer & Logic Championship honors (2020)',
      'Built 20+ early JavaScript canvas and game mechanics projects (2020)',
    ],
    visualKey: 'origins',
    badge: { label: 'Origins', variant: 'default' },
  },
  {
    id: 'self-directed-exploration',
    year: '2021 - 2023',
    title: 'Self-Directed Python & Web Exploration',
    subtitle: 'Client-Side Tools, Automation, and Countdown Utility',
    takeaway: 'Transitioned from guided lessons to independent Python automation scripts and persistent browser utilities.',
    description: 'Progressed into self-directed development, building standalone Python scripts, desktop utilities, and early web projects while exploring local data management and client-side web mechanics.',
    highlights: [
      'Countdown utility (July 2022) with birthday dictionary and timestamp delta timing',
      'Self-directed Python automation scripts and desktop utilities',
      'Client-side HTML, CSS, and JavaScript DOM mechanics',
    ],
    visualKey: 'python',
    badge: { label: 'Exploration', variant: 'default' },
  },
  {
    id: 'wmc',
    year: '2023',
    title: 'World Memory Championship',
    subtitle: 'Bronze Medal (Top Amateur)',
    takeaway: 'Earned Bronze Medal at IAM WMC 2023 in Navi Mumbai, mastering spatial loci and pattern recall.',
    description: 'Competed at the IAM World Memory Championship in Navi Mumbai (November 2023) and earned a Bronze Medal (Top Amateur). The mental athletics discipline (spatial loci, memory palaces, and number mapping) reinforced structured pattern recognition and systematic recall.',
    highlights: [
      'World Memory Championship 2023 Bronze Medalist (Amateur Category)',
      'Mnemonic systems: spatial loci, memory palaces, and number mapping',
      'Applied systematic recall habits to debugging and codebase navigation',
    ],
    visualKey: 'wmc',
    badge: { label: 'Bronze Medal', variant: 'emerald' },
  },
  {
    id: 'production-systems',
    year: '2026',
    title: 'Systems & Modern Web Applications',
    subtitle: 'PWAs, Financial Pipelines, Desktop Software, and DSA',
    takeaway: 'Built full-stack web apps, offline-first PWAs, SEC EDGAR parsers, and desktop SQLite software.',
    description: 'Built independent software projects across mobile-first PWAs, financial data pipelines, desktop billing software with customer loyalty rewards, and algorithmic platforms.',
    highlights: [
      'Numora mobile-number PWA with pure TypeScript engine and 3D field',
      'Oweo offline-first expense PWA with IndexedDB and Firebase sync',
      'BilingSystem Python desktop billing app with SQLite and 18% GST math',
      'InsiderTracker SEC EDGAR XML parser with FastAPI and React',
      'StockScreener and BreakoutScanner WebSocket and 3D market tools',
    ],
    visualKey: 'systems',
    badge: { label: 'Systems', variant: 'amber' },
  },
  {
    id: 'btech-studies',
    year: '2026 - 2030',
    title: 'B.Tech in CSE (AI/ML)',
    subtitle: 'GL Bajaj ITM, Greater Noida',
    takeaway: 'Pursuing undergraduate CSE (AI/ML) while expanding DSA practice and seeking SWE internships.',
    description: 'Enrolled in the B.Tech Computer Science and Engineering program specializing in Artificial Intelligence and Machine Learning at GL Bajaj Institute of Technology & Management. Currently in first year with graduation anticipated in 2030.',
    highlights: [
      'First-year undergraduate (no semester examination results conducted yet)',
      'Deepening foundations in C, DSA (NeetCode), mathematics, and AI/ML',
      'Open to SWE & web internships (Noida, Greater Noida, Delhi NCR, Remote)',
    ],
    visualKey: 'btech',
    badge: { label: 'Current', variant: 'accent' },
  },
];
