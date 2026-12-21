import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHeader } from '@/src/components/PageHeader';
import { ProductsSection } from '@/src/components/ProductsSection';

export const metadata: Metadata = {
  title: 'Products Catalogue | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Browse Solar Panels, Batteries, Lithium Batteries, Solar Inverters, UPS Systems, On-grid & Off-grid Systems, and Solar Pump Sets.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Solar, Battery & Power Products"
        description="Browse solar panels, batteries, lithium batteries, inverters, UPS systems, on-grid & off-grid setups and solar pump sets."
        breadcrumb="Products"
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#5A708B]">
            Loading products...
          </div>
        }
      >
        <ProductsSection />
      </Suspense>
    </>
  );
}
