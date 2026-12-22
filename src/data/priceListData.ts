export type PriceBrand = 'Eastman' | 'V-Guard';

export type PriceCategory =
  | 'Batteries'
  | 'Lithium Batteries'
  | 'Inverters'
  | 'Solar Panels';

export interface PriceListItem {
  id: string;
  brand: PriceBrand;
  category: PriceCategory;
  series: string;
  model: string;
  /** Displayed specification column: Capacity (e.g. '120 Ah', '50 Wp'), VA ('750 VA'), Voltage ('12V'), or Type ('Tall Tubular'). */
  specPrimary: string;
  /** Optional secondary spec note (e.g. '12.8V 100Ah' or '750 VA'). */
  specSecondary?: string;
  /** Normalized battery Ah for capacity filtering when available. */
  capacityAh?: number;
  warranty?: string;
  /** Exact formatted price string when published in the supplied price list. */
  priceDisplay?: string;
  /** Numeric price for sorting low-to-high / high-to-low. */
  priceNumeric?: number;
}

export const PRICE_BRANDS: PriceBrand[] = ['Eastman', 'V-Guard'];

export const PRICE_CATEGORIES: PriceCategory[] = [
  'Batteries',
  'Lithium Batteries',
  'Inverters',
  'Solar Panels',
];

export const PRICE_LIST_META = {
  eastmanDate: '01 December 2026',
  vguardEffectiveDate: '20 December 2026',
  vguardTerms: [
    'Additional discount may be available for volume quantities.',
    'Prices are inclusive of GST.',
    'Additional warranty through the Rishta App may be available at extra cost.',
  ],
  disclaimer:
    'Prices and stock availability may change. Please contact us to confirm the latest price before purchasing.',
} as const;

export const PRICE_LIST_ITEMS: PriceListItem[] = [
  // ================= EASTMAN BATTERIES =================
  {
    id: 'eastman-ec15048st',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'City Max Series',
    model: 'EC15048ST',
    specPrimary: '120 Ah',
    capacityAh: 120,
    warranty: '24+24 months',
    priceDisplay: '₹7,950',
    priceNumeric: 7950,
  },
  {
    id: 'eastman-emss100048tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS100048TT',
    specPrimary: '100 Ah',
    capacityAh: 100,
    warranty: '24+24 months',
    priceDisplay: '₹8,960',
    priceNumeric: 8960,
  },
  {
    id: 'eastman-emss140072stt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS140072STT',
    specPrimary: '120 Ah',
    capacityAh: 120,
    warranty: '36+36 months',
    priceDisplay: '₹9,670',
    priceNumeric: 9670,
  },
  {
    id: 'eastman-emss150060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS150060TT',
    specPrimary: '150 Ah',
    capacityAh: 150,
    warranty: '36+24 months',
    priceDisplay: '₹10,990',
    priceNumeric: 10990,
  },
  {
    id: 'eastman-emss160060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS160060TT',
    specPrimary: '160 Ah',
    capacityAh: 160,
    warranty: '36+24 months',
    priceDisplay: '₹11,750',
    priceNumeric: 11750,
  },
  {
    id: 'eastman-emss200060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Smart Series',
    model: 'EMSS200060TT',
    specPrimary: '200 Ah',
    capacityAh: 200,
    warranty: '36+24 months',
    priceDisplay: '₹14,950',
    priceNumeric: 14950,
  },
  {
    id: 'eastman-ed2300tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Dawn Series',
    model: 'ED2300TT',
    specPrimary: '200 Ah',
    capacityAh: 200,
    warranty: '36+36 months',
    priceDisplay: '₹15,650',
    priceNumeric: 15650,
  },
  {
    id: 'eastman-em25060tt',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Regular Series',
    model: 'EM25060TT',
    specPrimary: '250 Ah',
    capacityAh: 250,
    warranty: '36+24 months',
    priceDisplay: '₹19,250',
    priceNumeric: 19250,
  },
  {
    id: 'eastman-em300p',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Regular Series',
    model: 'EM300P',
    specPrimary: '300 Ah',
    capacityAh: 300,
    warranty: '60+60 months',
    priceDisplay: '₹27,790',
    priceNumeric: 27790,
  },
  {
    id: 'eastman-em400p',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Regular Series',
    model: 'EM400P',
    specPrimary: '400 Ah',
    capacityAh: 400,
    warranty: '60+60 months',
    priceDisplay: '₹36,200',
    priceNumeric: 36200,
  },
  {
    id: 'eastman-em15048jst',
    brand: 'Eastman',
    category: 'Batteries',
    series: 'Special Series',
    model: 'EM15048JST',
    specPrimary: '150 Ah',
    capacityAh: 150,
    warranty: '24+24 months',
    priceDisplay: '₹10,300',
    priceNumeric: 10300,
  },

  // ================= EASTMAN SOLAR PANEL =================
  {
    id: 'eastman-panel-50wp',
    brand: 'Eastman',
    category: 'Solar Panels',
    series: 'Eastman Solar Panel',
    model: 'Eastman Solar Panel',
    specPrimary: '50 Wp',
    priceDisplay: '₹1,650',
    priceNumeric: 1650,
  },

  // ================= EASTMAN INVERTERS =================
  {
    id: 'eastman-wattrix-750',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Wattrix Model',
    model: 'WATTRIX 750/12V',
    specPrimary: '750 VA',
    warranty: '36 months',
    priceDisplay: '₹3,950',
    priceNumeric: 3950,
  },
  {
    id: 'eastman-sino-spark-1150',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Spark Model',
    model: 'SINO SPARK 1150/12V',
    specPrimary: '850 VA',
    warranty: '36 months',
    priceDisplay: '₹5,150',
    priceNumeric: 5150,
  },
  {
    id: 'eastman-sino-spark-1350',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Spark Model',
    model: 'SINO SPARK 1350/12V',
    specPrimary: '1150 VA',
    warranty: '36 months',
    priceDisplay: '₹5,650',
    priceNumeric: 5650,
  },
  {
    id: 'eastman-sino-spark-1600',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Spark Model',
    model: 'SINO SPARK 1600/12V',
    specPrimary: '1350 VA',
    warranty: '36 months',
    priceDisplay: '₹6,100',
    priceNumeric: 6100,
  },
  {
    id: 'eastman-omega-700',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 700/12V',
    specPrimary: '700 VA',
    warranty: '48 months',
    priceDisplay: '₹4,300',
    priceNumeric: 4300,
  },
  {
    id: 'eastman-omega-850',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 850/12V',
    specPrimary: '850 VA',
    warranty: '48 months',
    priceDisplay: '₹4,650',
    priceNumeric: 4650,
  },
  {
    id: 'eastman-omega-1000',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 1000/12V',
    specPrimary: '1000 VA',
    warranty: '48 months',
    priceDisplay: '₹5,600',
    priceNumeric: 5600,
  },
  {
    id: 'eastman-omega-1200',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 1200/12V',
    specPrimary: '1200 VA',
    warranty: '48 months',
    priceDisplay: '₹6,400',
    priceNumeric: 6400,
  },
  {
    id: 'eastman-omega-1500',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 1500/12V',
    specPrimary: '1500 VA',
    warranty: '48 months',
    priceDisplay: '₹7,550',
    priceNumeric: 7550,
  },
  {
    id: 'eastman-omega-2000',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Omega Model',
    model: 'OMEGA 2000/24V',
    specPrimary: '2000 VA',
    warranty: '48 months',
    priceDisplay: '₹9,600',
    priceNumeric: 9600,
  },
  {
    id: 'eastman-sino-2500',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Model',
    model: 'SINO 2500/24V',
    specPrimary: '2500 VA',
    warranty: '60 months',
    priceDisplay: '₹18,160',
    priceNumeric: 18160,
  },
  {
    id: 'eastman-sino-4000',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Model',
    model: 'SINO 4000/48V',
    specPrimary: '4000 VA',
    warranty: '60 months',
    priceDisplay: '₹23,490',
    priceNumeric: 23490,
  },
  {
    id: 'eastman-sino-5500',
    brand: 'Eastman',
    category: 'Inverters',
    series: 'Sino Model',
    model: 'SINO 5500/48V',
    specPrimary: '5500 VA',
    warranty: '60 months',
    priceDisplay: '₹35,550',
    priceNumeric: 35550,
  },

  // ================= V-GUARD INVERTERS =================
  {
    id: 'vguard-jaadoo-400',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Jaadoo Series',
    model: 'JAADOO 400/250W',
    specPrimary: '12V',
    warranty: '12 months',
  },
  {
    id: 'vguard-jaadoo-750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Jaadoo Series',
    model: 'JAADOO 750/540W',
    specPrimary: '12V',
    warranty: '36 months',
  },
  {
    id: 'vguard-jaadoo-1150',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Jaadoo Series',
    model: 'JAADOO 1150 MILI/760W',
    specPrimary: '12V',
    warranty: '36 months',
  },
  {
    id: 'vguard-prime-800',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 800 MILI/520W',
    specPrimary: '12V',
    warranty: '36 months',
  },
  {
    id: 'vguard-prime-1000',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1000 MILI/660W',
    specPrimary: '12V',
    warranty: '36 months',
  },
  {
    id: 'vguard-prime-1250',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1250 MILI/800W',
    specPrimary: '12V',
    warranty: '36 months',
  },
  {
    id: 'vguard-prime-1550',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1550 MILI/940W',
    specPrimary: '12V',
    warranty: '36 months',
  },
  {
    id: 'vguard-prime-1650',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1650 MILI/1120W',
    specPrimary: '12V',
    warranty: '36 months',
  },
  {
    id: 'vguard-prime-1750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 1750 MILI/1260W',
    specPrimary: '24V',
    warranty: '36 months',
  },
  {
    id: 'vguard-prime-2250',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'Mili Series',
    model: 'PRIME 2250 MILI/1640W',
    specPrimary: '24V',
    warranty: '36 months',
  },
  {
    id: 'vguard-smart-3750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'HKVA (Wifi+Bluetooth)',
    model: 'SMART 3750/2550W',
    specPrimary: '36V',
    warranty: '24 months',
  },
  {
    id: 'vguard-smart-4750',
    brand: 'V-Guard',
    category: 'Inverters',
    series: 'HKVA (Wifi+Bluetooth)',
    model: 'SMART 4750/3350W',
    specPrimary: '48V',
    warranty: '24 months',
  },

  // ================= V-GUARD BATTERIES =================
  {
    id: 'vguard-vj100',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VJ100/80AH',
    specPrimary: 'Semi Tall',
    specSecondary: '80 Ah',
    capacityAh: 80,
    warranty: '51 months (27+24)',
  },
  {
    id: 'vguard-vj140p',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VJ140P/100AH',
    specPrimary: 'Semi Tall',
    specSecondary: '100 Ah',
    capacityAh: 100,
    warranty: '51 months (27+24)',
  },
  {
    id: 'vguard-vj145',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VJ145/135AH',
    specPrimary: 'Tall Tubular',
    specSecondary: '135 Ah',
    capacityAh: 135,
    warranty: '52 months (28+24)',
  },
  {
    id: 'vguard-vt150p',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT150P',
    specPrimary: 'Tall Tubular',
    warranty: '63 months (39+24)',
  },
  {
    id: 'vguard-vt160p',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT160P',
    specPrimary: 'Tall Tubular',
    warranty: '63 months (39+24)',
  },
  {
    id: 'vguard-vt200s',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT200S/200AH',
    specPrimary: 'Tall Tubular',
    specSecondary: '200 Ah',
    capacityAh: 200,
    warranty: '54 months (30+24)',
  },
  {
    id: 'vguard-vt220',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT220/205AH',
    specPrimary: 'Tall Tubular',
    specSecondary: '205 Ah',
    capacityAh: 205,
    warranty: '66 months (42+24)',
  },
  {
    id: 'vguard-vt245',
    brand: 'V-Guard',
    category: 'Batteries',
    series: 'V-Guard Battery Range',
    model: 'VT245/220AH',
    specPrimary: 'Tall Tubular',
    specSecondary: '220 Ah',
    capacityAh: 220,
    warranty: '78 months (42+36)',
  },
  {
    id: 'vguard-li-energy-110',
    brand: 'V-Guard',
    category: 'Lithium Batteries',
    series: 'V-Guard Lithium Battery',
    model: 'LI-ENERGY 1.10',
    specPrimary: 'Lithium-ion, 12.8V 100Ah',
    capacityAh: 100,
    warranty: '5 years',
  },
];

export const BATTERY_CAPACITY_FILTERS: number[] = Array.from(
  new Set(
    PRICE_LIST_ITEMS.map((item) => item.capacityAh).filter(
      (cap): cap is number => typeof cap === 'number'
    )
  )
).sort((a, b) => a - b);

export type PriceSortOrder = 'default' | 'low-to-high' | 'high-to-low';

export function filterAndSortPriceItems(
  items: PriceListItem[],
  options: {
    brand: 'All' | PriceBrand;
    category: 'All' | PriceCategory;
    capacityAh: 'All' | number;
    search: string;
    sortOrder: PriceSortOrder;
  }
): PriceListItem[] {
  const q = options.search.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (options.brand !== 'All' && item.brand !== options.brand) return false;
    if (options.category !== 'All' && item.category !== options.category) return false;
    if (options.capacityAh !== 'All' && item.capacityAh !== options.capacityAh) return false;
    if (q) {
      const hay = `${item.brand} ${item.category} ${item.series} ${item.model} ${item.specPrimary} ${item.specSecondary ?? ''} ${item.warranty ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (options.sortOrder === 'default') {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    const aHas = typeof a.priceNumeric === 'number';
    const bHas = typeof b.priceNumeric === 'number';
    if (aHas && !bHas) return -1;
    if (!aHas && bHas) return 1;
    if (!aHas && !bHas) return 0;
    return options.sortOrder === 'low-to-high'
      ? (a.priceNumeric ?? 0) - (b.priceNumeric ?? 0)
      : (b.priceNumeric ?? 0) - (a.priceNumeric ?? 0);
  });
}
