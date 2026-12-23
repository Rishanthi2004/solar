import type { Metadata } from 'next';
import { BrandCatalogue } from '@/src/components/BrandCatalogue';
import { PageHeader } from '@/src/components/PageHeader';

export const metadata: Metadata = {
  title: 'Battery & Inverter Catalogue | MASIMAGAM SOLAR AND BATTERY',
  description:
    'Check available Eastman and V-Guard battery, lithium battery, inverter, and solar panel models, capacities, voltages and warranty details.',
};

export default function CatalogueAliasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Model Catalogue"
        title="Battery & Inverter Catalogue"
        description="Check available models, capacities, voltages and warranty information."
        breadcrumb="Model Catalogue"
      />

      <BrandCatalogue />
    </>
  );
}
