// Real BMS models, sourced from the verified landing-page copy (物料/落地页) and the datasheets.
// Reused by /products/ and /products/bms/.

export interface ProductModel {
  name: string;
  summary: string;
  link: string;
}

export const bmsModels: ProductModel[] = [
  {
    name: 'BA435-N',
    summary:
      '15S LiFePO4 BMS. 100 A continuous charge and discharge across a 36–60 V pack, with RS485 + RS232 and Modbus-RTU.',
    link: '/products/ba435-n/',
  },
  {
    name: 'KS24200-HL02',
    summary:
      '4S LiFePO4 BMS. Same-port charge and discharge, up to 4S4P parallel. No communication interface — a protection board for 4S packs.',
    link: '/products/ks24200-hl02/',
  },
];
