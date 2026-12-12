export interface SponsorLogoItem {
  name: string;
  slug: string;
  category: 'Venture & Banking' | 'Technology & Platforms' | 'Enterprise & Consumer' | 'Ecosystem & Media';
}

export interface PressItem {
  id: string;
  publication: string;
  date: string;
  headline: string;
  excerpt: string;
  imageKey: 'toi-vortex-25' | 'toi-esummit24' | 'toi-techstars' | 'pan-iit-ev' | 'toi-hult' | 'youth-inc' | 'toi-google';
}

export const PREVIOUS_SPONSORS: SponsorLogoItem[] = [
  { name: 'WestBridge Capital', slug: 'westbridge', category: 'Venture & Banking' },
  { name: 'Axis Bank', slug: 'axis-bank', category: 'Venture & Banking' },
  { name: 'ICICI Bank', slug: 'icici-bank', category: 'Venture & Banking' },
  { name: 'Bank of Baroda', slug: 'bank-of-baroda', category: 'Venture & Banking' },
  { name: 'Microsoft for Startups', slug: 'microsoft-startups', category: 'Technology & Platforms' },
  { name: 'DigitalOcean', slug: 'digitalocean', category: 'Technology & Platforms' },
  { name: 'Zoho for Startups', slug: 'zoho-startups', category: 'Technology & Platforms' },
  { name: 'Freshworks for Startups', slug: 'freshworks-startups', category: 'Technology & Platforms' },
  { name: 'CleverTap', slug: 'clevertap', category: 'Technology & Platforms' },
  { name: 'Unstop', slug: 'unstop', category: 'Technology & Platforms' },
  { name: 'Jaguar', slug: 'jaguar', category: 'Enterprise & Consumer' },
  { name: 'ZEE5', slug: 'zee5', category: 'Enterprise & Consumer' },
  { name: 'Amul', slug: 'amul', category: 'Enterprise & Consumer' },
  { name: 'redBus', slug: 'redbus', category: 'Enterprise & Consumer' },
  { name: 'Safexpress', slug: 'safexpress', category: 'Enterprise & Consumer' },
  { name: 'Red Bull', slug: 'redbull', category: 'Enterprise & Consumer' },
  { name: 'Northern Coalfields Limited (NCL)', slug: 'ncl', category: 'Enterprise & Consumer' },
  { name: 'Saviant', slug: 'saviant', category: 'Technology & Platforms' },
  { name: 'Calance', slug: 'calance', category: 'Technology & Platforms' },
  { name: 'Divami', slug: 'divami', category: 'Technology & Platforms' },
  { name: 'GrowthSchool', slug: 'growthschool', category: 'Ecosystem & Media' },
  { name: 'Unacademy', slug: 'unacademy', category: 'Ecosystem & Media' },
  { name: 'Saras AI Institute', slug: 'saras-ai', category: 'Ecosystem & Media' },
  { name: 'GeeksforGeeks', slug: 'geeksforgeeks', category: 'Ecosystem & Media' },
  { name: 'GrabOn', slug: 'grabon', category: 'Enterprise & Consumer' },
  { name: 'StartinUP (Govt. of UP)', slug: 'startinup', category: 'Ecosystem & Media' },
  { name: 'Hack2Skill', slug: 'hack2skill', category: 'Ecosystem & Media' },
  { name: 'Elearnmarkets', slug: 'elearnmarkets', category: 'Ecosystem & Media' },
  { name: 'InterviewBuddy', slug: 'interview-buddy', category: 'Ecosystem & Media' },
  { name: 'StartupNews.fyi', slug: 'startupnews', category: 'Ecosystem & Media' },
];

export const MEDIA_COVERAGE: PressItem[] = [
  {
    id: 'toi-vortex-25',
    publication: 'The Times of India',
    date: 'Feb 3, 2025',
    headline: 'Vortex of Visionaries concludes at IIT-BHU',
    excerpt:
      'Covered the three-day E-Summit ’25 featuring opening keynote by Ankur Warikoo, fireside chat with Zostel CEO Dharamveer Singh, VC panel with InfoEdge, growX & Trifecta Capital, NeGD workshop, and IIT BHU Seed Fund AMA.',
    imageKey: 'toi-vortex-25',
  },
  {
    id: 'toi-esummit24',
    publication: 'The Times of India',
    date: 'Feb 2, 2024',
    headline: "IIT-BHU's 'E-Summit' to catalyse growth of budding bizmen",
    excerpt:
      'Highlighted E-Summit 2024 ("Nexus of Novelties"), featuring startup pitching competitions, Startup Expo, and industry panels on AI, cybersecurity, and venture capital.',
    imageKey: 'toi-esummit24',
  },
  {
    id: 'toi-techstars',
    publication: 'The Times of India',
    date: 'Aug 30, 2023',
    headline: 'Create foundation to turn abstract ideas into reality',
    excerpt:
      'Reported on the 54-hour Techstars Startup Weekend at IIT (BHU), supported by CIIE, I-3 Foundation, and I-DAPT Hub Foundation.',
    imageKey: 'toi-techstars',
  },
  {
    id: 'pan-iit-ev',
    publication: 'Press Feature',
    date: 'Archival Clipping',
    headline: "Pan IIT Alumni & IIT (BHU) Address Move Towards EVs with 'The Future Series'",
    excerpt:
      'Spotlighted industry–alumni collaboration at IIT (BHU) examining India’s electric mobility ecosystem and deep-tech commercialization.',
    imageKey: 'pan-iit-ev',
  },
  {
    id: 'toi-hult',
    publication: 'The Times of India',
    date: 'Feb 17, 2022',
    headline: "IIT-BHU to host world's largest competition for start-up funding",
    excerpt:
      'Covered E-Cell IIT (BHU) hosting the campus round of the Hult Prize social entrepreneurship competition.',
    imageKey: 'toi-hult',
  },
  {
    id: 'youth-inc',
    publication: 'Youth Incorporated',
    date: 'Mar 24, 2022',
    headline: "IIT (BHU) Varanasi Organises Annual Entrepreneurship Festival — E-Summit '22",
    excerpt:
      'Profiled E-Summit’s multi-track competitions, investor connects, and campus startup showcase for founders and students nationwide.',
    imageKey: 'youth-inc',
  },
];
