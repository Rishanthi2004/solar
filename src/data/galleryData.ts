export type GalleryCategory =
  | 'Solar Panels'
  | 'Batteries'
  | 'Inverters'
  | 'Installations'
  | 'Projects'
  | 'Showroom';

export const GALLERY_CATEGORIES: readonly ('All Photos' | GalleryCategory)[] = [
  'All Photos',
  'Solar Panels',
  'Batteries',
  'Inverters',
  'Installations',
  'Projects',
  'Showroom',
] as const;

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  /** Whether to feature this photo in the homepage moving image strip. */
  featuredInStrip?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'solar-panels-rooftop',
    src: '/images/product_solar_panel_1797587191839.jpg',
    alt: 'High-efficiency monocrystalline solar panels installed on a roof',
    caption: 'Solar Panels',
    category: 'Solar Panels',
    featuredInStrip: true,
  },
  {
    id: 'solar-panels-home',
    src: '/images/hero_solar_architecture_1797587188129.jpg',
    alt: 'Residential rooftop solar panel array in daylight',
    caption: 'Residential Solar Array',
    category: 'Solar Panels',
  },
  {
    id: 'battery-tubular-setup',
    src: '/images/product_solar_battery_1797587190408.jpg',
    alt: 'Deep-cycle solar battery storage setup for backup power',
    caption: 'Solar Battery Storage',
    category: 'Batteries',
    featuredInStrip: true,
  },
  {
    id: 'showroom-exide-amaron',
    src: '/gallery/showroom-exide-amaron-battery-display.jpg',
    alt: 'Exide and Amaron batteries displayed on Masimagam Solar and Battery showroom shelves',
    caption: 'Exide & Amaron Battery Display',
    category: 'Batteries',
    featuredInStrip: true,
  },
  {
    id: 'inverter-hybrid-unit',
    src: '/images/product_solar_inverter_1797587191754.jpg',
    alt: 'Smart solar inverter unit for DC to AC power conversion',
    caption: 'Solar Inverter System',
    category: 'Inverters',
    featuredInStrip: true,
  },
  {
    id: 'inverter-lithium-wall',
    src: '/images/about_solar_engineering_1797587188974.jpg',
    alt: 'Indoor hybrid solar inverter and wall-mounted battery system',
    caption: 'Hybrid Inverter & Lithium Storage',
    category: 'Inverters',
  },
  {
    id: 'ups-backup-units',
    src: '/images/service_ups_system.jpg',
    alt: 'Online and Offline UPS power backup units installed indoors',
    caption: 'Online & Offline UPS',
    category: 'Inverters',
    featuredInStrip: true,
  },
  {
    id: 'showroom-inverter-shelves',
    src: '/gallery/showroom-inverter-and-battery-shelves.jpg',
    alt: 'Eastman, Vion, and Exide inverters and batteries stocked inside Masimagam showroom',
    caption: 'Inverters & Batteries in Showroom',
    category: 'Inverters',
    featuredInStrip: true,
  },
  {
    id: 'install-ongrid-system',
    src: '/images/product_ongrid_system_1797655741163.jpg',
    alt: 'On-grid rooftop solar installation connected to utility supply',
    caption: 'On-Grid Solar Installation',
    category: 'Installations',
    featuredInStrip: true,
  },
  {
    id: 'install-offgrid-system',
    src: '/images/product_offgrid_system_1797655740057.jpg',
    alt: 'Off-grid solar installation with battery storage backup',
    caption: 'Off-Grid Solar Installation',
    category: 'Installations',
  },
  {
    id: 'install-dc-home-ro',
    src: '/images/service_dc_home_ro.jpg',
    alt: 'Solar DC home lighting and RO water purifier setup',
    caption: 'DC Home / RO Setup',
    category: 'Installations',
    featuredInStrip: true,
  },
  {
    id: 'install-cctv-cameras',
    src: '/images/service_cctv_installation.jpg',
    alt: 'Weatherproof CCTV security cameras mounted under building eaves',
    caption: 'CCTV Installation',
    category: 'Installations',
    featuredInStrip: true,
  },
  {
    id: 'project-agri-pump',
    src: '/images/solution_agri_solar_pump_1797587190650.jpg',
    alt: 'Agricultural solar water pump set irrigating green farmland',
    caption: 'Agricultural Solar Water Pump',
    category: 'Projects',
    featuredInStrip: true,
  },
  {
    id: 'project-commercial-solar',
    src: '/images/solution_industrial_solar_1797655741642.jpg',
    alt: 'Commercial and industrial rooftop solar installation project',
    caption: 'Commercial Solar Project',
    category: 'Projects',
    featuredInStrip: true,
  },
  {
    id: 'showroom-pump-panel-stand',
    src: '/gallery/showroom-solar-pump-and-panel-display.jpg',
    alt: 'Solar water pump motor, VFD controller, and solar panel displayed in showroom',
    caption: 'Solar Pump & Panel Display',
    category: 'Projects',
    featuredInStrip: true,
  },
  {
    id: 'showroom-full-interior',
    src: '/gallery/showroom-full-interior-overview.jpg',
    alt: 'Wide interior view of Masimagam Solar and Battery showroom in Thottiyam',
    caption: 'Masimagam Showroom, Thottiyam',
    category: 'Showroom',
    featuredInStrip: true,
  },
  {
    id: 'showroom-reception-racks',
    src: '/gallery/showroom-reception-and-battery-racks.jpg',
    alt: 'Showroom reception counter and Exide battery display racks',
    caption: 'Showroom Reception & Displays',
    category: 'Showroom',
  },
  {
    id: 'showroom-hybrid-wall',
    src: '/gallery/showroom-hybrid-system-and-pump-stand.jpg',
    alt: 'Solar Hybrid System schematic display and agricultural pump stand in showroom',
    caption: 'Solar Hybrid Demo & Service Room',
    category: 'Showroom',
  },
  {
    id: 'showroom-opening-ceremony',
    src: '/gallery/showroom-opening-ribbon-cutting.jpg',
    alt: 'Masimagam Solar and Battery showroom opening ribbon-cutting ceremony',
    caption: 'Showroom Opening Ceremony',
    category: 'Showroom',
    featuredInStrip: true,
  },
  {
    id: 'showroom-inauguration-guests',
    src: '/gallery/showroom-inauguration-team.jpg',
    alt: 'Guests and team members during Masimagam Solar and Battery inauguration',
    caption: 'Showroom Inauguration',
    category: 'Showroom',
  },
];
