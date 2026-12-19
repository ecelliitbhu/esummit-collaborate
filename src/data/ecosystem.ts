export interface EcosystemSegment {
  id: 'students' | 'startups' | 'alumni' | 'corporates';
  title: string;
  tagline: string;
  summary: string;
  pillars: {
    heading: string;
    items: string[];
  }[];
}

export interface IncubatorCentre {
  name: string;
  shortName: string;
  role: string;
  description: string;
}

export const ECOSYSTEM_HIGHLIGHTS = [
  { value: '1', label: 'Governing Central Body', detail: 'Centre for Innovation, Incubation & Entrepreneurship (CIIE)' },
  { value: '6', label: 'Incubators', detail: 'Institutional & partner incubation centres at IIT (BHU)' },
  { value: '750+', label: 'Alum Startups', detail: 'Alumni-founded ventures & category leaders globally' },
  { value: '20+', label: 'Active Student Startups', detail: 'Supported directly on campus by E-Cell' },
] as const;

export const ECOSYSTEM_SEGMENTS: EcosystemSegment[] = [
  {
    id: 'students',
    title: 'Students',
    tagline: 'Cultivating founder-first engineering & product talent',
    summary:
      'Equipping IIT (BHU) and pan-India students with hands-on venture building, product design, and institutional venture capital training.',
    pillars: [
      {
        heading: 'Activities & Learning',
        items: ["Founder's Speak", 'AMAs & Talks', 'Workshops & Masterclasses', 'Fireside Chats', 'Startup Bootcamps'],
      },
      {
        heading: 'Competitions',
        items: ['CaseX', 'DesignRush', 'Venture Verse', 'Hackathons', 'Techstars Startup Weekend', 'Million Dollar Pitch'],
      },
      {
        heading: 'Core Initiatives',
        items: ['E-Cell Mentorship Program', 'E-Community', 'Startup Helpbook', 'E-Summit & Startup Junction'],
      },
    ],
  },
  {
    id: 'startups',
    title: 'Startups',
    tagline: 'From campus validation to institutional capital',
    summary:
      'A structured launchpad connecting early-stage founders with mentors, pilot partners, investor panels, and campus hiring pipelines.',
    pillars: [
      {
        heading: 'Activities & Access',
        items: ['Networking Sessions', 'Startup Mentoring', 'Startup Internfair', 'Investor Connect', 'Incubator Connect', 'Prototyping Workshops'],
      },
      {
        heading: 'Flagship Platforms',
        items: ['Pitch-er Perfect', 'E-Summit & Startup Junction', 'Start Bucks', 'Elevator Pitching', 'Idea Validation'],
      },
      {
        heading: 'Infrastructure',
        items: ['IIT BHU Startup Directory', 'Startup Services Portal', 'IIT BHU Seed Fund', 'Build With Us Cohort', 'Grow Your Resume Portal'],
      },
    ],
  },
  {
    id: 'alumni',
    title: 'Alumni',
    tagline: 'Global founder & operator network giving back',
    summary:
      'IIT (BHU) alumni have built iconic technology and consumer enterprises worldwide, anchoring mentorship, angel syndicates, and seed capital.',
    pillars: [
      {
        heading: 'Capital & Mentorship',
        items: ['Alumni Angel Network', 'Mentor Pool', 'IIT BHU Seed Fund'],
      },
      {
        heading: 'Community & Showcase',
        items: ['Alumni Startup Meets', 'IIT BHU Startup Directory', 'Startup Junction Panels'],
      },
    ],
  },
  {
    id: 'corporates',
    title: 'Corporates',
    tagline: 'Strategic brand alignment, talent & open innovation',
    summary:
      'High-impact institutional collaboration through summit sponsorships, CSR incubation partnerships, executive panels, and curated startup access.',
    pillars: [
      {
        heading: 'Partnership Tiers',
        items: ['Title Sponsor (₹25L)', 'Co-Title Sponsor (₹20L)', 'Associate Sponsor (₹12L)'],
      },
      {
        heading: 'Corporate Outcomes',
        items: ['Brand Visibility & CSR', 'Access to Talent Pool & Alumni Startups', 'Executive Networking Events', 'Industry–Academia Partnership'],
      },
    ],
  },
];

export const INCUBATION_CENTRES: IncubatorCentre[] = [
  {
    name: 'Centre for Innovation, Incubation & Entrepreneurship',
    shortName: 'CIIE (Nodal Centre)',
    role: 'Institute Nodal Hub',
    description:
      'IIT (BHU)’s nodal platform engaging students, faculty, alumni, and industry partners across mentoring, prototyping, IP creation, and technology transfer.',
  },
  {
    name: 'Ideation Innovation & Incubation Foundation',
    shortName: 'I-3 Foundation (I3F)',
    role: 'Section 8 Umbrella',
    description:
      'Provides “Start to Scale” support for entrepreneurship and facilitates converting academic research into commercial ventures.',
  },
  {
    name: 'RKVY-RAFTAAR Agri-Business Incubator',
    shortName: 'R-ABI',
    role: 'Ministry of Agriculture & Farmers’ Welfare',
    description:
      'Established January 2019 to support agri-business startups with financial aid, infrastructure, and rural innovation pathways.',
  },
  {
    name: 'I-DAPT Hub Foundation',
    shortName: 'I-DAPT (TIH)',
    role: 'NMICPS Data Analytics & Predictive Tech',
    description:
      'Technology Innovation Hub driving research translation and deep-tech ventures in Data Analytics and Cyber-Physical Systems.',
  },
  {
    name: 'Northern Coalfields Limited CSR Incubator',
    shortName: 'NCL CSR',
    role: 'Corporate CSR Partnership',
    description:
      'Active since November 2018 with Northern Coalfields Limited to strengthen campus startup creation and research commercialization.',
  },
  {
    name: 'Joint Incubation Centre & Cisco thingQbator',
    shortName: 'JIC (Union Bank) & Cisco thingQbator',
    role: 'Financial & IoT Makerspace Support',
    description:
      'Combines Union Bank financial support for self-employment with Cisco’s IoT makerspace nurturing rapid hardware and software prototyping.',
  },
];

export const PROMINENT_ALUMNI_STARTUPS = [
  { name: 'Zscaler', sector: 'Cloud Security' },
  { name: 'FirstCry', sector: 'Consumer Commerce' },
  { name: 'XpressBees', sector: 'Logistics' },
  { name: 'Cricbuzz', sector: 'Digital Media' },
  { name: 'Tredence', sector: 'Data & AI' },
  { name: 'Adda247', sector: 'EdTech' },
  { name: 'Indegene', sector: 'Life Sciences' },
  { name: 'ShopClues', sector: 'E-Commerce' },
  { name: 'MoveInSync', sector: 'Enterprise Mobility' },
  { name: 'Portworx', sector: 'Cloud Storage' },
  { name: 'BrightCHAMPS', sector: 'EdTech' },
  { name: 'Thrillophilia', sector: 'Travel Tech' },
  { name: 'Quona Capital', sector: 'Venture Capital' },
  { name: 'Mitra Biotech', sector: 'Biotech' },
  { name: 'Amplify.ai', sector: 'Conversational AI' },
  { name: 'Edureka', sector: 'Upskilling' },
] as const;

export const STUDENT_RECENT_STARTUPS = [
  'Chronis',
  'PractiseLaw',
  'FitEat',
  'VayunTech',
  'Cohabit',
  'GeneTicker',
  'IIT.fun',
  'Mirra',
  'Naksha',
  'TripFlow',
  'Stimuler',
  'AmplifyJEE',
  'Emergent',
  'Mitigata',
  'Pinegap.ai',
] as const;
