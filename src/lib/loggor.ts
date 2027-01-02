// Företagens egna loggor i public/loggor. Hämtade 2027-01-02 från företagens webbplatser, utom E.ON, Panasonic,
// Samsung, SolarEdge, Tesla, Toshiba, Trina Solar och Zaptec som kommer från Wikimedia Commons. De visas oförändrade, bara beskurna till kanten.
// bakgrund: "mork" för vita loggor som behöver en mörk platta.
// Saknas ett företag här (GoodWe, Wallbox, Homevolt) visas bara namnet som text.
export type Logga = { namn: string; fil: string; kvot: number; bakgrund?: "mork" };

export const LOGGOR: Record<string, Logga> = {
  checkwatt: { namn: "CheckWatt", fil: "checkwatt.svg", kvot: 5.042 },
  flower: { namn: "Flower", fil: "flower.svg", kvot: 4.633 },
  tibber: { namn: "Tibber", fil: "tibber.svg", kvot: 3.546 },
  greenely: { namn: "Greenely", fil: "greenely.webp", kvot: 5.538 },
  "svea-solar": { namn: "Svea Solar", fil: "svea-solar.svg", kvot: 2 },
  vattenfall: { namn: "Vattenfall", fil: "vattenfall.svg", kvot: 6.494 },
  enequi: { namn: "ENEQUI", fil: "enequi.webp", kvot: 4.557 },
  emaldo: { namn: "Emaldo", fil: "emaldo.svg", kvot: 5.172 },
  bixia: { namn: "Bixia", fil: "bixia.svg", kvot: 4.359 },
  eon: { namn: "E.ON", fil: "eon.svg", kvot: 3.414 },
  fortum: { namn: "Fortum", fil: "fortum.svg", kvot: 4.246 },
  huawei: { namn: "Huawei", fil: "huawei.svg", kvot: 4.576 },
  sungrow: { namn: "Sungrow", fil: "sungrow.svg", kvot: 6.316 },
  saj: { namn: "SAJ", fil: "saj.webp", kvot: 3.789, bakgrund: "mork" },
  solax: { namn: "SolaX", fil: "solax.webp", kvot: 3.75 },
  sigenergy: { namn: "Sigenergy", fil: "sigenergy.webp", kvot: 5.143, bakgrund: "mork" },
  fronius: { namn: "Fronius", fil: "fronius.webp", kvot: 3.6 },
  solaredge: { namn: "SolarEdge", fil: "solaredge.svg", kvot: 4.921 },
  foxess: { namn: "FoxESS", fil: "foxess.webp", kvot: 1.781 },
  deye: { namn: "Deye", fil: "deye.svg", kvot: 2.508 },
  growatt: { namn: "Growatt", fil: "growatt.webp", kvot: 5.871 },
  byd: { namn: "BYD", fil: "byd.webp", kvot: 1.669 },
  pylontech: { namn: "Pylontech", fil: "pylontech.svg", kvot: 4.918 },
  tesla: { namn: "Tesla", fil: "tesla.svg", kvot: 7.679 },
  pixii: { namn: "Pixii", fil: "pixii.webp", kvot: 2.093, bakgrund: "mork" },
  aiko: { namn: "AIKO", fil: "aiko.svg", kvot: 3.797, bakgrund: "mork" },
  longi: { namn: "LONGi", fil: "longi.webp", kvot: 2.571 },
  trina: { namn: "Trina Solar", fil: "trina.svg", kvot: 4.489 },
  qcells: { namn: "Qcells", fil: "qcells.svg", kvot: 3.64 },
  ferroamp: { namn: "Ferroamp", fil: "ferroamp.webp", kvot: 3.844 },
  easee: { namn: "Easee", fil: "easee.svg", kvot: 5.941 },
  zaptec: { namn: "Zaptec", fil: "zaptec.webp", kvot: 3.273 },
  garo: { namn: "GARO", fil: "garo.webp", kvot: 2.628 },
  "charge-amps": { namn: "Charge Amps", fil: "charge-amps.svg", kvot: 10.345 },
  shelly: { namn: "Shelly", fil: "shelly.svg", kvot: 3.612 },
  tapo: { namn: "TP-Link Tapo", fil: "tapo.svg", kvot: 2.521 },
  eve: { namn: "Eve", fil: "eve.webp", kvot: 2.758 },
  tado: { namn: "tado°", fil: "tado.svg", kvot: 2.85 },
  netatmo: { namn: "Netatmo", fil: "netatmo.svg", kvot: 5.584 },
  aqara: { namn: "Aqara", fil: "aqara.svg", kvot: 3.478, bakgrund: "mork" },
  sensibo: { namn: "Sensibo", fil: "sensibo.webp", kvot: 3.956 },
  ebeco: { namn: "Ebeco", fil: "ebeco.svg", kvot: 5.843 },
  plejd: { namn: "Plejd", fil: "plejd.webp", kvot: 1 },
  "nabu-casa": { namn: "Nabu Casa", fil: "nabu-casa.svg", kvot: 5.405 },
  adax: { namn: "Adax", fil: "adax.svg", kvot: 7.582 },
  homewizard: { namn: "HomeWizard", fil: "homewizard.svg", kvot: 6.656 },
  quandify: { namn: "Quandify", fil: "quandify.webp", kvot: 1 },
  mill: { namn: "Mill", fil: "mill.svg", kvot: 2.19 },
  nibe: { namn: "NIBE", fil: "nibe.svg", kvot: 4.396 },
  ctc: { namn: "CTC", fil: "ctc.svg", kvot: 1 },
  ivt: { namn: "IVT", fil: "ivt.svg", kvot: 2.51, bakgrund: "mork" },
  thermia: { namn: "Thermia", fil: "thermia.svg", kvot: 4.494 },
  bosch: { namn: "Bosch", fil: "bosch.svg", kvot: 4.478 },
  daikin: { namn: "Daikin", fil: "daikin.svg", kvot: 4.762 },
  mitsubishi: { namn: "Mitsubishi Electric", fil: "mitsubishi.svg", kvot: 2.4 },
  panasonic: { namn: "Panasonic", fil: "panasonic.svg", kvot: 6.492 },
  samsung: { namn: "Samsung", fil: "samsung.svg", kvot: 6.522 },
  lg: { namn: "LG", fil: "lg.svg", kvot: 2.254 },
  toshiba: { namn: "Toshiba", fil: "toshiba.svg", kvot: 6.557 },
  vaillant: { namn: "Vaillant", fil: "vaillant.svg", kvot: 3.774 },
};

const nyckel = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f°.]/g, "").trim().replace(/[^a-z0-9]+/g, "-");

// Hittar loggan på slug, varumärke eller produktnamn: "Charge Amps Dawn" ger charge-amps, "TP-Link" ger tapo.
export function hittaLogga(namn: string): Logga | undefined {
  const n = nyckel(namn);
  if (n === "tp-link") return LOGGOR.tapo;
  if (Object.hasOwn(LOGGOR, n)) return LOGGOR[n];
  const k = Object.keys(LOGGOR).find((x) => n.startsWith(x + "-"));
  return k ? LOGGOR[k] : undefined;
}
