import type { Metadata } from 'next';
import { PageHeader } from '@/src/components/PageHeader';
import { ServicesSection } from '@/src/components/ServicesSection';

export const metadata: Metadata = {
  title: 'Services | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Solar Installation, Battery Sales, UPS Online / Offline, Solar System Installation, DC Home / RO, CCTV Installation, Solar Pump Installation, and Mini & Major Solar Projects.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What We Install & Service"
        description="Solar installation, battery sales, online and offline UPS, DC Home / RO, CCTV cameras, solar pumps and solar projects."
        breadcrumb="Services"
      />

      <ServicesSection />
    </>
  );
}
