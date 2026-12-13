// Application scenario pages copy. Scene titles match the homepage scenarios
// (src/content/home.ts) so names and links stay consistent. Models are pulled from
// src/content/products.ts by the scenario title — nothing is invented here.

import { bmsModels } from './products';

export interface ApplicationScenario {
  slug: string;
  title: string;
  intro: string[];
}

export const applicationScenarios: ApplicationScenario[] = [
  {
    slug: 'residential-storage',
    title: 'Residential energy storage',
    intro: [
      'Home storage packs are sized to the inverter, so the BMS must match the series count and the charge profile of your system.',
      'Protection keeps the pack safe indoors: cell balancing, overcharge and over-discharge protection, and temperature control.',
    ],
  },
  {
    slug: 'telecom-backup',
    title: 'Telecom backup power',
    intro: [
      'Telecom sites run on battery backup, so the BMS keeps the pack charged, balanced and protected around the clock.',
      'Pack state is reported over a serial link so the site can be monitored and maintained without frequent visits.',
    ],
  },
  {
    slug: 'commercial-storage',
    title: 'Commercial & industrial storage',
    intro: [
      'Larger storage systems draw higher current and often run packs in parallel, so the BMS must handle the current and support parallel strings.',
      'Demand and cost control shape the charge and discharge schedule, which the BMS supports through its settings.',
    ],
  },
  {
    slug: 'light-ev',
    title: 'E-Mobility',
    intro: [
      'Two- and three-wheelers need a BMS that fits a compact pack and handles high-rate discharge.',
      'The board must stay small and light while protecting the cells during charge and ride.',
    ],
  },
  {
    slug: 'agv-robotics',
    title: 'AGV & robotics',
    intro: [
      'AGVs and mobile robots cycle often and need a BMS that protects the pack through repeated high-current cycles.',
      'Compact size and reliable protection keep the battery working in tight, moving equipment.',
    ],
  },
  {
    slug: 'drones',
    title: 'Drones',
    intro: [
      'Drone packs are discharged at high rates and need protection against overcurrent and cell imbalance.',
      'A lightweight BMS keeps the pack within the weight budget while protecting the cells.',
    ],
  },
  {
    slug: 'lead-to-lithium',
    title: 'Lead-acid to lithium upgrade',
    intro: [
      'Sites already built around lead-acid batteries can move to lithium when the BMS matches the existing charge setup and voltage class.',
      'The change should not require reworking the charger or the pack layout.',
    ],
  },
];

export const scenarioSections = {
  recommended: 'Recommended BMS',
  whatWeNeed: 'What we need from you',
  noModels: 'Contact us for model recommendations.',
} as const;

export const modelsFor = (title: string): typeof bmsModels =>
  bmsModels.filter((model) => model.scenario === title);
