import type { Metadata } from 'next';
import { GalleryShowcase } from '@/src/components/GalleryShowcase';
import { PageHeader } from '@/src/components/PageHeader';

export const metadata: Metadata = {
  title: 'Gallery | MASIMAGAM SOLAR AND BATTERY',
  description:
    'View real photos of our Thottiyam showroom, solar panels, batteries, inverters, UPS systems, CCTV installations, solar pumps and completed solar projects.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="Our Products, Showroom & Projects"
        description="Real photos from our showroom in Thottiyam along with our solar, battery, UPS, CCTV and farm pump installations."
        breadcrumb="Gallery"
      />

      <GalleryShowcase />
    </>
  );
}
