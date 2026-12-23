import type { Metadata } from 'next';
import { Suspense } from 'react';
import { BrandCatalogue } from '@/src/components/BrandCatalogue';
import { PageHeader } from '@/src/components/PageHeader';
import { ProductsSection } from '@/src/components/ProductsSection';

export const metadata: Metadata = {
  title: 'Products Catalogue | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Browse Eastman and V-Guard batteries, lithium batteries, solar inverters, UPS systems, solar panels, on-grid & off-grid setups, and solar pump sets.',
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Products"
        title="Solar, Battery & Power Products"
        description="Explore all product categories and compare Eastman and V-Guard models, capacities, voltages and warranty details."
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

      <BrandCatalogue />
    </>
  );
}
