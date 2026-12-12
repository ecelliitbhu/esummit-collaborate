export interface ContactPerson {
  name: string;
  role: string;
  organization: string;
  category: 'Sponsorship Team' | 'Institutional Leadership';
  email: string;
  phone?: string;
}

export const PRIMARY_CONTACTS: ContactPerson[] = [
  {
    name: 'Oppilan Iniyan',
    role: 'Vice President',
    organization: 'E-Cell IIT (BHU), Varanasi',
    category: 'Sponsorship Team',
    email: 'oppilan.iniyan.bme23@itbhu.ac.in',
    phone: '+91 6361248752',
  },
  {
    name: 'Gourav Pandey',
    role: 'Associate Vice President',
    organization: 'E-Cell IIT (BHU), Varanasi',
    category: 'Sponsorship Team',
    email: 'gourav.pandey.phe23@itbhu.ac.in',
    phone: '+91 8955794001',
  },
];

export const INSTITUTIONAL_CONTACTS: ContactPerson[] = [
  {
    name: 'Prof. Manoj Kumar Meshram',
    role: 'Prof. Incharge, E-Cell · Managing Director, I-3 Foundation · Coordinator, CIIE',
    organization: 'Dept. of Electronics Engineering, IIT (BHU), Varanasi',
    category: 'Institutional Leadership',
    email: 'coordinator.ciie@iitbhu.ac.in',
  },
  {
    name: 'Dr. Abhishek Singh',
    role: 'Business Manager, R-ABI',
    organization: 'Ideation Innovation & Incubation (I-3) Foundation, IIT (BHU)',
    category: 'Institutional Leadership',
    email: 'i3f@iitbhu.ac.in',
    phone: '+91 94152 86666',
  },
];
