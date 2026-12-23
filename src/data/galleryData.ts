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
    src: '/images/real-rooftop-solar.webp',
    alt: 'Real rooftop solar panel installation on a terracotta roof',
    caption: 'Rooftop Solar Panel Installation',
    category: 'Solar Panels',
    featuredInStrip: true,
  },
  {
    id: 'battery-sfsonic-tubular',
    src: '/images/real-sfsonic-battery.avif',
    alt: 'SF Sonic tubular inverter battery for home and office backup',
    caption: 'SF Sonic Tubular Battery',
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
    id: 'inverter-eastman-lithium',
    src: '/images/real-eastman-inverter-lithium.jpg',
    alt: 'Eastman solar inverter paired with Eastman EM LFP 160 lithium battery',
    caption: 'Eastman Inverter & Lithium Battery',
    category: 'Inverters',
    featuredInStrip: true,
  },
  {
    id: 'inverter-sunora-ongrid',
    src: '/images/real-sunora-inverter.jpg',
    alt: 'Sunora solar on-grid inverter unit',
    caption: 'Sunora Solar Inverter',
    category: 'Inverters',
    featuredInStrip: true,
  },
  {
    id: 'ups-online-unit',
    src: '/images/real-online-ups.jpg',
    alt: 'Online UPS power backup unit installed indoors',
    caption: 'Online UPS System',
    category: 'Inverters',
    featuredInStrip: true,
  },
  {
    id: 'showroom-inverter-shelves',
    src: '/gallery/showroom-inverter-and-battery-shelves.jpg',
    alt: 'Eastman, Vion, and Exide inverters and batteries stocked inside Masimagam showroom',
    caption: 'Inverters & Batteries in Showroom',
    category: 'Installations',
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
    id: 'showroom-hybrid-wall',
    src: '/gallery/showroom-hybrid-system-and-pump-stand.jpg',
    alt: 'Solar Hybrid System schematic display and agricultural pump stand in showroom',
    caption: 'Solar Hybrid Demo & Service Room',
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
    alt: 'Showroom reception counter, CCTV camera and Exide battery display racks',
    caption: 'Showroom Reception & Displays',
    category: 'Showroom',
    featuredInStrip: true,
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
