export interface SpeakerRecord {
  name: string;
  role: string;
  organization: string;
  edition: '2026' | '2025' | 'archive';
  photoSlug?: string;
  photoUrl?: string;
}

export const EDITION_SUMMARIES = [
  {
    id: '2026' as const,
    label: "E-Summit '26",
    stat: '2,500+ Keynote Attendees',
    description:
      'Headlined by Jay Chaudhry (CEO, Zscaler), Aman Gupta (Co-Founder, boAt), Ashneer Grover, Shark Tank India founders, and 12+ institutional VC partners.',
  },
  {
    id: '2025' as const,
    label: "E-Summit '25",
    stat: '1,500+ Keynote Attendees',
    description:
      'Vortex of Visionaries featuring Ankur Warikoo, Dharamveer Singh Chouhan (CEO, Zo World & Zostel), Dhruv Agarwala (CEO, Housing.com), and industry executives.',
  },
  {
    id: 'archive' as const,
    label: 'Earlier Editions',
    stat: 'Multi-Edition Legacy',
    description:
      'A multi-year lineage hosting founders and investors from InfoEdge, FirstCry, XpressBees, ShopClues, GeeksforGeeks, Prime Ventures, and Titan Capital.',
  },
];

export const SPEAKERS_2026: SpeakerRecord[] = [
  { name: 'Jay Chaudhry', role: 'Chief Executive Officer', organization: 'Zscaler', edition: '2026', photoSlug: 'e26-jay-chaudhry' },
  { name: 'Aman Gupta', role: 'Co-Founder & CMO', organization: 'boAt Lifestyle', edition: '2026', photoSlug: 'e26-aman-gupta' },
  { name: 'Ashneer Grover', role: 'Former Founder & MD', organization: 'BharatPe', edition: '2026', photoSlug: 'e26-ashneer-grover' },
  { name: 'Rohit Singh Chauhan', role: 'Head of Data Science', organization: 'Calance', edition: '2026', photoSlug: 'e26-rohit-chauhan' },
  { name: 'Arjit Soni', role: 'Founder & CEO', organization: 'MYBYK', edition: '2026', photoSlug: 'e26-arjit-soni' },
  { name: 'Rutvij Dasadia', role: 'Founder', organization: 'Booz Mobility', edition: '2026', photoSlug: 'e26-rutvij-dasadia' },
  { name: 'Anand Nahar', role: 'Co-Founder', organization: 'ZORKO Limited', edition: '2026', photoSlug: 'e26-anand-nahar' },
  { name: 'Natwar Agarwal', role: 'Founder & Director', organization: 'Bacca Bucci', edition: '2026', photoSlug: 'e26-natwar-agarwal' },
  { name: 'Vidushi Vijayvergia', role: 'Chief Executive Officer', organization: 'ISAK Fragrances', edition: '2026', photoSlug: 'e26-vidushi-vijayvergia' },
  { name: 'Deepak Gupta', role: 'General Partner', organization: 'WEH Ventures', edition: '2026', photoSlug: 'e26-deepak-gupta' },
  { name: 'Gunjan Shukla', role: 'Global Head of Finance', organization: 'Prosus Group', edition: '2026', photoUrl: 'https://ik.imagekit.io/ecelliitbhu/website/past_speakers/gunjanshukla.jpeg?updatedAt=1752043288516' },
  { name: 'Rajesh Mane', role: 'Co-Founder & Managing Partner', organization: 'Spotlight', edition: '2026', photoSlug: 'e26-rajesh-mane' },
];

export const SPEAKERS_2025: SpeakerRecord[] = [
  { name: 'Ankur Warikoo', role: 'Founder & Author', organization: 'WebVeda', edition: '2025', photoSlug: 'e25-ankur-warikoo' },
  { name: 'Dharamveer Singh Chouhan', role: 'Co-Founder & CEO', organization: 'Zo World & Zostel', edition: '2025', photoSlug: 'e25-dharamveer-chouhan' },
  { name: 'Dhruv Agarwala', role: 'Chief Executive Officer', organization: 'Housing.com', edition: '2025', photoSlug: 'e25-dhruv-agarwala' },
  { name: 'Kumar Bagrodia', role: 'Founder & Lead Neuroscientist', organization: 'NeuroLeap', edition: '2025', photoSlug: 'e25-kumar-bagrodia' },
  { name: 'Kshitiz Aggarwal', role: 'Asia Lead — Data & AI', organization: 'Microsoft', edition: '2025', photoSlug: 'e25-kshitiz-aggarwal' },
  { name: 'Shashi Bhargava', role: 'Executive Vice President', organization: 'Datamatics', edition: '2025', photoSlug: 'e25-shashi-bhargava' },
  { name: 'Vishwas Jain', role: 'Senior Data Scientist', organization: 'MasterCard', edition: '2025', photoSlug: 'e25-vishwas-jain' },
  { name: 'Saurabh Singh', role: 'Partner / Director', organization: 'Trifecta Capital', edition: '2025', photoSlug: 'e25-saurabh-singh' },
  { name: 'Anirban Ghosh', role: 'Ex-AVP, E-Commerce', organization: 'SUGAR Cosmetics', edition: '2025', photoSlug: 'e25-anirban-ghosh' },
  { name: 'Gunit Dhingra', role: 'Lead Product Manager', organization: 'MakeMyTrip', edition: '2025', photoSlug: 'e25-gunit-dhingra' },
  { name: 'Manan Singhal', role: 'Director, Strategy', organization: 'Zepto', edition: '2025', photoSlug: 'e25-manan-singhal' },
  { name: 'Manan Anand', role: 'Investor', organization: 'growX Ventures', edition: '2025', photoSlug: 'e25-manan-anand' },
];

export const ARCHIVE_GUESTS: SpeakerRecord[] = [
  { name: 'Sanjeev Bikhchandani', role: 'Co-Founder', organization: 'InfoEdge', edition: 'archive' },
  { name: 'Amitava Saha', role: 'Co-Founder & CEO / COO', organization: 'XpressBees & FirstCry', edition: 'archive' },
  { name: 'Sanjay Sethi', role: 'Co-Founder & CEO', organization: 'ShopClues.com', edition: 'archive' },
  { name: 'Sandeep Jain', role: 'Founder & CEO', organization: 'GeeksforGeeks', edition: 'archive' },
  { name: 'Amit Somani', role: 'Managing Partner', organization: 'Prime Ventures', edition: 'archive' },
  { name: 'Kaustav Mukherjee', role: 'Managing Director', organization: 'BCG Consulting', edition: 'archive' },
  { name: 'Ashutosh Sharma', role: 'India Head, Investments & M&A', organization: 'Prosus', edition: 'archive' },
  { name: 'Sanjeev Mehta', role: 'Managing Director', organization: 'Standard Chartered Bank India', edition: 'archive' },
  { name: 'Deepak Tuli', role: 'Co-Founder & Ex-COO', organization: 'Goibibo & Eka Care', edition: 'archive' },
  { name: 'Utpal Sharma', role: 'Vice President', organization: 'Titan Capital', edition: 'archive' },
  { name: 'Sanket Lahoti', role: 'Investment Partner', organization: 'Campus Fund', edition: 'archive' },
  { name: 'Sahil Makkar', role: 'Partner', organization: 'India Quotient', edition: 'archive' },
  { name: 'Col. Rajeev Barwan', role: 'Veteran Leader & Mentor', organization: 'Indian Army', edition: 'archive' },
  { name: 'Ankit Aggarwal', role: 'Founder & Co-CEO', organization: 'Unstop', edition: 'archive' },
  { name: 'Rajeev Samant', role: 'Founder', organization: 'Sula Vineyards', edition: 'archive' },
  { name: 'Priya Sharma', role: 'Co-Founder', organization: 'ZestMoney', edition: 'archive' },
];
