export interface ValuePillar {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface SponsorshipTier {
  id: 'title' | 'co-title' | 'associate';
  name: string;
  price: string;
  designation: string;
  featured?: boolean;
  stallSpace: string;
  eventAssociation: string;
  preEventAssociation: string;
  leadScope: string;
  highlights: string[];
}

export interface ComparisonRow {
  feature: string;
  note?: string;
  title: string | boolean;
  coTitle: string | boolean;
  associate: string | boolean;
}

export const SPONSOR_VALUE_PILLARS: ValuePillar[] = [
  {
    index: '01',
    title: 'Brand Visibility',
    summary:
      'Command sustained presence across campus venues, mainstage keynotes, official merchandise, rulebooks, Unstop registration touchpoints, and media partners.',
    deliverables: ['20 Standees · 8 Banners · 30 Flexes across BHU & Varanasi', 'Main gate, registration desk & venue branding', 'Standalone digital posts & newsletter placement'],
  },
  {
    index: '02',
    title: 'Access to Startups, Investors & Talent',
    summary:
      'Connect directly with screened early-stage founders, institutional VCs, and IIT (BHU)’s top engineering & product talent pool.',
    deliverables: ['Dedicated exhibition stall (16 to 36 sq m)', 'Curated founder & startup showcase interactions', 'Campus Ambassador & internship touchpoints'],
  },
  {
    index: '03',
    title: 'Networking Opportunities',
    summary:
      'Build high-trust relationships with speakers, VC partners, and alumni founders in curated closed-door formats.',
    deliverables: ['Cruise Networking Dinner (Boat Event) association', 'Multi-city Startup Junction touchpoints', 'Direct engagement with 21+ investor firms'],
  },
  {
    index: '04',
    title: 'Thought Leadership',
    summary:
      'Position executive leadership on mainstage keynotes, moderated industry panels, and hands-on campus workshops.',
    deliverables: ['Keynote announcements & stage acknowledgements', 'Dedicated corporate workshop or session slot', 'Jury representation on flagship competitions'],
  },
  {
    index: '05',
    title: 'Industry–Academia Partnerships',
    summary:
      'Bridge corporate R&D and open innovation with CIIE, I-3 Foundation, R-ABI, I-DAPT, and 100+ incubated startups.',
    deliverables: ['Co-branded problem statements & hackathons', 'Deep-tech & translational research visibility', 'Long-term incubator engagement'],
  },
  {
    index: '06',
    title: 'Branding & CSR Impact',
    summary:
      'Align corporate social responsibility and youth entrepreneurship mandates with a nationally recognized IIT (BHU) initiative.',
    deliverables: ['400+ universities & schools network reach', '500+ Campus Ambassadors amplification', 'Media & radio partner publicity'],
  },
];

export const DELIVERABLE_GROUPS = {
  online: [
    'Social media visibility across E-Cell LinkedIn, Instagram, Facebook & X',
    'Standalone sponsor spotlight posts & influencer shout-outs',
    'Publicity via national & international media partners',
    'Branding on E-Summit 2027 website, Unstop registration & Linktree',
    'Official merchandise logo placement & newsletter advertisement',
    'Logo on rulebooks, problem statements, printable watermarks & trophies',
  ],
  offline: [
    '20 Standees, 8 Banners & 30 Flexes across BHU campus and Varanasi city',
    'Main gate, registration desk, flyer distribution & all event venue banners',
    'Multi-city visibility via Startup Junction, Cruise Networking & Startup Expo',
    'Photo booth branding at IIT (BHU)’s main attendee attraction point',
    'Dedicated exhibition stall (16–36 sq m) for live product & tech showcases',
    'Stage announcements prior to keynote speeches and flagship events',
  ],
};

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'title',
    name: 'Title Sponsor',
    price: '₹25,00,000',
    designation: "E-Summit '27 Title Sponsor",
    featured: true,
    stallSpace: 'Large (~36 sq m)',
    eventAssociation: 'Presenting Sponsor for Boat Event & Million Dollar Pitch',
    preEventAssociation: 'Presenting Sponsor for both pre-events: Startup Junction & VC Scout',
    leadScope: 'All events*',
    highlights: [
      'Exclusive Title Sponsor designation across all summit touchpoints',
      'Presenting association with Boat Event & Million Dollar Pitch',
      'Presenting sponsor for both Startup Junction & VC Scout pre-events',
      '36 sq m flagship exhibition stall & Photo Booth logo inclusion',
      'Branding on rulebooks, problem statements, winner trophies & certificates',
      'Offline Promotional Awareness Drive + Media & Radio publicity',
    ],
  },
  {
    id: 'co-title',
    name: 'Co-Title Sponsor',
    price: '₹20,00,000',
    designation: "E-Summit '27 Co-Title Sponsor",
    stallSpace: 'Medium (~25 sq m)',
    eventAssociation: 'Co-Presenting Sponsor for Boat Event; Presenting for Xpanse (B-Plan)',
    preEventAssociation: 'Presenting Sponsor for one pre-event: VC Scout',
    leadScope: 'All events except Million Dollar Pitch*',
    highlights: [
      'Co-Title Sponsor designation across core summit properties',
      'Co-Presenting for Boat Event & Presenting for Xpanse B-Plan competition',
      'Presenting sponsor for Venture Capital Scout pre-event',
      '25 sq m exhibition stall & Photo Booth logo inclusion',
      'Branding on rulebooks, problem statements, winner trophies & certificates',
      'Offline Promotional Awareness Drive + Media & Radio publicity',
    ],
  },
  {
    id: 'associate',
    name: 'Associate Sponsor',
    price: '₹12,00,000',
    designation: "E-Summit '27 Associate Sponsor",
    stallSpace: 'Small (~16 sq m)',
    eventAssociation: 'Presenting Partner for Campus Ambassador Internship Program',
    preEventAssociation: 'Not included',
    leadScope: 'All events except Million Dollar Pitch & Xpanse*',
    highlights: [
      'Associate Sponsor designation across summit communications',
      'Presenting Partner for Campus Ambassador Internship Program',
      '16 sq m exhibition stall at Startup Showcase',
      'Publicity on all E-Cell social media platforms',
      'Promotion among founders, co-founders & startups attending E-Summit ’27',
      'Publicity via Media & Radio partners',
    ],
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Presenting Format',
    title: "E-Summit '27 Title Sponsor",
    coTitle: "E-Summit '27 Co-Title Sponsor",
    associate: "E-Summit '27 Associate Sponsor",
  },
  {
    feature: 'Association for Presenting Sponsorship of Events',
    title: 'Presenting sponsor for the Boat Event & Million Dollar Pitch',
    coTitle: 'Co-Presenting sponsor for the Boat Event; Presenting for Xpanse (B-Plan)',
    associate: 'Presenting Partner for Campus Ambassador Internship Program',
  },
  {
    feature: 'Association for Pre-Events',
    title: 'Presenting sponsor for both: Startup Junction & VC Scout',
    coTitle: 'Presenting sponsor for one pre-event: VC Scout',
    associate: false,
  },
  {
    feature: 'Photo Booth Logo Inclusion',
    note: 'Main attraction point at IIT (BHU)',
    title: true,
    coTitle: true,
    associate: false,
  },
  {
    feature: 'Publicity on All E-Cell Social Media Platforms',
    title: true,
    coTitle: true,
    associate: true,
  },
  {
    feature: 'Participant Leads Access',
    note: 'Subject to approved data-sharing & privacy policy terms prior to contracting.',
    title: 'All events',
    coTitle: 'All events except Million Dollar Pitch',
    associate: 'All events except Million Dollar Pitch & Xpanse',
  },
  {
    feature: 'Exhibition Stall Space',
    title: 'Large (~36 sq m)',
    coTitle: 'Medium (~25 sq m)',
    associate: 'Small (~16 sq m)',
  },
  {
    feature: 'Publicity on Rulebooks & Problem Statements',
    title: true,
    coTitle: true,
    associate: false,
  },
  {
    feature: "Logo on Winners' Trophies & Certificates",
    title: true,
    coTitle: true,
    associate: false,
  },
  {
    feature: 'Promotion Among Attending Founders & Startups',
    title: true,
    coTitle: true,
    associate: true,
  },
  {
    feature: 'Offline Promotional Awareness Drive',
    title: true,
    coTitle: true,
    associate: false,
  },
  {
    feature: 'Publicity via Media & Radio Partners',
    title: true,
    coTitle: true,
    associate: true,
  },
  {
    feature: 'Sponsorship Contribution',
    title: '₹25,00,000',
    coTitle: '₹20,00,000',
    associate: '₹12,00,000',
  },
];
