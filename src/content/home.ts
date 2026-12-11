// All homepage copy lives here. Pages only render it; nothing is hard-coded in the template.
//
// Writing rules enforced here:
// - English, professional B2B tone.
// - No fabricated numbers, no certification names, no specific product parameters.
// - No claims such as "we manufacture" / "in-house" / "our own" while relation is "TODO".
// - Anything that cannot be written without inventing facts uses "[TODO: what is needed]".

export type Relation = 'in-house' | 'partner' | 'integration' | 'TODO';

export interface Hero {
  heroTitle: string;
  heroSubtitle: string;
  ctaButton: string;
  ctaDescription: string;
}

export interface ArchitectureLayer {
  name: string;
  shortName: string;
  summary: string;
  relation: Relation;
  link: string;
}

export interface Application {
  title: string;
  summary: string;
  link: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  confirmed: boolean;
}

export interface FinalCta {
  title: string;
  button: string;
}

export const hero: Hero = {
  heroTitle: 'Standard BMS for Lithium Battery Packs, From Backup Power to Robotics',
  heroSubtitle:
    'Telecom backup, home storage, e-mobility, AGV, drones and lead-acid replacement. Tell us your application and we will recommend the right model.',
  ctaButton: 'Request a BMS Quote',
  ctaDescription:
    'Share your application, cell type, voltage and current. We will reply within 24 hours with a recommended model and pricing.',
};

export const architecture: ArchitectureLayer[] = [
  {
    name: 'Battery Management System (BMS)',
    shortName: 'BMS',
    summary:
      'Protects and manages lithium battery packs, balancing cells and monitoring their condition.',
    // Confirmed 2026-12-11: the BMS is supplied by us.
    relation: 'in-house',
    link: '/products/bms/',
  },
  {
    name: 'Power Conversion System (PCS)',
    shortName: 'PCS',
    summary:
      'Converts the battery output to the voltage your inverter, load or grid connection requires.',
    // Confirmed 2026-12-11: the PCS is supplied by a partner.
    relation: 'partner',
    link: '/solutions/pcs/',
  },
  {
    name: 'Energy Management System (EMS)',
    shortName: 'EMS',
    summary: 'Controls when stored energy is charged, used or shared with the site.',
    // Confirmed 2026-12-11: we have an EMS product.
    relation: 'in-house',
    link: '/solutions/ems/',
  },
  {
    name: 'Microgrid',
    shortName: 'Microgrid',
    summary: 'Connects generation, storage and loads into a controlled energy setup on site.',
    // Confirmed 2026-12-11: delivered as microgrid projects.
    relation: 'integration',
    link: '/solutions/microgrid/',
  },
];

export const flow =
  'Power moves through the layers: BMS protects the pack, PCS converts it, EMS schedules its use, and the microgrid ties sources and loads together.';

export const applications: Application[] = [
  {
    title: 'Telecom backup power',
    summary: 'Backup power for communication sites, keeping service running when the grid drops.',
    link: '/applications/telecom-backup/',
  },
  {
    title: 'Residential energy storage',
    summary: 'Home energy storage for self-consumption and backup during outages.',
    link: '/applications/residential-storage/',
  },
  {
    title: 'Commercial & industrial storage',
    summary: 'Storage for factories and commercial sites, supporting demand and cost control.',
    link: '/applications/commercial-storage/',
  },
  {
    title: 'Light electric vehicles',
    summary: 'Battery systems for light electric vehicles and other low-speed mobility.',
    link: '/applications/light-ev/',
  },
  {
    title: 'AGV & robotics',
    summary: 'Battery packs and management for AGVs, robotics and mobile equipment.',
    link: '/applications/agv-robotics/',
  },
  {
    title: 'Lead-acid to lithium upgrade',
    summary: 'Upgrading existing lead-acid sites to lithium without changing your power setup.',
    link: '/applications/lead-to-lithium/',
  },
];

export const process: ProcessStep[] = [
  {
    title: 'Share your requirements',
    description: 'Tell us your application, pack configuration and expected use case.',
    confirmed: true,
  },
  {
    title: 'Technical confirmation',
    description:
      'We check the model and pack configuration against your requirements before quoting.',
    confirmed: true,
  },
  {
    title: 'Quotation',
    description:
      'We send pricing, minimum order quantity and lead time for the confirmed configuration.',
    confirmed: true,
  },
  {
    title: 'Sampling and delivery',
    description:
      'Samples and bulk orders are arranged once the configuration is confirmed, with the terms stated in the quotation.',
    confirmed: true,
  },
];

export const finalCta: FinalCta = {
  title: 'Tell us your application and we will recommend the right model.',
  button: hero.ctaButton,
};

// Small UI labels rendered as tags. Kept here so no copy lives in the templates.
export const labels = {
  relation: {
    inhouse: 'In-house',
    partner: 'Partner-supplied',
    integration: 'Integrated delivery',
    todo: 'Details to be confirmed',
  },
  processUnconfirmed: 'To be confirmed',
} as const;

export const relationLabel = (relation: Relation): string => {
  switch (relation) {
    case 'in-house':
      return labels.relation.inhouse;
    case 'partner':
      return labels.relation.partner;
    case 'integration':
      return labels.relation.integration;
    case 'TODO':
      return labels.relation.todo;
  }
};