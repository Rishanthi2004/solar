export type CatalogueBrand = 'Eastman' | 'V-Guard';

export type CatalogueCategory =
  | 'Batteries'
  | 'Lithium Batteries'
  | 'Inverters'
  | 'Solar Panels';

export interface CatalogueItem {
  id: string;
  brand: CatalogueBrand;
  category: CatalogueCategory;
  series: string;
  model: string;
  /** Battery type (e.g. 'Semi Tall', 'Tall Tubular', 'Lithium-ion') or inverter rating ('750 VA'). */
  specPrimary?: string;
  /** Capacity display string when available (e.g. '120 Ah', '50 Wp', '100 Ah'). */
  capacityDisplay?: string;
  /** Numeric battery capacity in Ah for capacity filtering. */
  capacityAh?: number;
  /** Operating voltage when specified (e.g. '12V', '12.8V', '24V', '36V', '48V'). */
  voltage?: string;
  /** Exact warranty text from the manufacturer sheet. */
  warranty?: string;
  /** Representative realistic product photo path. */
  image: string;
}

export const CATALOGUE_BRANDS: CatalogueBrand[] = ['Eastman', 'V-Guard'];

export const CATALOGUE_CATEGORIES: CatalogueCategory[] = [
  'Batteries',
  'Lithium Batteries',
  'Inverters',
  'Solar Panels',
];

const IMG_BATTERY = '/images/product_solar_battery_1797587190408.jpg';
const IMG_LITHIUM = '/images/about_solar_engineering_1797587188974.jpg';
const IMG_INVERTER = '/images/product_solar_inverter_1797587191754.jpg';
const IMG_PANEL = '/images/product_solar_panel_1797587191839.jpg';

export const CATALOGUE_ITEMS: CatalogueItem[] = [
  // ================= EASTMAN BATTERIES =================
  {
    id: 'eastman-ec15048st',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'City Max',
    model: 'EC15048ST',
    capacityDisplay: '120 Ah',
    capacityAh: 120,
    warranty: '24+24 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-emss100048tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS100048TT',
    capacityDisplay: '100 Ah',
    capacityAh: 100,
    warranty: '24+24 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-emss140072stt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS140072STT',
    capacityDisplay: '120 Ah',
    capacityAh: 120,
    warranty: '36+36 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-emss150060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS150060TT',
    capacityDisplay: '150 Ah',
    capacityAh: 150,
    warranty: '36+24 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-emss160060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS160060TT',
    capacityDisplay: '160 Ah',
    capacityAh: 160,
    warranty: '36+24 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-emss200060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS200060TT',
    capacityDisplay: '200 Ah',
    capacityAh: 200,
    warranty: '36+24 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-ed2300tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Dawn Series',
    model: 'ED2300TT',
    capacityDisplay: '200 Ah',
    capacityAh: 200,
    warranty: '36+36 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-em25060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Regular Series',
    model: 'EM25060TT',
    capacityDisplay: '250 Ah',
    capacityAh: 250,
    warranty: '36+24 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-em300p',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Regular Series',
    model: 'EM300P',
    capacityDisplay: '300 Ah',
    capacityAh: 300,
    warranty: '60+60 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-em400p',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Regular Series',
    model: 'EM400P',
    capacityDisplay: '400 Ah',
    capacityAh: 400,
    warranty: '60+60 months',
    image: IMG_BATTERY,
  },
  {
    id: 'eastman-em15048jst',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Special Series',
    model: 'EM15048JST',
    capacityDisplay: '150 Ah',
    capacityAh: 150,
    warranty: '24+24 months',
    image: IMG_BATTERY,
  },

  // ================= EASTMAN SOLAR PANEL =================
  {
    id: 'eastman-panel-50wp',
    brand: 'Eastman',
    category: 'Solar Panels',
    series: 'Eastman Solar Panel',
    model: 'Eastman Solar Panel',
    capacityDisplay: '50 Wp',
    image: IMG_PANEL,
  },

  // ================= EASTMAN INVERTERS =================
  {
    id: 'eastman-wattrix-750',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Wattrix Model',
    model: 'WATTRIX 750/12V',
    specPrimary: '750 VA',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-sino-spark-1150',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Spark Model',
    model: 'SINO SPARK 1150/12V',
    specPrimary: '850 VA',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-sino-spark-1350',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Spark Model',
    model: 'SINO SPARK 1350/12V',
    specPrimary: '1150 VA',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-sino-spark-1600',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Spark Model',
    model: 'SINO SPARK 1600/12V',
    specPrimary: '1350 VA',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-omega-700',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 700/12V',
    specPrimary: '700 VA',
    voltage: '12V',
    warranty: '48 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-omega-850',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 850/12V',
    specPrimary: '850 VA',
    voltage: '12V',
    warranty: '48 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-omega-1000',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 1000/12V',
    specPrimary: '1000 VA',
    voltage: '12V',
    warranty: '48 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-omega-1200',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 1200/12V',
    specPrimary: '1200 VA',
    voltage: '12V',
    warranty: '48 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-omega-1500',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 1500/12V',
    specPrimary: '1500 VA',
    voltage: '12V',
    warranty: '48 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-omega-2000',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 2000/24V',
    specPrimary: '2000 VA',
    voltage: '24V',
    warranty: '48 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-sino-2500',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Model',
    model: 'SINO 2500/24V',
    specPrimary: '2500 VA',
    voltage: '24V',
    warranty: '60 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-sino-4000',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Model',
    model: 'SINO 4000/48V',
    specPrimary: '4000 VA',
    voltage: '48V',
    warranty: '60 months',
    image: IMG_INVERTER,
  },
  {
    id: 'eastman-sino-5500',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Model',
    model: 'SINO 5500/48V',
    specPrimary: '5500 VA',
    voltage: '48V',
    warranty: '60 months',
    image: IMG_INVERTER,
  },

  // ================= V-GUARD INVERTERS =================
  {
    id: 'vguard-jaadoo-400',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Jaadoo Series',
    model: 'JAADOO 400/250W',
    voltage: '12V',
    warranty: '12 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-jaadoo-750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Jaadoo Series',
    model: 'JAADOO 750/540W',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-jaadoo-1150',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Jaadoo Series',
    model: 'JAADOO 1150 MILI/760W',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-prime-800',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 800 MILI/520W',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-prime-1000',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1000 MILI/660W',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-prime-1250',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1250 MILI/800W',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-prime-1550',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1550 MILI/940W',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-prime-1650',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1650 MILI/1120W',
    voltage: '12V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-prime-1750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1750 MILI/1260W',
    voltage: '24V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-prime-2250',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 2250 MILI/1640W',
    voltage: '24V',
    warranty: '36 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-smart-3750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'HKVA (Wifi+Bluetooth)',
    model: 'SMART 3750/2550W',
    voltage: '36V',
    warranty: '24 months',
    image: IMG_INVERTER,
  },
  {
    id: 'vguard-smart-4750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'HKVA (Wifi+Bluetooth)',
    model: 'SMART 4750/3350W',
    voltage: '48V',
    warranty: '24 months',
    image: IMG_INVERTER,
  },

  // ================= V-GUARD BATTERIES =================
  {
    id: 'vguard-vj100',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VJ100/80AH',
    specPrimary: 'Semi Tall',
    capacityDisplay: '80 Ah',
    capacityAh: 80,
    warranty: '51 months (27+24)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-vj140p',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VJ140P/100AH',
    specPrimary: 'Semi Tall',
    capacityDisplay: '100 Ah',
    capacityAh: 100,
    warranty: '51 months (27+24)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-vj145',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VJ145/135AH',
    specPrimary: 'Tall Tubular',
    capacityDisplay: '135 Ah',
    capacityAh: 135,
    warranty: '52 months (28+24)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-vt150p',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT150P',
    specPrimary: 'Tall Tubular',
    warranty: '63 months (39+24)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-vt160p',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT160P',
    specPrimary: 'Tall Tubular',
    warranty: '63 months (39+24)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-vt200s',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT200S/200AH',
    specPrimary: 'Tall Tubular',
    capacityDisplay: '200 Ah',
    capacityAh: 200,
    warranty: '54 months (30+24)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-vt220',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT220/205AH',
    specPrimary: 'Tall Tubular',
    capacityDisplay: '205 Ah',
    capacityAh: 205,
    warranty: '66 months (42+24)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-vt245',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT245/220AH',
    specPrimary: 'Tall Tubular',
    capacityDisplay: '220 Ah',
    capacityAh: 220,
    warranty: '78 months (42+36)',
    image: IMG_BATTERY,
  },
  {
    id: 'vguard-li-energy-110',
    brand: 'V-Guard',
    category: 'Lithium Batteries',
    series: 'V-Guard Lithium-ion Battery',
    model: 'LI-ENERGY 1.10',
    specPrimary: 'Lithium-ion',
    capacityDisplay: '100 Ah',
    capacityAh: 100,
    voltage: '12.8V',
    warranty: '5 years',
    image: IMG_LITHIUM,
  },
];

export const BATTERY_CAPACITY_FILTERS: number[] = Array.from(
  new Set(
    CATALOGUE_ITEMS.map((item) => item.capacityAh).filter(
      (cap): cap is number => typeof cap === 'number'
    )
  )
).sort((a, b) => a - b);

export const VOLTAGE_FILTERS: string[] = Array.from(
  new Set(
    CATALOGUE_ITEMS.map((item) => item.voltage).filter(
      (v): v is string => typeof v === 'string' && v.length > 0
    )
  )
).sort((a, b) => parseFloat(a) - parseFloat(b));

export function filterCatalogueItems(
  items: CatalogueItem[],
  options: {
    brand: 'All' | CatalogueBrand;
    category: 'All' | CatalogueCategory;
    capacityAh: 'All' | number;
    voltage: 'All' | string;
    search: string;
  }
): CatalogueItem[] {
  const q = options.search.trim().toLowerCase();

  return items.filter((item) => {
    if (options.brand !== 'All' && item.brand !== options.brand) return false;
    if (options.category !== 'All' && item.category !== options.category) return false;
    if (options.capacityAh !== 'All' && item.capacityAh !== options.capacityAh) return false;
    if (options.voltage !== 'All' && item.voltage !== options.voltage) return false;
    if (q) {
      const hay = `${item.brand} ${item.category} ${item.series} ${item.model} ${item.specPrimary ?? ''} ${item.capacityDisplay ?? ''} ${item.voltage ?? ''} ${item.warranty ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
