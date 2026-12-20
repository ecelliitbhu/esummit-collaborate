export interface NavItem {
  label: string;
  href: string;
}

export const SUMMIT_INFO = {
  title: "E-SUMMIT '27",
  shortTitle: "E-Summit '27",
  theme: 'DAWN OF THE DEFIANT',
  subtitle: 'Annual Entrepreneurship Festival',
  institution: 'IIT (BHU), Varanasi',
  organiser: 'Entrepreneurship Cell, IIT (BHU)',
  dates: '05–07 March 2027',
  datesShort: '05–07 MAR 2027',
  studentPortalUrl: 'https://esummit.ecelliitbhu.in/',
  eventsPortalUrl: 'https://esummit.ecelliitbhu.in/events',
  ecellWebsiteUrl: 'https://ecelliitbhu.in/',
  description:
    'Corporate partnership and sponsorship portfolio for E-Summit ’27, the annual entrepreneurship festival of IIT (BHU), Varanasi.',
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/ecelliitbhu/' },
    { label: 'Instagram', href: 'https://www.instagram.com/ecelliitbhu/' },
    { label: 'X (Twitter)', href: 'https://x.com/ecelliitbhu' },
  ],
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Our Impact', href: '#impact' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Past Guests', href: '#past-editions' },
  { label: 'Previous Partners', href: '#previous-sponsors' },
  { label: 'Sponsorship', href: '#sponsorship' },
  { label: 'Contact', href: '#contact' },
];
