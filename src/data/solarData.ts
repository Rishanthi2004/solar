export const BUSINESS_INFO = {
  name: 'MASIMAGAM SOLAR AND BATTERY',
  shortName: 'MASIMAGAM SOLAR AND BATTERY',
  tagline: 'Three Solutions. One Trusted Name.',
  dealsIn: 'Solar Sales & Service · Battery Sales & Service',
  contactPerson: 'C. Janarthanam B.E.',
  overview:
    'Masimagam Solar & Batteries is a local solar and battery store on Salem Main Road, Opposite Matha School in Thottiyam. We supply and install solar panels, tubular and lithium batteries, on-grid and off-grid systems, UPS systems, solar pump sets, DC Home / RO setups, and CCTV cameras for homes, shops, and farms.',
  phoneDisplay: '+91 80567 89372',
  phoneHref: 'tel:+918056789372',
  whatsappNumber: '918056789372',
  address: 'Salem Main Road, Opposite Matha School, Thottiyam – 621215.',
  cardLandmark: 'Salem Main Road, Opposite Matha School, Thottiyam – 621215',
  addressNote: 'Opposite Matha School, Thottiyam, Trichy District',
  shortAddress: 'Salem Main Road, Opposite Matha School, Thottiyam – 621215',
  hours: '8:00 AM – 9:00 PM',
  hoursFull: 'Monday–Sunday, 8:00 AM–9:00 PM',
  rating: '5.0',
  ratingSource: '1 review on Google',
  ratingNote: 'Confirm current stock and availability with us directly.',
  brands: [
    'V-Guard',
    'Eastman',
    'Exide',
    'Amaron',
    'SF Sonic',
    'Luminous',
    'UTL',
    'Toraque',
    'Vion',
    'Intu',
  ],
  instagramUrl: 'https://www.instagram.com/masimagamsolarbatteries/',
  facebookVideoUrl:
    'https://www.facebook.com/search/videos/?q=Masi%20Magam%20Solar%20Thottiyam',
  googleMapsUrl: 'https://maps.app.goo.gl/k6hWeE2zFirumH2MA',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface BrandItem {
  name: string;
  tag: string;
  logoSrc?: string;
}

export const BATTERY_INVERTER_BRANDS: BrandItem[] = [
  { name: 'V-Guard', tag: 'Battery & Inverter', logoSrc: '/brands/vguard.png' },
  { name: 'Eastman', tag: 'Battery & Inverter', logoSrc: '/brands/eastman.png' },
  { name: 'Exide', tag: 'Battery & Inverter', logoSrc: '/brands/exide.png' },
  { name: 'Amaron', tag: 'Battery & Inverter', logoSrc: '/brands/amaron.png' },
  { name: 'SF Sonic', tag: 'Battery & Inverter', logoSrc: '/brands/sfsonic.png' },
  { name: 'Luminous', tag: 'Battery & Inverter', logoSrc: '/brands/luminous.png' },
  { name: 'UTL', tag: 'Solar & Inverter', logoSrc: '/brands/utl.png' },
];

export const LITHIUM_BATTERY_BRANDS: BrandItem[] = [
  { name: 'Eastman', tag: 'Lithium Battery', logoSrc: '/brands/eastman.png' },
  { name: 'Toraque', tag: 'Lithium Battery', logoSrc: '/brands/torque.png' },
  { name: 'Vion', tag: 'Lithium Battery' },
  { name: 'Intu', tag: 'Lithium Battery' },
  { name: 'V-Guard', tag: 'Lithium Battery', logoSrc: '/brands/vguard.png' },
];

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  image: string;
  iconKey: 'sun' | 'battery' | 'zap' | 'network' | 'droplets' | 'camera' | 'sprout' | 'wrench';
  whatsappMessage: string;
  systemTypeOption: string;
  requirementTypeOption: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'solar-installation',
    title: 'Solar Installation',
    shortDescription:
      'Clean rooftop solar panel mounting and wiring for houses, shops and offices.',
    image: '/images/hero_solar_architecture_1797587188129.jpg',
    iconKey: 'sun',
    whatsappMessage:
      'Hello, I would like to ask about Solar Installation for my building.',
    systemTypeOption: 'Solar Panels',
    requirementTypeOption: 'Home / Residential',
  },
  {
    id: 'battery-sales',
    title: 'Battery Sales',
    shortDescription:
      'Tubular, inverter and lithium batteries matched to your backup time needs.',
    image: '/images/product_solar_battery_1797587190408.jpg',
    iconKey: 'battery',
    whatsappMessage:
      'Hello, I am looking to buy a battery. Please share available brands and models.',
    systemTypeOption: 'Solar Battery',
    requirementTypeOption: 'Battery / Inverter Upgrade',
  },
  {
    id: 'ups-online-offline',
    title: 'UPS Online / Offline',
    shortDescription:
      'Online and Offline UPS units to keep computers, billing counters and office devices running.',
    image: '/images/service_ups_system.jpg',
    iconKey: 'zap',
    whatsappMessage:
      'Hello, I would like to enquire about Online / Offline UPS systems.',
    systemTypeOption: 'UPS (Online/Offline)',
    requirementTypeOption: 'UPS / DC Home / CCTV',
  },
  {
    id: 'solar-system-installation',
    title: 'Solar System Installation',
    shortDescription:
      'Complete on-grid and off-grid solar setups planned around the appliances you use.',
    image: '/images/product_ongrid_system_1797655741163.jpg',
    iconKey: 'network',
    whatsappMessage:
      'Hello, I would like to enquire about Solar System Installation.',
    systemTypeOption: 'On-Grid System',
    requirementTypeOption: 'Home / Residential',
  },
  {
    id: 'dc-home-ro',
    title: 'DC Home / RO',
    shortDescription:
      'DC solar home lighting setups and power support for RO water purifiers.',
    image: '/images/service_dc_home_ro.jpg',
    iconKey: 'droplets',
    whatsappMessage:
      'Hello, I would like to ask about DC Home / RO setups.',
    systemTypeOption: 'DC Home / RO / CCTV',
    requirementTypeOption: 'UPS / DC Home / CCTV',
  },
  {
    id: 'cctv-installation',
    title: 'CCTV Installation',
    shortDescription:
      'Security camera installation with backup power for homes, shops and farms.',
    image: '/images/service_cctv_installation.jpg',
    iconKey: 'camera',
    whatsappMessage:
      'Hello, I would like to enquire about CCTV Installation.',
    systemTypeOption: 'DC Home / RO / CCTV',
    requirementTypeOption: 'UPS / DC Home / CCTV',
  },
  {
    id: 'solar-pump-installation',
    title: 'Solar Pump Installation',
    shortDescription:
      'Solar water pump setups for borewells, open wells and farm irrigation.',
    image: '/images/solution_agri_solar_pump_1797587190650.jpg',
    iconKey: 'sprout',
    whatsappMessage:
      'Hello, I would like to ask about Solar Pump Installation for agriculture.',
    systemTypeOption: 'Solar Water Pump Set',
    requirementTypeOption: 'Agriculture / Farm Pump',
  },
  {
    id: 'mini-major-projects',
    title: 'Mini and Major Solar Projects',
    shortDescription:
      'Solar setups for small shops as well as larger schools, mills and commercial buildings.',
    image: '/images/solution_industrial_solar_1797655741642.jpg',
    iconKey: 'wrench',
    whatsappMessage:
      'Hello, I would like to enquire about a Mini or Major Solar Project.',
    systemTypeOption: 'Complete Project Guidance',
    requirementTypeOption: 'Industrial Project',
  },
];

export type ProductCategory =
  | 'Solar Panels'
  | 'Batteries'
  | 'Lithium Batteries'
  | 'Solar Inverters'
  | 'UPS Systems'
  | 'On-grid Systems'
  | 'Off-grid Systems'
  | 'Solar Pump Sets';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Solar Panels',
  'Batteries',
  'Lithium Batteries',
  'Solar Inverters',
  'UPS Systems',
  'On-grid Systems',
  'Off-grid Systems',
  'Solar Pump Sets',
];

export interface SolarProduct {
  id: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  fullDescription: string;
  image?: string;
  diagramType?: 'ongrid' | 'offgrid' | 'pump';
  specNote: string;
  sampleSpecs: { label: string; value: string }[];
  applications: string[];
  systemTypeOption: string;
  featured?: boolean;
}

export const SOLAR_PRODUCTS: SolarProduct[] = [
  {
    id: 'mono-perc-panel',
    name: 'Solar Panels',
    category: 'Solar Panels',
    shortDescription: 'Generate electricity from sunlight and use it for your everyday needs.',
    fullDescription:
      'Solar panels sized to fit your roof space and daily electrical usage at home, in a shop or on a farm.',
    image: '/images/product_solar_panel_1797587191839.jpg',
    specNote: 'Ask us for available panel sizes',
    sampleSpecs: [
      { label: 'Panel Types', value: 'Monocrystalline / Polycrystalline' },
      { label: 'System Sizing', value: 'Matched to your roof and daily load' },
      { label: 'Frame', value: 'Aluminum frame' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['House Roofs', 'Shops & Offices', 'Farms'],
    systemTypeOption: 'Solar Panels',
    featured: true,
  },
  {
    id: 'solar-tubular-battery',
    name: 'Tubular & Inverter Batteries',
    category: 'Batteries',
    shortDescription: 'Choose a battery that suits your power backup requirements.',
    fullDescription:
      'Tubular and inverter batteries from trusted brands so you have steady power backup during outages.',
    image: '/images/product_solar_battery_1797587190408.jpg',
    specNote: 'V-Guard · Eastman · Exide · Amaron · SF Sonic',
    sampleSpecs: [
      { label: 'Battery Type', value: 'Tubular / Inverter Battery' },
      { label: 'Voltage Setups', value: '12V / 24V / 48V' },
      { label: 'Common Use', value: 'Home inverter and off-grid backup' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['Home Backup', 'Shops', 'Off-Grid Systems'],
    systemTypeOption: 'Solar Battery',
    featured: true,
  },
  {
    id: 'lithium-battery-pack',
    name: 'Lithium Batteries',
    category: 'Lithium Batteries',
    shortDescription: 'Compact lithium batteries for regular daily charging and backup.',
    fullDescription:
      'Space-saving lithium battery packs suitable for homes, clinics and offices looking for compact storage.',
    image: '/images/about_solar_engineering_1797587188974.jpg',
    specNote: 'Eastman · Toraque · Vion · Intu · V-Guard',
    sampleSpecs: [
      { label: 'Battery Type', value: 'Lithium Storage Pack' },
      { label: 'Mounting', value: 'Wall or rack mounted' },
      { label: 'Use Case', value: 'Solar and inverter backup' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['Homes', 'Clinics & Offices', 'Solar Backups'],
    systemTypeOption: 'Solar Battery',
    featured: true,
  },
  {
    id: 'hybrid-solar-inverter',
    name: 'Solar Inverters',
    category: 'Solar Inverters',
    shortDescription: 'Convert solar and battery power to run your household appliances.',
    fullDescription:
      'Inverters that handle solar panels, battery charging and normal appliance loads in single-phase or three-phase setups.',
    image: '/images/product_solar_inverter_1797587191754.jpg',
    specNote: 'Single & Three Phase Options',
    sampleSpecs: [
      { label: 'Types', value: 'On-Grid / Off-Grid / Hybrid' },
      { label: 'Phase', value: 'Single & Three Phase' },
      { label: 'Output', value: 'Pure Sine Wave AC' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['Homes', 'Shops & Clinics', 'Workshops'],
    systemTypeOption: 'Solar Inverter',
  },
  {
    id: 'ups-online-offline-unit',
    name: 'UPS Systems',
    category: 'UPS Systems',
    shortDescription: 'Keep your essential electrical devices running during power cuts.',
    fullDescription:
      'Online and Offline UPS units to protect computers, billing machines, lab tools and office setups during sudden power cuts.',
    image: '/images/service_ups_system.jpg',
    specNote: 'Online & Offline Models',
    sampleSpecs: [
      { label: 'UPS Types', value: 'Online / Offline' },
      { label: 'Battery Support', value: 'Internal or external batteries' },
      { label: 'Common Use', value: 'PCs, POS counters and lab devices' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['Computers & Billing', 'Labs & Clinics', 'Offices'],
    systemTypeOption: 'UPS (Online/Offline)',
  },
  {
    id: 'ongrid-solar-kit',
    name: 'On-Grid Solar Systems',
    category: 'On-grid Systems',
    shortDescription: 'Connect solar panels to your existing EB grid supply for daytime use.',
    fullDescription:
      'A grid-connected solar setup without batteries, suited for homes, schools and shops that use most of their power during the day.',
    image: '/images/product_ongrid_system_1797655741163.jpg',
    specNote: 'Grid-Connected Setup',
    sampleSpecs: [
      { label: 'Setup', value: 'Solar Panels + Grid-Tie Inverter' },
      { label: 'Battery Required', value: 'No' },
      { label: 'Sizing', value: 'Based on roof space and EB usage' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['Homes', 'Commercial Shops', 'Schools'],
    systemTypeOption: 'On-Grid System',
    featured: true,
  },
  {
    id: 'offgrid-solar-kit',
    name: 'Off-Grid Solar Systems',
    category: 'Off-grid Systems',
    shortDescription: 'Store solar power in batteries so you have electricity day and night.',
    fullDescription:
      'Combines solar panels, an inverter and a battery bank so essential lights, fans and appliances keep working during power cuts.',
    image: '/images/product_offgrid_system_1797655740057.jpg',
    specNote: 'Solar Panels + Battery Backup',
    sampleSpecs: [
      { label: 'Setup', value: 'Panels + Inverter + Battery Bank' },
      { label: 'Power Cuts', value: 'Works during grid outages' },
      { label: 'Sizing', value: 'Planned around your backup hours' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['Houses', 'Farmhouses', 'Village Shops'],
    systemTypeOption: 'Off-Grid System',
  },
  {
    id: 'solar-water-pump-set',
    name: 'Solar Pump Sets',
    category: 'Solar Pump Sets',
    shortDescription: 'Solar-powered pumping solutions for agricultural water needs.',
    fullDescription:
      'Solar panel and pump controller sets for daytime water pumping from open wells and borewells on agricultural land.',
    image: '/images/solution_agri_solar_pump_1797587190650.jpg',
    specNote: 'For Borewells & Open Wells',
    sampleSpecs: [
      { label: 'Pump Options', value: 'Surface / Submersible' },
      { label: 'Controller', value: 'Solar DC / AC Pump Drive' },
      { label: 'Water Source', value: 'Open wells & borewells' },
      { label: 'Availability & Price', value: 'Confirmed on enquiry' },
    ],
    applications: ['Crop Fields', 'Orchards', 'Drip Irrigation'],
    systemTypeOption: 'Solar Water Pump Set',
  },
];

export interface SolarSolution {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  image?: string;
  diagramType?: 'ongrid' | 'offgrid' | 'commercial' | 'industrial' | 'pump';
  benefits: string[];
  applications: string[];
  requirementType: string;
  systemType: string;
}

export const SOLAR_SOLUTIONS: SolarSolution[] = [
  {
    id: 'residential',
    title: 'Residential Solar',
    shortLabel: 'Residential',
    summary: 'Solar and battery setups planned for everyday home appliances and lights.',
    image: '/images/hero_solar_architecture_1797587188129.jpg',
    benefits: [
      'Run lights, fans, TV and home appliances smoothly',
      'Battery backup keeps power on during outages',
      'Sized around your roof space and monthly bill',
    ],
    applications: ['Independent Houses', 'Apartments', 'Inverter Upgrades'],
    requirementType: 'Home / Residential',
    systemType: 'Off-Grid System',
  },
  {
    id: 'commercial',
    title: 'Commercial Solar',
    shortLabel: 'Commercial',
    summary: 'Practical solar and UPS options for shops, clinics, offices and schools.',
    image: '/images/solution_industrial_solar_1797655741642.jpg',
    benefits: [
      'Supports daytime lights, computers, printers and AC units',
      'Keeps billing counters running with UPS backup',
      'Can be scaled up later if your load grows',
    ],
    applications: ['Shops & Showrooms', 'Clinics & Labs', 'Offices & Schools'],
    requirementType: 'Business / Commercial',
    systemType: 'On-Grid System',
  },
  {
    id: 'agricultural',
    title: 'Agricultural Solar',
    shortLabel: 'Agricultural',
    summary: 'Solar water pumps for daytime irrigation without relying on diesel.',
    image: '/images/solution_agri_solar_pump_1797587190650.jpg',
    benefits: [
      'Direct daytime pumping for fields and orchards',
      'Works with open wells and borewells',
      'Simple operation suited for outdoor farm use',
    ],
    applications: ['Paddy & Crop Fields', 'Orchards', 'Drip Irrigation'],
    requirementType: 'Agriculture / Farm Pump',
    systemType: 'Solar Water Pump Set',
  },
  {
    id: 'ongrid',
    title: 'On-Grid Solar',
    shortLabel: 'On-Grid',
    summary: 'Solar panels connected to your utility line for places with steady grid power.',
    image: '/images/product_ongrid_system_1797655741163.jpg',
    benefits: [
      'No battery bank needed',
      'Uses daytime sunlight directly alongside grid supply',
      'Good fit for daytime homes, offices and schools',
    ],
    applications: ['Town Homes', 'Shops', 'Schools & Offices'],
    requirementType: 'Home / Residential',
    systemType: 'On-Grid System',
  },
  {
    id: 'offgrid',
    title: 'Off-Grid Solar',
    shortLabel: 'Off-Grid',
    summary: 'Solar panels paired with tubular or lithium batteries for independent backup.',
    image: '/images/product_offgrid_system_1797655740057.jpg',
    benefits: [
      'Keeps lights and essentials working during power cuts',
      'Supports 12V, 24V and 48V battery setups',
      'Works well in areas with frequent outages',
    ],
    applications: ['Houses', 'Farmhouses', 'Rural Shops'],
    requirementType: 'Home / Residential',
    systemType: 'Off-Grid System',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    id: 'quality-products',
    number: '01',
    title: 'Quality Products',
    description: 'Panels, batteries, inverters and pumps from known brands.',
  },
  {
    id: 'multiple-solutions',
    number: '02',
    title: 'All Options in One Shop',
    description: 'On-grid, off-grid, UPS, DC Home/RO and CCTV.',
  },
  {
    id: 'home-commercial',
    number: '03',
    title: 'Home & Commercial',
    description: 'Sized for houses, shops, offices and schools.',
  },
  {
    id: 'agriculture-solar',
    number: '04',
    title: 'Farm Pump Sets',
    description: 'Daytime solar pumps for agricultural irrigation.',
  },
  {
    id: 'enquiry-support',
    number: '05',
    title: 'Honest Guidance',
    description: 'Talk directly with C. Janarthanam B.E. before you buy.',
  },
  {
    id: 'customer-assistance',
    number: '06',
    title: 'Local Thottiyam Store',
    description: 'Salem Main Road, Opposite Matha School · 8 AM – 9 PM.',
  },
];

export const HOW_SOLAR_STAGES = [
  {
    id: 'sunlight',
    step: '01',
    title: 'Sunlight',
    shortDesc: 'Daylight falls on the solar panels.',
    detail: 'Solar panels receive natural sunlight throughout the day.',
  },
  {
    id: 'panels',
    step: '02',
    title: 'Solar Panels',
    shortDesc: 'Panels turn sunlight into electricity.',
    detail: 'The panels quietly generate DC electricity whenever there is daylight.',
  },
  {
    id: 'inverter',
    step: '03',
    title: 'Inverter',
    shortDesc: 'Powers your home and charges batteries.',
    detail: 'The inverter converts power for your regular appliances and charges the battery bank.',
  },
  {
    id: 'home-business',
    step: '04',
    title: 'Home / Business',
    shortDesc: 'Runs appliances, shops and farm pumps.',
    detail: 'You use that electricity for fans, lights, office tools or agricultural water pumps.',
  },
];
