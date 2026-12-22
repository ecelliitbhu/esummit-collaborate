export interface ExperienceItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  metrics: { value: string; label: string }[];
  highlights: string;
  photoKey: 'mdp' | 'junction' | 'vcscout' | 'expo' | 'cruise' | 'keynote' | 'fireside' | 'panel';
}

export interface CompetitionItem {
  id: string;
  name: string;
  category: 'Pitch & Capital' | 'Strategy & Law' | 'Design & Product' | 'Campus Flagships';
  tagline: string;
  description: string;
}

export interface EventHighlight {
  value: string;
  label: string;
  detail: string;
}

export const EVENT_HIGHLIGHTS: EventHighlight[] = [
  {
    value: '12',
    label: 'Events & Competitions',
    detail: 'Flagship startup, strategy, product, and campus challenges',
  },
  {
    value: '7,500+',
    label: 'Registrations',
    detail: 'Pan-India students, founders, and builders competing',
  },
  {
    value: '400+',
    label: 'Institutions Reached',
    detail: 'Universities and colleges participating nationwide',
  },
  {
    value: '3',
    label: 'Competition Tracks',
    detail: 'Startup Events, Strategy Events & Fun Events',
  },
];

export const SUMMIT_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'million-dollar-pitch',
    title: 'Million Dollar Pitch',
    category: 'Flagship Fundraising Demo Day',
    summary:
      'High-stakes 3-round fundraising platform culminating in a live Demo Day before top-tier institutional investors.',
    metrics: [
      { value: '200+', label: 'Registrations' },
      { value: '10', label: 'Finalists & Investors' },
      { value: '₹50L', label: 'Secured (Suncharge Motors)' },
      { value: '40%', label: 'Advanced Funding Talks' },
    ],
    highlights: 'Featured Shark Tank India-backed ventures including MYBYK and Booz Mobility.',
    photoKey: 'mdp',
  },
  {
    id: 'startup-junction',
    title: 'Startup Junction',
    category: 'Multi-City Pre-Event Pitching',
    summary:
      'Curated pitching initiative hosted across Bengaluru, Delhi, and Mumbai (with Ahmedabad in the prior edition), connecting screened founders directly with VCs.',
    metrics: [
      { value: '120+', label: 'Startups (4 Editions)' },
      { value: '35', label: 'Screened Ventures' },
      { value: '21', label: 'Institutional Investors' },
      { value: '₹10L', label: 'Early Funding Facilitated' },
    ],
    highlights: 'Investor participation from RaiseMoney Ventures, Trifecta Capital, IvyCap Ventures, and Warmup Ventures.',
    photoKey: 'junction',
  },
  {
    id: 'vc-scout',
    title: 'Venture Capital Scout',
    category: 'Institutional VC Training',
    summary:
      'Two-week practical program covering fund mechanics, deal sourcing, and investment evaluation with active VC operators.',
    metrics: [
      { value: '1,000+', label: 'Participants (First 2 Seasons)' },
      { value: '500+', label: 'Highlighted Season' },
      { value: '800', label: 'Dec 5 Launch Registrants' },
    ],
    highlights: 'Delivered in collaboration with Break Into VC, 247VC, Campus Fund, and RaiseMoney Ventures.',
    photoKey: 'vcscout',
  },
  {
    id: 'startup-showcase',
    title: 'Startup Showcase (Expo)',
    category: 'Rajputana Ground Exhibition',
    summary:
      'Vibrant physical exhibition bringing student ventures, faculty-led deep-tech, and national startups directly to campus footfall and investors.',
    metrics: [
      { value: '100+', label: 'Stalls (4 Years)' },
      { value: '30+', label: 'Startups (Latest Edition)' },
    ],
    highlights: 'Hosted at Rajputana Ground for live product demos, automotive showcases, and market validation.',
    photoKey: 'expo',
  },
  {
    id: 'cruise-networking-dinner',
    title: 'Cruise Networking Dinner',
    category: 'Executive Ganges Conclave',
    summary:
      'Exclusive evening networking session aboard a cruise on the Ganges, uniting corporate sponsors, institutional investors, keynote speakers, and founders.',
    metrics: [{ value: 'Flagship', label: 'Title & Co-Title Boat Association' }],
    highlights: 'Intimate, distraction-free setting for senior relationship building and deal conversations.',
    photoKey: 'cruise',
  },
  {
    id: 'keynote-talks',
    title: 'Keynote Talks',
    category: 'Mainstage Addresses',
    summary:
      'Inspiring auditorium sessions by unicorn founders, global executives, and category creators addressing thousands of aspiring builders.',
    metrics: [
      { value: '2,500+', label: "E-Summit '26 Attendance" },
      { value: '1,500+', label: "E-Summit '25 Attendance" },
    ],
    highlights: 'Past speakers include Jay Chaudhry (Zscaler), Aman Gupta (boAt), Ashneer Grover, and Ankur Warikoo.',
    photoKey: 'keynote',
  },
  {
    id: 'fireside-chats',
    title: 'Fireside Chats',
    category: 'Unfiltered Founder Dialogues',
    summary:
      'Candid conversations on unit economics, distribution, fundraising discipline, and navigating failure, such as Chai with Titan and Campus Fund sessions.',
    metrics: [{ value: '1-on-1', label: 'Operator & VC Formats' }],
    highlights: 'Grounded, execution-focused dialogues bridging student ambition with real-world scaling realities.',
    photoKey: 'fireside',
  },
  {
    id: 'panel-discussions',
    title: 'Panel Discussions',
    category: 'Industry & Shark Tank Forums',
    summary:
      'Multi-perspective forums featuring Shark Tank India founders, institutional VCs, and technology leaders dissecting traction and profitability.',
    metrics: [{ value: '5+', label: 'Shark Tank Founders Hosted' }],
    highlights: 'Past panelists from MYBYK, Bacca Bucci, Booz Mobility, ZORKO, and ISAK Fragrances.',
    photoKey: 'panel',
  },
];

export const COMPETITIONS_DIRECTORY: CompetitionItem[] = [
  {
    id: 'design-rush',
    name: 'Design Rush',
    category: 'Design & Product',
    tagline: 'UI/UX Product Architecture Challenge',
    description:
      'Teams tackle real-world startup design briefs, crafting wireframes, interactive prototypes, and user-centric digital experiences.',
  },
  {
    id: 'casex',
    name: 'CaseX',
    category: 'Strategy & Law',
    tagline: 'Flagship Startup Case Study Competition',
    description:
      'Dynamic strategic case competition challenging teams to diagnose growth bottlenecks and deliver actionable market strategies.',
  },
  {
    id: 'verdict-arena',
    name: 'Verdict Arena',
    category: 'Strategy & Law',
    tagline: 'Startup Legality & Regulatory Strategy',
    description:
      'Participants act as founders navigating global regulations, blending corporate law, IP awareness, and persuasive reasoning.',
  },
  {
    id: 'fusion-forge',
    name: 'Fusion Forge',
    category: 'Design & Product',
    tagline: 'Hybrid Product Conceptualization',
    description:
      'Tests creativity, decisiveness, and pitching as teams conceptualize unique hybrid products and defend concise plans live.',
  },
  {
    id: 'shipwreck',
    name: 'Shipwreck',
    category: 'Campus Flagships',
    tagline: 'High-Velocity Persuasion Battle',
    description:
      'Five contestants role-play as CEOs and founders, arguing their venture’s survival before the Captain through wit and strategy.',
  },
  {
    id: 'tesseract',
    name: 'Tesseract',
    category: 'Campus Flagships',
    tagline: 'Campus-Wide Entrepreneurial Treasure Hunt',
    description:
      'Interactive adventure across IIT (BHU) combining entrepreneurial clues, problem-solving sprints, and team strategy.',
  },
  {
    id: 'venture-verse',
    name: 'Venture Verse',
    category: 'Pitch & Capital',
    tagline: 'Venture Capital Investment Simulation',
    description:
      'Puts participants in the shoes of a VC associate, analysing startups, assessing unit economics, and defending investment memos.',
  },
  {
    id: 'founders-gambit',
    name: "Founder's Gambit",
    category: 'Pitch & Capital',
    tagline: 'Entrepreneurial Strategy & Quiz Arena',
    description:
      'Fast-paced quiz and decision challenge testing startup ecosystem literacy, market history, and strategic instincts.',
  },
];
