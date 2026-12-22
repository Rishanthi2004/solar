import type { Metadata } from 'next';
import { PageHeader } from '@/src/components/PageHeader';
import { PriceCatalogue } from '@/src/components/PriceCatalogue';

export const metadata: Metadata = {
  title: 'Battery & Inverter Price List | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Check available Eastman and V-Guard battery, lithium battery, inverter, and solar panel models, capacities, warranties, and prices.',
};

export default function PriceListPage() {
  return (
    <>
      <PageHeader
        eyebrow="Price Catalogue"
        title="Battery & Inverter Price List"
        description="Check available models, capacities and prices."
        breadcrumb="Price List"
      />

      <PriceCatalogue />
    </>
  );
}
