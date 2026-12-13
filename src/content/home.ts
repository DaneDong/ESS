// 以下文案为初稿，发布前需由负责人确认所有声明的真实性
//
// All homepage copy lives here. Pages only render it; nothing is hard-coded in the template.
//
// Positioning: standard BMS is the main line. Buyers look for a BMS by application
// scenario. PCS, EMS and microgrid are supporting capabilities shown with lower weight.
//
// Writing rules enforced here:
// - English, professional B2B tone.
// - No fabricated numbers, no certification names, no specific product parameters.
// - PCS / EMS / microgrid are never described with "in-house", "own", "manufacture"
//   or "integrated delivery".
// - Anything that cannot be written without inventing facts uses "[TODO: what is needed]".

export interface Cta {
  label: string;
  link: string;
}

export interface Hero {
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: Cta;
  secondaryCta: Cta;
}

export interface Scenario {
  title: string;
  need: string;
  link: string;
}

export interface MoreScenario {
  label: string;
  link: string;
}

export interface ProductRange {
  heading: string;
  body: string;
}

export interface Selection {
  heading: string;
  items: string[];
  note: string;
  cta: Cta;
}

export interface SupportingSystems {
  heading: string;
  body: string;
}

export interface ProcessStep {
  title: string;
  description: string;
  confirmed: boolean;
}

export interface TrustItem {
  label: string;
}

export interface FinalCta {
  heading: string;
  note: string;
  button: Cta;
}

export const hero: Hero = {
  heroTitle: 'Standard BMS for Home Storage, Telecom Backup, C&I and E-Mobility',
  heroSubtitle:
    'Tell us your battery chemistry, series count, voltage and current. We check the pack against your inverter, load and application environment, then recommend a model and price it.',
  primaryCta: { label: 'Find the Right BMS', link: '/contact/' },
  secondaryCta: { label: 'Talk to an Engineer', link: '/contact/' },
};

// Section title plus the four scenarios, in order.
export const scenarios = {
  heading: 'Find BMS by Application',
  items: [
    {
      title: 'Residential energy storage',
      need:
        'A BMS that matches your inverter series count and keeps the pack safe indoors.',
      link: '/applications/residential-storage/',
    },
    {
      title: 'Telecom backup power',
      need: 'Long service life, stable charging and remote monitoring for communication sites.',
      link: '/applications/telecom-backup/',
    },
    {
      title: 'Commercial & industrial storage',
      need: 'Higher current handling and parallel capability for larger storage systems.',
      link: '/applications/commercial-storage/',
    },
    {
      title: 'E-Mobility',
      need: 'High-rate discharge and compact protection boards for two- and three-wheeler packs.',
      link: '/applications/light-ev/',
    },
  ],
} as const;

// Scenarios that are offered but not given a card on the homepage.
export const moreScenarios = {
  text: 'Also supplied:',
  items: [
    { label: 'AGV & robotics', link: '/applications/agv-robotics/' },
    { label: 'Drones', link: '/applications/drones/' },
    {
      label: 'Lead-acid to lithium upgrade',
      link: '/applications/lead-to-lithium/',
    },
  ],
} as const;

export const productRange: ProductRange = {
  heading: 'Standard BMS Range',
  body: 'Product range available on request',
  // TODO: 型号资料齐全后，按场景展示型号卡片（串数、电压、持续电流、通信方式）
};

export const selection: Selection = {
  heading: 'How to Choose Your BMS',
  items: [
    'Battery chemistry',
    'Series count',
    'Operating voltage',
    'Continuous and peak current',
    'Communication interface',
    'Application environment',
  ],
  note: 'The more details you share, the more accurate our recommendation.',
  cta: { label: 'Send Your Pack Details', link: '/contact/' },
};

// Supporting capabilities. Never described as manufactured or delivered in-house by us.
export const supportingSystems: SupportingSystems = {
  heading: 'Complete Systems',
  body: 'For complete systems, we can also support PCS, EMS and microgrid solutions. Details on request.',
};

// Kept as data (not hard-coded in the template) so all copy stays in this file.
export const processHeading = 'How We Work';

export const process: ProcessStep[] = [
  {
    title: 'Share your requirements',
    description:
      'Tell us your application, battery chemistry, series count and expected current.',
    confirmed: false,
  },
  {
    title: 'Technical confirmation and quotation',
    description:
      'We check the model against your pack and inverter, then send pricing and lead time.',
    confirmed: false,
  },
  {
    title: 'Samples and delivery',
    description:
      'Samples and bulk orders are arranged after the configuration is confirmed.',
    confirmed: false,
  },
];

export const trust: TrustItem[] = [
  { label: '[TODO: product image]' },
  { label: '[TODO: specifications]' },
  { label: '[TODO: certifications, only after supplier confirmation]' },
];

export const finalCta: FinalCta = {
  heading: 'Ready to find the right BMS for your application?',
  note: 'Share your application, cell type, voltage and current, and we will reply within 24 hours.',
  button: { label: 'Request a BMS Quote', link: '/contact/' },
};

// Small UI labels rendered by the template. Kept here so no copy lives in the markup.
export const labels = {
  processUnconfirmed: 'To be confirmed',
} as const;
