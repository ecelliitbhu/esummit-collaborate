export interface ImpactMetric {
  id: string;
  target: number;
  suffix: string;
  label: string;
  scope: string;
  detail: string;
}

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'participants',
    target: 8000,
    suffix: '+',
    label: 'Annual Participants',
    scope: 'Flagship Summit Scale',
    detail: 'Students, founders, investors, and industry leaders from across India.',
  },
  {
    id: 'universities',
    target: 400,
    suffix: '+',
    label: 'Universities & Schools',
    scope: 'National Campus Reach',
    detail: 'Pan-India outreach network across engineering, business, and founder communities.',
  },
  {
    id: 'sj-startups',
    target: 120,
    suffix: '+',
    label: 'Startup Junction Ventures',
    scope: 'Cumulative · 4 Editions',
    detail: 'Execution-driven startups curated across multi-city investor pitching hubs.',
  },
  {
    id: 'stalls',
    target: 100,
    suffix: '+',
    label: 'Startup Showcase Stalls',
    scope: 'Cumulative · 4 Years',
    detail: 'Physical product demonstrations hosted at Rajputana Ground, IIT (BHU).',
  },
];
