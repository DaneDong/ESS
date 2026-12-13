// Real BMS models, sourced from the verified landing-page copy (物料/落地页) and the datasheets.
// Reused by /products/, /products/bms/ and the homepage "Standard BMS Range" section.
// Every field below comes from the product detail pages (src/pages/products/*.astro).

export interface ProductModel {
  name: string;
  summary: string;
  link: string;
  // Fields shown on the homepage product cards. Sourced from the detail pages.
  scenario: string; // one of the four homepage scenario titles
  series: string;
  voltage: string;
  current: string;
  communication: string;
  image?: string; // no product image is committed to the repo yet
}

export const bmsModels: ProductModel[] = [
  {
    name: 'BA435-N',
    summary:
      '15S LiFePO4 BMS. 100 A continuous charge and discharge across a 36–60 V pack, with RS485 + RS232 and Modbus-RTU.',
    link: '/products/ba435-n/',
    scenario: 'Telecom backup power',
    series: '15S',
    voltage: '36–60 V',
    current: '100 A',
    communication: 'RS485 + RS232 (Modbus-RTU)',
    image: '/products/ba435-n.webp',
  },
  {
    name: 'KS24200-HL02',
    summary:
      '4S LiFePO4 BMS. Same-port charge and discharge, up to 4S4P parallel. No communication interface — a protection board for 4S packs.',
    link: '/products/ks24200-hl02/',
    scenario: 'E-Mobility',
    series: '4S',
    voltage: '14.6 V',
    current: '100 A',
    communication: 'None',
    image: '/products/ks24200.webp',
  },
];
