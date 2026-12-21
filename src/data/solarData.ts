export const BUSINESS_INFO = {
  name: 'Masimagam Solar & Batteries',
  shortName: 'Masimagam Solar',
  tagline: 'Three Solutions. One Trusted Name.',
  dealsIn: 'Solar Sales & Service · Battery Sales & Service',
  contactPerson: 'C. Janarthanam B.E',
  overview:
    'Masimagam Solar & Batteries is a solar energy equipment supplier opposite the bus stand in Thottiyam, Trichy district, Tamil Nadu, offering multi-brand solar panels, batteries, on-grid/off-grid systems, solar pump sets, and mini/major solar projects.',
  phoneDisplay: '080567 89372',
  phoneHref: 'tel:+918056789372',
  whatsappNumber: '918056789372',
  address:
    'No. 22, Bus Stand, Salem Main Road, opposite Bus Stand, Thottiyam, Trichy, Tamil Nadu 621215',
  cardLandmark: 'Opposite Matha School, Salem Main Road, Thottiyam – 621 215',
  addressNote: 'About a 12-minute drive from N.Pudupatti · Card lists Opposite Matha School',
  shortAddress: 'No. 22, Bus Stand, Salem Main Road, Thottiyam, Trichy 621215',
  hours: '8:00 AM – 9:00 PM',
  hoursFull: 'Monday–Sunday, 8:00 AM–9:00 PM',
  rating: '5.0',
  ratingSource: '1 review on Google',
  ratingNote:
    'Note: third-party directories can show different scores, so confirm current availability directly.',
  brands: [
    'Exide',
    'Eastman',
    'UTL',
    'Amaron',
    'Luminous',
    'V-Guard',
    'SF Sonic Batteries',
    'Torque',
  ],
  services: [
    'Solar System',
    'Battery',
    'UPS (Online/Offline)',
    'On Grid / Off Grid',
    'DC Home / RO',
    'CCTV Installation',
    'Solar Pump Set',
  ],
  instagramUrl: 'https://www.instagram.com/masimagamsolarbatteries/',
  facebookVideoUrl:
    'https://www.facebook.com/search/videos/?q=Masi%20Magam%20Solar%20Thottiyam',
  googleMapsUrl: 'https://maps.app.goo.gl/k6hWeE2zFirumH2MA',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export type ProductCategory =
  | 'Solar Panels'
  | 'Solar Batteries'
  | 'Solar Inverters'
  | 'On-grid Solar Systems'
  | 'Off-grid Solar Systems'
  | 'Solar Water Pump Sets';

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Solar Panels',
  'Solar Batteries',
  'Solar Inverters',
  'On-grid Solar Systems',
  'Off-grid Solar Systems',
  'Solar Water Pump Sets',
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
}

export const SOLAR_PRODUCTS: SolarProduct[] = [
  {
    id: 'mono-perc-panel',
    name: 'High-Efficiency Solar Panels',
    category: 'Solar Panels',
    shortDescription: 'Consistent daytime power generation for roofs and farms.',
    fullDescription:
      'Photovoltaic modules sized to your roof space and daily power load across residential, commercial, and farm sites.',
    image: '/src/assets/images/product_solar_panel_1797587191839.jpg',
    specNote: 'Sample Specification — Editable Placeholder',
    sampleSpecs: [
      { label: 'Module Type', value: 'Monocrystalline / Polycrystalline (Sample)' },
      { label: 'Capacity Range', value: 'Custom kW sizing on enquiry' },
      { label: 'Frame Finish', value: 'Anodized aluminum frame' },
      { label: 'Pricing & Brand', value: 'Confirmed on enquiry' },
    ],
    applications: ['Home Rooftops', 'Shops & Offices', 'Farm Arrays'],
    systemTypeOption: 'Solar Panels',
  },
  {
    id: 'solar-storage-battery',
    name: 'Deep-Cycle Solar Batteries',
    category: 'Solar Batteries',
    shortDescription: 'Dependable energy storage for evening backup and outages.',
    fullDescription:
      'Built for frequent charge and discharge cycles in off-grid and hybrid setups for homes and retail counters.',
    image: '/src/assets/images/product_solar_battery_1797587190408.jpg',
    specNote: 'Sample Specification — Editable Placeholder',
    sampleSpecs: [
      { label: 'Battery Class', value: 'Tubular / Solar Storage Series (Sample)' },
      { label: 'Capacity Options', value: 'Sized to backup hours' },
      { label: 'Application Fit', value: 'Off-grid & hybrid backup' },
      { label: 'Pricing & Brand', value: 'Confirmed on enquiry' },
    ],
    applications: ['Home Backup', 'Off-Grid Cabins', 'Small Commercial Units'],
    systemTypeOption: 'Solar Battery',
  },
  {
    id: 'hybrid-solar-inverter',
    name: 'Smart Solar Inverters',
    category: 'Solar Inverters',
    shortDescription: 'Clean DC-to-AC conversion with smart battery priority.',
    fullDescription:
      'Manages solar input, battery charging, and pure sine wave AC output in single-phase or three-phase configurations.',
    image: '/src/assets/images/product_solar_inverter_1797587191754.jpg',
    specNote: 'Sample Specification — Editable Placeholder',
    sampleSpecs: [
      { label: 'Inverter Type', value: 'On-Grid / Off-Grid / Hybrid (Sample)' },
      { label: 'Phase Support', value: 'Single & Three Phase' },
      { label: 'Output Waveform', value: 'Pure Sine Wave AC' },
      { label: 'Pricing & Brand', value: 'Confirmed on enquiry' },
    ],
    applications: ['Homes', 'Clinics & Offices', 'Workshops'],
    systemTypeOption: 'Solar Inverter',
  },
  {
    id: 'ongrid-solar-kit',
    name: 'On-Grid Solar System Package',
    category: 'On-grid Solar Systems',
    shortDescription: 'Grid-tied rooftop solar to cut daytime electricity bills.',
    fullDescription:
      'Synchronizes directly with your utility grid without requiring a battery bank—ideal for high daytime usage.',
    image: '/src/assets/images/product_ongrid_system_1797655741163.jpg',
    specNote: 'Sample Specification — Editable Placeholder',
    sampleSpecs: [
      { label: 'Architecture', value: 'Panels + Grid-Tie Inverter' },
      { label: 'Battery Needed', value: 'No (Grid synchronized)' },
      { label: 'System Sizing', value: 'Tailored to roof & monthly bill' },
      { label: 'Pricing & Brand', value: 'Confirmed on enquiry' },
    ],
    applications: ['Urban Homes', 'Commercial Buildings', 'Schools'],
    systemTypeOption: 'On-Grid System',
  },
  {
    id: 'offgrid-solar-kit',
    name: 'Off-Grid Solar System Package',
    category: 'Off-grid Solar Systems',
    shortDescription: 'Independent day-and-night solar power with battery bank.',
    fullDescription:
      'Combines panels, solar inverter, and storage batteries for uninterrupted power even during frequent outages.',
    image: '/src/assets/images/product_offgrid_system_1797655740057.jpg',
    specNote: 'Sample Specification — Editable Placeholder',
    sampleSpecs: [
      { label: 'Architecture', value: 'Panels + Inverter + Battery Bank' },
      { label: 'Grid Dependency', value: 'Independent / Backup ready' },
      { label: 'System Sizing', value: 'Configured per backup load' },
      { label: 'Pricing & Brand', value: 'Confirmed on enquiry' },
    ],
    applications: ['Independent Houses', 'Farmhouses', 'Rural Shops'],
    systemTypeOption: 'Off-Grid System',
  },
  {
    id: 'solar-water-pump-set',
    name: 'Agricultural Solar Water Pump Set',
    category: 'Solar Water Pump Sets',
    shortDescription: 'Daytime farm irrigation with zero diesel running cost.',
    fullDescription:
      'Pairs high-output solar arrays with pump controllers for steady borewell and open-well irrigation across sunlit hours.',
    image: '/src/assets/images/solution_agri_solar_pump_1797587190650.jpg',
    specNote: 'Sample Specification — Editable Placeholder',
    sampleSpecs: [
      { label: 'Pump Type', value: 'Surface / Submersible (Sample)' },
      { label: 'Motor Drive', value: 'Solar DC / AC VFD Controller' },
      { label: 'Water Source', value: 'Open wells & borewells' },
      { label: 'Pricing & Brand', value: 'Confirmed on enquiry' },
    ],
    applications: ['Paddy & Banana Farms', 'Orchards', 'Drip Irrigation'],
    systemTypeOption: 'Solar Water Pump Set',
  },
];

export interface SolarSolution {
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  image?: string;
  diagramType?: 'commercial' | 'industrial';
  benefits: string[];
  applications: string[];
  requirementType: string;
  systemType: string;
}

export const SOLAR_SOLUTIONS: SolarSolution[] = [
  {
    id: 'residential',
    title: 'Residential Solar Solutions',
    shortLabel: 'Residential',
    summary: 'Clean rooftop power and dependable backup tailored for homes.',
    image: '/src/assets/images/hero_solar_architecture_1797587188129.jpg',
    benefits: [
      'Lower monthly household electricity bills',
      'Seamless backup during grid outages',
      'Custom-sized to your roof and appliances',
    ],
    applications: ['Independent Homes', 'Villas', 'Inverter Upgrades'],
    requirementType: 'Home / Residential',
    systemType: 'Off-Grid System',
  },
  {
    id: 'commercial',
    title: 'Commercial Solar Solutions',
    shortLabel: 'Commercial',
    summary: 'Grid-tied and hybrid systems built for daytime businesses.',
    image: '/src/assets/images/about_solar_engineering_1797587188974.jpg',
    benefits: [
      'Peak solar generation matches daytime hours',
      'Powers lighting, AC, and office loads',
      'Modular capacity for growing spaces',
    ],
    applications: ['Showrooms', 'Clinics & Labs', 'Offices & Schools'],
    requirementType: 'Business / Commercial',
    systemType: 'On-Grid System',
  },
  {
    id: 'agricultural',
    title: 'Agricultural Solar Solutions',
    shortLabel: 'Agricultural',
    summary: 'Solar water pumping systems for reliable daylight irrigation.',
    image: '/src/assets/images/solution_agri_solar_pump_1797587190650.jpg',
    benefits: [
      'Zero diesel fuel cost for daytime pumping',
      'Steady flow for wells and borewells',
      'Built for outdoor farm environments',
    ],
    applications: ['Crop Fields', 'Orchards', 'Drip Networks'],
    requirementType: 'Agriculture / Farm Pump',
    systemType: 'Solar Water Pump Set',
  },
  {
    id: 'industrial',
    title: 'Industrial Solar Projects',
    shortLabel: 'Industrial',
    summary: 'Three-phase solar arrays for mills, workshops, and warehouses.',
    image: '/src/assets/images/solution_industrial_solar_1797655741642.jpg',
    benefits: [
      'Designed for large shed rooftops',
      'Three-phase grid synchronization',
      'Guided planning from load check to setup',
    ],
    applications: ['Agro Mills', 'Workshops', 'Cold Storage'],
    requirementType: 'Industrial Project',
    systemType: 'Complete Project Guidance',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    id: 'quality-products',
    number: '01',
    title: 'Quality Solar Products',
    description: 'Panels, batteries & inverters.',
  },
  {
    id: 'multiple-solutions',
    number: '02',
    title: 'Multiple Solar Solutions',
    description: 'On-grid, off-grid & hybrid.',
  },
  {
    id: 'home-commercial',
    number: '03',
    title: 'Home & Commercial',
    description: 'Homes, shops & offices.',
  },
  {
    id: 'agriculture-solar',
    number: '04',
    title: 'Agriculture Solar',
    description: 'Daytime farm water pumps.',
  },
  {
    id: 'enquiry-support',
    number: '05',
    title: 'Product Enquiry Support',
    description: 'Direct sizing & model help.',
  },
  {
    id: 'customer-assistance',
    number: '06',
    title: 'Customer Assistance',
    description: 'Thottiyam support, 8 AM – 9 PM.',
  },
];

export const HOW_SOLAR_STAGES = [
  {
    id: 'sunlight',
    step: '01',
    title: 'Sunlight',
    shortDesc: 'Daylight reaches your solar array.',
    detail: 'Clean solar energy hits your roof or farm array throughout sunlit hours.',
  },
  {
    id: 'panels',
    step: '02',
    title: 'Solar Panels',
    shortDesc: 'Cells convert sunlight into DC power.',
    detail: 'Photovoltaic silicon cells generate clean Direct Current (DC) electricity silently.',
  },
  {
    id: 'inverter',
    step: '03',
    title: 'Inverter',
    shortDesc: 'Converts DC to AC & charges batteries.',
    detail: 'The solar inverter delivers usable AC power while managing battery storage.',
  },
  {
    id: 'home-business',
    step: '04',
    title: 'Home / Business',
    shortDesc: 'Powers appliances, tools & pumps.',
    detail: 'Clean electricity runs your home appliances, commercial loads, or farm pumps.',
  },
];
